// How guests actually reach the house. Times are typical daytime journeys
// and are approximate — Goan roads and trains both have their own clocks.

export type Route = {
  slug: string;
  mode: "air" | "rail" | "road";
  from: string;
  code?: string;
  distance: string;
  time: string;
  how: string;
  tip: string;
};

export const routes: Route[] = [
  {
    slug: "dabolim",
    mode: "air",
    from: "Dabolim Airport",
    code: "GOI",
    distance: "67 km",
    time: "about 1 h 45 min by taxi",
    how: "Take the NH66 south through Margao and Cuncolim, then the coast road down to Canacona. Prepaid taxis are at the terminal exit; we can also send a driver to meet you with your name.",
    tip: "The closer airport for most international connections via Mumbai, Delhi and the Gulf.",
  },
  {
    slug: "mopa",
    mode: "air",
    from: "Manohar International Airport, Mopa",
    code: "GOX",
    distance: "100 km",
    time: "about 2 h 30 min by taxi",
    how: "Mopa sits at Goa's northern tip; the drive crosses the whole state on the NH66. Book the pickup in advance so nobody is haggling after a long flight.",
    tip: "Newer, larger, and often cheaper to fly into — but allow the extra hour.",
  },
  {
    slug: "canacona-station",
    mode: "rail",
    from: "Canacona Railway Station",
    distance: "3 km",
    time: "about 10 minutes",
    how: "Konkan Railway trains from Mumbai, Mangalore, Kochi and Thiruvananthapuram stop here. Autos and taxis wait outside; tell them Nagarcem char rasta, near Dhillan Hospital.",
    tip: "The Netravati and Matsyagandha expresses are the classic overnight options from Mumbai.",
  },
  {
    slug: "margao-station",
    mode: "rail",
    from: "Madgaon (Margao) Junction",
    distance: "34 km",
    time: "about 50 minutes by taxi",
    how: "Goa's main junction with the most connections, including the Vasco–Delhi and Bengaluru trains. Prepaid taxis at the station; the road south is straightforward.",
    tip: "If Canacona is not on your train's schedule, this is the stop.",
  },
  {
    slug: "by-road",
    mode: "road",
    from: "Driving or by bus",
    distance: "Panjim 70 km · Margao 34 km",
    time: "2 h from Panjim · 50 min from Margao",
    how: "From the north, follow the NH66 to Chaudi and turn for Palolem; the house is on the Nagarcem char rasta, opposite the lane to Dhillan Hospital. Buses from Margao run to Chaudi every half hour, then an auto for the last two kilometres.",
    tip: "Free parking on site if you are driving; the lane is fine for a car.",
  },
];

export const arrivalNotes = [
  {
    title: "Tell us your arrival time",
    body: "Check-in runs from noon until 11pm. If your flight lands late or your train arrives at dawn, message us — we will have the room ready or hold your bags.",
  },
  {
    title: "Pickups",
    body: "We arrange airport and station pickups with a driver we trust, at a fixed price agreed in advance. Ask on WhatsApp with your flight or train number.",
  },
  {
    title: "The last hundred metres",
    body: "Search 'Palolem Heights' in Google Maps — the pin is correct. Landmarks: the Nagarcem crossroads, the lane to Dhillan Hospital, and a white four-storey house with balconies.",
  },
];
