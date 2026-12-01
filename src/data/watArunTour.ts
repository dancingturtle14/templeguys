import type { TourStop } from './fushimiInariTour'

/** Stable ids for the six-stop on-foot walk at Wat Arun, Bangkok. */
export const WAT_ARUN_TOUR_ID = 'wat-arun'

export const WAT_ARUN_TOUR_STOP_IDS = [
  'tha-tien-ferry',
  'entrance',
  'phra-prang',
  'porcelain-mosaic',
  'temple-guardians',
  'ubosot',
] as const

export type WatArunTourStopId = (typeof WAT_ARUN_TOUR_STOP_IDS)[number]

export const WAT_ARUN_MAPS_WALKING =
  'https://www.google.com/maps/dir/?api=1&destination=Wat+Arun+Ratchawararam,+Bangkok&travelmode=walking'

export const WAT_ARUN_TOUR_END_COPY =
  "End of the walk. The river landing at Tha Tien is behind you, and the ferry runs until 19:00 daily; check the day's closing time at the gate before you plan the return crossing."

export const WAT_ARUN_TOUR: { stops: TourStop[] } = {
  stops: [
    {
      id: "tha-tien-ferry",
      index: "01",
      nav: "Tha Tien ferry",
      plate: "The cross-river crossing from Tha Tien",
      caption: "Tha Tien Pier (or Tha Tian Pier) in Bangkok.",
      sentences: [
        "Most visitors reach Wat Arun by water, and the operator's notice of 5 April 2024 is the clearest current routing.",
        "Since that date, orange-flag and gold-flag express boats have cancelled their stops at Wat Arun Pier and call at Tha Tien instead, after the Marine Department reopened the improved pier; the notice advises taking the orange or gold flag boat to Tha Tien and transferring to the cross-river ferry.",
        "The ferry is published as running 05:00–19:00 daily, and its fare is not published, so none is given here.",
        "Note that the Thailand 2026 Annual Meetings site and the TAT Japan page still say to leave an express boat at Wat Arun Pier; those wordings are reported as published, and the operator's 2024 notice is the better guide to express-boat routing.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "tha-tien-ferry-view",
          kind: 'must-see',
          title: "The cross-river crossing from Tha Tien",
          sentences: [
            "Most visitors reach Wat Arun by water, and the operator's notice of 5 April 2024 is the clearest current routing.",
            "Since that date, orange-flag and gold-flag express boats have cancelled their stops at Wat Arun Pier and call at Tha Tien instead, after the Marine Department reopened the improved pier; the notice advises taking the orange or gold flag boat to Tha Tien and transferring to the cross-river ferry.",
            "The ferry is published as running 05:00–19:00 daily, and its fare is not published, so none is given here.",
            "Note that the Thailand 2026 Annual Meetings site and the TAT Japan page still say to leave an express boat at Wat Arun Pier; those wordings are reported as published, and the operator's 2024 notice is the better guide to express-boat routing.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Tha_Tien_Pier.jpg/1280px-Tha_Tien_Pier.jpg",
            alt: "Tha Tien Pier (or Tha Tian Pier) in Bangkok.",
            credit: "Christophe95 / Wikimedia Commons (CC BY-SA 4.0)",
            caption: "Tha Tien Pier (or Tha Tian Pier) in Bangkok.",
          },
        },
      ],
    },
    {
      id: "entrance",
      index: "02",
      nav: "Entrance",
      plate: "Arrival on the Thonburi bank",
      caption: "View of the central towers (prangs) of Wat Arun from the pier, Thonburi, Bangkok.",
      sentences: [
        "You step off the ferry on the Thonburi bank, at the subdistrict of Wat Arun in Bangkok Yai, postcode 10600, with the temple's Arun Amarin Road frontage ahead.",
        "The official clock is not settled: most current listings say daily 08:00–18:00, while the TAT Japan September 2025 guide and the TAT “Top 5 Must-visit Temples” article give 08:00–17:30 as a closing time, and no last-entry time is published.",
        "The fee is also unsettled: the TAT Ratchawaramahawihan listing, TAT Japan, the September 2025 guide, and thailand.go.th publish 200 baht, while the TAT Phraprang listing and the Thailand 2026 Annual Meetings site publish 100 baht, with the government pages that state a split describing free admission for Thai nationals.",
        "Confirm both at the gate.",
        "For history, TAT News in January 2020 named three entry and exit points — Mae Phueak Pier, Wat Arun Ferry Pier, and Wang Doem Road — which describes gates as of 2020, not a current boat timetable.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "entrance-view",
          kind: 'must-see',
          title: "Arrival on the Thonburi bank",
          sentences: [
            "You step off the ferry on the Thonburi bank, at the subdistrict of Wat Arun in Bangkok Yai, postcode 10600, with the temple's Arun Amarin Road frontage ahead.",
            "The official clock is not settled: most current listings say daily 08:00–18:00, while the TAT Japan September 2025 guide and the TAT “Top 5 Must-visit Temples” article give 08:00–17:30 as a closing time, and no last-entry time is published.",
            "The fee is also unsettled: the TAT Ratchawaramahawihan listing, TAT Japan, the September 2025 guide, and thailand.go.th publish 200 baht, while the TAT Phraprang listing and the Thailand 2026 Annual Meetings site publish 100 baht, with the government pages that state a split describing free admission for Thai nationals.",
            "Confirm both at the gate.",
            "For history, TAT News in January 2020 named three entry and exit points — Mae Phueak Pier, Wat Arun Ferry Pier, and Wang Doem Road — which describes gates as of 2020, not a current boat timetable.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Wat_Arun_Prangs.jpg/1280px-Wat_Arun_Prangs.jpg",
            alt: "View of the central towers (prangs) of Wat Arun from the pier, Thonburi, Bangkok.",
            credit: "Jpatokal / Wikimedia Commons (CC BY-SA 4.0)",
            caption: "View of the central towers (prangs) of Wat Arun from the pier, Thonburi, Bangkok.",
          },
        },
      ],
    },
    {
      id: "phra-prang",
      index: "03",
      nav: "Phra Prang",
      plate: "The central prang",
      caption: "Phra Prang of Wat Arun during the day.",
      sentences: [
        "The central prang is the reason most people come, and the official pages do not agree on its size or its builder.",
        "The TAT Ratchawaramahawihan listing gives a large pagoda 82 metres high and 234 metres wide, and quotes that wording; the Thailand 2026 Annual Meetings site says the Grand Prang is over 80 meters tall; TAT News in January 2020 described a majestic 66.8-metre-high pagoda.",
        "Those figures are kept separate here rather than merged.",
        "The dating is also split: the TAT Phraprang listing and TAT Japan attribute the characteristic prangs to the early nineteenth century and the reign of King Rama II, with TAT Japan saying Rama II completed a restoration and bestowed the name Wat Arun Ratchawararam, while the TAT Ratchawaramahawihan listing says the great pagoda was constructed in the reign of King Rama III and completed in the reign of King Rama IV, when the name became Wat Arun Ratchawararam.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "phra-prang-view",
          kind: 'must-see',
          title: "The central prang",
          sentences: [
            "The central prang is the reason most people come, and the official pages do not agree on its size or its builder.",
            "The TAT Ratchawaramahawihan listing gives a large pagoda 82 metres high and 234 metres wide, and quotes that wording; the Thailand 2026 Annual Meetings site says the Grand Prang is over 80 meters tall; TAT News in January 2020 described a majestic 66.8-metre-high pagoda.",
            "Those figures are kept separate here rather than merged.",
            "The dating is also split: the TAT Phraprang listing and TAT Japan attribute the characteristic prangs to the early nineteenth century and the reign of King Rama II, with TAT Japan saying Rama II completed a restoration and bestowed the name Wat Arun Ratchawararam, while the TAT Ratchawaramahawihan listing says the great pagoda was constructed in the reign of King Rama III and completed in the reign of King Rama IV, when the name became Wat Arun Ratchawararam.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Phra_Prang_Wat_Arun_during_day.jpg/1280px-Phra_Prang_Wat_Arun_during_day.jpg",
            alt: "Phra Prang of Wat Arun during the day.",
            credit: "Supanut Arunoprayote / Wikimedia Commons (CC BY 4.0)",
            caption: "Phra Prang of Wat Arun during the day.",
          },
        },
      ],
    },
    {
      id: "porcelain-mosaic",
      index: "04",
      nav: "Porcelain mosaic",
      plate: "Porcelain, seashell, and Benjarong",
      caption: "The central prang of Wat Arun in Bangkok.",
      sentences: [
        "Look closely at the prang's surface and the decoration resolves into broken china.",
        "The Thailand 2026 Annual Meetings site describes Chinese porcelain tiles and Benjarong shards; the TAT “Top 5 Must-visit Temples” article describes seashells, porcelain, and many Benjarong dishes, most of them from China, along with white-brick stupas.",
        "The same article names the sculptures around the temple as Kinnari, giants, angels, and garudas.",
        "This is the detail that rewards a slow circuit of the base rather than a single photograph.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "porcelain-mosaic-view",
          kind: 'must-see',
          title: "Porcelain, seashell, and Benjarong",
          sentences: [
            "Look closely at the prang's surface and the decoration resolves into broken china.",
            "The Thailand 2026 Annual Meetings site describes Chinese porcelain tiles and Benjarong shards; the TAT “Top 5 Must-visit Temples” article describes seashells, porcelain, and many Benjarong dishes, most of them from China, along with white-brick stupas.",
            "The same article names the sculptures around the temple as Kinnari, giants, angels, and garudas.",
            "This is the detail that rewards a slow circuit of the base rather than a single photograph.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Central_Prang_of_Wat_Arun_1.jpg/1280px-Central_Prang_of_Wat_Arun_1.jpg",
            alt: "The central prang of Wat Arun in Bangkok.",
            credit: "Christophe95 / Wikimedia Commons (CC BY-SA 4.0)",
            caption: "The central prang of Wat Arun in Bangkok.",
          },
        },
      ],
    },
    {
      id: "temple-guardians",
      index: "05",
      nav: "Temple guardians",
      plate: "Tossakan and Sahatsadecha",
      caption: "Sculptures of Tossakan and Sahatsadecha at the eastern gate of the main chapel of Wat Arun, Bangkok.",
      sentences: [
        "At the main chapel, the TAT “Top 5 Must-visit Temples” article names the two temple guardians as Tossakan, King of Krung Long Ka, and Sahatsadecha, King of Pang Tan City.",
        "The spellings here follow the TAT article; the image file's own caption uses Thotsakan for the first figure.",
        "The pair are the article's named guardians of the eastern gate of the main chapel, and they are worth a pause on the way in.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "temple-guardians-view",
          kind: 'must-see',
          title: "Tossakan and Sahatsadecha",
          sentences: [
            "At the main chapel, the TAT “Top 5 Must-visit Temples” article names the two temple guardians as Tossakan, King of Krung Long Ka, and Sahatsadecha, King of Pang Tan City.",
            "The spellings here follow the TAT article; the image file's own caption uses Thotsakan for the first figure.",
            "The pair are the article's named guardians of the eastern gate of the main chapel, and they are worth a pause on the way in.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/The_sculptures_of_two_mythical_giant_demons%2C_Thotsakan_and_Sahatsadecha%2C_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun%2C_Bangkok.jpg/1280px-The_sculptures_of_two_mythical_giant_demons%2C_Thotsakan_and_Sahatsadecha%2C_guarding_the_eastern_gate_of_the_main_chapel_of_Wat_Arun%2C_Bangkok.jpg",
            alt: "Sculptures of Tossakan and Sahatsadecha at the eastern gate of the main chapel of Wat Arun, Bangkok.",
            credit: "BerryJ / Wikimedia Commons (CC BY-SA 4.0)",
            caption: "Sculptures of Tossakan and Sahatsadecha at the eastern gate of the main chapel of Wat Arun, Bangkok.",
          },
        },
      ],
    },
    {
      id: "ubosot",
      index: "06",
      nav: "Ubosot",
      plate: "The ordination hall",
      caption: "Ubosot (ordination hall) of Wat Arun, Bangkok.",
      sentences: [
        "The ubosot, or ordination hall, stands to the right of the great stupa.",
        "TAT Japan says it was built by Rama II and that the pedestal holds the ashes of the Thonburi king.",
        "Official pages do not publish interior rules for the hall; follow whatever notices are posted on the day.",
      ],
      chips: [],
      checkpoints: [
        {
          id: "ubosot-view",
          kind: 'must-see',
          title: "The ordination hall",
          sentences: [
            "The ubosot, or ordination hall, stands to the right of the great stupa.",
            "TAT Japan says it was built by Rama II and that the pedestal holds the ashes of the Thonburi king.",
            "Official pages do not publish interior rules for the hall; follow whatever notices are posted on the day.",
          ],
          lookFor: [],
          image: {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Ubosot_of_Wat_Arun.jpg/1280px-Ubosot_of_Wat_Arun.jpg",
            alt: "Ubosot (ordination hall) of Wat Arun, Bangkok.",
            credit: "Supanut Arunoprayote / Wikimedia Commons (CC BY 4.0)",
            caption: "Ubosot (ordination hall) of Wat Arun, Bangkok.",
          },
        },
      ],
    },
  ],
}

