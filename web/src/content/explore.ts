// Nearby places, written for a guest planning from a phone at night.
// Distances are road/walking distances from the house (Nagarcem, Palolem)
// and are rounded — verify against Google Maps before quoting to a guest.
// Every entry becomes a page at /explore/[slug] and a row in the sitemap.

export type Place = {
  slug: string;
  name: string;
  kind: "beach" | "nature" | "heritage" | "village" | "water";
  /** short distance label, e.g. "1 km" or "20 min by boat" */
  distance: string;
  /** numeric km for sorting and structured data (approximate) */
  km: number;
  /** how a guest actually gets there */
  travel: string;
  /** one line for cards and meta descriptions */
  summary: string;
  /** long-form editorial, 2–4 paragraphs */
  story: string[];
  /** practical facts, rendered as spec rows */
  facts: { term: string; detail: string }[];
  /** when it's best */
  bestTime: string;
  /** which photo to show; falls back to the hills */
  image: string;
  imageAlt: string;
  /** schema.org type for structured data */
  schemaType: "Beach" | "TouristAttraction" | "LandmarksOrHistoricalBuildings" | "Park";
  /** approx coordinates for the map link */
  geo?: { lat: number; lng: number };
};

export const places: Place[] = [
  {
    slug: "palolem-beach",
    name: "Palolem Beach",
    kind: "beach",
    distance: "1 km",
    km: 1,
    travel: "12 minutes on foot, downhill all the way; ₹100 by auto-rickshaw",
    summary:
      "The crescent everyone comes to South Goa for — a kilometre and a half of calm, swimmable bay lined with palms and beach huts.",
    story: [
      "Palolem is the beach you have seen in the photographs: a sheltered crescent between two headlands, water that stays calm enough for children and kayaks, and a fringe of coconut palms with restaurants tucked underneath. Because it curves, the whole bay is visible from any point on it, which is why sunsets here feel like a shared event.",
      "Mornings belong to fishermen and joggers. By ten the kayak stands open and the dolphin boats start touting; by four the light goes gold and the shacks put tables on the sand. If you want the beach nearly to yourself, walk to the northern end past the last huts, where a shallow channel leads to a tidal island at low water.",
      "From the house it is a gentle downhill walk past the church and the market lane. Coming back up in the afternoon heat is the one part guests grumble about — an auto-rickshaw from the beach road solves it for roughly a hundred rupees.",
    ],
    facts: [
      { term: "Swimming", detail: "Calm, gently shelving — good for all abilities Oct–May" },
      { term: "Eating", detail: "Beach shacks Oct–Apr; Goan fish thali, wood-fired pizza, fresh juice" },
      { term: "Kayaks & boats", detail: "Rent on the sand; dolphin trips run early morning" },
      { term: "Sunset", detail: "Facing west across the bay — every evening" },
    ],
    bestTime: "Early morning for empty sand; an hour before sunset for the light.",
    image: "/images/palolem-beach-aerial.jpg",
    imageAlt: "Palolem Beach from above — a crescent of sand, palms and calm sea",
    schemaType: "Beach",
    geo: { lat: 15.0098, lng: 74.0231 },
  },
  {
    slug: "colomb-bay",
    name: "Colomb Bay",
    kind: "beach",
    distance: "1.8 km",
    km: 1.8,
    travel: "A 25-minute walk over the southern headland from Palolem, or 5 minutes by scooter",
    summary:
      "The cove most visitors miss — rock pools, a handful of quiet cafés and the best golden-hour light on this stretch of coast.",
    story: [
      "Between Palolem and Patnem the coast breaks into a small rocky bay. There is barely any sand at high tide, which is exactly why Colomb stays quiet: no sunbeds, no boats, just a few guesthouses and cafés on the rocks and the sound of water moving through the tide pools.",
      "Come for a long breakfast or an early dinner, then walk the rocks at low tide. The path continues south to Patnem in another ten minutes, so it makes a natural halfway stop on the three-beach walk.",
    ],
    facts: [
      { term: "Swimming", detail: "Rocky — better for wading and tide pools than laps" },
      { term: "Eating", detail: "Two or three small cafés on the rocks, seasonal" },
      { term: "Walk", detail: "Part of the Palolem → Colomb → Patnem coastal path" },
    ],
    bestTime: "Low tide for the rock pools; the hour before sunset for photographs.",
    image: "/images/surroundings-hills.jpg",
    imageAlt: "Green hills and palms above the coast of Canacona",
    schemaType: "Beach",
    geo: { lat: 15.0005, lng: 74.0276 },
  },
  {
    slug: "patnem-beach",
    name: "Patnem Beach",
    kind: "beach",
    distance: "2.1 km",
    km: 2.1,
    travel: "10 minutes by scooter or auto; 35 minutes on foot via Colomb",
    summary:
      "Palolem's calmer sister: wider sand, fewer boats, yoga shalas at each end and a slower afternoon rhythm.",
    story: [
      "Patnem is what Palolem was fifteen years ago. The bay is a little more open, so there is a modest swell on some days, and the restaurants sit further back, which leaves the sand feeling wider. It attracts people who stay a month rather than a weekend — yoga in the mornings, a book in the afternoon, an early dinner.",
      "It is close enough to walk to for a change of scene and far enough that you feel you have been somewhere. Most guests end up with a favourite shack here by the third day.",
    ],
    facts: [
      { term: "Swimming", detail: "Good; watch the flags when the sea is up" },
      { term: "Yoga", detail: "Drop-in classes at several shalas Nov–Mar" },
      { term: "Eating", detail: "Quieter shacks, a few excellent kitchens" },
    ],
    bestTime: "Afternoons — it is the beach for a long, slow one.",
    image: "/images/agonda-beach-2.jpg",
    imageAlt: "Wide sand and gentle surf on a South Goa beach",
    schemaType: "Beach",
    geo: { lat: 14.9944, lng: 74.0276 },
  },
  {
    slug: "butterfly-beach",
    name: "Butterfly Beach",
    kind: "beach",
    distance: "20 min by boat",
    km: 4,
    travel: "By boat from Palolem (ask a boatman at the north end), or a rough 45-minute forest hike",
    summary:
      "A tiny, tucked-away cove north of Palolem reached by boat — the classic half-day escape, with dolphins often seen on the way.",
    story: [
      "Butterfly Beach is a small, steep-sided cove hidden behind the headland north of Palolem. There is no road; you go by boat, which is half the pleasure — the boatmen loop out past the rocks where dolphins feed and drop you on the sand for an hour or two.",
      "There is nothing there — no shack, no shade to speak of at midday — so take water and go early or late. The hike in through the forest is possible but steep and easy to lose; the boat is the sensible choice.",
    ],
    facts: [
      { term: "Getting there", detail: "Shared or private boat from Palolem, roughly an hour's round trip" },
      { term: "Facilities", detail: "None — carry water and take your rubbish back" },
      { term: "Dolphins", detail: "Often seen off the headland, especially early" },
    ],
    bestTime: "Morning, before the sun is overhead and the day boats arrive.",
    image: "/images/palolem-beach-aerial.jpg",
    imageAlt: "The headlands and calm sea north of Palolem Beach",
    schemaType: "Beach",
    geo: { lat: 15.0275, lng: 74.0079 },
  },
  {
    slug: "agonda-beach",
    name: "Agonda Beach",
    kind: "beach",
    distance: "8 km",
    km: 8,
    travel: "20 minutes by scooter or taxi along the coast road",
    summary:
      "A long, wide, nearly empty beach twenty minutes north — a protected turtle-nesting site with a village that goes to bed early.",
    story: [
      "Agonda is a three-kilometre stretch of sand with the fewest buildings per metre of any beach on this coast. It is a designated Olive Ridley turtle nesting site, which keeps the lights low and the crowds away. The surf is stronger than Palolem's, so it is a beach for walking, reading and long lunches more than for swimming.",
      "The road there is one of the prettiest short rides in Goa: over the headland, past the fishing hamlets and down through the palms. Go for a late lunch, stay for the sunset, be back on the hill for dinner.",
    ],
    facts: [
      { term: "Swimming", detail: "Stronger surf — swim near the lifeguard flags" },
      { term: "Turtles", detail: "Nesting Nov–Mar; the hatchery is at the southern end" },
      { term: "Eating", detail: "Relaxed beach restaurants, good coffee" },
    ],
    bestTime: "Late afternoon into sunset.",
    image: "/images/agonda-beach.jpg",
    imageAlt: "An empty stretch of golden sand and surf at Agonda, South Goa",
    schemaType: "Beach",
    geo: { lat: 15.0447, lng: 73.9855 },
  },
  {
    slug: "galgibaga-turtle-beach",
    name: "Galgibaga & Talpona",
    kind: "beach",
    distance: "10 km",
    km: 10,
    travel: "25 minutes by scooter or taxi south, past Chaudi and over the Talpona river",
    summary:
      "Two of Goa's emptiest beaches, separated by a river mouth — pine-backed sand, turtle nests, and often nobody else at all.",
    story: [
      "South of Canacona the coast opens into two long beaches, Talpona and Galgibaga, divided by a river. Galgibaga is a protected turtle-nesting beach backed by casuarina pines, and the Forest Department keeps development to almost nothing. On a weekday morning you can walk its length and meet only fishermen.",
      "There is one or two seasonal shacks and a lot of silence. It is the beach to bring a picnic to when you want to remember what the coast looked like before anyone arrived.",
    ],
    facts: [
      { term: "Swimming", detail: "Open sea — calm mornings, respect the currents near the river mouth" },
      { term: "Turtles", detail: "Olive Ridley nesting season Nov–Mar; keep lights off after dark" },
      { term: "Facilities", detail: "Minimal — one or two shacks in season" },
    ],
    bestTime: "Weekday mornings.",
    image: "/images/agonda-beach-2.jpg",
    imageAlt: "Empty sand and soft surf at a protected South Goa beach",
    schemaType: "Beach",
    geo: { lat: 14.9598, lng: 74.0555 },
  },
  {
    slug: "cabo-de-rama-fort",
    name: "Cabo de Rama Fort",
    kind: "heritage",
    distance: "22 km",
    km: 22,
    travel: "45 minutes by taxi or scooter north along the coast road",
    summary:
      "A ruined Portuguese fort on a cliff above the Arabian Sea — the best sunset viewpoint in South Goa.",
    story: [
      "The fort at Cabo de Rama is older than the Portuguese — Hindu rulers held the cape long before it was rebuilt with bastions and a small church in the 18th century. Today it is a set of ramparts on a headland, a whitewashed chapel, and a view along the coast that stretches to Palolem on a clear day.",
      "Below the fort a steep path leads to a small, usually empty beach. Most guests pair the fort with lunch in Agonda on the way back — the two are on the same road.",
    ],
    facts: [
      { term: "Opening", detail: "Daylight hours; free entry" },
      { term: "Take", detail: "Water, a hat — there is little shade on the ramparts" },
      { term: "Combine with", detail: "Agonda Beach on the way home" },
    ],
    bestTime: "Late afternoon, staying for sunset from the western wall.",
    image: "/images/surroundings-hills.jpg",
    imageAlt: "Mist over the green hills of Canacona above the coast",
    schemaType: "LandmarksOrHistoricalBuildings",
    geo: { lat: 15.0897, lng: 73.9243 },
  },
  {
    slug: "cotigao-wildlife-sanctuary",
    name: "Cotigao Wildlife Sanctuary",
    kind: "nature",
    distance: "12 km",
    km: 12,
    travel: "25 minutes by scooter or taxi inland along the highway towards Karnataka",
    summary:
      "Eighty-odd square kilometres of forest with a treetop watchtower, marked trails and a slow, birdsong kind of morning.",
    story: [
      "Cotigao is the forest that begins where the coconut groves end. It is not a safari park — you will not see tigers — but you will see hornbills, giant squirrels, and, if you climb the watchtower at dawn, the forest waking up. A few marked trails lead from the interpretation centre; the longest takes a couple of hours.",
      "Go early, before the heat, and take the scooter or a taxi — the sanctuary is on the main road, so it is an easy half day that pairs well with a lunch stop in Chaudi market on the way back.",
    ],
    facts: [
      { term: "Opening", detail: "Usually 7am–5.30pm; small entry fee, camera fee extra" },
      { term: "Trails", detail: "Marked, 2–6 km; the watchtower is the highlight" },
      { term: "Wildlife", detail: "Hornbills, Malabar giant squirrel, gaur, sambar — luck and silence required" },
    ],
    bestTime: "As early as you can manage; November to February.",
    image: "/images/surroundings-hills.jpg",
    imageAlt: "Forested hills of Canacona in morning mist",
    schemaType: "Park",
    geo: { lat: 14.9829, lng: 74.1836 },
  },
  {
    slug: "netravali-waterfalls",
    name: "Netravali Sanctuary & Waterfalls",
    kind: "water",
    distance: "31 km",
    km: 31,
    travel: "About an hour by taxi inland; ask us to arrange a driver for the day",
    summary:
      "Rainforest, spice farms and two waterfalls — Savari and Mainapi — that you can swim beneath before lunch.",
    story: [
      "Inland from the coast the Western Ghats rise fast, and Netravali is where the road ends and the forest begins. There are two waterfalls worth the walk: Savari, a short hike from the road with a pool you can swim in, and Mainapi, further in and quieter. The famous 'bubble lake' at the Gopinath temple — where gas rises through the water when you clap — is on the same road.",
      "It is a full-day outing. We suggest a driver rather than a scooter for the distance and the ghat roads, and a stop at a spice plantation for lunch on the way home.",
    ],
    facts: [
      { term: "Season", detail: "Falls are fullest Oct–Jan after the monsoon" },
      { term: "Take", detail: "Swimwear, walking shoes, cash for the guide" },
      { term: "Day trip", detail: "Leave by 8am; back for a late lunch or dinner" },
    ],
    bestTime: "October to January, right after the rains.",
    image: "/images/surroundings-hills.jpg",
    imageAlt: "Rainforest hills of the Western Ghats behind Canacona",
    schemaType: "Park",
    geo: { lat: 15.0733, lng: 74.2296 },
  },
  {
    slug: "chaudi-market",
    name: "Chaudi Market",
    kind: "village",
    distance: "2 km",
    km: 2,
    travel: "5 minutes by scooter or auto; a 20-minute walk",
    summary:
      "Canacona's town centre and its everyday market — fish, vegetables, spices and the best place to stock the kitchenette.",
    story: [
      "Chaudi is where Canacona does its shopping. There is a covered fish and vegetable market, a row of grocers, pharmacies, a bank and the sort of small restaurants where the thali is whatever was cooked that morning. Nobody is selling to tourists here, which is precisely its charm.",
      "With a kitchenette in your suite, Chaudi becomes part of the routine: mangoes and cashews in season, fresh bread from the poder in the morning, prawns for dinner. The fish market is busiest around eight.",
    ],
    facts: [
      { term: "Market", detail: "Daily, mornings best; fish arrives early" },
      { term: "Useful", detail: "ATMs, pharmacy, SIM cards, the bus stand for Margao" },
      { term: "For the kitchenette", detail: "Fruit, eggs, bread, spices, rice, cold drinks" },
    ],
    bestTime: "Between eight and ten in the morning.",
    image: "/images/facade.jpg",
    imageAlt: "The Palolem Heights house among the trees of Nagarcem",
    schemaType: "TouristAttraction",
    geo: { lat: 14.9982, lng: 74.0464 },
  },
];

export const placesBySlug = Object.fromEntries(places.map((p) => [p.slug, p]));

export const kindLabel: Record<Place["kind"], string> = {
  beach: "Beach",
  nature: "Forest & wildlife",
  heritage: "Heritage",
  village: "Village life",
  water: "Waterfalls",
};
