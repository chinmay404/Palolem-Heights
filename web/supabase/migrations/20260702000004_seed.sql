-- Palolem Heights · 004 seed data
--
-- ⚠️ PLACEHOLDER prices and unit counts — set the real numbers in /admin or
-- Supabase Studio after setup. See docs/07-decisions-and-assumptions.md.

insert into public.room_types
  (slug, name, tagline, description, base_price_inr, max_guests, total_units, size_label, features, images, sort_order)
values
  (
    'premium-room',
    'Premium Room',
    'Everything you need, nothing you don''t.',
    'A calm, complete suite with its own kitchenette, dining corner and a proper wardrobe — built for stays that stretch from a weekend to a season.',
    4500, -- ⚠️ placeholder ₹/night
    2,
    6,    -- ⚠️ placeholder unit count
    '26 m²',
    '["Air conditioning","Kitchenette with utensils","Fridge & dining area","Smart TV","Fast Wi-Fi","Ensuite bathroom & hot shower","Wardrobe & sofa","Continental breakfast"]'::jsonb,
    '["/images/room-premium-1.jpg","/images/room-premium-2.jpg","/images/room-premium-3.jpg","/images/room-premium-4.jpg","/images/room-premium-5.jpg","/images/room-premium-6.jpg"]'::jsonb,
    1
  ),
  (
    'premium-balcony-room',
    'Premium Room with Balcony',
    'Mornings above the palm line.',
    'The same complete suite, opened to the outside: a private balcony facing the green hills of Canacona — coffee at sunrise, sea air all day.',
    6500, -- ⚠️ placeholder ₹/night
    2,
    4,    -- ⚠️ placeholder unit count
    '30 m²',
    '["Private balcony","Hillside view","Air conditioning","Kitchenette with utensils","Fridge & dining area","Smart TV","Fast Wi-Fi","Ensuite bathroom & hot shower","Wardrobe & sofa","Continental breakfast"]'::jsonb,
    '["/images/room-balcony-4.jpg","/images/room-balcony-3.jpg","/images/room-balcony-2.jpg","/images/room-balcony-5.jpg","/images/room-balcony-1.jpg","/images/room-balcony-6.jpg","/images/room-balcony-7.jpg"]'::jsonb,
    2
  );
