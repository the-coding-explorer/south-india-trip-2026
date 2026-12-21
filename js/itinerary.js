/* =========================================================================
   SOUTH INDIA FAMILY TRIP · 23–29 December 2026
   Madurai → Rameswaram → Kanyakumari → Poovar
   -------------------------------------------------------------------------
   THIS IS THE ONE CONTENT FILE TO EDIT.
   Everything on the page (except the photo credits in js/photos.js) is
   rendered from the TRIP object below.

   The plan follows the day-wise itinerary shared on 21 December 2026.
   Handy edits:
   • Add a blog link to a place → find its `blogs: []` list in `reading`
     and add an entry like { title: "…", source: "Blog name", url: "https://…" }
   • Flight details → Day 7 already has the 11:55 am departure from Trivandrum
     (TRV) from the itinerary; add the airline / flight number to the last
     timeline item and adjust the morning times if the flight changes.
   • Swap a photo → see the comments at the top of js/photos.js
   • Change a hotel → edit `hotel` on that day AND the matching route stop
   ========================================================================= */

window.TRIP = {

  /* ── Dates & countdown ─────────────────────────────────────────────── */
  meta: {
    startISO: "2026-12-23T00:00:00+05:30",   // trip starts (IST) — drives the countdown
    endISO:   "2026-12-30T00:00:00+05:30",   // used only for the "during trip" display
    startLabel: "23 December 2026",
  },

  /* ── Hero ──────────────────────────────────────────────────────────── */
  hero: {
    photo: "hero",                 // key in js/photos.js
    alt: "Sunrise over the sea at Kanyakumari",
    lead: "Seven days, one road south: Madurai’s gopurams and a palace, the longest temple corridor in the world, a drive across the Pamban channel, sunrise and sunset at the tip of India — then Kerala’s backwaters to slow down.",
    stops: [
      { name: "Madurai",     sub: "23–24 Dec" },
      { name: "Rameswaram",  sub: "24–26 Dec" },
      { name: "Kanyakumari", sub: "26–27 Dec" },
      { name: "Poovar",      sub: "27–29 Dec" },
    ],
  },

  /* ── The route at a glance ─────────────────────────────────────────── */
  route: {
    stops: [
      {
        name: "Madurai",
        native: "மதுரை",
        nights: "1 night · 23–24 Dec",
        tone: "1",
        desc: "Land in the temple city at 19:45, sleep under the shadow of the gopurams, and give the next morning to Meenakshi Amman Temple, the Gandhi Memorial Museum and Thirumalai Nayakkar Palace before the road calls.",
        stay: "Regency Madurai by GRT Hotels",
      },
      {
        name: "Rameswaram",
        native: "ராமேஸ்வரம்",
        nights: "2 nights · 24–26 Dec",
        tone: "2",
        desc: "Cross the Pamban channel to the island where Rama is said to have prayed. Two days for the great corridor and Agni Theertham, the five-faced Hanuman Temple, the House of Kalam and the two bridges that carry road and rail across the sea.",
        stay: "The Residency Towers Rameswaram",
      },
      {
        name: "Kanyakumari",
        native: "கன்னியாகுமரி",
        nights: "1 night · 26–27 Dec",
        tone: "3",
        desc: "South to the last town on the mainland, where three seas meet and the sun rises and sets over the same horizon. One evening for the Devi temple and the shore, and a boat ride across to the Rock Memorial and the Thiruvalluvar Statue — late afternoon if we’re early, or first thing next morning.",
        stay: "Amaari Resort, Kanyakumari",
      },
      {
        name: "Poovar",
        native: "பூவார்",
        nights: "2 nights · 27–29 Dec",
        tone: "4",
        desc: "Up the Kerala coast to a quiet estuary village of mangroves and backwaters — an afternoon at leisure, a morning at Poovar Beach and a day in Trivandrum for the Padmanabhaswamy Temple, Kuthira Malika and the city’s old fort quarter.",
        stay: "Estuary Sarovar Premiere, Poovar Island",
      },
    ],
    legs: [
      {
        chips: ["Thu 24 Dec", "≈ 190 km", "≈ 3½ hr"],
        text: "Leave after the morning in Madurai and lunch, about 190 km and 3½ hours. Stretch your legs at the Dr A.P.J. Abdul Kalam Memorial on the road into town, then cross the Pamban channel onto the island.",
      },
      {
        chips: ["Sat 26 Dec", "≈ 330 km", "≈ 6½ hr"],
        text: "A long, straight run south past Ramanathapuram and the southern plains. Leave at 8:00 am after an early breakfast, plan a relaxed lunch stop, and you’ll be in Kanyakumari by mid-afternoon for check-in, the Devi temple and sunset.",
      },
      {
        chips: ["Sun 27 Dec", "≈ 68 km", "≈ 2 hr"],
        text: "After breakfast and check-out, an easy drive north into Kerala: about 68 km and 2 hours to Poovar. Check in at the estuary resort and the rest of the day is yours — the backwaters, the pool and a boat ride if you fancy one.",
      },
    ],
  },

  planNote: "Distances and drive times follow the day-wise itinerary (holiday traffic will be longer — especially on 26 December). Opening hours, ferry timings and prices marked “verify” were researched on 21 December 2026 and can change; re-check on the day with the hotel desk or official sources.",

  /* ── Day-by-day itinerary ──────────────────────────────────────────── */
  days: [
    /* ───────────────────────────── DAY 1 ───────────────────────────── */
    {
      id: "day-1",
      num: 1,
      tabDate: "Wed 23",
      dateLong: "Wednesday, 23 December 2026",
      kicker: ["Madurai", "Arrival · 7:45 pm"],
      title: "Landing in the temple city",
      stayline: "Night 1 · Regency Madurai by GRT Hotels",
      summary: "We land at Madurai airport at 19:45 and ease into the trip. Our local representative or driver meets us on arrival and transfers us to Regency Madurai by GRT Hotels — check in, freshen up, and keep the evening loose: a simple dinner and an early night before tomorrow’s sightseeing.",
      timeline: [
        {
          time: "7:45 pm",
          title: "Arrive at Madurai Airport & transfer to the hotel",
          desc: "Our local representative / driver meets us on arrival at Madurai Airport (19:45) and drives us to Regency Madurai by GRT Hotels on the southern edge of the city. Allow 25–40 minutes depending on evening traffic.",
          tag: { label: "Arrival", kind: "travel" },
        },
        {
          time: "Evening",
          title: "Check in, freshen up & relax",
          desc: "Settle into the hotel, unpack what you need for tomorrow and keep dinner light and close by — it’s been a travel day and the sightseeing starts after breakfast.",
          tag: { label: "Stay", kind: "stay" },
        },
        {
          time: "If time",
          title: "First look at Meenakshi Amman Temple from outside",
          desc: "If we’re checked in early and still have energy, drive into the old town for a short wander past the Potramarai Kulam (the Golden Lotus tank) and the flower stalls around the temple streets. The temple is open in the evening but we’re seeing it properly tomorrow morning — the floodlit gopurams are the best reason to come after dark. Confirm closing time with the hotel desk.",
          tag: { label: "If time", kind: "optional" },
        },
      ],
      hotel: {
        name: "Regency Madurai by GRT Hotels",
        note: "One night on arrival — a comfortable base before the morning sightseeing and the afternoon drive east to Rameswaram.",
        map: "https://www.google.com/maps/search/?api=1&query=Regency+Madurai+by+GRT+Hotels",
      },
      food: [
        { name: "Hotel restaurant", note: "Easiest after a travel day — keep it simple and early." },
        { name: "Filter coffee & a bun parotta nearby", note: "If everyone still has energy and the bakeries are open." },
      ],
      tip: "Lay out traditional clothes tonight — dhoti/veshti or mundu for the men, saree or salwar with dupatta for the women — and comfortable slip-on footwear for the temple. Phones, cameras and leather stay at the hotel in the morning.",
    },

    /* ───────────────────────────── DAY 2 ───────────────────────────── */
    {
      id: "day-2",
      num: 2,
      tabDate: "Thu 24",
      dateLong: "Thursday, 24 December 2026",
      kicker: ["Madurai → Rameswaram", "Sightseeing · afternoon drive"],
      title: "Madurai’s temples & palace, then east to Rameswaram",
      stayline: "Night 2 · The Residency Towers Rameswaram",
      summary: "After breakfast we check out and give the morning to Madurai: Meenakshi Amman Temple, the Gandhi Memorial Museum and Thirumalai Nayakkar Palace, with a proper Madurai lunch before we leave. Then about 190 km and 3½ hours east, over the Pamban channel, to Rameswaram and The Residency Towers.",
      timeline: [
        {
          time: "8:00 am",
          title: "Breakfast at the hotel",
          desc: "A proper breakfast — and pack a day bag with water, caps, socks and anything you need for the temple. The main bags stay in the car after check-out.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "8:45 am",
          title: "Check out & leave for the temple",
          desc: "Settle the bill at Regency Madurai by GRT Hotels and load the car. The driver takes you into the old town — about 20–30 minutes at this hour.",
          tag: { label: "Check-out", kind: "tip" },
        },
        {
          time: "9:00 am",
          title: "Meenakshi Amman Temple",
          desc: "The day’s sightseeing starts here. Allow about 1½ hours for the Painted Corridor, the Thousand-Pillared Hall, the Golden Lotus tank and the shrines of Meenakshi and Sundareswarar. The morning is quieter and cooler than midday, and the temple generally closes for the afternoon around 12:30 pm before reopening at 4:00 pm — so this is our window. Phones, cameras and leather stay in the car.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "10:40 am",
          title: "Gandhi Memorial Museum",
          desc: "A short drive from the temple: the museum is housed in Rani Mangammal’s 17th-century palace and tells the story of India’s freedom movement. The blood-stained dhoti Mahatma Gandhi was wearing when he was assassinated is on display. Usually open about 10:00 am–1:00 pm and 2:00–5:30 pm, free entry — verify on the day. Allow 45–60 minutes.",
          tag: { label: "Museum", kind: "tip" },
        },
        {
          time: "11:45 am",
          title: "Thirumalai Nayakkar Palace",
          desc: "The 17th-century palace of King Thirumalai Nayak: a vast courtyard, stucco pillars about twelve metres high and a grand audience hall. It takes about 30–40 minutes; open roughly 9:00 am–5:00 pm with a small entry ticket (verify). The famous sound-and-light show is in the evening, when we’ll be on the road.",
          tag: { label: "Heritage", kind: "must" },
        },
        {
          time: "12:30 pm",
          title: "Lunch in Madurai",
          desc: "A proper Madurai lunch before the drive — Amma Mess for meals, parotta and fish curry, or Murugan Idli Shop for idlis and a final filter coffee. Finish with a jigarthanda if you pass a stall.",
          tag: { label: "Food", kind: "food" },
        },
        {
          time: "1:15 pm",
          title: "Drive Madurai → Rameswaram",
          desc: "About 190 km and 3½ hours east on the highway toward the coast. Keep water, snacks and caps within reach.",
          tag: { label: "≈ 3½ hr", kind: "travel" },
        },
        {
          time: "3:20 pm",
          title: "Tea & tender-coconut break",
          desc: "Twenty minutes out of the car — a cup of chai and a tender coconut by the road.",
          tag: { label: "Stretch", kind: "tip" },
        },
        {
          time: "4:15 pm",
          title: "Dr A.P.J. Abdul Kalam Memorial",
          desc: "On the Madurai road just before Rameswaram town. Free entry, about 30–45 minutes, no photography in the main halls. The memorial tells the story of India’s “Missile Man” and former President, who grew up in Rameswaram. It closes by early evening, so don’t linger over lunch (verify timings).",
          tag: { label: "En route", kind: "must" },
        },
        {
          time: "5:15 pm",
          title: "Cross the Pamban channel & check in at The Residency Towers Rameswaram",
          desc: "The road bridge runs beside the old rail bridge over the Pamban channel — keep a camera handy. Check in for two nights, freshen up, and the rest of the evening is free.",
          tag: { label: "Stay", kind: "stay" },
        },
        {
          time: "7:00 pm",
          title: "Evening at leisure & dinner",
          desc: "The itinerary leaves the evening open. If there’s energy, stroll down toward the temple and the east shore; otherwise stay put. Gujarat Bhavan or Ram Nivas for a pure-veg thali, or ask the hotel where they’d send you for fresh seafood.",
          tag: { label: "Food", kind: "food" },
        },
      ],
      hotel: {
        name: "The Residency Towers Rameswaram",
        note: "Two nights on Rameswaram island — the base for tomorrow’s full-day sightseeing.",
        map: "https://www.google.com/maps/search/?api=1&query=The+Residency+Towers+Rameswaram",
      },
      food: [
        { name: "Murugan Idli Shop, Madurai", note: "Soft idlis, ghee podi idli, pongal and proper filter coffee — a Madurai institution." },
        { name: "Amma Mess, Madurai", note: "Big Madurai-style meals — mutton chukka, fish curry and hot parottas." },
        { name: "Famous Jigarthanda, Madurai", note: "The city’s cold, creamy jigarthanda drink — grab a glass if you pass a stall." },
        { name: "Gujarat Bhavan / Ram Nivas, Rameswaram", note: "Pure-veg thalis and North Indian meals near the temple — easy after a long drive." },
      ],
      tip: "Traditional dress is expected at Meenakshi Amman and Ramanathaswamy (men: dhoti/veshti or mundu; women: saree or salwar with dupatta). Leave phones, cameras and leather in the car for the temple, carry socks for hot stone floors, and note that non-Hindus do not enter the inner sancta. The drive is about 3½ hours — keep water, snacks and caps in the car.",
    },

    /* ───────────────────────────── DAY 3 ───────────────────────────── */
    {
      id: "day-3",
      num: 3,
      tabDate: "Fri 25",
      dateLong: "Friday, 25 December 2026",
      kicker: ["Rameswaram", "Full-day sightseeing · 9 am start"],
      title: "Rameswaram, full day: corridor, shore & bridges",
      stayline: "Night 3 · The Residency Towers Rameswaram",
      summary: "The itinerary gives the whole day to Rameswaram, starting at 09:00 after breakfast: Ramanathaswamy Temple and Agni Theertham, the five-faced Hanuman Temple, Pamban Bridge and the House of Kalam. We build the day around the temple in the morning, a proper lunch, then the great rail and road crossings over the channel and the simple house where Dr Kalam grew up, with the late afternoon free to relax.",
      timeline: [
        {
          time: "6:15 am",
          title: "Optional: sunrise at Agni Theertham",
          desc: "If you’re awake, the sea right outside the temple’s east gate faces east — sunrise is around 6:20–6:25 am in late December. A quiet ten minutes on the shore before the town wakes.",
          tag: { label: "If time", kind: "optional" },
        },
        {
          time: "8:00 am",
          title: "Breakfast at the hotel",
          desc: "A proper breakfast before a 9:00 am start.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "9:00 am",
          title: "Ramanathaswamy Temple & the great corridor",
          desc: "One of the twelve Jyotirlingas and a Char Dham site. Walk the third corridor — 1,212 pillars and the longest temple corridor in the world — then join the queue for the sanctum. A guide is worth it; agree the fee first (recent rates were around ₹400–500). The temple generally opens in the morning until about 1:00 pm and again from mid-afternoon until around 9:00 pm (verify). Phones and cameras stay outside.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "10:45 am",
          title: "Agni Theertham & the east shore",
          desc: "The sea lies right outside the temple’s east gate. Pilgrims take a dip before darshan; for us a paddle and a few photos are enough. Hold on to slippers and phones in the surf, and don’t go deep — the currents are strong.",
          tag: { label: "Shore", kind: "tip" },
        },
        {
          time: "11:25 am",
          title: "Five-faced Hanuman Temple",
          desc: "A short drive from town: the Panchamukha Hanuman shrine, with its five-faced idol and a “floating stone” said to have come from the Ram Setu of legend. A quiet, unhurried visit of about half an hour.",
          tag: { label: "Temple", kind: "tip" },
        },
        {
          time: "12:20 pm",
          title: "Lunch near the temple",
          desc: "A local mess for fish curry and rice, or a pure-veg thali at Gujarat Bhavan / Ram Nivas. Ask the hotel desk which place is best today.",
          tag: { label: "Food", kind: "food" },
        },
        {
          time: "2:00 pm",
          title: "Pamban Bridge",
          desc: "About 10 km toward the mainland, where the road bridge and the old rail bridge run side by side across the Pamban channel. If you’re lucky, a train will cross the water while you watch. Give it 30–40 minutes on the shore, then head back into town.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "3:15 pm",
          title: "House of Kalam",
          desc: "Back in town on Mosque Street: the simple house where Dr A.P.J. Abdul Kalam grew up, now a small museum of his childhood and his years as a scientist and President. Check the day’s opening hours with the hotel or driver; allow 30–45 minutes. It’s then a short drive to the hotel.",
          tag: { label: "Heritage", kind: "tip" },
        },
        {
          time: "4:30 pm",
          title: "Back to the hotel & relax",
          desc: "Return to The Residency Towers and slow down — the plan builds in downtime here. Pool, nap or a long cup of tea before the evening.",
          tag: { label: "Stay", kind: "stay" },
        },
        {
          time: "6:00 pm",
          title: "Optional: evening stroll by the east shore",
          desc: "If there’s energy left, a last walk along Agni Theertham for the soft evening light. The coast faces east, so the sun sets behind the town rather than over the sea.",
          tag: { label: "If time", kind: "optional" },
        },
        {
          time: "7:30 pm",
          title: "Dinner",
          desc: "Keep it simple and close by — tomorrow is the long drive to Kanyakumari.",
          tag: { label: "Food", kind: "food" },
        },
      ],
      hotel: {
        name: "The Residency Towers Rameswaram",
        note: "Second night — no luggage to pack today. Come back after sightseeing for a rest before an easy evening.",
        map: "https://www.google.com/maps/search/?api=1&query=The+Residency+Towers+Rameswaram",
      },
      food: [
        { name: "Breakfast at the hotel", note: "A proper start before the 9:00 am temple visit." },
        { name: "Local mess fish curry", note: "Ask the hotel desk which mess near the temple is best today; Rameswaram is known for its fish." },
        { name: "Gujarat Bhavan / Ram Nivas", note: "Reliable pure-veg thalis near the temple for lunch or dinner." },
        { name: "Tender coconut on the Pamban road", note: "Cold, sweet and everywhere along the shore road." },
      ],
      tip: "Carry water, caps and sunscreen — midday is hot and there’s little shade at the shore and the bridge. The sea at Agni Theertham and around Rameswaram has strong currents: paddle only, never swim, and keep hold of slippers and phones in the surf. Wear temple clothes for Ramanathaswamy and carry socks for the hot stone corridors.",
    },

    /* ───────────────────────────── DAY 4 ───────────────────────────── */
    {
      id: "day-4",
      num: 4,
      tabDate: "Sat 26",
      dateLong: "Saturday, 26 December 2026",
      kicker: ["Rameswaram → Kanyakumari", "Drive day · Devi temple & sunset"],
      title: "Down the coast to the tip of India",
      stayline: "Night 4 · Amaari Resort, Kanyakumari",
      summary: "A long highway day from Rameswaram to Kanyakumari — about 330 km and 6½ hours with breaks. Leave at 08:00 after breakfast, arrive mid-afternoon and check in at Amaari Resort. If the weather and the day’s last boats allow, take the ferry to the Vivekananda Rock Memorial and Thiruvalluvar Statue this afternoon; then give the evening to the shore: the Kanyakumari Devi Temple, the sunset and the illuminated rocks seen from the tip of the mainland.",
      timeline: [
        {
          time: "6:15 am",
          title: "Optional: last sunrise on the east shore",
          desc: "Agni Theertham faces east — a quiet ten-minute walk for sunrise if you’re up (about 6:20 am).",
          tag: { label: "If time", kind: "optional" },
        },
        {
          time: "7:15 am",
          title: "Breakfast at the hotel",
          desc: "An early breakfast and bags ready by the door. Carry water, snacks and caps for the drive.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "8:00 am",
          title: "Check out & drive Rameswaram → Kanyakumari",
          desc: "About 330 km and 6½ hours on the highway past Ramanathapuram and the southern plains. Two nights in Rameswaram done — settle in for the long run with a tea stop and a quick lunch on the way.",
          tag: { label: "≈ 6½ hr", kind: "travel" },
        },
        {
          time: "10:45 am",
          title: "Tea & stretch break",
          desc: "Fifteen minutes out of the car with a cup of chai or a tender coconut.",
          tag: { label: "Stretch", kind: "tip" },
        },
        {
          time: "12:15 pm",
          title: "Lunch en route",
          desc: "Ask the driver to pick a clean highway meals place; keep it to about 35–40 minutes so we reach Kanyakumari by mid-afternoon.",
          tag: { label: "Food", kind: "food" },
        },
        {
          time: "3:15 pm",
          title: "Check in at Amaari Resort, Kanyakumari",
          desc: "One night near the tip of the mainland. Drop the bags, freshen up and head for the shore — the temple and the sunset are a short drive away.",
          tag: { label: "Stay", kind: "stay" },
        },
        {
          time: "4:30 pm",
          title: "Kanyakumari Devi Temple (Bhagavathy Amman)",
          desc: "The ancient Kumari Amman temple at the very tip. Evening darshan runs through the late afternoon and evening (usually from around 4:00–4:30 pm until about 8:30 pm — verify). Men traditionally go bare-chested inside, so leave shirts and phones with the family outside. Allow 30–40 minutes.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "5:30 pm",
          title: "Shore walk: Gandhi Mandapam & the Tsunami Memorial",
          desc: "Walk the shore road past the Gandhi Mandapam — designed so a ray of sun falls on the spot on 2 October — the Kamarajar Mandapam and the Tsunami Memorial, which remembers 26 December 2004. Across the water stand the Thiruvalluvar Statue and the Vivekananda Rock Memorial.",
          tag: { label: "Shore walk", kind: "tip" },
        },
        {
          time: "6:00 pm",
          title: "Sunset at the tip of India",
          desc: "Find a spot on the rocks or the beach road and watch the sun go down over the Arabian Sea — around 6:10 pm in late December.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "6:45 pm",
          title: "Triveni Sangam & the illuminated rocks",
          desc: "Once the light goes, the Vivekananda Rock Memorial and the Thiruvalluvar Statue across the water light up — best seen from the shore road. A lovely, gentle end to the day.",
          tag: { label: "Evening", kind: "tip" },
        },
        {
          time: "7:45 pm",
          title: "Dinner",
          desc: "Seafood and meals along the shore-road restaurants, or a pure-veg thali nearby. Finish with an orange tender coconut — a local specialty.",
          tag: { label: "Food", kind: "food" },
        },
      ],
      hotel: {
        name: "Amaari Resort, Kanyakumari",
        note: "One night near the tip of the mainland — close to the shore for sunset and, if you’re up, tomorrow’s sunrise.",
        map: "https://www.google.com/maps/search/?api=1&query=Amaari+Resort+Kanyakumari",
      },
      food: [
        { name: "Shore-road restaurants", note: "Seafood and multi-cuisine menus within walking distance of the sunset point; pick a busy one." },
        { name: "Pure-veg thali", note: "Simple unlimited meals joints on the main road are quick and filling." },
        { name: "Orange tender coconut", note: "Kanyakumari’s famous orange-hued tender coconut is sweeter than the green one — try one from a roadside cart." },
      ],
      tip: "The ferry to the Vivekananda Rock Memorial and Thiruvalluvar Statue is the one timing we can’t control: boats usually run about 7:30–8:00 am to 4:00 pm, weather permitting (ticket cut-off mid-afternoon; about ₹75 ferry + ₹30 memorial, under-5s free, no advance booking). If we reach Kanyakumari early enough — rooms ready, traffic kind — go straight to the jetty for the last boats today; otherwise keep the Devi temple and sunset this evening and take the first boats tomorrow at 7:45 am before the drive to Poovar. Check the day’s last-boat time with the hotel as you drive in.",
    },

    /* ───────────────────────────── DAY 5 ───────────────────────────── */
    {
      id: "day-5",
      num: 5,
      tabDate: "Sun 27",
      dateLong: "Sunday, 27 December 2026",
      kicker: ["Kanyakumari → Poovar", "Transfer day · afternoon at leisure"],
      title: "From land’s end to Poovar’s backwaters",
      stayline: "Night 5 · Estuary Sarovar Premiere, Poovar Island",
      summary: "After breakfast, check out and drive north into Kerala — about 68 km and 2 hours — to Estuary Sarovar Premiere on Poovar Island. The rest of the day is deliberately free: the resort, the backwaters and a lot of doing nothing. Check-out is 09:00 as per the plan, or about 9:45 if we take the first boats to the Rock Memorial this morning before leaving.",
      timeline: [
        {
          time: "6:00 am",
          title: "Optional: sunrise from the shore",
          desc: "If you’re up, the sun rises over the same sea where it set last evening, around 6:20–6:25 am. The tip is a short stroll from the resort; claim a spot on the shore road before 6:15.",
          tag: { label: "If time", kind: "optional" },
        },
        {
          time: "7:00 am",
          title: "Breakfast at the resort",
          desc: "A slow breakfast — and if we’re taking the morning ferry, eat first so we’re at the jetty for the first boats.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "7:45 am",
          title: "First boats: Rock Memorial & Thiruvalluvar Statue",
          desc: "Only if we didn’t get across yesterday afternoon. First ferries usually leave around 7:45–8:00 am, when the sea is calmer and the queues shorter. Buy tickets at the shore counter (about ₹75 ferry + ₹30 memorial; children under 5 free; no advance booking). The new footbridge links the two rocks, so one boat ride covers both. Allow about 1½ hours and be back at the hotel by 9:30 to check out. If we caught the boats yesterday, this slot is simply a slower breakfast by the water.",
          tag: { label: "If not done yet", kind: "optional" },
        },
        {
          time: "9:45 am",
          title: "Check out & drive Kanyakumari → Poovar",
          desc: "The itinerary’s check-out is 09:00; with the morning ferry we leave by about 10:00 am instead. About 68 km and 2 hours north, crossing from Tamil Nadu into Kerala — a short, easy drive after yesterday’s long one.",
          tag: { label: "≈ 2 hr", kind: "travel" },
        },
        {
          time: "Noon",
          title: "Arrive at Poovar & check in at Estuary Sarovar Premiere",
          desc: "Two nights on the estuary, between the backwaters and the Arabian Sea. If the room isn’t ready yet, leave the bags with the front desk and head for lunch by the water.",
          tag: { label: "Stay", kind: "stay" },
        },
        {
          time: "1:00 pm",
          title: "Lunch at the resort",
          desc: "Keep it easy — Kerala meals, a fish curry or whatever the day’s buffet is offering.",
          tag: { label: "Food", kind: "food" },
        },
        {
          time: "2:30 pm",
          title: "Rest of the day at leisure",
          desc: "The itinerary leaves the afternoon free for the resort’s facilities and surroundings: the pool, the spa, a walk along the waterfront or the beach. No alarm, no queue.",
          tag: { label: "Leisure", kind: "tip" },
        },
        {
          time: "4:30 pm",
          title: "Optional: Poovar backwater boat ride",
          desc: "Boat rides drift through mangrove channels to the Golden Sand Beach, where the Neyyar river meets the sea. Shared boats typically charge ₹600–1,000 per person — agree the price, duration and stops before boarding. About 1½ hours, best in the softer light of late afternoon; the resort can arrange it.",
          tag: { label: "If time", kind: "optional" },
        },
        {
          time: "6:10 pm",
          title: "Sunset on the backwaters",
          desc: "The water goes gold and then pink around 6:10 pm — watch it from the boat or the resort’s waterfront.",
          tag: { label: "Evening", kind: "tip" },
        },
        {
          time: "7:30 pm",
          title: "Dinner at the resort",
          desc: "Try karimeen pollichathu (pearl-spot fish grilled in a banana leaf), appam with stew and a Kerala fish curry.",
          tag: { label: "Food", kind: "food" },
        },
      ],
      hotel: {
        name: "Estuary Sarovar Premiere, Poovar Island",
        note: "Two nights on Poovar Island — backwaters on one side, the Arabian Sea on the other, and a good base for Trivandrum tomorrow.",
        map: "https://www.google.com/maps/search/?api=1&query=Estuary+Sarovar+Premiere+Poovar+Island",
      },
      food: [
        { name: "Lunch at the resort, Poovar", note: "Kerala meals, fish curry and rice, or something light after the drive." },
        { name: "Dinner at the resort", note: "Karimeen pollichathu, appam & stew, and Kerala fish curry." },
        { name: "Fresh lime or tender coconut", note: "On the road between Kanyakumari and Poovar." },
      ],
      tip: "Today is deliberately unscheduled after the transfer. Poovar is where the Neyyar river meets the sea; boats drift through mangrove channels to the Golden Sand Beach, which you can only reach by water — agree the price, duration and stops before boarding a shared boat (typically ₹600–1,000 per person). If you’d rather add Suchindram (14 km from Kanyakumari) or Padmanabhapuram Palace (closed Mondays; open today) to the drive, tell the driver the night before — both sit close to the route north and would add roughly 2–3 hours.",
    },

    /* ───────────────────────────── DAY 6 ───────────────────────────── */
    {
      id: "day-6",
      num: 6,
      tabDate: "Mon 28",
      dateLong: "Monday, 28 December 2026",
      kicker: ["Poovar & Trivandrum", "Poovar Beach · temple & city afternoon"],
      title: "Poovar Beach & a Monday in Trivandrum",
      stayline: "Night 6 · Estuary Sarovar Premiere, Poovar Island",
      summary: "Breakfast, then the morning starts at Poovar Beach before we head north to Trivandrum: Sri Padmanabhaswamy Temple, Kuthira Malika Palace and — subject to the day’s openings — the Zoo & Art Gallery. We’re back in Poovar for a relaxed evening. It’s a Monday, so the city’s museums and zoo are normally closed; the temple and East Fort carry the afternoon.",
      timeline: [
        {
          time: "7:30 am",
          title: "Breakfast at the resort",
          desc: "A slow breakfast; keep the temple clothes packed in a day bag so you can change before the afternoon darshan.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "8:30 am",
          title: "Poovar Beach",
          desc: "A gentle start by the water’s edge where the Neyyar estuary meets the Arabian Sea — a short drive from the resort. Walk the sand, watch the fishing boats and the river mouth, and be back in the car before the day heats up.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "9:45 am",
          title: "Drive Poovar → Trivandrum",
          desc: "About 30–35 km and 1–1¼ hours up the highway to East Fort in the heart of the old city.",
          tag: { label: "≈ 1 hr", kind: "travel" },
        },
        {
          time: "11:00 am",
          title: "Kuthiramalika (Puthenmalika) Palace",
          desc: "The 1840s wooden palace of Maharaja Swathi Thirunal beside the temple — famous for the 122 carved horses supporting its eaves. Timings are usually around 9:00 am–12:30 pm and 2:00–4:45 pm; check Monday opening before you go in, and if it’s closed, go straight to East Fort and the bazaar.",
          tag: { label: "Heritage", kind: "tip" },
        },
        {
          time: "12:30 pm",
          title: "Lunch near East Fort",
          desc: "A busy veg-meals place or café in the East Fort area — ask the driver for a local favourite — and a filter coffee afterwards.",
          tag: { label: "Food", kind: "food" },
        },
        {
          time: "1:45 pm",
          title: "East Fort & Chalai market",
          desc: "The temple closes around midday and reopens in the afternoon, so use this hour for the East Fort bazaar and Chalai market — spices, fruit, flowers, everything. Pick up a dhoti or mundu here if anyone still needs one for the temple.",
          tag: { label: "Market", kind: "tip" },
        },
        {
          time: "2:30 pm",
          title: "Zoo & Art Gallery — subject to opening",
          desc: "The itinerary lists the Zoo & Art Gallery “subject to opening days and timings”. Today is a Monday, and Trivandrum’s Zoo, Napier Museum and Sree Chitra Art Gallery are normally closed on Mondays — so don’t count on them. If they happen to be open for the holiday week, go after lunch; otherwise stay with the market and put your feet up over a cup of tea.",
          tag: { label: "If open", kind: "optional" },
        },
        {
          time: "4:30 pm",
          title: "Padmanabhaswamy Temple darshan",
          desc: "The evening darshan reopens around 4:30–5:00 pm and runs until about 7:20 pm; allow 1–1½ hours. Only Hindu devotees are admitted, and the dress code is strict — men in a dhoti or mundu, women in a saree. Phones and bags stay outside.",
          tag: { label: "Must do", kind: "must" },
        },
        {
          time: "6:15 pm",
          title: "East Fort gate & tea",
          desc: "If there’s time before we leave, the old East Fort gate is lit up in the evening and the tea shops around it are part of the ritual.",
          tag: { label: "Evening", kind: "tip" },
        },
        {
          time: "6:45 pm",
          title: "Drive back to Poovar & dinner at the resort",
          desc: "About 30 km and 1–1¼ hours — we’re back by around 8:00 pm for a relaxed dinner.",
          tag: { label: "Food", kind: "food" },
        },
      ],
      hotel: {
        name: "Estuary Sarovar Premiere, Poovar Island",
        note: "Second night — no luggage to pack today. Poovar is a good base for a day in Trivandrum, about an hour up the highway.",
        map: "https://www.google.com/maps/search/?api=1&query=Estuary+Sarovar+Premiere+Poovar+Island",
      },
      food: [
        { name: "Lunch near East Fort, Trivandrum", note: "A busy veg-meals place or café in the old city — ask the driver where they’d eat." },
        { name: "Filter coffee & tea", note: "Kerala’s coffee houses are an institution — a good excuse for a pause before the temple." },
        { name: "Chalai market snacks", note: "Bananas, chips, spice mixes and sweets to take home." },
        { name: "Dinner at the resort, Poovar", note: "Easiest after a long day — back by about 8:00 pm." },
      ],
      tip: "Monday means the Napier Museum, Keralam Museum, Trivandrum Zoo and Sree Chitra Art Gallery are normally closed — the itinerary lists the Zoo & Art Gallery “subject to opening days and timings” for that reason. The temple, Kuthiramalika and East Fort bazaar are our afternoon. Dress for the temple before leaving the resort — men in a dhoti or mundu, women in a saree — and note that only Hindu devotees are admitted at Padmanabhaswamy.",
    },

    /* ───────────────────────────── DAY 7 ───────────────────────────── */
    {
      id: "day-7",
      num: 7,
      tabDate: "Tue 29",
      dateLong: "Tuesday, 29 December 2026",
      kicker: ["Poovar → Trivandrum Airport", "Departure · 11:55 am flight"],
      title: "Homeward on the 11:55 from Trivandrum",
      stayline: "Departure day · 11:55 am flight from Trivandrum International Airport (TRV)",
      summary: "Breakfast at the resort, check out and transfer to Trivandrum International Airport — about 32 km and 1 hour — for the 11:55 am departure. The morning is unhurried but not lazy: be on the road by 9:00 and you’ll be at the terminal around 10:00, with a comfortable buffer for check-in.",
      timeline: [
        {
          time: "8:00 am",
          title: "Breakfast at the hotel",
          desc: "One last leisurely breakfast by the water. Keep the bags packed and ready by the door so check-out is quick.",
          tag: { label: "Breakfast", kind: "food" },
        },
        {
          time: "8:45 am",
          title: "Check out from Estuary Sarovar Premiere",
          desc: "Settle any extras, confirm the airport drive with the front desk and check the flight status on the airline app before leaving. Keep ID, tickets and one layer handy in the cabin bag.",
          tag: { label: "Check-out", kind: "tip" },
        },
        {
          time: "9:00 am",
          title: "Transfer to Trivandrum International Airport (TRV)",
          desc: "About 32 km and 1 hour by road. The driver will drop you at the departures terminal — check your ticket for which terminal your flight uses.",
          tag: { label: "≈ 1 hr", kind: "travel" },
        },
        {
          time: "10:00 am",
          title: "Arrive at the airport, check in & security",
          desc: "Aim to be inside the terminal two hours before a domestic departure and three before an international one. Keep spices, liquids and knives in checked bags, and don’t forget one last filter coffee before security.",
          tag: { label: "Airport", kind: "tip" },
        },
        {
          time: "11:55 am",
          title: "Departure from Trivandrum International Airport",
          desc: "Onward journey home. Safe travels — and check the bags for one last packet of Kerala spices! (Airline and flight number: add them here from your ticket.)",
          tag: { label: "Flight", kind: "travel" },
        },
      ],
      hotel: null,
      food: [
        { name: "Breakfast at the resort", note: "One last leisurely breakfast by the water." },
        { name: "Airport cafés", note: "For a final filter coffee or a snack before security." },
      ],
      tip: "With an 11:55 am flight, the 8:00 breakfast and 9:00 departure from Poovar leave about an hour’s buffer on top of the two hours advised for domestic check-in. December mornings can be slow on the Karamana road — ask the front desk to have the car ready and settle the bill the night before if you can.",
    },
  ],

  /* ── Photo gallery ─────────────────────────────────────────────────── */
  gallery: {
    filters: ["All", "Madurai", "Rameswaram", "Kanyakumari", "Padmanabhapuram", "Poovar", "Trivandrum"],
    photos: [
      { key: "meenakshi-west-pano", place: "Madurai", title: "Meenakshi Amman Temple’s west tower", alt: "The tall, sculpture-covered gopuram of Meenakshi Amman Temple rising over Madurai." },
      { key: "meenakshi-gopuram", place: "Madurai", title: "Gopuram against the sky", alt: "A gopuram of Meenakshi Amman Temple with tiers of colourful sculptures." },
      { key: "meenakshi-towers", place: "Madurai", title: "View from the west tower", alt: "Looking out from Meenakshi Amman Temple’s west tower over more temple gopurams." },
      { key: "meenakshi-corridor", place: "Madurai", title: "Inside the temple corridor", alt: "Sculpted stone pillars and corridors inside Meenakshi Amman Temple." },
      { key: "meenakshi-shikhara", place: "Madurai", title: "Temple shikhara at golden hour", alt: "The golden shikhara of Madurai’s Meenakshi temple glowing in warm light." },
      { key: "meenakshi-painting", place: "Madurai", title: "A wall painting of the legend", alt: "A painting inside Meenakshi Amman Temple depicting the legend of Meenakshi." },
      { key: "thirumalai-mahal", place: "Madurai", title: "Thirumalai Nayakkar Mahal", alt: "The stucco pillars and arches of Thirumalai Nayakkar Mahal in Madurai." },
      { key: "gandhi-museum", place: "Madurai", title: "Gandhi Memorial Museum, Madurai", alt: "The dome and arched windows of the red-and-cream Gandhi Memorial Museum in Madurai, with visitors walking up the drive." },

      { key: "ramanathaswamy-wide", place: "Rameswaram", title: "Ramanathaswamy Temple, Rameswaram", alt: "The temple towers of Ramanathaswamy Temple in Rameswaram." },
      { key: "ramanathaswamy-corridor", place: "Rameswaram", title: "The third corridor", alt: "The long, pillared third corridor of Ramanathaswamy Temple in Rameswaram." },
      { key: "kalam-memorial", place: "Rameswaram", title: "Dr A.P.J. Abdul Kalam Memorial", alt: "The Dr A.P.J. Abdul Kalam Memorial near Rameswaram." },
      { key: "pamban-bridges", place: "Rameswaram", title: "Pamban bridges, road and rail", alt: "The road and rail bridges across the Pamban channel near Rameswaram." },
      { key: "floating-stone", place: "Rameswaram", title: "A floating stone from Rameswaram", alt: "A light, porous stone from Rameswaram that floats on water — the kind linked to the Ram Setu legend." },

      { key: "kanyakumari-sunrise", place: "Kanyakumari", title: "Sunrise at Kanyakumari", alt: "Sunrise over the sea at Kanyakumari with the sky in orange and pink." },
      { key: "vivekananda-rock", place: "Kanyakumari", title: "Vivekananda Rock Memorial", alt: "The Vivekananda Rock Memorial standing on its rock off the Kanyakumari shore." },
      { key: "thiruvalluvar-dusk", place: "Kanyakumari", title: "Thiruvalluvar Statue at dusk", alt: "The 133-foot Thiruvalluvar Statue off Kanyakumari silhouetted at dusk." },
      { key: "thiruvalluvar-sunrise", place: "Kanyakumari", title: "Thiruvalluvar Statue at sunrise", alt: "The Thiruvalluvar Statue and Kanyakumari shore in early morning light." },
      { key: "gandhi-mandapam", place: "Kanyakumari", title: "Gandhi Mandapam", alt: "The Gandhi Mandapam at Kanyakumari, designed so the sun’s ray falls on the spot on 2 October." },
      { key: "kanyakumari-temple", place: "Kanyakumari", title: "Kanyakumari Devi Temple above the sea", alt: "The tower and red-and-white striped walls of Kanyakumari Devi Temple with the sea behind." },

      { key: "padmanabhapuram-palace", place: "Padmanabhapuram", title: "Padmanabhapuram Palace, Thuckalay", alt: "The long wooden facade and tiled roofs of Padmanabhapuram Palace." },
      { key: "padmanabhapuram-courtyard", place: "Padmanabhapuram", title: "Inside the wooden palace", alt: "Carved wooden pillars and a sloping tiled roof around the courtyard of Padmanabhapuram Palace." },
      { key: "padmanabhapuram-clocktower", place: "Padmanabhapuram", title: "The clock tower", alt: "The clock tower at the entrance to Padmanabhapuram Palace." },
      { key: "suchindram-temple", place: "Padmanabhapuram", title: "Suchindram Sthanumalayan Temple", alt: "The gopuram and stone walls of Suchindram Sthanumalayan Temple." },

      { key: "poovar", place: "Poovar", title: "Poovar Island backwaters", alt: "Calm water, a little palm-covered islet and the sandbar beyond at Poovar Island." },
      { key: "poovar-mangroves", place: "Poovar", title: "Mangroves around Poovar", alt: "Mangrove forests lining the backwater channel near Poovar." },
      { key: "poovar-boats", place: "Poovar", title: "Boats on the Poovar backwaters", alt: "Wooden boats moored on the calm backwaters at Poovar." },
      { key: "poovar-beach", place: "Poovar", title: "Fishing boats on Poovar beach", alt: "Thatched wooden fishing boats pulled up on the wide sandy beach at Poovar, with palms behind and the sea to the left." },

      { key: "kuthiramalika", place: "Trivandrum", title: "Kuthiramalika (Puthenmalika) Palace", alt: "The low tiled roofs and white walls of Kuthiramalika Palace around a sunny lawn in Thiruvananthapuram." },
      { key: "napier-museum", place: "Trivandrum", title: "Napier Museum, Thiruvananthapuram", alt: "The ornate gables, red-and-cream towers and tiled roofs of the Napier Museum in Thiruvananthapuram." },
      { key: "padmanabhaswamy", place: "Trivandrum", title: "Padmanabhaswamy Temple, Thiruvananthapuram", alt: "The gopuram and temple tank of Padmanabhaswamy Temple in Thiruvananthapuram." },
      { key: "padmanabhaswamy-gopuram", place: "Trivandrum", title: "Padmanabhaswamy Temple gopuram", alt: "The ornate gopuram of Sree Padmanabhaswamy Temple in Thiruvananthapuram." },
    ],
  },

  /* ── Videos (click-to-play YouTube facades; IDs verified embeddable) ── */
  videos: [
    {
      id: "uGHfjT_ny8Q",
      title: "Meenakshi Amman & the Marvel of Madurai — full episode",
      channel: "HISTORY TV18",
      duration: "45 min",
      place: "Madurai",
      category: "History",
      lang: "English",
      blurb: "A proper history documentary on Madurai’s temple city — the legend, the Nayak builders and the gopurams.",
    },
    {
      id: "VeBwUH3lJ2w",
      title: "मीनाक्षी मंदिर की कहानी — the story of Meenakshi Temple",
      channel: "Kahin Ghoom Ke Aaye Hum",
      duration: "8 min",
      place: "Madurai",
      category: "History",
      lang: "Hindi",
      blurb: "The legend of Meenakshi and Sundareswarar in eight minutes — a quick watch before we stand under the gopurams.",
    },
    {
      id: "kOAMzHWezoM",
      title: "Madurai food tour — parotta, egg paaya & fishlette",
      channel: "Delhi Food Walks",
      duration: "18 min",
      place: "Madurai",
      category: "Food",
      lang: "Hindi",
      blurb: "What to eat in Madurai beyond idlis — the city’s famous parotta and egg paaya stalls.",
    },
    {
      id: "nrLPX8pa0SI",
      title: "Rameswaram dham — the complete darshan guide",
      channel: "Wanderer Sachin",
      duration: "40 min",
      place: "Rameswaram",
      category: "Guide",
      lang: "Hindi",
      blurb: "Darshan and the corridor, Dhanushkodi, Ram Setu and Pamban — everything about visiting Rameswaram.",
    },
    {
      id: "4BuyNjbgC1c",
      title: "Dhanushkodi & Ram Setu — where two seas meet",
      channel: "visa2explore",
      duration: "24 min",
      place: "Rameswaram",
      category: "Guide",
      lang: "Hindi",
      blurb: "The road beyond Rameswaram to Dhanushkodi and Arichal Munai, where the Bay of Bengal meets the Indian Ocean — not on this plan, but a good reason to come back.",
    },
    {
      id: "XO4IoLAFRwk",
      title: "Kanyakumari tourist places & Vivekananda Rock Memorial",
      channel: "visa2explore",
      duration: "29 min",
      place: "Kanyakumari",
      category: "Guide",
      lang: "Hindi",
      blurb: "What to see in Kanyakumari, with the Rock Memorial and the ferry ride up close.",
    },
    {
      id: "tnUiLUOmVTs",
      title: "Kanyakumari in one day — Sangam, temple, memorial & more",
      channel: "Grishma Udayawar",
      duration: "15 min",
      place: "Kanyakumari",
      category: "Itinerary",
      lang: "English",
      blurb: "A one-day plan that mirrors ours: the temple, the memorials and the shore at sunset.",
    },
    {
      id: "Zu3yx0A3RK0",
      title: "Padmanabhapuram Palace — history & architecture",
      channel: "The Boojis",
      duration: "6 min",
      place: "Padmanabhapuram",
      category: "History",
      lang: "Hindi",
      blurb: "A short, detailed walk through the wooden palace of the Travancore kings — worth a watch before a Day 5 detour.",
    },
    {
      id: "p_EWXmfFX40",
      title: "Poovar Island — backwaters & floating cottages",
      channel: "Continental Krish",
      duration: "15 min",
      place: "Poovar",
      category: "Guide",
      lang: "English",
      blurb: "What the Poovar estuary looks like — the boat rides, mangroves and where the river meets the sea.",
    },
    {
      id: "BblO9clJuu8",
      title: "Watch this before travelling to Kovalam",
      channel: "Xplore The Earth",
      duration: "20 min",
      place: "Kovalam",
      category: "Guide",
      lang: "English",
      blurb: "Practical tips for Kovalam’s beaches and lighthouse — not on this trip’s plan, but only about 17 km from Poovar if you ever have a spare half-day.",
    },
    {
      id: "9e2kqv7MCpA",
      title: "Unique places in Thiruvananthapuram & Kovalam in two days",
      channel: "Grishma Udayawar",
      duration: "17 min",
      place: "Trivandrum",
      category: "Itinerary",
      lang: "English",
      blurb: "A two-day city-and-beach route around Trivandrum and Kovalam — dip into it for our Day 6 temple-and-city afternoon.",
    },
  ],

  /* ── History & further reading ──────────────────────────────────────
     Links open in a new tab. `kind` is shown as a small label.
     To add a blog: put it in the card's `blogs` array, e.g.
       blogs: [{ title: "A walk through Madurai's old town", source: "Blog name", url: "https://…" }]
     When `blogs` is empty the page shows a quiet “coming soon” row.
     ------------------------------------------------------------------ */
  reading: [
    {
      place: "Madurai",
      native: "மதுரை",
      intro: "Madurai has been a trading and temple city for more than two millennia, on the banks of the Vaigai. Almost everything we’ve come to see belongs to the Nayak golden age (16th–17th centuries): the 14-gopuram Meenakshi Amman Temple, rebuilt by Thirumalai Nayak after an earlier shrine was sacked in 1310 — its tallest tower is about 51 metres — and his own Thirumalai Nayakkar Palace, a courtyard of stucco pillars twelve metres high. The Gandhi Memorial Museum, in Rani Mangammal’s 17th-century palace, tells the story of the freedom movement and displays the blood-stained dhoti Mahatma Gandhi wore in 1948.",
      links: [
        { title: "Meenakshi Amman Temple", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Meenakshi_Amman_Temple" },
        { title: "Thirumalai Nayakkar Mahal", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Thirumalai_Nayakkar_Mahal" },
        { title: "Gandhi Memorial Museum, Madurai", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Gandhi_Memorial_Museum,_Madurai" },
        { title: "Madurai — history of the temple city", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Madurai" },
        { title: "Madurai", source: "Tamil Nadu Tourism", kind: "Official", url: "https://www.tamilnadutourism.tn.gov.in/destinations/madurai" },
        { title: "Madurai Meenakshi Amman Temple", source: "Tamil Nadu Tourism", kind: "Official", url: "https://www.tamilnadutourism.tn.gov.in/destinations/meenakshi-amman-temple" },
        { title: "Madurai", source: "Incredible India", kind: "Official", url: "https://www.incredibleindia.gov.in/en/tamil-nadu/madurai" },
        { title: "Madurai travel guide — timings, food & getting around", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Madurai" },
      ],
      blogs: [],
    },
    {
      place: "Rameswaram & Pamban",
      native: "ராமேஸ்வரம்",
      intro: "Rameswaram is one of the four Char Dham pilgrimage sites and the place where, the Ramayana says, Rama worshipped Shiva to atone for killing Ravana. The Ramanathaswamy Temple is famous for its third corridor — roughly 1.2 km long and lined with 1,212 pillars, the longest temple corridor in the world — and the Agni Theertham sea lies right outside its east gate. On the island are the five-faced Hanuman Temple with its “floating stone”, and the house where Dr A.P.J. Abdul Kalam grew up. Across the Pamban channel, the road and rail bridges run side by side over the sea; further out, the abandoned town of Dhanushkodi, destroyed by the cyclone of 22 December 1964, is not on this trip’s plan — but it is the dramatic end of the road if you ever come back.",
      links: [
        { title: "Ramanathaswamy Temple", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Ramanathaswamy_Temple" },
        { title: "Pamban Bridge — the rail and road crossings", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Pamban_Bridge" },
        { title: "Dhanushkodi & the 1964 cyclone", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Dhanushkodi" },
        { title: "Rameswaram", source: "Tamil Nadu Tourism", kind: "Official", url: "https://www.tamilnadutourism.tn.gov.in/destinations/rameswaram" },
        { title: "Rameshwaram — a spiritual pilgrimage", source: "Incredible India", kind: "Official", url: "https://www.incredibleindia.gov.in/en/tamil-nadu/rameswaram" },
        { title: "Rameswaram travel guide — temples, food & tips", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Rameswaram" },
        { title: "Dhanushkodi travel guide", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Dhanushkodi" },
      ],
      blogs: [],
    },
    {
      place: "Kanyakumari",
      native: "கன்னியாகுமரி",
      intro: "Kanyakumari sits where the Bay of Bengal, the Arabian Sea and the Indian Ocean meet — the one place in India where you can watch the sun rise and set over the sea from the same shore. The Kumari Amman temple marks the goddess who did penance here; offshore, Swami Vivekananda is said to have meditated on a rock in December 1892 before carrying his message to the West. Beside it stands the 133-foot statue of the Tamil poet Thiruvalluvar — one foot for each chapter of the Tirukkural. The Gandhi Mandapam was designed so that a ray of the sun falls on the spot on 2 October. Our evening is built around the Devi temple, the sunset and the illuminated rocks; the ferry across to the memorial and statue is first thing in the morning if we don’t catch it today.",
      links: [
        { title: "Kanyakumari", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Kanyakumari" },
        { title: "Vivekananda Rock Memorial", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Vivekananda_Rock_Memorial" },
        { title: "Thiruvalluvar Statue", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Thiruvalluvar_Statue" },
        { title: "Kanyakumari — the tip of India", source: "Tamil Nadu Tourism", kind: "Official", url: "https://www.tamilnadutourism.tn.gov.in/destinations/kanyakumari" },
        { title: "Vivekananda Rock Memorial", source: "Tamil Nadu Tourism", kind: "Official", url: "https://www.tamilnadutourism.tn.gov.in/destinations/vivekananda-rock-memorial" },
        { title: "Kanniyakumari — where oceans meet", source: "Incredible India", kind: "Official", url: "https://www.incredibleindia.gov.in/en/tamil-nadu/kanniyakumari" },
        { title: "Kanyakumari travel guide", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Kanyakumari" },
      ],
      blogs: [],
    },
    {
      place: "Padmanabhapuram & Suchindram",
      native: "பத்மநாபபுரம் · சுசீந்திரம்",
      intro: "Not on the main plan this time, but on the road north from Kanyakumari to Poovar if you fancy a detour: about 35 km from Kanyakumari, and now inside Tamil Nadu, sits Padmanabhapuram Palace, capital of the Venad rulers and later of Travancore until the court moved to Thiruvananthapuram in 1795. It is one of the largest wooden palace complexes in Asia: rosewood and teak pillars, polished floors, carved ceilings and sloping tiled roofs built in the Kerala style. On the way there, the Sthanumalayan Temple at Suchindram is known for its musical pillars, richly carved corridors and a towering monolithic Hanuman. Padmanabhapuram closes on Mondays, so the drive on Sunday 27 December is the day if you’d like to add it.",
      links: [
        { title: "Padmanabhapuram Palace", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Padmanabhapuram_Palace" },
        { title: "Thanumalayan Temple, Suchindram", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Thanumalayan_Temple" },
        { title: "Travancore — the kingdom behind the palace", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Travancore" },
        { title: "Kanyakumari travel guide — nearby sights", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Kanyakumari" },
      ],
      blogs: [],
    },
    {
      place: "Poovar & the backwaters",
      native: "பூவார்",
      intro: "At Poovar the Neyyar river meets the Arabian Sea in a maze of mangrove channels and sand bars. Boats drift out past fishing hamlets to the Golden Sand Beach, a strip of sand you can only reach by water. The plan gives us one full afternoon at leisure here — the resort, the pool and an optional boat ride — and a gentle morning at Poovar Beach before we head up to Trivandrum on Day 6. It is also where the pace of the trip changes: after four days of temples, bridges and long drives, Poovar is deliberately unhurried.",
      links: [
        { title: "Poovar", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Poovar" },
        { title: "Neyyar river — the estuary at Poovar", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Neyyar_(river)" },
        { title: "Poovar travel guide", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Poovar" },
      ],
      blogs: [],
    },
    {
      place: "Thiruvananthapuram",
      native: "തിരുവനന്തപുരം",
      intro: "Thiruvananthapuram — “the city of Lord Anantha”, the serpent on whom Vishnu reclines — grew around the Padmanabhaswamy Temple, whose temple tank and 100-foot gopuram still anchor the old town. In 2011 a Supreme Court-appointed committee opened the temple’s sealed vaults and found gold, jewels and coins on a staggering scale; one vault remains unopened. Beside the temple stands Kuthiramalika (Puthenmalika), the 1840s wooden palace of Maharaja Swathi Thirunal, named for the 122 carved horses in its eaves. As it’s a Monday, the museums and zoo are normally closed — so the plan lists the Zoo & Art Gallery “subject to opening days and timings”, with the temple, Kuthiramalika and East Fort bazaar as our afternoon.",
      links: [
        { title: "Padmanabhaswamy Temple", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Padmanabhaswamy_Temple" },
        { title: "Kuthiramalika Palace", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Kuthiramalika" },
        { title: "Thiruvananthapuram — the city", source: "Wikipedia", kind: "Encyclopedia", url: "https://en.wikipedia.org/wiki/Thiruvananthapuram" },
        { title: "Sree Padmanabha Swamy Temple — official site", source: "spst.in", kind: "Official", url: "https://spst.in/" },
        { title: "Kuthiramalika Palace & East Fort", source: "Kerala Tourism", kind: "Official", url: "https://www.keralatourism.org/destination/kuthiramalika-palace-east-fort/58" },
        { title: "Thiruvananthapuram", source: "Incredible India", kind: "Official", url: "https://www.incredibleindia.gov.in/en/kerala/thiruvananthapuram" },
        { title: "Thiruvananthapuram travel guide", source: "Wikivoyage", kind: "Travel guide", url: "https://en.wikivoyage.org/wiki/Thiruvananthapuram" },
      ],
      blogs: [],
    },
  ],

  /* ── Good to know (icons + short HTML) ────────────────────────────── */
  know: [
    {
      icon: "🛕",
      title: "Temple dress code",
      html: "Meenakshi Amman, Ramanathaswamy, Padmanabhaswamy and Kanyakumari’s Bhagavathy Amman all expect traditional dress: <strong>men in a dhoti, veshti or mundu, women in a saree or salwar with dupatta</strong>. At Kanyakumari’s Devi temple and several Rameswaram shrines, men traditionally go bare-chested. Padmanabhaswamy is strict and only admits Hindu devotees — you can buy a dhoti at East Fort if you need one. Carry socks for hot stone corridors and wear slip-on footwear.",
    },
    {
      icon: "📵",
      title: "Phones, cameras & leather",
      html: "Phones and cameras are not allowed inside Meenakshi Amman Temple or the inner areas of Ramanathaswamy Temple — leave them at the hotel or in the car where you can. The Kalam Memorial also bans photography in its main halls. At temples, leave leather belts, wallets and bags behind or at the hotel.",
    },
    {
      icon: "⛴",
      title: "Rock Memorial ferry",
      html: "Boats to the Vivekananda Rock Memorial and the Thiruvalluvar Statue leave from the Kanyakumari shore only in daylight — first boats around 7:30–8:00 am, last tickets mid-afternoon (weather permitting). Tickets are sold at the shore counter, no advance booking: about <strong>₹75 ferry + ₹30 memorial</strong>, children under 5 free. The new footbridge links the two rocks, so one boat ride covers both. On our plan it fits either late afternoon on Day 4 (if we arrive early enough) or first thing on Day 5 morning.",
    },
    {
      icon: "🌅",
      title: "Sunrise & sunset",
      html: "In late December the sun rises around <strong>6:20–6:25 am</strong> and sets around <strong>6:10 pm</strong>. Kanyakumari is the one place on the mainland where both happen over the same sea — our plan has sunset at the tip on Day 4 and an optional sunrise from the same shore on Day 5.",
    },
    {
      icon: "🛣",
      title: "Drive days at a glance",
      html: "Madurai → Rameswaram is about <strong>190 km / 3½ hr</strong> (Day 2, after sightseeing and lunch). Rameswaram → Kanyakumari is about <strong>330 km / 6½ hr</strong> (Day 4, leave at 8:00 am after breakfast). Kanyakumari → Poovar is an easy <strong>68 km / 2 hr</strong> (Day 5), and Poovar → Trivandrum airport is <strong>32 km / 1 hr</strong> (Day 7). Keep water and snacks in the car, and ask the driver to stop every two hours on the long day.",
    },
    {
      icon: "🎟",
      title: "Monday closures",
      html: "<strong>28 December is a Monday</strong>: in Trivandrum the Zoo, Napier Museum, Keralam Museum and Sree Chitra Art Gallery are normally closed — the itinerary lists the Zoo & Art Gallery “subject to opening days and timings” for that reason. Our plan fills the afternoon with Kuthiramalika (check Monday hours), East Fort bazaar and the Padmanabhaswamy Temple. Padmanabhapuram Palace also closes on Mondays — only relevant if you add it as a Day 5 detour on Sunday the 27th, when it is open. Always confirm the day’s hours before setting out.",
    },
    {
      icon: "🌊",
      title: "Sea safety",
      html: "The sea at Kanyakumari, Agni Theertham and Rameswaram’s beaches is beautiful but dangerous — strong currents and waves mean <strong>no swimming</strong>. Paddle only in the shallows, keep children within arm’s reach, and hold on to slippers and phones in the surf. At Poovar, swim in the resort pool or where a lifeguard is on duty.",
    },
    {
      icon: "🍽",
      title: "Eat & drink smart",
      html: "Stick to busy places, hot food and sealed or filtered water; skip ice and cut fruit from street stalls. Try the <strong>orange tender coconut</strong> at Kanyakumari, Madurai’s idlis and jigarthanda, Rameswaram’s veg thalis and Poovar’s karimeen fish curry.",
    },
    {
      icon: "💵",
      title: "Cash, tickets & timings",
      html: "Carry some small cash for temple tickets, ferries, parking and snacks — UPI works widely in towns and ATMs are easy to find. Prices and darshan hours in this guide come from public sources checked on 21 December 2026; treat exact figures as a guide, not a promise, and re-check with the hotel desk or official sites on the day.",
    },
    {
      icon: "☎️",
      title: "Emergency numbers",
      html: "All-India emergency <strong>112</strong> · Police <strong>100</strong> · Fire <strong>101</strong> · Ambulance <strong>108</strong> · Railway enquiry <strong>139</strong> · Tourist helpline <strong>1363</strong>. Save these offline, along with the driver’s number and each hotel’s front desk.",
    },
  ],
};
