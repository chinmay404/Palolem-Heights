# Content Inventory (salvaged from the old site)

Everything usable extracted from the HTTrack mirror in `Palolem heights old/`. The old copy is kept here for reference, but the new site **rewrites it** per the voice rules in [01-brand-and-design-system.md](01-brand-and-design-system.md).

## Hard facts (must stay accurate)

| Fact | Value |
|---|---|
| Name | Palolem Heights |
| Address | Plot no 110/5, Nagarcem char Rasta, near Dhillan Hospital, Palolem, Canacona, Goa 403702 |
| Phone (primary, WhatsApp) | +91 73877 61163 → `wa.me/917387761163` |
| Phone (secondary) | +91 83900 16311 |
| Email | **info@palolemheights.com** (old contact page showed `contact@info.com` — that was a placeholder bug; do not reuse) |
| Check-in | 12:00 – 23:00 (advance notice of arrival time requested) |
| Check-out | by 11:00 |
| OTA listings | booking.com `/hotel/in/palolem-heights-canacona-goa.html` · makemytrip `/hotels/palolem_heights-details-goa.html` |

### Distances (from old site copy)
Palolem Beach < 1 km · Colomb Beach 1.8 km · Patnem Beach 2.1 km · Cabo de Rama Fort 22 km · Netravali Wildlife Sanctuary 31 km · Margao Railway Station 34 km · Mother of God Church 43 km

## Room types

| | Premium Room | Premium Room with Balcony |
|---|---|---|
| Old slug | `premium-rooms` | `ultra-premium-rooms` |
| New slug | `premium-room` | `premium-balcony-room` |
| Features | WiFi, TV, AC, ensuite bathroom + shower, kitchenette + utensils, fridge, dining area, closet, sofa, breakfast | Same + private balcony + view |
| Price | **not published anywhere on old site** — placeholder in seed data | same |

## Amenities (old site's three pillars)
1. **Kitchenette** in every room — basic cooking, quick meals
2. **Exclusive swimming pool** — private, bookable, indoor (stone-clad — see photo)
3. **Well-equipped living space** — fridge, dining area, TV, closet, sofa

Plus from the amenities icon strip: WiFi, AC, TV, parking, music/audio, continental breakfast.

## Image assets (old path → new use)

Source: `Palolem heights old/palolemheights.com/wp-content/uploads/`. Curated copies live in `web/public/images/`.

| Old file | New name | Use | Quality note |
|---|---|---|---|
| `2024/02/palolem-beach.jpg` | `palolem-beach-aerial.jpg` | **Hero** — drone shot of Palolem crescent | Excellent, hero-grade |
| `2024/02/Palolem_Heights_surroundings.jpg` | `surroundings-hills.jpg` | Location section | Good — misty hills + palms |
| `2024/02/agonda-beach-south-goa.jpg` | `agonda-beach.jpg` | Experiences | Good |
| `2024/02/agonda-beach.jpg` | `agonda-beach-2.jpg` | Experiences alt | OK |
| `2024/02/Premium_Rooms_Dhaathri_Palolem_Heights-11.jpg` | `room-premium-1.jpg` | Premium room lead | Decent — wide room view |
| `2024/02/Premium_Rooms_Palolem_Heights-2.jpg` / `-6.jpg` | `room-premium-2/3.jpg` | Premium gallery | Decent |
| `2024/02/Premium_Rooms_Dhaathri_Palolem_Heights-9.jpg` | `room-premium-4.jpg` | Premium gallery | Decent |
| `2024/02/Ultra_Premium_Rooms_Palolem_Heights15.jpg` etc. (`24`, `28`, `Dhaathri-6`, `Dhaathri-12`) | `room-balcony-1…5.jpg` | Balcony room gallery | Decent |
| `2024/02/palolem-heights-inside-11.jpg`, `palolem-heights-inside-1-1.jpg` | `interior-1/2.jpg` | Gallery | Sitting-area shots, pink wall — crop tight |
| `2024/02/Palolem_Heights_swimming_pool.jpg` | `pool.jpg` | Amenities | Small file (65KB) — use at card size only |
| `2024/03/Palolem-Heights-Icon.png` | `logo-icon.png` | Favicon/brand mark source | |
| `2024/03/Palolem-Heights.png` | `logo.png` | Reference for wordmark | New site uses a typeset wordmark instead |

**Photo gaps worth filling later** (owner action): exterior/facade shot, balcony view outward, pool in daylight with good lighting, breakfast spread, bathroom. Current pool + interior shots are the weakest assets.

## Old copy retained verbatim (for reference)

> "Welcome to Palolem Heights, your exquisite retreat nestled in the heart of Canacona! Just 34 km from the Margao Railway Station and 22 km from the historic Cabo De Rama Fort…"
> "Immerse yourself in the serenity of the surroundings, as we are conveniently situated within a kilometer of the breathtaking Palolem Beach, 1.8 km from the tranquil Colomb Beach, and a mere 2.1 km from the pristine Patnem Beach…"
> Rooms: "…fully-equipped living space, complete with a refrigerator, inclusive dining area, television, closet, and cozy sofa…" · Balcony rooms add "…the luxury of your own private balcony, offering a serene retreat where you can unwind and enjoy breathtaking views at your leisure."
> Breakfast: "Start your day on a delightful note with our delectable continental breakfast, served to perfection by our attentive and friendly staff."

Policy text for `/terms` and `/privacy` is adapted from the old pages: direct bookings handled by the hotel; third-party bookings governed by the OTA's terms; no-show without notice may be cancelled; damage may incur charges.

## Added 2026-09-05 (pulled from the live site's uploads)

| Live file | New name | Use |
|---|---|---|
| `2024/10/DSC_4797-scaled.jpg` | `room-premium-5.jpg` | Premium gallery lead on /the-house (DSLR, best room shot) |
| `2024/02/Premium_Rooms_Palolem_Heights-10.jpg` | `room-premium-6.jpg` | Premium gallery |
| `2024/10/DSC_4862-1-scaled.jpg` | `room-balcony-6.jpg` | Balcony gallery / breakfast chapter |
| `2024/02/Ultra_Premium_Rooms_Palolem_Heights26.jpg` | `room-balcony-7.jpg` | Balcony gallery |
| `2024/02/WhatsApp-Image-2024-02-02…jpeg` | `pool-wide.jpg` | Pool at full width (watermark cropped); replaces the 570px `pool.jpg` in hero positions |
| — | `og-default.jpg` | 1200×630 share image cut from the aerial |

Every image in `public/images/` is now placed on at least one page (gallery covers the rest).
