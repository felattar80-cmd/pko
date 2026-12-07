-- Petal Kiss: FULL database setup in one file (run once in a NEW empty Supabase project)

-- Petal Kiss: database setup (run once in Supabase > SQL Editor)

create table if not exists public.products (
  id bigint generated always as identity primary key,
  slug text unique,
  name text not null,
  category text,
  description text,
  price numeric(10,2) check (price >= 0),          -- empty = price confirmed by phone
  price_min numeric(10,2),
  price_max numeric(10,2),
  image_url text,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  delivery_fee numeric(10,2) not null default 0,
  shop_phone text default '01041931802'
);
insert into public.settings (id) values (1) on conflict do nothing;

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  customer_name text not null,
  customer_phone text not null,
  address text not null,
  notes text,
  payment_method text not null default 'cash_on_delivery'
    check (payment_method in ('cash_on_delivery','card')),
  status text not null default 'new'
    check (status in ('new','confirmed','preparing','out_for_delivery','delivered','cancelled')),
  subtotal numeric(10,2) not null,
  delivery_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  price_needs_confirmation boolean not null default false
);

create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders(id) on delete cascade,
  product_id bigint references public.products(id) on delete set null,
  product_name text not null,
  unit_price numeric(10,2),
  detail text,
  qty int not null check (qty > 0 and qty <= 50)
);

-- Who is the admin
create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'petalkiss9437@gmail.com'
$$;

alter table public.products enable row level security;
alter table public.settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Products: everyone sees active ones, only admin edits
drop policy if exists products_read on public.products;
create policy products_read on public.products for select using (active or public.is_admin());
drop policy if exists products_admin on public.products;
create policy products_admin on public.products for all using (public.is_admin()) with check (public.is_admin());

-- Settings: everyone reads, only admin edits
drop policy if exists settings_read on public.settings;
create policy settings_read on public.settings for select using (true);
drop policy if exists settings_admin on public.settings;
create policy settings_admin on public.settings for update using (public.is_admin()) with check (public.is_admin());

-- Orders and items: only admin can see or change. Customers place orders through place_order() below.
drop policy if exists orders_admin on public.orders;
create policy orders_admin on public.orders for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists items_admin on public.order_items;
create policy items_admin on public.order_items for all using (public.is_admin()) with check (public.is_admin());

-- Customers place an order here. Prices come from the products table, never from the browser.
create or replace function public.place_order(
  p_name text, p_phone text, p_address text, p_notes text,
  p_payment text, p_items jsonb
) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_order_id bigint;
  v_sub numeric(10,2) := 0;
  v_unconfirmed boolean := false;
  v_fee numeric(10,2);
  it jsonb;
  prod public.products%rowtype;
  q int;
begin
  if coalesce(trim(p_name),'') = '' or coalesce(trim(p_phone),'') = '' or coalesce(trim(p_address),'') = '' then
    raise exception 'missing customer data';
  end if;
  if length(p_name) > 100 or length(p_phone) > 30 or length(p_address) > 400 or length(coalesce(p_notes,'')) > 500 then
    raise exception 'data too long';
  end if;
  if p_payment not in ('cash_on_delivery') then
    raise exception 'payment method not available yet';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 30 then
    raise exception 'bad items';
  end if;

  select delivery_fee into v_fee from public.settings where id = 1;

  insert into public.orders (customer_name, customer_phone, address, notes, payment_method, subtotal, delivery_fee, total)
  values (trim(p_name), trim(p_phone), trim(p_address), p_notes, p_payment, 0, v_fee, 0)
  returning id into v_order_id;

  for it in select * from jsonb_array_elements(p_items) loop
    q := (it ->> 'qty')::int;
    if q is null or q < 1 or q > 50 then
      raise exception 'bad item';
    end if;
    prod := null;
    select * into prod from public.products
      where active and slug = it ->> 'slug';
    if prod.id is not null then
      insert into public.order_items (order_id, product_id, product_name, unit_price, detail, qty)
      values (v_order_id, prod.id, prod.name, prod.price, left(it ->> 'detail', 300), q);
      if prod.price is null then
        v_unconfirmed := true;
      else
        v_sub := v_sub + prod.price * q;
      end if;
    else
      -- custom or ranged request line: price is always confirmed by the shop
      if coalesce(trim(it ->> 'name'), '') = '' then
        raise exception 'bad item';
      end if;
      insert into public.order_items (order_id, product_id, product_name, unit_price, detail, qty)
      values (v_order_id, null, left(it ->> 'name', 150), null, left(it ->> 'detail', 300), q);
      v_unconfirmed := true;
    end if;
  end loop;

  update public.orders set subtotal = v_sub, total = v_sub + v_fee, price_needs_confirmation = v_unconfirmed where id = v_order_id;
  return json_build_object('order_id', v_order_id, 'subtotal', v_sub, 'delivery_fee', v_fee, 'total', v_sub + v_fee, 'price_needs_confirmation', v_unconfirmed);
end $$;

revoke all on function public.place_order(text,text,text,text,text,jsonb) from public;
grant execute on function public.place_order(text,text,text,text,text,jsonb) to anon, authenticated;

-- Petal Kiss: migration 2 (checkout details). Run once in SQL Editor after the first setup.
-- Safe to run twice.

alter table public.orders
  add column if not exists alt_phone text,
  add column if not exists email text,
  add column if not exists governorate text,
  add column if not exists city text,
  add column if not exists street text,
  add column if not exists building text,
  add column if not exists landmark text,
  add column if not exists delivery_slot text,
  add column if not exists is_gift boolean not null default false,
  add column if not exists recipient_name text,
  add column if not exists recipient_phone text,
  add column if not exists gift_card boolean not null default false,
  add column if not exists card_message text,
  add column if not exists wrap_choice text,
  add column if not exists wrap_fee numeric(10,2) not null default 0,
  add column if not exists hide_price boolean not null default false,
  add column if not exists discount numeric(10,2) not null default 0,
  add column if not exists payment_status text not null default 'unpaid',
  add column if not exists payment_reference text;
alter table public.orders drop constraint if exists orders_payment_status_check;
alter table public.orders add constraint orders_payment_status_check check (payment_status in ('unpaid','awaiting_payment','paid'));

alter table public.orders drop constraint if exists orders_payment_method_check;
alter table public.orders add constraint orders_payment_method_check
  check (payment_method in ('cash_on_delivery','instapay','wallet','bank_transfer','card'));

alter table public.settings
  add column if not exists delivery_slots text[] not null default '{}';

-- Delivery fee per governorate (she fills the fees in admin; empty = confirmed by phone)
create table if not exists public.delivery_fees (
  governorate text primary key,
  fee numeric(10,2) check (fee >= 0),
  active boolean not null default true,
  sort_order int not null default 0
);
insert into public.delivery_fees (governorate, sort_order)
select g, row_number() over () from unnest(array[
 'القاهرة','الجيزة','الإسكندرية','القليوبية','الغربية','المنوفية','الدقهلية','الشرقية','كفر الشيخ','البحيرة',
 'دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط',
 'سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح']) as g
on conflict do nothing;

-- Gift wrap options (she adds them in admin; empty price = confirmed by phone)
create table if not exists public.gift_wraps (
  id bigint generated always as identity primary key,
  name text not null,
  price numeric(10,2) check (price >= 0),
  active boolean not null default true,
  sort_order int not null default 0
);

alter table public.delivery_fees enable row level security;
alter table public.gift_wraps enable row level security;
drop policy if exists fees_read on public.delivery_fees;
create policy fees_read on public.delivery_fees for select using (active or public.is_admin());
drop policy if exists fees_admin on public.delivery_fees;
create policy fees_admin on public.delivery_fees for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists wraps_read on public.gift_wraps;
create policy wraps_read on public.gift_wraps for select using (active or public.is_admin());
drop policy if exists wraps_admin on public.gift_wraps;
create policy wraps_admin on public.gift_wraps for all using (public.is_admin()) with check (public.is_admin());

-- Payment methods she edits in admin. Manual transfers (instapay, wallet, bank) stay OFF until she turns them on.
create table if not exists public.payment_methods (
  key text primary key check (key in ('cash_on_delivery','instapay','wallet','bank_transfer')),
  label text not null,
  account_number text,
  holder_name text,
  enabled boolean not null default false,
  sort_order int not null default 0
);
insert into public.payment_methods (key, label, account_number, holder_name, enabled, sort_order) values
 ('cash_on_delivery','كاش عند الاستلام',null,null,true,1),
 ('instapay','إنستا باي','01014875833',null,false,2),
 ('wallet','فودافون كاش','01041931802',null,false,3),
 ('bank_transfer','تحويل بنكي - البنك الأهلي المصري',null,null,false,4)
on conflict (key) do nothing;
alter table public.payment_methods enable row level security;
drop policy if exists paym_read on public.payment_methods;
create policy paym_read on public.payment_methods for select using (enabled or public.is_admin());
drop policy if exists paym_admin on public.payment_methods;
create policy paym_admin on public.payment_methods for all using (public.is_admin()) with check (public.is_admin());

-- New order function: one JSON object in, totals out. Prices always come from the database.
create or replace function public.place_order_v2(p_order jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_order_id bigint;
  v_sub numeric(10,2) := 0;
  v_fee numeric(10,2) := 0;
  v_wrap numeric(10,2) := 0;
  v_unconfirmed boolean := false;
  v_pay text := coalesce(p_order ->> 'payment_method', 'cash_on_delivery');
  v_gov text := nullif(trim(p_order ->> 'governorate'), '');
  v_wrap_name text := nullif(trim(p_order ->> 'wrap_choice'), '');
  v_gift boolean := coalesce((p_order ->> 'is_gift')::boolean, false);
  v_slots text[];
  v_slot text := nullif(trim(p_order ->> 'delivery_slot'), '');
  it jsonb;
  prod public.products%rowtype;
  q int;
  f record;
  w record;
begin
  if coalesce(trim(p_order ->> 'name'),'') = '' or coalesce(trim(p_order ->> 'phone'),'') = ''
     or v_gov is null or coalesce(trim(p_order ->> 'city'),'') = '' or coalesce(trim(p_order ->> 'street'),'') = '' then
    raise exception 'missing customer data';
  end if;
  if length(p_order::text) > 8000 then raise exception 'data too long'; end if;
  if v_gift and (coalesce(trim(p_order ->> 'recipient_name'),'') = '' or coalesce(trim(p_order ->> 'recipient_phone'),'') = '') then
    raise exception 'missing recipient';
  end if;

  select delivery_slots into v_slots from public.settings where id = 1;
  if not exists (select 1 from public.payment_methods where key = v_pay and enabled) then raise exception 'payment method not available'; end if;
  if v_slot is not null and cardinality(v_slots) > 0 and not (v_slot = any(v_slots)) then raise exception 'bad delivery slot'; end if;

  if jsonb_typeof(p_order -> 'items') <> 'array' or jsonb_array_length(p_order -> 'items') = 0 or jsonb_array_length(p_order -> 'items') > 30 then
    raise exception 'bad items';
  end if;

  -- delivery fee by governorate; empty fee or unknown governorate = confirmed by phone
  select * into f from public.delivery_fees where governorate = v_gov and active;
  if f.governorate is null or f.fee is null then v_unconfirmed := true; else v_fee := f.fee; end if;

  -- wrap
  if v_wrap_name is not null then
    select * into w from public.gift_wraps where name = v_wrap_name and active;
    if w.id is null or w.price is null then v_unconfirmed := true; else v_wrap := w.price; end if;
  end if;

  insert into public.orders (
    customer_name, customer_phone, alt_phone, email, governorate, city, street, building, landmark, address,
    delivery_slot, notes, payment_method, is_gift, recipient_name, recipient_phone,
    gift_card, card_message, wrap_choice, wrap_fee, hide_price, payment_status, payment_reference, subtotal, delivery_fee, total)
  values (
    left(trim(p_order ->> 'name'),100), left(trim(p_order ->> 'phone'),30), left(p_order ->> 'alt_phone',30), left(p_order ->> 'email',150),
    v_gov, left(trim(p_order ->> 'city'),100), left(trim(p_order ->> 'street'),200), left(p_order ->> 'building',100), left(p_order ->> 'landmark',200),
    left(v_gov || ' - ' || trim(p_order ->> 'city') || ' - ' || trim(p_order ->> 'street') || coalesce(' - ' || (p_order ->> 'building'), ''), 400),
    v_slot, left(p_order ->> 'notes',500), v_pay, v_gift,
    case when v_gift then left(p_order ->> 'recipient_name',100) end, case when v_gift then left(p_order ->> 'recipient_phone',30) end,
    coalesce((p_order ->> 'gift_card')::boolean,false), left(p_order ->> 'card_message',500),
    v_wrap_name, v_wrap, coalesce((p_order ->> 'hide_price')::boolean,false),
    case when v_pay = 'cash_on_delivery' then 'unpaid' else 'awaiting_payment' end, left(p_order ->> 'payment_reference',300), 0, v_fee, 0)
  returning id into v_order_id;

  for it in select * from jsonb_array_elements(p_order -> 'items') loop
    q := (it ->> 'qty')::int;
    if q is null or q < 1 or q > 50 then raise exception 'bad item'; end if;
    prod := null;
    select * into prod from public.products where active and slug = it ->> 'slug';
    if prod.id is not null then
      insert into public.order_items (order_id, product_id, product_name, unit_price, detail, qty)
      values (v_order_id, prod.id, prod.name, prod.price, left(it ->> 'detail', 300), q);
      if prod.price is null then v_unconfirmed := true; else v_sub := v_sub + prod.price * q; end if;
    else
      if coalesce(trim(it ->> 'name'), '') = '' then raise exception 'bad item'; end if;
      insert into public.order_items (order_id, product_id, product_name, unit_price, detail, qty)
      values (v_order_id, null, left(it ->> 'name', 150), null, left(it ->> 'detail', 300), q);
      v_unconfirmed := true;
    end if;
  end loop;

  update public.orders
     set subtotal = v_sub, total = v_sub + v_fee + v_wrap, price_needs_confirmation = v_unconfirmed
   where id = v_order_id;
  return json_build_object('order_id', v_order_id, 'subtotal', v_sub, 'delivery_fee', v_fee, 'wrap_fee', v_wrap,
                           'total', v_sub + v_fee + v_wrap, 'price_needs_confirmation', v_unconfirmed);
end $$;

revoke all on function public.place_order_v2(jsonb) from public;
grant execute on function public.place_order_v2(jsonb) to anon, authenticated;

notify pgrst, 'reload schema';

-- Petal Kiss: product list (run after petal-kiss-setup.sql)
insert into public.products (slug,name,category,price,price_min,price_max,sort_order) values
('baladi-red-single','ورد بلدي أحمر - وردة فردية','flowers',50,null,null,0),
('baladi-white-single','ورد بلدي أبيض - وردة فردية','flowers',50,null,null,1),
('baladi-pink-single','ورد بلدي وردي - وردة فردية','flowers',50,null,null,2),
('baladi-red-small','ورد بلدي أحمر - بوكيه صغير','flowers',400,null,null,3),
('baladi-white-small','ورد بلدي أبيض - بوكيه صغير','flowers',400,null,null,4),
('baladi-pink-small','ورد بلدي وردي - بوكيه صغير','flowers',400,null,null,5),
('baladi-red-large','ورد بلدي أحمر - بوكيه كبير','flowers',700,null,null,6),
('baladi-white-large','ورد بلدي أبيض - بوكيه كبير','flowers',700,null,null,7),
('baladi-pink-large','ورد بلدي وردي - بوكيه كبير','flowers',700,null,null,8),
('tulip-red-single','توليب أحمر - وردة فردية','flowers',50,null,null,9),
('tulip-white-single','توليب أبيض - وردة فردية','flowers',50,null,null,10),
('tulip-pink-single','توليب وردي - وردة فردية','flowers',50,null,null,11),
('tulip-red-small','توليب أحمر - بوكيه صغير','flowers',400,null,null,12),
('tulip-white-small','توليب أبيض - بوكيه صغير','flowers',400,null,null,13),
('tulip-pink-small','توليب وردي - بوكيه صغير','flowers',400,null,null,14),
('tulip-red-large','توليب أحمر - بوكيه كبير','flowers',700,null,null,15),
('tulip-white-large','توليب أبيض - بوكيه كبير','flowers',700,null,null,16),
('tulip-pink-large','توليب وردي - بوكيه كبير','flowers',700,null,null,17),
('sunflower-None-single','عباد الشمس - وردة فردية','flowers',50,null,null,18),
('sunflower-None-small','عباد الشمس - بوكيه صغير','flowers',400,null,null,19),
('sunflower-None-large','عباد الشمس - بوكيه كبير','flowers',700,null,null,20),
('baby-red-single','بيبي فلاور أحمر - وردة فردية','flowers',50,null,null,21),
('baby-white-single','بيبي فلاور أبيض - وردة فردية','flowers',50,null,null,22),
('baby-pink-single','بيبي فلاور وردي - وردة فردية','flowers',50,null,null,23),
('baby-red-small','بيبي فلاور أحمر - بوكيه صغير','flowers',400,null,null,24),
('baby-white-small','بيبي فلاور أبيض - بوكيه صغير','flowers',400,null,null,25),
('baby-pink-small','بيبي فلاور وردي - بوكيه صغير','flowers',400,null,null,26),
('baby-red-large','بيبي فلاور أحمر - بوكيه كبير','flowers',700,null,null,27),
('baby-white-large','بيبي فلاور أبيض - بوكيه كبير','flowers',700,null,null,28),
('baby-pink-large','بيبي فلاور وردي - بوكيه كبير','flowers',700,null,null,29),
('bird-None-single','عصفور الجنة - وردة فردية','flowers',50,null,null,30),
('bird-None-small','عصفور الجنة - بوكيه صغير','flowers',400,null,null,31),
('bird-None-large','عصفور الجنة - بوكيه كبير','flowers',700,null,null,32),
('daisy-whiteyellow-single','أقحوان أبيض بقلب أصفر - وردة فردية','flowers',50,null,null,33),
('daisy-whitegreen-single','أقحوان أبيض بقلب أخضر - وردة فردية','flowers',50,null,null,34),
('daisy-purple-single','أقحوان بنفسجي - وردة فردية','flowers',50,null,null,35),
('daisy-whiteyellow-small','أقحوان أبيض بقلب أصفر - بوكيه صغير','flowers',400,null,null,36),
('daisy-whitegreen-small','أقحوان أبيض بقلب أخضر - بوكيه صغير','flowers',400,null,null,37),
('daisy-purple-small','أقحوان بنفسجي - بوكيه صغير','flowers',400,null,null,38),
('daisy-whiteyellow-large','أقحوان أبيض بقلب أصفر - بوكيه كبير','flowers',700,null,null,39),
('daisy-whitegreen-large','أقحوان أبيض بقلب أخضر - بوكيه كبير','flowers',700,null,null,40),
('daisy-purple-large','أقحوان بنفسجي - بوكيه كبير','flowers',700,null,null,41),
('carnation-red-single','قرنفل أحمر - وردة فردية','flowers',50,null,null,42),
('carnation-white-single','قرنفل أبيض - وردة فردية','flowers',50,null,null,43),
('carnation-pink-single','قرنفل وردي - وردة فردية','flowers',50,null,null,44),
('carnation-red-small','قرنفل أحمر - بوكيه صغير','flowers',400,null,null,45),
('carnation-white-small','قرنفل أبيض - بوكيه صغير','flowers',400,null,null,46),
('carnation-pink-small','قرنفل وردي - بوكيه صغير','flowers',400,null,null,47),
('carnation-red-large','قرنفل أحمر - بوكيه كبير','flowers',700,null,null,48),
('carnation-white-large','قرنفل أبيض - بوكيه كبير','flowers',700,null,null,49),
('carnation-pink-large','قرنفل وردي - بوكيه كبير','flowers',700,null,null,50),
('lily-red-single','زنبق أحمر - وردة فردية','flowers',50,null,null,51),
('lily-white-single','زنبق أبيض - وردة فردية','flowers',50,null,null,52),
('lily-pink-single','زنبق وردي - وردة فردية','flowers',50,null,null,53),
('lily-red-small','زنبق أحمر - بوكيه صغير','flowers',400,null,null,54),
('lily-white-small','زنبق أبيض - بوكيه صغير','flowers',400,null,null,55),
('lily-pink-small','زنبق وردي - بوكيه صغير','flowers',400,null,null,56),
('lily-red-large','زنبق أحمر - بوكيه كبير','flowers',700,null,null,57),
('lily-white-large','زنبق أبيض - بوكيه كبير','flowers',700,null,null,58),
('lily-pink-large','زنبق وردي - بوكيه كبير','flowers',700,null,null,59),
('lavender-None-single','لافندر - وردة فردية','flowers',50,null,null,60),
('lavender-None-small','لافندر - بوكيه صغير','flowers',400,null,null,61),
('lavender-None-large','لافندر - بوكيه كبير','flowers',700,null,null,62),
('gifts-1','دمي','gifts',null,180,2000,63),
('gifts-2','عرايس','gifts',null,180,2000,64),
('gifts-3','دباديب','gifts',null,180,2000,65),
('gifts-4','عطور حريمي','gifts',null,500,950,66),
('gifts-5','عطور رجالي','gifts',null,700,2300,67),
('gifts-6','سلاسل','gifts',null,60,400,68),
('gifts-7','أساور','gifts',null,50,300,69),
('gifts-8','خواتم','gifts',null,40,250,70),
('gifts-9','شموع معطرة','gifts',null,90,650,71),
('gifts-10','مجات','gifts',null,130,550,72),
('gifts-11','تابلوهات و اطارات','gifts',null,200,900,73),
('gifts-12','شوكولاته فاخرة','gifts',null,360,4590,74),
('gift-boxes-1','البوكسات','gift-boxes',null,700,3000,75),
('cakes-1','التورت','cakes',null,400,2280,76)
on conflict (slug) do nothing;

-- Petal Kiss: delivery fees by governorate (shipping first-kilo rate + 10 EGP). Run after migration 2.
-- North Sinai (شمال سيناء) is not in the shipping table: fee stays empty (confirmed by phone).
update public.delivery_fees set fee = 104 where governorate in ('الغربية');
update public.delivery_fees set fee = 116 where governorate in ('الجيزة', 'القاهرة', 'الإسكندرية');
update public.delivery_fees set fee = 129 where governorate in ('الشرقية', 'الإسماعيلية', 'كفر الشيخ', 'القليوبية', 'السويس', 'البحيرة', 'الدقهلية', 'دمياط', 'بورسعيد', 'المنوفية');
update public.delivery_fees set fee = 147 where governorate in ('بني سويف', 'سوهاج', 'الأقصر', 'المنيا', 'أسيوط', 'الفيوم', 'قنا', 'البحر الأحمر', 'أسوان');
update public.delivery_fees set fee = 235 where governorate in ('جنوب سيناء', 'مطروح', 'الوادي الجديد');

update public.payment_methods set enabled = true where key in ('instapay','wallet');
notify pgrst, 'reload schema';
