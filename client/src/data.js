const data = {
    /************ ENGLISH **************/
    en: {
        title: "English",
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ==========     ADVENTURES CATEGORY     ===========
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        adventures: [
            {
                name: "Sarawak Orangutan Semenggoh Wildlife Centre Tour",
                location: "Semenggoh Wildlife Centre, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description: "Visit one of the main orangutan rehabilitation centers in Sarawak. Ride in an air-conditioned vehicle to the Semenggoh Wildlife Center and stroll the forest trails while trying to spot semi-wild orangutans. Catch a scheduled feeding session if lucky!",
                details: {
                    background: "Established in 1975 as a sanctuary for injured and orphaned orangutans. Now a home for semi-wild orangutans and their babies.",
                    feeding: "Orangutans return to the feeding platform if forest fruits are scarce. Sightings are not guaranteed and depend on forest conditions.",
                    transfer: "20-minute drive from Kuching city to Semenggoh Wildlife Centre.",
                    rehabilitation: "Orangutans are trained to survive in the wild. Some remain partially dependent on humans."
                },
                inclusions: [
                    "Return transfers from Kuching city hotels",
                    "English-speaking guide",
                    "Entrance fees to Semenggoh Wildlife Centre",
                    "Bottled drinking water"
                ],
                exclusions: [
                    "Meals and personal expenses",
                    "Gratuities (optional)"
                ],
                notes: {
                    clothing: "Wear comfortable walking shoes and light, breathable clothing.",
                    weather: "Tours operate rain or shine; bring a raincoat or umbrella.",
                    etiquette: "No flash photography. Maintain a safe distance and follow guide’s instructions.",
                    feedingTime: "Arrive early as feeding starts promptly and lasts about 30–40 minutes.",
                    bestSeason: "Dry season (March–October) for better chances of sightings."
                }
            },
            {
                name: "Rainforest Kayaking",
                location: "Kayaking route along Semadang River, Sarawak, Malaysia (Departure from Kuching city hotels)",
                description: "Discover the Borneo Rainforest from a fresh perspective with this exhilarating kayaking adventure. Glide through tranquil rivers framed by lush greenery, towering trees, and stunning limestone formations. This full-day experience offers a perfect blend of nature, culture, and outdoor fun — away from the usual tourist paths.",
                details: {
                    departure: "Depart from your hotel in an air-conditioned vehicle for a full-day kayaking tour.",
                    kayaking: "Paddle 1.5 to 2 hours along Semadang River, depending on river flow and pace.",
                    highlights: [
                        "Aruang Piin Trusan Mini Waterfall – swim and photograph",
                        "Sibudak Riverbank – hand-feed wild fish and relax",
                        "Body rafting – float gently with the current",
                        "Traditional lunch at a local Bidayuh Village"
                    ]
                },
                inclusions: [
                    "Return transfers from Kuching city hotels",
                    "Professional English-speaking guide/instructor",
                    "Kayak equipment and safety gear (life jacket, helmet, dry bag)",
                    "Bottled drinking water",
                    "Lunch at a Bidayuh Village",
                    "Entrance fees and activity charges"
                ],
                exclusions: [
                    "Personal expenses",
                    "Gratuities (optional)",
                    "Extra snacks or beverages not listed"
                ],
                notes: {
                    clothing: "Wear quick-dry clothes, water shoes or sandals, and bring a change of clothes and towel.",
                    weather: "Tours operate rain or shine; activities may be adjusted depending on river conditions.",
                    fitness: "Basic fitness required; suitable for beginners with no prior kayaking experience.",
                    safety: "Life jackets must be worn at all times during kayaking and body rafting.",
                    age: "Minimum age is 5 years. Children must be accompanied by adults."
                }
            },
            {
                name: "Night Froggy Adventure at Kubah National Park",
                location: "Kubah National Park, Matang, 93050 Kuching, Sarawak, Malaysia",
                description: "Step into the magical world of Kubah National Park after sunset and experience the rainforest come alive with the sounds and sights of the night. This guided night walk focuses on spotting a stunning array of colorful frogs, many of which are endemic to Borneo. An enchanting adventure perfect for nature lovers, wildlife enthusiasts, and photographers alike!",
                details: {
                    departure: "Depart from your hotel in an air-conditioned vehicle and journey approximately 30 minutes to Kubah National Park.",
                    trail: "Guided 3 km roundtrip walk with about 100 meters of elevation gain from the Park Office to the Frog Pond and back.",
                    highlights: [
                        "Over 60 species of frogs including Bornean Horned Frog and Glass Frog",
                        "Potential sightings of stick insects, tarantulas, sleeping birds, or civet cats",
                        "Experienced nature guide",
                        "Nocturnal rainforest experience"
                    ]
                },
                inclusions: [
                    "Return transfers from Kuching city hotels",
                    "Professional English-speaking nature guide",
                    "Entrance fee to Kubah National Park",
                    "Bottled drinking water",
                    "Flashlights/headlamps (loan basis)"
                ],
                exclusions: [
                    "Meals and personal expenses",
                    "Gratuities (optional)",
                    "Personal headlamps (recommended to bring your own)"
                ],
                notes: {
                    clothing: "Wear long-sleeved shirts, long pants, and comfortable hiking shoes. Light rain jackets are recommended.",
                    gear: "Bring insect repellent, personal flashlight/headlamp, and waterproof bags for electronics.",
                    fitness: "Moderate. Some uneven, damp, or muddy ground and gradual climb.",
                    weather: "Tours proceed rain or shine; frogs are often more active after rain!",
                    photography: "Flash photography is allowed for frogs (avoid prolonged flashes).",
                    safety: "Stay close to the group and follow the guide’s instructions.",
                    age: "Suitable for children aged 10 and above."
                }
            },
            {
                name: "Mount Kinabalu Summit Climb",
                location: "Kinabalu Park, 89300 Ranau, Sabah, Malaysia",
                description:
                    "Embark on a once-in-a-lifetime adventure to scale Mount Kinabalu, the highest peak in Borneo and one of Southeast Asia’s most iconic summits. This two-day expedition takes you through lush rainforests, unique alpine landscapes, and across rocky granite peaks, culminating in a sunrise view you will never forget.",
                details: {
                    elevation: "Mount Kinabalu stands at 4,095 meters (13,435 feet) and is a UNESCO World Heritage Site.",
                    biodiversity: "Home to over 5,000 plant species, as well as numerous mammals, birds, and insects.",
                    itinerary: {
                        day1: "Begin at Timpohon Gate and hike 4–6 hours through montane forests to Laban Rata Resthouse (~3,200m elevation).",
                        day2: "Pre-dawn ascent to Low’s Peak for a sunrise summit. Cross granite rock faces and enjoy breathtaking views of the Crocker Range."
                    },
                    challenge: "Strenuous but manageable for hikers with good fitness. Unique flora like pitcher plants and rare orchids can be spotted.",
                    note: "Permits are limited daily to protect the ecosystem. Advance booking is highly recommended."
                },
                inclusions: [
                    "Return transfers from Kota Kinabalu city hotels",
                    "Climbing permit and insurance",
                    "Mountain guide (1 per 5 climbers)",
                    "1 night's accommodation at Laban Rata Resthouse (or similar)",
                    "Meals (Day 1: packed lunch, dinner | Day 2: supper, breakfast)",
                    "Entrance fees to Kinabalu Park",
                    "Certificate of Achievement (for summit climbers)"
                ],
                exclusions: [
                    "Porter services (available at additional cost)",
                    "Personal equipment rental (jackets, walking sticks, gloves, headlamps, etc.)",
                    "Tips and gratuities (optional)",
                    "Travel insurance"
                ],
                notes: {
                    clothing: "Layered thermal clothing, fleece, waterproof jacket, gloves, and beanie recommended for summit morning.",
                    fitness: "Good fitness is required. Prepare with cardio training and stair climbing.",
                    altitude: "Mild altitude sickness may occur. Stay hydrated and ascend gradually.",
                    packing: "Bring a headlamp, walking stick, refillable water bottle, snacks, sunscreen, and basic first-aid kit.",
                    weather: "Summit temperatures may fall below 5°C and weather is unpredictable.",
                    children: "Minimum age typically 16 years; some exceptions apply with parental supervision."
                }
            },
            {
                name: "Bako National Park Adventure",
                location: "Bako National Park, Kuching, Sarawak, Malaysia",
                description:
                    "Venture into the wild beauty of Bako National Park, where ancient rainforests, rugged coastlines, and secluded beaches await. Trek through diverse ecosystems and encounter exotic wildlife, including the rare and iconic proboscis monkey.",
                details: {
                    overview:
                        "Established in 1957, Bako National Park is Sarawak’s oldest and one of its most accessible parks. Despite its small size, it features nearly every type of Bornean vegetation, with landscapes ranging from mangrove swamps to cliffside beaches.",
                    wildlife: [
                        "Proboscis monkeys (unique to Borneo)",
                        "Silver-leaf monkeys",
                        "Long-tailed macaques",
                        "Bearded pigs",
                        "Monitor lizards",
                        "Various bird species"
                    ],
                    trails:
                        "Offers trails of varying difficulty, from easy boardwalks to strenuous jungle treks. Teluk Pandan Kecil trail is a highlight, ending at a hidden beach framed by sandstone cliffs.",
                    accessibility:
                        "Accessible only by boat, adding to the sense of remoteness and adventure."
                },
                inclusions: [
                    "Return transfers from Kuching city hotels",
                    "English-speaking nature guide",
                    "Entrance fees to Bako National Park",
                    "Boat transfers to and from Bako",
                    "Bottled drinking water"
                ],
                exclusions: [
                    "Meals and personal expenses",
                    "Gratuities (optional)",
                    "Travel insurance"
                ],
                notes: {
                    clothing:
                        "Lightweight, quick-drying clothes; good hiking shoes or sandals with grip; sun hat.",
                    bring:
                        "Raincoat, insect repellent, sunscreen, towel, spare clothes, waterproof bag for electronics.",
                    etiquette:
                        "Keep a safe distance from wildlife, do not feed animals, and follow the guide’s instructions.",
                    weather:
                        "Tours operate rain or shine. Be prepared for sudden tropical showers.",
                    fitness:
                        "Moderate fitness level recommended due to steep and slippery trails.",
                    bestSeason:
                        "Dry season (March–October) offers better hiking conditions and higher chance of wildlife sightings."
                }
            },
            {
                name: "Mulu Caves Adventure Tour",
                location: "Gunung Mulu National Park, Mulu, Sarawak, Malaysia",
                description:
                    "Embark on a breathtaking journey deep beneath the earth at Gunung Mulu National Park, home to some of the world’s largest and most magnificent cave systems. Marvel at vast chambers, underground rivers, and dramatic limestone formations on an unforgettable underground adventure.",
                details: {
                    overview:
                        "UNESCO World Heritage Site known for vast limestone cave systems and rich biodiversity.",
                    highlights: [
                        "Deer Cave: Among the world’s largest cave passages, famous for its huge entrance and nightly bat exodus.",
                        "Clearwater Cave: Stunning subterranean river with intricate limestone formations.",
                        "Sarawak Chamber: World’s largest known cave chamber by area.",
                        "Guided cave tours with spectacular stalactites, stalagmites, and cathedral-like formations.",
                        "Optional: Extreme caving experiences for adventurous explorers.",
                        "Mulu Pinnacles Trek: Challenging rainforest trek leading to jagged limestone spires and scenic views."
                    ],
                    warning:
                        "⚠️ Advanced cave exploration is an extreme sport requiring specialized gear, expert guidance, and high fitness. Risks include navigation challenges, flash floods, and fragile formations. Only suitable for experienced cavers."
                },
                inclusions: [
                    "Return transfers from Mulu Airport or nearby hotels",
                    "Entrance fees to Gunung Mulu National Park",
                    "Guided tours of major caves (Deer Cave, Lang's Cave, Clearwater Cave, and Wind Cave)",
                    "English-speaking local guide",
                    "Bottled drinking water"
                ],
                exclusions: [
                    "Meals and personal expenses",
                    "Travel insurance (strongly recommended)",
                    "Specialized extreme caving tours (optional and bookable separately)"
                ],
                notes: {
                    clothing:
                        "Comfortable trekking clothes, non-slip footwear, rain jacket.",
                    bring:
                        "Headlamp/torchlight with extra batteries, insect repellent, dry bag for electronics, spare clothes.",
                    weather:
                        "Tropical and humid all year; expect frequent rain.",
                    fitness:
                        "Moderate fitness for standard tours; advanced level required for Pinnacles and extreme caving.",
                    bestSeason:
                        "Dry season (June–September) offers ideal conditions for trekking and cave exploration."
                }
            },
            {
                name: "Borneo Whitewater Rafting",
                location: "Padas River, Beaufort, Sabah, Malaysia",
                description:
                    "Prepare for an adrenaline-charged adventure on the Padas River, one of Malaysia’s wildest and most exhilarating whitewater rafting destinations. Navigate roaring rapids surrounded by breathtaking rainforest landscapes — a thrilling experience for seasoned rafters.",
                details: {
                    overview:
                        "The Padas River features Class III and IV rapids, delivering one of Borneo’s most extreme rafting experiences. Best suited for experienced rafters.",
                    highlights: [
                        "Intense Rapids: Fast currents, high-speed drops, and tight turns require strong teamwork and skill.",
                        "Scenic Journey: Lush rainforest surroundings with occasional wildlife sightings.",
                        "Adrenaline Rush: Every rapid presents a new challenge and thrill."
                    ],
                    warning:
                        "⚠️ Padas River rafting is considered an extreme sport. Risks include capsizing and strong undercurrents. Participants must be physically fit, strong swimmers, and ideally experienced in rafting. Professional guides and mandatory safety gear provided."
                },
                inclusions: [
                    "Return transfers from Kota Kinabalu (including train ride to rafting site)",
                    "Professional rafting guides",
                    "All rafting equipment (helmet, paddle, life jacket)",
                    "Safety briefing and training session",
                    "Packed lunch or local buffet meal",
                    "Insurance coverage for rafting activity"
                ],
                exclusions: [
                    "Personal expenses",
                    "Additional insurance beyond standard coverage (optional but recommended)"
                ],
                notes: {
                    clothing:
                        "Wear quick-dry sportswear and secure footwear (no flip-flops). Bring a change of clothes.",
                    bring:
                        "Waterproof bag, sunscreen, towel, and any personal medication.",
                    weather:
                        "Weather-dependent activity. Tours may be canceled during unsafe river conditions.",
                    fitness:
                        "High fitness level required. Only suitable for individuals in good physical condition.",
                    bestSeason:
                        "Year-round activity, with more intense conditions during the rainy season (November–February)."
                }
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // =============    CULTURE CATEGORY    =============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        culture: [
            {
                name: "Batang Ai Lake and Tribal Experience",
                location: "Semenggoh Wildlife Centre, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description:
                    "Journey deep into the heart of Sarawak to Batang Ai Lake, a breathtaking gateway to pristine rainforests, remote Iban tribal communities, and incredible wildlife.",
                details: {
                    overview:
                        "275 km from Kuching, Batang Ai is home to Sarawak’s oldest Iban settlements, offering a rich blend of history, nature, and indigenous culture.",
                    highlights: [
                        "Cruise across Batang Ai Lake surrounded by lush hills.",
                        "Visit an authentic Iban longhouse and enjoy traditional lunch.",
                        "Witness blowpipe hunting and storytelling traditions.",
                        "Optional jungle trek for wildlife sightings, including wild orangutans."
                    ]
                },
                inclusions: [
                    "Return transport from Kuching",
                    "Boat ride across Batang Ai Lake",
                    "Visit to an Iban longhouse",
                    "Traditional Iban-style lunch",
                    "Cultural demonstrations and optional trek",
                    "English-speaking guide"
                ],
                exclusions: [
                    "Personal expenses",
                    "Trekking gear for longer hikes"
                ],
                notes: {
                    clothing: "Outdoor wear, trekking shoes, hat, and rain jacket.",
                    bring: "Insect repellent, sunscreen, water, optional gifts for hosts.",
                    fitness: "Moderate — includes walking and optional jungle trek.",
                    weather: "Operates rain or shine, with modifications in severe weather."
                }
            },

            {
                name: "Lemanak River & Tribal Induction",
                location: "Semenggoh Wildlife Centre, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description:
                    "Embark on a cultural journey along the Lemanak River with an overnight stay at a traditional Iban longhouse and immersive tribal experiences.",
                details: {
                    highlights: [
                        "Scenic drive and pepper farm stop",
                        "Longboat ride on the Lemanak River",
                        "Overnight stay at Serubah Longhouse",
                        "Cultural performances and storytelling",
                        "Guided jungle walk to tribal burial grounds",
                        "Traditional survival skills demonstration"
                    ]
                },
                inclusions: [
                    "Return transport from Kuching",
                    "Longboat transfer",
                    "Overnight longhouse stay",
                    "Iban-style meals",
                    "Cultural and jungle activities",
                    "English-speaking guide"
                ],
                exclusions: [
                    "Personal expenses",
                    "Optional tips",
                    "Alcoholic beverages"
                ],
                notes: {
                    clothing: "Outdoor wear, trekking shoes, rain jacket.",
                    bring: "Insect repellent, flashlight, toiletries, water, gifts for hosts.",
                    fitness: "Easy to moderate activities with rustic stay."
                }
            },

            {
                name: "Sarawak Cultural Village",
                location: "Sarawak Cultural Village, Pantai Damai, 93050 Kuching, Sarawak, Malaysia",
                description:
                    "Explore Borneo’s diverse indigenous cultures in a living museum at the foot of Mount Santubong.",
                details: {
                    highlights: [
                        "Explore authentic ethnic longhouses",
                        "Live traditional performances and music",
                        "Hands-on craft workshops (weaving, beadwork)",
                        "Major festivals like Gawai Dayak and Rainforest World Music Festival"
                    ]
                },
                inclusions: [
                    "Entrance fees",
                    "Access to longhouses and exhibits",
                    "Cultural performances",
                    "Craft sessions with artisans"
                ],
                exclusions: [
                    "Personal expenses",
                    "Food and drinks"
                ],
                notes: {
                    bring: "Comfortable clothes, walking shoes, water, hat, sunscreen.",
                    time: "2–3 hours for full experience.",
                    etiquette: "Photography usually allowed, but be respectful."
                }
            },

            {
                name: "Kota Kinabalu Handicraft Market",
                location: "Kota Kinabalu Handicraft Market, Jalan Tun Razak, Kota Kinabalu, Sabah, Malaysia",
                description:
                    "Explore Sabah’s cultural identity through handmade crafts, textiles, and traditional goods in a vibrant open-air market.",
                details: {
                    highlights: [
                        "Wide range of indigenous handicrafts",
                        "Handwoven baskets, beadwork, carvings",
                        "Meet artisans and hear their cultural stories",
                        "Colorful displays of traditional goods and local snacks"
                    ]
                },
                inclusions: [
                    "Market access and vendor interaction"
                ],
                exclusions: [
                    "Personal purchases",
                    "Food and drinks"
                ],
                notes: {
                    bring: "Cash, camera, comfortable clothing.",
                    time: "1–2 hours for thorough exploration.",
                    bestTime: "Morning or late afternoon for best selection and fewer crowds."
                }
            },

            {
                name: "Desa Dairy Farm",
                location: "Desa Dairy Farm, Mesilau, 89300 Ranau, Sabah, Malaysia",
                description:
                    "Experience modern dairy farming with traditional Kadazan-Dusun cultural insights at the foot of Mount Kinabalu.",
                details: {
                    highlights: [
                        "Hands-on dairy farming (milking, feeding)",
                        "Learn about Kadazan-Dusun agricultural traditions",
                        "Interactive cultural exhibits and local food tasting",
                        "Stunning views of Mount Kinabalu",
                        "Sustainability-focused practices"
                    ]
                },
                inclusions: [
                    "Guided farm tour",
                    "Cultural exhibits",
                    "Farm activities",
                    "Sampling local delicacies"
                ],
                exclusions: [
                    "Personal purchases",
                    "Tips and gratuities"
                ],
                notes: {
                    bring: "Comfortable clothes, camera, sunscreen.",
                    time: "2–3 hours.",
                    bestTime: "Early morning or late afternoon."
                }
            },

            {
                name: "Long Pasia Village",
                location: "Long Pasia, 89308, Sabah, Malaysia",
                description:
                    "Discover the remote mountain village of Long Pasia and experience the traditional life of the Lundayeh people through homestays, rituals, and treks.",
                details: {
                    highlights: [
                        "Stay in traditional longhouses",
                        "Learn Lundayeh customs and spiritual beliefs",
                        "Participate in traditional crafts and ceremonies",
                        "Trek to waterfalls, rivers, and jungle trails",
                        "Disconnect from modern life and connect with nature"
                    ]
                },
                inclusions: [
                    "Homestay with local families",
                    "Home-cooked meals",
                    "Cultural tours and workshops",
                    "Trekking to natural attractions",
                    "Ceremonial participation if available"
                ],
                exclusions: [
                    "Personal purchases",
                    "Tips and gratuities"
                ],
                notes: {
                    bring: "Trekking clothes, camera, insect repellent.",
                    time: "2–3 days for full experience.",
                    bestTime: "Dry season (April–October)."
                }
            },

            {
                name: "Poring Hot Springs",
                location: "Poring Hot Springs, Ranau, Sabah, Malaysia",
                description:
                    "Unwind in natural mineral pools and explore the cultural traditions of the Kadazan-Dusun people in a peaceful rainforest setting.",
                details: {
                    highlights: [
                        "Soak in therapeutic hot springs",
                        "Learn about the cultural significance of the springs",
                        "Canopy walkway with rainforest views",
                        "Nature trekking and wildlife watching",
                        "Indigenous healing traditions"
                    ]
                },
                inclusions: [
                    "Access to hot spring pools",
                    "Guided cultural tours",
                    "Canopy walkway",
                    "Nature trails and trekking options"
                ],
                exclusions: [
                    "Personal purchases",
                    "Tips and gratuities"
                ],
                notes: {
                    bring: "Swimwear, comfortable shoes, insect repellent, camera.",
                    time: "1 day recommended.",
                    bestTime: "Dry season (April–October)."
                }
            },

            {
                name: "Niah Caves",
                location: "Niah Caves National Park, 98000 Miri, Sarawak, Malaysia",
                description:
                    "Explore prehistoric cave art and archaeological discoveries in one of Southeast Asia’s oldest inhabited sites, intertwined with Iban tribal legends.",
                details: {
                    highlights: [
                        "Ancient cave paintings over 40,000 years old",
                        "Learn about early human settlers and archaeological finds",
                        "Hear Iban folklore tied to the caves",
                        "Rainforest trail with indigenous plant knowledge"
                    ]
                },
                inclusions: [
                    "Guided cave tour",
                    "Rainforest walk",
                    "Cultural insights from local guides"
                ],
                exclusions: [
                    "Personal purchases",
                    "Tips and gratuities"
                ],
                notes: {
                    bring: "Walking shoes, camera, sunscreen, insect repellent, water.",
                    time: "2–3 hours minimum.",
                    bestTime: "Dry season (April–October)."
                }
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // =============    NATURE CATEGORY     =============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        nature: [
            {
                name: "Kinabalu and Deramakot Wildlife",
                location: "Kinabalu Park, Deramakot Forest Reserve, Sabah, Malaysia",
                description: "Combine the beauty of Borneo’s highest peak with thrilling wildlife safaris in Deramakot Forest Reserve — a journey rich in biodiversity, healing hot springs, and eco-tourism.",
                highlights: [
                    "Explore Kinabalu Park, a UNESCO World Heritage Site",
                    "Enjoy Luanti Fish Spa in a natural river",
                    "Go on day & night safari drives in Deramakot to spot orangutans, pygmy elephants, and more"
                ],
                inclusions: [
                    "Safari drives through Deramakot Forest Reserve",
                    "Guided nature walks and educational wildlife talks",
                    "Opportunities to encounter endangered species in the wild"
                ],
                exclusions: [
                    "Personal purchases",
                    "Tips and gratuities"
                ],
                notes: {
                    bring: "Walking shoes, binoculars, camera, sunscreen, insect repellent, hat",
                    duration: "3–4 days recommended",
                    bestSeason: "Dry season (April–October)"
                }
            },
            {
                name: "Danum Valley Conservation Area",
                location: "Danum Valley, Lahad Datu, Sabah, Malaysia",
                description: "Explore one of Borneo’s last primary rainforests, home to endangered wildlife, canopy trails, waterfalls, and pristine jungle scenery.",
                highlights: [
                    "Wildlife: Orangutans, pygmy elephants, Sumatran rhinoceros",
                    "Canopy walkways and birdwatching towers",
                    "Hidden waterfalls, streams, and rainforest treks"
                ],
                inclusions: [
                    "Accommodation at Borneo Rainforest Lodge or Lupa Masa Jungle Camp",
                    "Daily guided treks and wildlife tours",
                    "Meals and access to canopy trails"
                ],
                exclusions: [
                    "Personal expenses",
                    "Gratuities",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Trekking shoes, insect repellent, camera, rain gear, personal essentials",
                    bestSeason: "Dry season (April–October)"
                }
            },
            {
                name: "Sepilok Orangutan Rehabilitation Centre",
                location: "Sepilok, Sandakan, Sabah, Malaysia",
                description: "A conservation center dedicated to rehabilitating orphaned orangutans and releasing them back into the wild.",
                highlights: [
                    "Daily orangutan feeding sessions",
                    "Guided forest walks through Kabili-Sepilok Forest",
                    "Educational talks and forest restoration exhibits"
                ],
                inclusions: [
                    "Entrance fee to the centre",
                    "Guided walks and access to Rainforest Discovery Centre"
                ],
                exclusions: [
                    "Personal expenses",
                    "Gratuities",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Rainforest shoes, insect repellent, binoculars, rain gear",
                    bestSeason: "Year-round (dry season preferred)"
                }
            },
            {
                name: "Labuk Bay Proboscis Monkey Sanctuary",
                location: "Off Jalan Labuk, Sandakan, Sabah, Malaysia",
                description: "See Borneo’s endemic proboscis monkeys up close in their natural mangrove forest habitat.",
                highlights: [
                    "Viewing platforms for observing monkeys up close",
                    "Silver-leaf monkeys, otters, hornbills",
                    "Educational conservation talks"
                ],
                inclusions: [
                    "Sanctuary entrance fee",
                    "Guided wildlife education",
                    "Access to platforms and trails"
                ],
                exclusions: [
                    "Personal expenses",
                    "Gratuities",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Walking shoes, insect repellent, binoculars, rain gear",
                    bestSeason: "March–October (early morning or late afternoon preferred)"
                }
            },
            {
                name: "Tunku Abdul Rahman Marine Park",
                location: "Kota Kinabalu, Sabah, Malaysia",
                description: "Island-hop across five stunning islands with coral reefs, marine life, and beautiful beaches perfect for snorkeling and diving.",
                highlights: [
                    "Snorkeling and diving with sea turtles and reef fish",
                    "Island trails, white sand beaches, and scenic hikes",
                    "Marine biodiversity and tropical beauty"
                ],
                inclusions: [
                    "Boat transfer from Kota Kinabalu",
                    "Access to islands, beaches, and trails",
                    "Optional guided snorkeling/diving tours"
                ],
                exclusions: [
                    "Scuba gear rental",
                    "Personal expenses",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Swimwear, sunscreen, camera, snorkeling gear, insect repellent",
                    bestSeason: "March–October (best conditions for water sports)"
                }
            },
            {
                name: "Selingan Turtle Island",
                location: "Selingan Island, Sabah, Malaysia",
                description: "Witness turtle nesting and hatchling releases at one of Borneo’s most important marine sanctuaries.",
                highlights: [
                    "Night-time turtle nesting tours",
                    "Egg collection, tagging, and hatchling release",
                    "Snorkeling and beach relaxation during the day"
                ],
                inclusions: [
                    "Boat ride from Sandakan",
                    "Ranger-guided turtle tour",
                    "Optional snorkeling gear"
                ],
                exclusions: [
                    "Personal expenses",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Swimwear, towel, insect repellent, camera, snorkeling gear",
                    bestSeason: "July–October (higher nesting frequency)"
                }
            },
            {
                name: "Klias Wetlands River Cruise",
                location: "Klias Wetlands, Beaufort, Sabah, Malaysia",
                description: "Experience a peaceful river safari through mangroves, spotting proboscis monkeys and enjoying a dazzling firefly show.",
                highlights: [
                    "Wildlife spotting: monkeys, kingfishers, hornbills",
                    "Magical firefly displays at sunset",
                    "Local buffet dinner in a tranquil riverside setting"
                ],
                inclusions: [
                    "River cruise and wildlife tour",
                    "Buffet dinner with local dishes",
                    "Firefly watching session"
                ],
                exclusions: [
                    "Personal expenses",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Binoculars, camera, insect repellent, comfy clothing",
                    bestSeason: "Late afternoon to evening (March–October best)"
                }
            },
            {
                name: "Ulu Temburong National Park",
                location: "Temburong District, Brunei",
                description: "A protected rainforest sanctuary in Brunei featuring canopy walks, wildlife sightings, hiking trails, and eco-lodges.",
                highlights: [
                    "Canopy walkway with panoramic rainforest views",
                    "Jungle treks and clear river swimming",
                    "Rich biodiversity: hornbills, lorises, macaques"
                ],
                inclusions: [
                    "Guided rainforest tours and canopy walk",
                    "Eco-lodge accommodation",
                    "River swimming experience"
                ],
                exclusions: [
                    "Personal expenses",
                    "Travel insurance"
                ],
                notes: {
                    bring: "Hiking shoes, light tropical clothing, swimwear, insect repellent, waterproof bag",
                    bestSeason: "March–October (dry season best for outdoor activities)"
                }
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // =============     TOUR PACKAGES      =============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        package: [
            {
                name: "Wild Borneo: Wildlife & Tribal Experience",
                duration: "5 Days 4 Nights",
                price: "From RM2,880 per person",
                image: "wild_borneo.jpg",
                includes: ["Accommodation", "Transport", "Park entrance", "Guide", "Meals as stated"],
                perfectFor: "Cultural explorers and nature lovers",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "9:00 AM", activity: "Arrival and transfer to Semenggoh Wildlife Centre" },
                    { time: "2:00 PM", activity: "Orangutan feeding session" },
                    { time: "7:00 PM", activity: "Dinner and briefing at local lodge" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "9:00 AM", activity: "Depart to Bako National Park" },
                    { time: "1:00 PM", activity: "Jungle trekking and wildlife spotting" },
                    { time: "6:00 PM", activity: "Coastal trail exploration and return" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "8:00 AM", activity: "Transfer to Lemanak River" },
                    { time: "2:00 PM", activity: "Iban tribal experience and river cruise" },
                    { time: "7:00 PM", activity: "Traditional Iban dinner and storytelling" }
                    ]
                },
                {
                    day: "Day 4",
                    schedule: [
                    { time: "9:00 AM", activity: "Jungle walk around Batang Ai" },
                    { time: "1:00 PM", activity: "Cultural activities with longhouse residents" },
                    { time: "6:00 PM", activity: "Local cooking demo and dinner" }
                    ]
                },
                {
                    day: "Day 5",
                    schedule: [
                    { time: "10:00 AM", activity: "Visit Sarawak Cultural Village" },
                    { time: "1:00 PM", activity: "Interactive ethnic performances" },
                    { time: "4:00 PM", activity: "Departure and transfer to airport" }
                    ]
                }
                ]
            },
            {
                name: "Caves & Rainforest Expedition",
                duration: "4 Days 3 Nights",
                price: "From RM2,350 per person",
                image: "caves.jpg",
                includes: ["Domestic flights", "Accommodation", "Permits", "Guide"],
                perfectFor: "Adventure seekers, photographers, and nature buffs",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "10:00 AM", activity: "Flight to Mulu, check-in at lodge" },
                    { time: "2:00 PM", activity: "Visit Deer and Lang Caves" },
                    { time: "7:00 PM", activity: "Bat exodus viewing and dinner" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "9:00 AM", activity: "Boat ride to Clearwater and Wind Caves" },
                    { time: "1:00 PM", activity: "Picnic lunch and swimming" },
                    { time: "6:00 PM", activity: "Free time and overnight at Mulu" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "8:00 AM", activity: "Flight to Niah, explore Niah Caves" },
                    { time: "1:00 PM", activity: "Visit prehistoric painting sites" },
                    { time: "7:00 PM", activity: "Froggy night adventure at Kubah" }
                    ]
                },
                {
                    day: "Day 4",
                    schedule: [
                    { time: "9:00 AM", activity: "Rainforest kayaking adventure" },
                    { time: "1:00 PM", activity: "Lunch and return equipment" },
                    { time: "4:00 PM", activity: "Departure from airport" }
                    ]
                }
                ]
            },
            {
                name: "Mount Kinabalu & Highlands Discovery",
                duration: "4 Days 3 Nights",
                price: "From RM2,750 per person",
                image: "mount.jpg",
                includes: ["Climbing permit", "Mountain guide", "Meals", "Accommodation"],
                perfectFor: "Fitness-focused travelers, adventure lovers",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "9:00 AM", activity: "Arrive at Kinabalu Park HQ" },
                    { time: "1:00 PM", activity: "Check gear and orientation" },
                    { time: "6:00 PM", activity: "Dinner and overnight at park lodge" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "7:00 AM", activity: "Start summit climb to Panalaban Base Camp" },
                    { time: "12:00 PM", activity: "Lunch and rest at base camp" },
                    { time: "7:00 PM", activity: "Early sleep for summit push" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "2:00 AM", activity: "Climb to Low's Peak for sunrise" },
                    { time: "9:00 AM", activity: "Descent and lunch at base" },
                    { time: "3:00 PM", activity: "Relax at Poring Hot Springs" }
                    ]
                },
                {
                    day: "Day 4",
                    schedule: [
                    { time: "10:00 AM", activity: "Visit Desa Dairy Farm" },
                    { time: "1:00 PM", activity: "Local lunch and souvenir stop" },
                    { time: "4:00 PM", activity: "Departure" }
                    ]
                }
                ]
            },
            {
                name: "Wildlife Wonders of Sabah",
                duration: "6 Days 5 Nights",
                price: "From RM3,980 per person",
                image: "wildlife.jpg",
                includes: ["Accommodation", "Internal transport", "Permits", "Meals", "Guide"],
                perfectFor: "Wildlife enthusiasts and photographers",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "9:00 AM", activity: "Arrive in Sandakan, visit Sepilok Orangutan Centre" },
                    { time: "2:00 PM", activity: "Visit Bornean Sun Bear Conservation Centre" },
                    { time: "7:00 PM", activity: "Dinner at rainforest lodge" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "9:00 AM", activity: "Labuk Bay Proboscis Monkey Sanctuary" },
                    { time: "2:00 PM", activity: "Travel to Kinabatangan" },
                    { time: "5:00 PM", activity: "River cruise wildlife spotting" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "6:00 AM", activity: "Morning river cruise" },
                    { time: "12:00 PM", activity: "Transfer to Danum Valley" },
                    { time: "8:00 PM", activity: "Night jungle walk" }
                    ]
                },
                {
                    day: "Day 4",
                    schedule: [
                    { time: "9:00 AM", activity: "Trekking and wildlife tracking" },
                    { time: "2:00 PM", activity: "Jungle canopy observation" },
                    { time: "7:00 PM", activity: "Leisure at eco-lodge" }
                    ]
                },
                {
                    day: "Day 5",
                    schedule: [
                    { time: "8:00 AM", activity: "Transfer to Deramakot Forest Reserve" },
                    { time: "3:00 PM", activity: "Evening drive to spot rare wildlife" },
                    { time: "9:00 PM", activity: "Overnight in field station" }
                    ]
                },
                {
                    day: "Day 6",
                    schedule: [
                    { time: "7:00 AM", activity: "Final morning wildlife watch" },
                    { time: "12:00 PM", activity: "Return to city" },
                    { time: "3:00 PM", activity: "Departure" }
                    ]
                }
                ]
            },
            {
                name: "Borneo Marine & Island Getaway",
                duration: "3 Days 2 Nights",
                price: "From RM1,950 per person",
                image: "island.jpg",
                includes: ["Ferry", "Meals", "Snorkel gear", "Park fees"],
                perfectFor: "Beachgoers, honeymooners, families",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "10:00 AM", activity: "Ferry to Selingan Turtle Island" },
                    { time: "2:00 PM", activity: "Beach time and turtle briefing" },
                    { time: "9:00 PM", activity: "Turtle nesting watch" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "10:00 AM", activity: "Transfer to Tunku Abdul Rahman Marine Park" },
                    { time: "1:00 PM", activity: "Snorkeling and diving sessions" },
                    { time: "7:00 PM", activity: "Beachside dinner" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "9:00 AM", activity: "Kota Kinabalu Handicraft Market" },
                    { time: "1:00 PM", activity: "Lunch and final shopping" },
                    { time: "4:00 PM", activity: "Departure" }
                    ]
                }
                ]
            },
            {
                name: "Adrenaline Borneo: Rivers & Jungle",
                duration: "3 Days 2 Nights",
                price: "From RM1,850 per person",
                image: "jungle.jpg",
                includes: ["Equipment", "Accommodation", "Guide", "Meals"],
                perfectFor: "Adventure lovers, groups of friends",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "9:00 AM", activity: "Arrival and rafting safety briefing" },
                    { time: "11:00 AM", activity: "Whitewater rafting on Padas/Kiulu River" },
                    { time: "7:00 PM", activity: "Dinner and campfire night" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "10:00 AM", activity: "Klias Wetlands Cruise" },
                    { time: "5:00 PM", activity: "Sunset view and firefly watching" },
                    { time: "8:00 PM", activity: "Overnight at eco-lodge" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "9:00 AM", activity: "Optional Ulu Temburong tour" },
                    { time: "1:00 PM", activity: "Canopy walk and waterfall hike" },
                    { time: "5:00 PM", activity: "Return and departure" }
                    ]
                }
                ]
            },
            {
                name: "Long Pasia & Hidden Villages",
                duration: "4 Days 3 Nights",
                price: "From RM2,480 per person",
                image: "villages.jpg",
                includes: ["4WD transfer", "Homestay meals", "Local guides"],
                perfectFor: "Off-the-beaten-path explorers and cultural travelers",
                itinerary: [
                {
                    day: "Day 1",
                    schedule: [
                    { time: "7:00 AM", activity: "4WD journey to Long Pasia" },
                    { time: "1:00 PM", activity: "Homestay check-in and rest" },
                    { time: "6:00 PM", activity: "Welcome dinner with hosts" }
                    ]
                },
                {
                    day: "Day 2",
                    schedule: [
                    { time: "9:00 AM", activity: "Jungle trekking and waterfalls" },
                    { time: "2:00 PM", activity: "Foraging and traditional lunch" },
                    { time: "7:00 PM", activity: "Bonfire and story night" }
                    ]
                },
                {
                    day: "Day 3",
                    schedule: [
                    { time: "10:00 AM", activity: "Explore Lundayeh cultural rituals" },
                    { time: "3:00 PM", activity: "Hands-on craft or cooking" },
                    { time: "8:00 PM", activity: "Cultural performance night" }
                    ]
                },
                {
                    day: "Day 4",
                    schedule: [
                    { time: "9:00 AM", activity: "Farewell breakfast" },
                    { time: "11:00 AM", activity: "Return 4WD journey" },
                    { time: "5:00 PM", activity: "Departure" }
                    ]
                }
                ]
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // =================      FAQ       =================
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        faq: [
            {
                description: "Got questions? Here are some of the most common ones we hear.",
            },
            {
                question: "Do I need to purchase travel insurance?",
                answer: "Yes. While it is not mandatory for all packages, we strongly recommend purchasing comprehensive travel insurance to protect yourself against medical emergencies, cancellations, or lost baggage."
            },
            {
                question: "Can I customize a tour?",
                answer: "Absolutely. We offer tailor-made itineraries to suit your interests, schedule, and group size. Contact us to start building your personalized adventure."
            },
            {
                question: "Is airport pickup included in the package?",
                answer: "Most of our packages include airport transfers. Please refer to the individual tour descriptions or reach out to us for confirmation."
            },
            {
                question: "What happens in case of bad weather?",
                answer: "Your safety is our priority. In the event of extreme weather conditions, certain activities may be rescheduled or replaced with safer alternatives. We appreciate your flexibility and understanding."
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ==============      Blog Post       ==============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        blogPost: [
            {
                id: 1,
                title: "Discover the Heart of Borneo Through Educational Travel",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxp83xfIWQVRvzMh5-57ub5nybkAc1P1nKpg&s",
                excerpt: "Explore Borneo’s ecosystems, wildlife, and indigenous cultures through immersive, meaningful educational journeys.",
                content: `Borneo is a land where nature and culture come together to create a destination that is as enlightening as it is awe-inspiring. For those who crave deeper meaning in their journeys, educational travel in Borneo offers a unique and transformative experience. Rather than simply observing from a distance, visitors are encouraged to participate, learn, and engage directly with the island's ecosystems, wildlife, and indigenous communities.

                    The journey often begins in places like the Semenggoh Wildlife Centre or the Sepilok Orangutan Rehabilitation Centre, where travelers learn firsthand about the conservation efforts to protect endangered species. These sanctuaries not only give orangutans a second chance at life in the wild but also educate visitors about the threats these animals face due to deforestation and habitat loss. It’s one thing to read about wildlife conservation, but it’s another to see a rehabilitated orangutan swing freely through the trees.

                    Educational experiences don’t end with wildlife. In places like the Sarawak Cultural Village or the longhouses of Batang Ai and Lemanak River, tourists are immersed in the traditions, stories, and crafts of Borneo’s many ethnic groups. You can learn to cook traditional dishes, witness tribal dances, or even participate in ceremonies. These moments create an emotional connection to the people and cultures of Borneo that typical tourist activities often overlook.

                    For those interested in ecology and geology, destinations like Mulu Caves and the Danum Valley Conservation Area serve as open-air classrooms. Guided tours through ancient limestone formations or primary rainforests allow travelers to explore biodiversity in one of the world’s most ecologically rich areas. These tours are often led by researchers or naturalists who provide scientific insights in an engaging and accessible way.

                    Educational travel in Borneo is perfect for school groups, university students, families, or any traveler who wants to go beyond the surface. These experiences nurture curiosity, inspire action, and instill a profound respect for the environment and cultural heritage of Borneo. In the end, travelers leave not only with photographs and souvenirs but with knowledge, empathy, and a renewed perspective on the world.`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "Educational Travel",
                tags: ["Borneo", "Educational Travel", "Wildlife Conservation", "Cultural Immersion"]
            },
            {
                id: 2,
                title: "Travel with Purpose: Why Sustainable Tourism in Borneo Matters",
                image: "https://www.rainforesttrust.org/app/uploads/2022/01/pygmy-elephants-aspect-ratio-1920-1300.jpg",
                excerpt: "Discover how sustainable tourism in Borneo preserves biodiversity and empowers communities while offering meaningful experiences.",
                content: `In today’s world, travel must be more than indulgence—it must be responsible. Sustainable tourism is essential, especially in biodiversity hotspots like Borneo, where the impact of mass tourism and industrial development can be severe. Choosing to travel sustainably is one of the most impactful ways tourists can contribute to the protection of the environment and the well-being of local communities.

                    Borneo is home to countless endangered species, including the Bornean orangutan, pygmy elephant, and proboscis monkey. It is also a land of complex ecosystems and ancient cultures. Sustainable tourism ensures that when travelers visit, they leave these treasures intact for future generations. This involves choosing eco-certified lodges, minimizing waste, supporting community-based tourism, and respecting local customs.

                    At destinations like the Danum Valley or the Kinabatangan River, sustainable tourism practices include low-impact accommodations, solar energy use, and locally sourced food. Tour operators hire local guides, who not only provide authentic experiences but also ensure that tourism revenue stays within the community. This not only provides livelihoods but also encourages the preservation of traditions and the environment.

                    Visiting tribal communities like those along the Lemanak River or in Long Pasia becomes a mutually enriching exchange when done sustainably. Tourists gain insight into indigenous knowledge and culture, while communities benefit economically and socially. Importantly, tourism can also be a powerful incentive for conservation—if communities see value in preserving their natural surroundings because of tourism, they are more likely to protect them.

                    Sustainable tourism doesn’t require sacrificing comfort. It’s about making better choices—using refillable water bottles, avoiding wildlife exploitation, and traveling in small groups to reduce environmental impact. It’s a shift from being a consumer to being a conscious traveler.

                    Traveling with purpose in Borneo is a commitment to stewardship. It means supporting a future where tourism and conservation go hand in hand. The reward? A more fulfilling travel experience, deeper connections, and the peace of knowing your journey is part of a greater good.`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "Sustainable Travel",
                tags: ["Borneo", "Sustainable Travel", "Eco-Tourism", "Community Empowerment"]
            },
            {
                id: 3,
                title: "A Life-Changing Journey: My Travel Diary from Borneo",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6vF6hFwLEUZwhLKDZlY_KL4g45YOHU867A&s",
                excerpt: "Follow one traveler’s unforgettable journey through Borneo—from climbing Mount Kinabalu to heartfelt cultural connections in Long Pasia.",
                content: `There are vacations, and then there are journeys that change the way you see the world. My recent trip to Borneo was definitely the latter. From towering peaks to steamy jungles, and from tribal villages to pristine marine parks, every step was a revelation.

                    It began with a challenging climb up Mount Kinabalu. I remember the moment I stood at Low's Peak at sunrise—the sky painted in hues of orange and purple, clouds swirling below my feet. It wasn’t just about reaching the summit; it was about the friendships formed with fellow climbers, the guidance of our patient mountain guides, and the sense of accomplishment that comes from pushing your limits.

                    From there, I headed to the Danum Valley Conservation Area. No phone signal, no crowds—just dense jungle and the sounds of nature. I spent my days hiking with a naturalist guide who could spot a hornbill from hundreds of meters away. Nights were equally magical: fireflies glowing like lanterns, the calls of gibbons echoing through the forest, and even a rare sighting of a clouded leopard.

                    But what truly stayed with me was my time in the village of Long Pasia. I stayed with a local family, helped prepare meals, and joined in traditional evening gatherings. They taught me how to harvest jungle herbs, showed me their sacred sites, and shared their dreams for the future. It wasn’t just cultural exchange—it was a heartfelt connection.

                    My last days were spent by the sea, snorkeling in the coral-rich waters of Tunku Abdul Rahman Marine Park. After so much forest, the marine life felt like another world altogether—colorful, peaceful, alive.

                    Looking back, Borneo offered not just adventure, but depth. I came back with more than memories—I came back inspired. This place has a soul, and once you feel it, you never forget.`,
                author: "Lim Yi Ting",
                date: "2025-06-24",
                category: "Travel Diary",
                tags: ["Borneo", "Travel Diary", "Mount Kinabalu", "Cultural Experience", "Marine Life"]
            },
            {
                id: 4,
                title: "Top 5 Ways to Travel Sustainably in Borneo",
                image: "https://media.audleytravel.com/-/media/images/home/southeast-asia/borneo/letterbox-images/hd-hero-images/istock_24697573_female_orangutan_borneo_15975736_3000x1000.jpg?q=79&w=1920&h=685",
                excerpt: "Make your journey count—here are five simple and effective ways to travel responsibly and protect Borneo’s natural and cultural treasures.",
                content: `Borneo’s extraordinary biodiversity and cultural richness make it a top destination for eco-conscious travelers. But how do you ensure your journey helps rather than harms this precious island? Here are five practical ways to travel sustainably in Borneo.

                    1. Stay at Eco-Friendly Accommodations: Look for lodges that use renewable energy, recycle waste, and support local employment. Many jungle lodges and homestays now offer eco-certifications or follow sustainability guidelines. Staying in these places directly supports responsible tourism and reduces your environmental footprint.

                    2. Respect Wildlife and Natural Habitats: Always observe animals from a safe distance and never feed them. Avoid attractions that exploit wildlife. Join tours led by certified guides who follow ethical practices—this ensures your wildlife encounters are educational, safe, and respectful.

                    3. Support Local and Indigenous Communities: Buy crafts from local artisans, eat at family-owned restaurants, and participate in tours run by indigenous guides. This ensures that tourism revenue goes directly to the communities that need it most, helping to preserve cultural heritage and improve livelihoods.

                    4. Minimize Plastic Waste: Borneo’s remote locations can struggle with waste management. Bring a reusable water bottle, tote bag, and travel utensils. Refuse single-use plastics whenever possible and help keep the environment clean for wildlife and future travelers.

                    5. Choose Small Group Tours: Smaller groups mean less environmental impact and more personalized experiences. You’ll move more quietly through wildlife areas and engage more meaningfully with local communities. Small-scale tourism is less intrusive and often more rewarding.

                    Sustainable travel is about making mindful choices. In Borneo, those choices help protect ancient forests, endangered species, and vibrant cultures. With every responsible decision, you help shape a future where tourism is a force for good.`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "Eco Tips",
                tags: ["Borneo", "Sustainable Tips", "Eco Travel", "Responsible Tourism"]
            },
            {
                id: 5,
                title: "Why Borneo Is the Ultimate Destination for Curious Minds",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWAYt8HWieoXmJ1HjRxN7PHpAWtdvYXtTdPg&s",
                excerpt: "From caves to cultures and conservation, Borneo offers immersive learning experiences for travelers who seek more than just sightseeing.",
                content: `If your idea of a perfect trip involves learning, discovery, and meaningful connection, then Borneo should be at the top of your travel list. This island, shared by Malaysia, Indonesia, and Brunei, is a melting pot of biodiversity, tradition, and adventure—an ideal destination for curious minds.

                    What makes Borneo so special is its ability to teach through experience. It’s not just about watching wildlife—it’s about understanding their behavior, learning about their habitat, and contributing to their conservation. At places like the Labuk Bay Proboscis Monkey Sanctuary or the Kinabatangan River, visitors can observe animals in their natural settings while learning from expert guides.

                    Cultural experiences in Borneo go far beyond surface-level performances. When you stay in a traditional longhouse or join a community event, you get a window into centuries-old customs and ways of life. You’ll hear stories passed down through generations, taste homemade dishes, and witness the resilience of indigenous cultures facing modern challenges.

                    Even Borneo’s landscapes tell a story. Trekking through the Mulu Caves isn’t just physically thrilling—it’s a geological journey through millions of years. Exploring the rainforest at night with a guide in Kubah National Park reveals a hidden world of nocturnal life that most travelers never see.

                    Borneo caters to inquisitive travelers with a wide range of experiences: nature walks, cultural exchanges, conservation volunteering, and hands-on learning. Whether you're traveling solo, with a partner, or as a family, you’ll find that every step of your journey comes with new insights.

                    In Borneo, curiosity isn’t just welcomed—it’s rewarded. And for those who seek to understand the world, not just see it, there is no better classroom than this island of wonders.`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "Experiential Travel",
                tags: ["Borneo", "Experiential Travel", "Adventure Learning", "Cultural Exploration"]
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ============    About Borneo Page    =============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        aboutBorneo: [
            {
                id: "geo",
                title: "Geography",
                text:
                "Nestled on the equator, Borneo is the third-largest island in the world, shared by Malaysia, Indonesia, and Brunei. The Malaysian states of Sabah and Sarawak, along with the Federal Territory of Labuan, form East Malaysia on the island’s northern part. With lush rainforests, majestic mountains like Mount Kinabalu, and a strategic location bordered by the South China Sea, Borneo offers a rich blend of natural wonders and geographical diversity waiting to be explored."
            },
            {
                id: "region-weather",
                title: "Region and Weather",
                text:
                "Borneo enjoys a warm equatorial climate year round, with temperatures ranging between 23°C and 32°C, perfect for outdoor adventures and rainforest excursions. Rainfall is frequent, nourishing the island’s incredible biodiversity and creating an evergreen landscape ideal for ecotourism, river cruises, and cultural explorations in any season."
            },
            {
                id: "origins-industry",
                title: "Origins and Industry",
                text:
                "Rich in heritage and ancient trade, Borneo’s history is shaped by indigenous cultures and early interactions with Chinese and Indian merchants. Today, the island supports diverse industries ranging from ecotourism and agriculture to oil and gas, providing visitors a glimpse into its dynamic economic landscape and deep-rooted traditions."
            },
            {
                id: "citizens-lifestyle",
                title: "Citizens and Lifestyle",
                text:
                "Home to a mosaic of ethnic groups including the indigenous Dayak, Iban, and Kadazan-Dusun communities, Borneo welcomes travelers with warm hospitality and vibrant cultural expressions. From traditional longhouses to colorful festivals, visitors are invited to immerse themselves in the daily rhythms and diverse lifestyles of the local people."
            },
            {
                id: "religion",
                title: "Established Religion",
                text:
                "Borneo is a land of spiritual diversity, where Islam is widely practiced in Malaysia and Indonesia, while Christianity and indigenous beliefs remain significant among various ethnic groups. Visitors will find beautifully preserved mosques, churches, and cultural sites that reflect the island’s religious harmony and heritage."
            },
            {
                id: "lang",
                title: "Mother Tongue",
                text:
                "Bahasa Malaysia (Malay) is the official language in Malaysian Borneo, while Bahasa Indonesia is spoken in Kalimantan. English is widely understood in cities and popular tourist destinations, making communication easy for most visitors. The island is also home to a rich variety of indigenous languages and dialects, giving travelers a wonderful opportunity to experience the cultural and linguistic diversity that makes Borneo so unique."
            }
        ],
        steppingBorneo: [
            {
                id: "arrival",
                title: "Stepping into Borneo",
                text: "Getting to Borneo is easier than you might think! Whether you’re flying in, crossing the border by land, or arriving by sea, there are plenty of ways to start your journey. However you choose to travel, Borneo is ready to welcome you with open arms and unforgettable experiences."
            },
            {
                id: "air",
                title: "By Air",
                text: "The easiest and most popular way to reach Borneo is by air. Sabah and Sarawak are home to major international airports such as Kota Kinabalu International Airport (BKI) and Kuching International Airport (KCH), which are well connected to Kuala Lumpur and other international destinations. Airlines like Malaysia Airlines, AirAsia, and Batik Air operate daily flights between Peninsular Malaysia and Borneo. These airports also serve regional flights from Singapore, Brunei, Indonesia, and the Philippines, offering convenient access to Borneo’s northern regions."
            },
            {
                id: "land",
                title: "By Land",
                text: "Traveling to Malaysian Borneo by land is a convenient option for visitors coming from Brunei or Kalimantan (Indonesian Borneo), as well as for intercity travel within Sabah and Sarawak. Whether you're driving your own vehicle or taking public transportation, Borneo offers multiple entry points and well-connected roads for a smooth overland journey.",
                sections: [
                    {
                        id: "car",
                        title: "Car",
                        text: "From Brunei:\n\nTo enter Sarawak or Sabah with a Brunei-registered car, travelers must obtain an International Circulation Permit (ICP) and carry a valid driver’s license. Key border checkpoints include Sungai Tujoh (to Miri, Sarawak), Kuala Lurah (to Limbang), and Labu (to Lawas). Be sure to check operating hours and current road conditions before planning your journey.\n\nFrom Kalimantan (Indonesia):\n\nCrossings from Indonesian Borneo into Malaysian Borneo include Tebedu–Entikong (to Sarawak). Plans are underway for the Serudong–Simanggaris route (to Sabah). Similar to Brunei entry, an ICP, valid passport, and vehicle documents are required. Some areas may involve longer travel times due to remote terrain, so proper planning is essential."
                    },
                    {
                        id: "bus",
                        title: "Bus",
                        text: "Daily express buses operate between major cities in Borneo and cross-border destinations in Brunei and Indonesia. Popular routes include Brunei–Miri, Brunei–Kota Kinabalu, Pontianak–Kuching, and Tawau–Nunukan. These buses are comfortable, affordable, and offer a reliable way to explore the region. Booking in advance is available through platforms like Easybook and BusOnlineTicket."
                    },
                    {
                        id: "van",
                        title: "Shuttle Van or Minibus",
                        text: "For shorter regional travel or border crossings, shuttle vans and minibuses are commonly used, especially between Brunei and Sarawak or Sabah. They are frequent, flexible, and often quicker than buses for nearby towns. Local operators offer services that can be arranged in advance or at key pickup points in border towns."
                    }
                ]
            },
            {
                id: "sea",
                title: "By Sea",
                text: "For the adventurous traveler, entering Borneo by sea is also an option. Ferry services run between Labuan and Kota Kinabalu or Limbang, and there are connections from Brunei to Malaysian ports such as Lawas and Limbang. Cruise ships occasionally dock at major ports like Kota Kinabalu, Sandakan, and Kuching, offering tourists a scenic arrival to the island. While less common than air travel, maritime entry provides a unique and picturesque way to begin your Borneo journey."
            },
            {
                id: "entry-requirements",
                title: "Entry Requirements",
                text: "To enter Malaysian Borneo, international travelers must fulfill Malaysia’s general immigration requirements. These include holding a valid passport with at least six months’ validity, possessing a return or onward ticket, and having sufficient funds for the duration of stay. All travelers must also complete the Malaysia Digital Arrival Card (MDAC) online within 3 days before arrival. The MDAC is required for smooth immigration clearance and can be accessed via the official portal of the Immigration Department of Malaysia."
            },
            {
                id: "visa",
                title: "Visa Information",
                text: "Most ASEAN nationals, except Myanmar, can enter Malaysia visa-free for stays of up to 30 days. Citizens from Brunei and Singapore may enjoy even longer stays without a visa. For non-ASEAN countries, a valid tourist visa may be required depending on your nationality. Visa applications can be made at the nearest Malaysian embassy or through the convenient online eVISA Portal. It is advisable to check the latest visa requirements and eligibility by visiting the official Immigration Department of Malaysia website."
            }
        ],
        touringBorneo: [
            {
                id: "air",
                title: "By Air",
                text:
                "Exploring Borneo by air is fast, convenient, and scenic. Domestic flights connect major cities such as Kota Kinabalu, Sandakan, Tawau, Lahad Datu, Kuching, Sibu, Miri, and Bintulu. Travelers can enjoy short flights between destinations while soaking in views of Borneo’s lush landscapes and coastlines. Airlines such as AirAsia, Firefly, Batik Air, and Malaysia Airlines operate frequent and affordable routes within East Malaysia, making air travel ideal for covering long distances quickly."
            },
            {
                id: "land",
                title: "By Land",
                text:
                "Borneo features an expanding road network connecting towns and rural areas in Sabah and Sarawak. Renting a car is a popular option for exploring at your own pace. International Driving Permit (IDP) is required for most foreign visitors, especially those outside ASEAN countries. Reliable rental services such as SOCAR, GoCar, and Hertz Malaysia operate in major cities. Visitors should be aware of local road types: federal roads, state roads, and toll-free expressways. Remember to follow all road safety laws, including wearing seatbelts and obeying speed limits.",
                sections: [
                {
                    id: "train",
                    title: "By Train",
                    text:
                    "While limited, Borneo offers a charming rail experience through the North Borneo Railway in Sabah. This line runs between Tanjung Aru (near Kota Kinabalu) and Tenom, passing through scenic hills, tunnels, and rivers. It’s perfect for those seeking a nostalgic and leisurely travel experience through Sabah’s rural heartland."
                },
                {
                    id: "bus",
                    title: "By Bus",
                    text:
                    "Borneo’s public bus network is well-established in urban areas and provides affordable intercity travel. Express buses link major cities like Kuching, Miri, and Sibu, while minivans and local buses offer flexible routes in rural towns. Online platforms like Easybook and BusOnlineTicket make it simple to plan and book bus journeys across Sabah and Sarawak."
                },
                {
                    id: "e-hailing",
                    title: "E-Hailing Services",
                    text:
                    "Getting around Borneo’s cities has never been easier, thanks to e-hailing apps like Grab. With just a few taps, you can book affordable rides in Kota Kinabalu, Kuching, Miri, and beyond. E-hailing is a safe and efficient option for short-distance travel and is widely used by locals and tourists alike."
                }
                ]
            },
            {
                id: "sea",
                title: "By Sea",
                text:
                "Ferries and speedboats connect the mainland to Borneo’s islands, making sea travel a scenic part of your journey. From Kota Kinabalu, visitors can take boats to the Tunku Abdul Rahman Marine Park islands, while Semporna serves as a gateway to Sipadan, Mabul, and Kapalai — world-renowned diving spots. Regular ferry services also link Labuan to Brunei and Sabah. These boat rides not only provide transport but also an unforgettable experience of Borneo’s stunning coastal views."
            }
        ],
        travelGuide: [
            {
                id: "currency",
                title: "Currency",
                text: {
                description:
                    "The official currency of Malaysia is the Malaysian Ringgit, abbreviated as RM and coded as MYR. Below is a quick overview of the denominations and commonly used payment methods in the country.",
                table: [
                    { category: "Banknotes", details: ["RM1", "RM5", "RM10", "RM20", "RM50", "RM100"] },
                    { category: "Coins", details: ["5 sen", "10 sen", "20 sen", "50 sen"] },
                    { category: "Accepted Cards", details: ["Visa", "MasterCard", "American Express"] },
                    { category: "Digital Payments", details: ["Touch ’n Go", "GrabPay", "Boost", "Bank Transfers"] }
                ],
                note:
                    "Traveller’s cheques are accepted at banks. You are required to declare large amounts of foreign currency upon entering Malaysia."
                }
            },
            {
                id: "health",
                title: "Health",
                text:
                "Malaysia offers accessible and high-quality medical services through its network of public and private hospitals and clinics, which are available in most cities. Government hospitals operate 24 hours and provide affordable care. Due to the tropical climate, visitors should stay hydrated, wear breathable clothing, and apply sunscreen. Food hygiene standards are generally high, and bottled water is widely available for added peace of mind."
            },
            {
                id: "time",
                title: "Time Zone",
                text:
                "Malaysia operates on Malaysia Standard Time (GMT+8:00), which is 16 hours ahead of US Pacific Standard Time. There is no daylight saving time, so the time remains consistent throughout the year."
            },
            {
                id: "public-holidays",
                title: "Public Holidays",
                text:
                "Malaysia observes a range of national and religious public holidays including Hari Raya Aidilfitri, Chinese New Year, Deepavali, Christmas Day, Wesak, National Day (August 31), and Malaysia Day (September 16). School holidays typically occur in March, May, September, and December, leading to higher travel demand and busier attractions—plan ahead to enjoy a smoother visit."
            },
            {
                id: "electricity",
                title: "Electricity",
                text:
                "Malaysia uses a standard 240V supply with a frequency of 50Hz. The common plug type is the British-style Type G 3-pin plug. Travelers are advised to bring a universal adapter if their devices use a different plug type."
            },
            {
                id: "telecom",
                title: "Telephone & SIM Cards",
                text:
                "Major Malaysian telecom providers include CelcomDigi, Maxis, Umobile, and Tune Talk. Prepaid tourist SIM cards with data and call minutes are easily available at airports, malls, and convenience stores. These cards offer reliable connectivity and are ideal for short-term visitors."
            },
            {
                id: "etiquette",
                title: "Do's and Don'ts",
                text: {
                    do: [
                        "Dress modestly, especially at religious sites.",
                        "Use your right hand when eating or handing things over.",
                        "Ask permission before taking photos at religious or private places."
                    ],
                    dont: [
                        "Avoid public displays of affection.",
                        "Don’t point with your index finger—use your thumb instead.",
                        "Don’t enter religious spaces with shoes on."
                    ]
                }
            },
            {
                id: "advice",
                title: "Travel Advice",
                text:
                "Ensure your travel arrangements are made through licensed tour agencies and guides accredited by the Ministry of Tourism, Arts and Culture Malaysia. Using unlicensed agents may result in lack of legal protection or insurance coverage. Always read the terms of your package and confirm guide credentials before starting your tour."
            },
            {
                id: "emergency",
                title: "Emergency Assistance",
                text:
                "For emergencies, dial 999 for police or ambulance services, and 994 for fire emergencies. Tourism-related assistance is available via Tourism Infoline at 1300 885 776. Auxiliary police are also stationed across tourist zones for added safety and support."
            },
            {
                id: "wifi",
                title: "WiFi Access",
                text:
                "Free WiFi is widely available in public places including airports, shopping malls, cafes, and restaurants. Some networks may require a quick registration or sign-in process. Most tourist accommodations also offer complimentary WiFi access to guests."
            },
            {
                id: "food-drinks",
                title: "Food & Drinks",
                text:
                "Borneo and Malaysia are culinary paradises with rich blends of Malay, Chinese, Indian, and indigenous cuisines. Must-try dishes include laksa, satay, nasi lemak, and Sarawak-layered cake. Halal food is widely available, and international options are common in urban areas."
            },
            {
                id: "weather",
                title: "Weather",
                text:
                "Malaysia experiences a hot and humid tropical climate year-round, with temperatures ranging from 23°C to 32°C. Occasional rain showers nourish the region’s lush greenery. Pack light, breathable clothing, sun protection, and an umbrella for maximum comfort."
            },
            {
                id: "souvenirs",
                title: "Gifts & Souvenirs",
                text:
                "Popular souvenirs from Malaysia include traditional batik, songket, local snacks, Sabah pearls, handmade crafts, pewterware, and books from stores like Karangkraf. You can find these treasures in central markets, tourist shops, and online platforms, making it easy to take home a piece of your Borneo adventure."
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ==============    Event Page     =================
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        event: [
            {
                month: "January",
                events: [
                {
                    date: "January 1st",
                    name: "New Year's Day Celebrations",
                    location: "Across Borneo",
                    description: "Festivities and cultural performances mark the beginning of the new year in cities and towns across Borneo.",
                    categories: ["Festival", "Arts & Culture"]
                },
                {
                    date: "January 7th",
                    name: "Historical Date - Founding of Sarawak Museum",
                    location: "Sarawak, Malaysia",
                    description: "Commemorates the establishment of the Sarawak Museum in 1891, one of the oldest museums in Southeast Asia.",
                    categories: ["Arts & Culture"]
                },
                {
                    date: "January 15th – 20th",
                    name: "Borneo Local Artisans Bazaar",
                    location: "Kota Kinabalu, Sabah",
                    description: "A vibrant marketplace showcasing handmade crafts, textiles, and local products from Bornean artisans.",
                    categories: ["Arts & Culture", "Foods & Drinks"]
                },
                {
                    date: "January 21st – 23rd",
                    name: "15th International Borneo Research Council Conference",
                    location: "Kota Kinabalu, Sabah",
                    description: "Academic conference gathering researchers, scholars, and community leaders to discuss Borneo’s cultures, environment, and heritage.",
                    categories: ["Arts & Culture", "Nature"]
                }
                ]
            },
            {
                month: "February",
                events: [
                {
                    date: "February 8th",
                    name: "Cultural Showcase - Chinese New Year Celebrations",
                    location: "Major Towns Across Borneo",
                    description: "Colorful parades, lion dances, lantern displays, and cultural performances celebrating the Lunar New Year.",
                    categories: ["Festival", "Arts & Culture", "Entertainment"]
                },
                {
                    date: "February 14th",
                    name: "Valentine's Day Promotion",
                    location: "Hotels & Resorts",
                    description: "Special romantic packages and dining experiences offered by hotels and resorts across Borneo.",
                    categories: ["Foods & Drinks"]
                },
                {
                    date: "February 20th – 23rd",
                    name: "Borneo International Consumer Expo",
                    location: "Kuching, Sarawak",
                    description: "A large-scale trade fair featuring consumer goods, lifestyle products, local innovations, and business networking.",
                    categories: ["Entertainment"]
                },
                {
                    date: "February 25th – 26th",
                    name: "EIC Connect Energy Borneo 2025",
                    location: "Kuching, Sarawak",
                    description: "A regional conference and exhibition focused on energy development, infrastructure, and investment in Borneo.",
                    categories: ["Nature"]
                }
                ]
            },
            {
                month: "March",
                events: [
                {
                    date: "March 10th",
                    name: "Nature Promotion - Wildlife Conservation Week",
                    location: "Maliau Basin, Sabah",
                    description: "A week-long event promoting conservation awareness through educational talks, eco-tours, and volunteer programs in one of Borneo’s most biodiverse areas.",
                    categories: ["Nature"]
                },
                {
                    date: "March 19th – 29th",
                    name: "Borneo Mega Raya Fest",
                    location: "Kota Kinabalu, Sabah",
                    description: "A pre-Raya festival featuring cultural shows, Raya bazaar, fashion parades, and musical performances celebrating the spirit of Hari Raya Aidilfitri.",
                    categories: ["Festival", "Music", "Arts & Culture"]
                },
                {
                    date: "March 23rd",
                    name: "Historical Date - Anniversary of the Founding of Brunei's Capital",
                    location: "Bandar Seri Begawan, Brunei",
                    description: "Celebrates the establishment of Brunei’s capital in 1888 with exhibitions, historical tours, and ceremonial events.",
                    categories: ["Arts & Culture"]
                },
                {
                    date: "March 28th",
                    name: "Food Festival - Borneo Street Food Fiesta",
                    location: "Kuching, Sarawak",
                    description: "A food lover’s paradise showcasing diverse local street foods, fusion cuisine, and live culinary demos from across Borneo.",
                    categories: ["Foods & Drinks", "Festival"]
                }
                ]
            },
            {
                month: "April",
                events: [
                {
                    date: "April 5th–6th",
                    name: "Sarawak MATTA Travel Fair",
                    location: "Kuching, Sarawak",
                    description: "A major tourism expo offering special travel deals, destination showcases, and cultural performances promoting domestic and international travel.",
                    categories: ["Festival", "Arts & Culture"]
                },
                {
                    date: "April 13th",
                    name: "Miri Marathon 2025",
                    location: "Miri, Sarawak",
                    description: "Annual international marathon featuring full, half, and fun run categories attracting runners from across Southeast Asia.",
                    categories: ["Sports"]
                },
                {
                    date: "April 19th – 20th",
                    name: "KLK Borneo Sevens 2025",
                    location: "Sandakan, Sabah",
                    description: "Rugby sevens tournament featuring regional and international teams in a weekend of competitive sport and community spirit.",
                    categories: ["Sports"]
                },
                {
                    date: "April 26th",
                    name: "Hyatt Regency Kinabalu Classic 2025",
                    location: "Kota Kinabalu, Sabah",
                    description: "A prestigious golf tournament attracting amateurs and enthusiasts, held at one of Sabah’s premier courses.",
                    categories: ["Sports"]
                }
                ]
            },
            {
                month: "May",
                events: [
                {
                    date: "May 1st",
                    name: "Labour Day Public Holiday",
                    location: "Sarawak",
                    description: "A national public holiday recognizing the contributions of workers, celebrated with public events and parades in Sarawak.",
                    categories: ["Festival"]
                },
                {
                    date: "May 23rd – 25th",
                    name: "Borneo Native Festival",
                    location: "TBC",
                    description: "A cultural celebration showcasing traditional attire, music, dance, crafts, and food from the native communities of Borneo.",
                    categories: ["Festival", "Arts & Culture", "Foods & Drinks", "Music"]
                },
                {
                    date: "May 24th – 27th",
                    name: "Malaysian International Cocoa Fair 2025",
                    location: "Kota Kinabalu, Sabah",
                    description: "A trade and consumer expo focused on cocoa products, innovations, and business networking in Malaysia’s growing chocolate industry.",
                    categories: ["Foods & Drinks"]
                },
                {
                    date: "May 30th – 31st",
                    name: "Pesta Kaamatan",
                    location: "Sabah & Labuan",
                    description: "Harvest festival celebrated by the Kadazan-Dusun community with cultural performances, beauty pageants, traditional games, and thanksgiving rituals.",
                    categories: ["Festival", "Arts & Culture", "Entertainment"]
                }
                ]
            },
            {
                month: "June",
                events: [
                {
                    date: "June 1st",
                    name: "Gawai Dayak",
                    location: "Sarawak",
                    description: "A major harvest festival celebrated by the Dayak people with traditional music, dance, rituals, and community gatherings across Sarawak.",
                    categories: ["Festival", "Arts & Culture", "Music"]
                },
                {
                    date: "June 1st",
                    name: "Kuala Lumpur Borneo Half Marathon 2025",
                    location: "Kuala Lumpur",
                    description: "An annual running event promoting Bornean identity and culture in Malaysia’s capital, attracting participants nationwide.",
                    categories: ["Sports"]
                },
                {
                    date: "June 10th",
                    name: "Historical Date - Sultanate of Brunei Established",
                    location: "Brunei",
                    description: "Commemorates the founding of the Brunei Sultanate, reflecting its long-standing historical and cultural legacy.",
                    categories: ["Arts & Culture"]
                },
                {
                    date: "June 20th – 22nd",
                    name: "Rainforest World Music Festival",
                    location: "Kuching, Sarawak",
                    description: "Globally renowned music festival bringing together international and local artists for performances, workshops, and cultural exchange in a lush rainforest setting.",
                    categories: ["Festival", "Music", "Nature"]
                }
                ]
            },
            {
                month: "July",
                events: [
                {
                    date: "July 5th – 6th",
                    name: "RockFest Music Competition [Borneo Live Preliminary Round]",
                    location: "Kota Kinabalu, Sabah",
                    description: "A high-energy music competition featuring emerging rock bands across Borneo, with winners progressing to the national finals.",
                    categories: ["Music", "Entertainment"]
                },
                {
                    date: "July 15th",
                    name: "Historical Date - Sarawak's Independence Day",
                    location: "Sarawak",
                    description: "Marks Sarawak’s self-government in 1963 prior to joining Malaysia. Celebrated with patriotic events, exhibitions, and cultural performances.",
                    categories: ["Arts & Culture"]
                },
                {
                    date: "July 25th – August 17th",
                    name: "Kuching Festival Fair 2025",
                    location: "Kuching, Sarawak",
                    description: "Annual citywide festival featuring food fairs, stage performances, exhibitions, competitions, and cultural events celebrating Kuching’s diversity.",
                    categories: ["Festival", "Arts & Culture", "Foods & Drinks", "Music"]
                },
                {
                    date: "July 30th",
                    name: "Promotional Event - \"Borneo Adventure Deals\" Launch",
                    location: "Online & Travel Agencies",
                    description: "A promotional tourism campaign offering limited-time discounts on Borneo adventure tours, packages, and experiences via partnered platforms.",
                    categories: ["Nature"]
                }
                ]
            },
            {
                month: "August",
                events: [
                {
                    date: "August 8th",
                    name: "Cultural Event - Borneo Traditional Games Festival",
                    location: "TBC",
                    description: "A cultural gathering featuring traditional Bornean games, music, and food — promoting heritage, unity, and community fun.",
                    categories: ["Festival", "Arts & Culture", "Sports", "Foods & Drinks", "Music"]
                },
                {
                    date: "August 17th",
                    name: "End of Kuching Festival Fair 2025",
                    location: "Kuching, Sarawak",
                    description: "Final day of the month-long Kuching Festival filled with culinary delights, entertainment, and cultural showcases.",
                    categories: ["Festival", "Entertainment", "Foods & Drinks"]
                },
                {
                    date: "August 20th",
                    name: "Nature Education Event - \"Meet the Orangutans\" Day",
                    location: "Sepilok Orangutan Rehabilitation Centre, Sabah",
                    description: "A special conservation awareness day with educational tours, interactive exhibits, and public talks about orangutan rehabilitation.",
                    categories: ["Nature"]
                },
                {
                    date: "August 31st",
                    name: "Malaysia National Day",
                    location: "Nationwide",
                    description: "Commemorates Malaysia’s independence from British rule in 1957, marked by parades, patriotic performances, and nationwide celebrations.",
                    categories: ["Festival", "Arts & Culture"]
                }
                ]
            },
            {
                month: "September",
                events: [
                    {
                    date: "September 5th – 6th",
                    name: "Sepilok Jazz (4th Edition)",
                    location: "Sandakan, Sabah",
                    description: "A soulful jazz getaway in Sandakan’s rainforest setting—outdoor performances, workshops, and musician meet‑ups.",
                    categories: ["Music", "Nature", "Arts & Culture"]
                    },
                    {
                    date: "September 6th – 7th",
                    name: "Borneo Trail Classic",
                    location: "Sabah",
                    description: "A scenic trail-running event held in Sabah’s jungle, drawing both competitive runners and eco-tourists.",
                    categories: ["Sports", "Nature"]
                    },
                    {
                    date: "September 7th",
                    name: "Unity in Diversity: Culture Unites Us Fun Run",
                    location: "Kota Kinabalu, Sabah",
                    description: "A 1 km fun run in Kota Kinabalu celebrating Sabah’s multi-ethnic harmony, with post-run cultural performances.",
                    categories: ["Sports", "Arts & Culture"]
                    },
                    {
                    date: "September 30th",
                    name: "Sabah Fest",
                    location: "Kota Kinabalu, Sabah",
                    description: "A vibrant arts & culture festival in Kota Kinabalu featuring music, dance, theatre, local cuisine, and handicraft stalls.",
                    categories: ["Festival", "Arts & Culture", "Foods & Drinks", "Music"]
                    }
                ]
            },
            {
                month: "October",
                events: [
                    {
                    date: "October 1st",
                    name: "Borneo International Kite Festival",
                    location: "Old Bintulu Airport, Sarawak",
                    description: "Held at the old Bintulu Airport, this multi-day festival showcases competitive kite-flying, a trade fair, and ethnic performances.",
                    categories: ["Festival", "Arts & Culture", "Entertainment"]
                    },
                    {
                    date: "October 18th",
                    name: "Tumimung: A Digital Art of Storytelling",
                    location: "Kota Kinabalu, Sabah",
                    description: "A conference exploring storytelling through digital media, featuring panels, showcases, and workshops.",
                    categories: ["Arts & Culture", "Entertainment"]
                    },
                    {
                    date: "October 19th",
                    name: "Timpohon Run",
                    location: "Kundasang, Sabah",
                    description: "A challenging uphill ascent race to Kinabalu Park's Timpohon Gate—blending fitness and the natural landscape.",
                    categories: ["Sports", "Nature"]
                    },
                    {
                    date: "October 19th",
                    name: "Mount Kinabalu International Climbathon",
                    location: "Mount Kinabalu, Sabah",
                    description: "Globetrotter climbers compete in a grueling ascent of Mt. Kinabalu—Asia’s toughest mountain race.",
                    categories: ["Sports", "Nature"]
                    }
                ]
            },
            {
            month: "November",
            events: [
                {
                date: "November 2nd",
                name: "Sarawak Regatta",
                location: "Sarawak River, Kuching",
                description: "Spectacular long-boat races churn up the Sarawak River in Kuching as government agencies, village teams, and corporate crews battle for the coveted title of “Raja Sungai” (King of the River). Expect cultural shows, craft stalls, and food fairs along the waterfront all weekend.",
                categories: ["Festival", "Sports", "Arts & Culture", "Foods & Drinks"]
                },
                {
                date: "November 18th – 26th",
                name: "Sarikei Pineapple & Fruits Festival (Pesta Nanas)",
                location: "Dewan Suarah Sarikei, Sarawak",
                description: "Central Sarawak’s agro-tourism showcase fills Dewan Suarah Sarikei with pineapple-themed cooking contests, fruit parades, farm-tech exhibits, and a buzzing night market. It’s a delicious window onto the state’s “Food Basket” and a prime spot to taste ultra-sweet Sarikei pineapples fresh from the fields.",
                categories: ["Festival", "Foods & Drinks", "Entertainment"]
                },
                {
                date: "November 22nd – 24th",
                name: "Limbang International Tug-of-War Championship",
                location: "Limbang Sports Complex, Sarawak",
                description: "Barefoot teams from Sabah, Sarawak, Brunei, and beyond converge on Limbang Sports Complex for this high-energy “Tarik Kalat” meet. Using the traditional chicken-foot stance, squads heave for honours (and hefty cash prizes) while folk performances and food stalls create a carnival-like village atmosphere.",
                categories: ["Sports", "Festival", "Arts & Culture", "Foods & Drinks"]
                },
                {
                date: "November 23rd",
                name: "Tropical Rainforest Run",
                location: "Tawau Hills Park, Sabah",
                description: "Lace up for a jungle trail adventure in Tawau Hills Park, Sabah. Routes weave past towering Yellow Meranti trees and dormant volcano peaks before finishing at sulphur hot springs. The event doubles as an eco-tourism drive—10% of fees support park conservation.",
                categories: ["Sports", "Nature", "Festival"]
                }
            ]
            },
            {
            month: "December",
            events: [
                {
                date: "December 7th",
                name: "Kiulu Adventure Challenge",
                location: "Kiulu, Sabah",
                description: "A multi-discipline traditional sporting event (bamboo rafting, stilt-walking, swimming, running) held in scenic Kiulu, promoting eco-tourism and heritage.",
                categories: ["Sports", "Nature", "Arts & Culture"]
                },
                {
                date: "December 13th – 14th",
                name: "Music Fest @ Tip of Borneo (Kudat)",
                location: "Tip of Borneo, Kudat, Sabah",
                description: "A beachfront music fest with live performances against the scenic Tip of Borneo backdrop.",
                categories: ["Music", "Entertainment", "Festival"]
                },
                {
                date: "December 25th",
                name: "Christmas Festivities",
                location: "Across Borneo",
                description: "Celebrations across Borneo: church services, caroling, Christmas markets, including the consecration anniversary at St. Peter’s Church in Kuching.",
                categories: ["Festival", "Arts & Culture", "Entertainment"]
                },
                {
                date: "December 31st",
                name: "Citrawarna Madani (New Year Countdown)",
                location: "Major Cities Across Borneo",
                description: "New Year’s Eve arts and cultural spectaculars culminating in fireworks and musical performances – themed “Citra Warna”.",
                categories: ["Festival", "Music", "Arts & Culture", "Entertainment"]
                }
            ]
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ============    About Us Page     ================
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        aboutus: [
            {
            section: "About Us",
            intro: "Welcome to Borneo Bliss — your gateway to unforgettable adventures across Borneo. Discover nature, culture, and local hospitality in every experience we offer."
            },
            {
            section: "Our Mission",
            text: "To promote sustainable tourism and provide meaningful travel experiences that respect the environment and empower local communities throughout Borneo."
            },
            {
            section: "Our Vision",
            text: "To become the leading travel platform in Borneo, offering authentic cultural journeys and eco-friendly adventures that foster deeper connections between travelers and locals."
            },
            {
            section: "Why Choose Us ?",
            bullets: [
                "Curated adventures across Borneo",
                "Local guides & community-focused",
                "Easy and secure online booking",
                "Environmentally conscious operations"
            ]
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ================    T & C     ====================
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        terms: [
            {
                icon: "FaRegFileAlt",
                title: "Agreement to Terms",
                desc: "By using our website and services, you agree to abide by our Terms & Conditions. This agreement governs your experience with Borneo Bliss."
            },
            {
                icon: "FaMoneyCheckAlt",
                title: "Booking & Payment",
                desc: "Full payment is required upon booking. Remaining balance must be paid 14 days before departure. Payments are accepted via credit card, bank transfer, or PayPal."
            },
            {
                icon: "FaGlobeAsia",
                title: "Pricing Policy",
                desc: "Prices are quoted in MYR and may vary due to taxes or exchange rates. Once fully paid, your rate is locked."
            },
            {
                icon: "FaUserShield",
                title: "Third-Party Responsibility",
                desc: "We act as agents for accommodations and services. We are not liable for any third-party issues or disruptions."
            },
            {
                icon: "FaPassport",
                title: "Travel Documentation",
                desc: "It is your responsibility to obtain valid passports, visas, and vaccinations as required by the destination country."
            },
            {
                icon: "FaUmbrellaBeach",
                title: "Travel Insurance",
                desc: "Comprehensive travel insurance is strongly recommended to cover medical emergencies, trip cancellations, or lost belongings."
            }
        ],
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        // ==========    Cancellation Policy     ============
        // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
        policies: [
            {
                icon: "FaCalendarTimes",
                title: "Guest Cancellations",
                desc: `• 90% refund for cancellations made 30+ days before departure.
                    • 50% refund for cancellations made 15–29 days prior.
                    • No refund for cancellations within 14 days or no-shows.`,
            },
            {
                icon: "FaRegSmileBeam",
                title: "Operator Cancellations",
                desc: `If Borneo Bliss must cancel a tour due to low participation, natural events, or government restrictions, you’ll receive a full refund or be offered a reschedule — at no additional cost.`,
            },
            {
                icon: "FaPlaneSlash",
                title: "Non-Refundable Items",
                desc: `No refunds for unused portions of tours, such as missed meals, skipped activities, or accommodations not used by the guest.`,
            },
            {
                icon: "FaExclamationTriangle",
                title: "Force Majeure",
                desc: `Refunds are not available for cancellations due to natural disasters, wars, civil unrest, or travel bans imposed by authorities.`,
            },
        ],
    },
    /************ MALAY **************/
    bm: {
        title: "Bahasa Melayu",
        adventures: [
            {
                name: "Lawatan Pusat Hidupan Liar Orangutan Semenggoh, Sarawak",
                location: "Pusat Hidupan Liar Semenggoh, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description: "Lawati salah satu pusat pemulihan orangutan utama di Sarawak. Naiki kenderaan berhawa dingin ke Pusat Hidupan Liar Semenggoh dan berjalan kaki di laluan hutan sambil cuba melihat orangutan separa liar. Jika bertuah, anda boleh menyaksikan sesi pemberian makanan!",
                details: {
                    background: "Ditubuhkan pada tahun 1975 sebagai tempat perlindungan bagi orangutan yang cedera dan yatim piatu. Kini menjadi rumah bagi orangutan separa liar dan anak-anak mereka.",
                    feeding: "Orangutan akan kembali ke platform makanan jika buah-buahan hutan kurang. Kemunculan mereka tidak dijamin dan bergantung kepada keadaan hutan.",
                    transfer: "Perjalanan selama 20 minit dari bandar Kuching ke Pusat Hidupan Liar Semenggoh.",
                    rehabilitation: "Orangutan dilatih untuk hidup berdikari di hutan. Sesetengahnya masih bergantung sebahagian kepada manusia."
                },
                inclusions: [
                    "Pengangkutan pergi balik dari hotel-hotel di bandar Kuching",
                    "Pemandu pelancong berbahasa Inggeris",
                    "Bayaran masuk ke Pusat Hidupan Liar Semenggoh",
                    "Air minuman botol"
                ],
                exclusions: [
                    "Makanan dan perbelanjaan peribadi",
                    "Tip (pilihan)"
                ],
                notes: {
                    clothing: "Pakai kasut berjalan yang selesa dan pakaian ringan serta bernafas.",
                    weather: "Lawatan dijalankan dalam hujan atau panas; bawa baju hujan atau payung.",
                    etiquette: "Tiada fotografi dengan flash. Kekalkan jarak selamat dan ikut arahan pemandu pelancong.",
                    feedingTime: "Datang awal kerana sesi makan bermula tepat pada masanya dan berlangsung kira-kira 30–40 minit.",
                    bestSeason: "Musim kering (Mac–Oktober) lebih sesuai untuk peluang melihat orangutan."
                }
            },
            {
                name: "Kayak Hutan Hujan",
                location: "Laluan Kayak sepanjang Sungai Semadang, Sarawak, Malaysia (Berlepas dari hotel-hotel bandar Kuching)",
                description: "Alami keindahan Hutan Hujan Borneo dari perspektif berbeza dengan pengembaraan kayak yang menyeronokkan ini. Dayung melalui sungai yang tenang, dikelilingi kehijauan rimba, pokok tinggi dan formasi batu kapur menakjubkan. Pengalaman seharian penuh dengan alam, budaya dan keseronokan luar!",
                details: {
                    departure: "Berlepas dari hotel anda dalam kenderaan berhawa dingin untuk lawatan kayak seharian.",
                    kayaking: "Kayak selama 1.5 hingga 2 jam di Sungai Semadang, bergantung pada aliran sungai dan kelajuan.",
                    highlights: [
                        "Air Terjun Mini Aruang Piin Trusan – berenang dan bergambar",
                        "Tebing Sungai Sibudak – beri makan ikan liar dan berehat",
                        "Body rafting – hanyut perlahan dengan arus sungai",
                        "Makan tengah hari tradisional di perkampungan Bidayuh tempatan"
                    ]
                },
                inclusions: [
                    "Pengangkutan pergi balik dari hotel-hotel di bandar Kuching",
                    "Pemandu/instruktur profesional berbahasa Inggeris",
                    "Peralatan kayak dan alat keselamatan (jaket keselamatan, topi keledar, beg kalis air)",
                    "Air minuman botol",
                    "Makan tengah hari di Kampung Bidayuh",
                    "Bayaran masuk dan caj aktiviti"
                ],
                exclusions: [
                    "Perbelanjaan peribadi",
                    "Tip (pilihan)",
                    "Snek atau minuman tambahan yang tidak disenaraikan"
                ],
                notes: {
                    clothing: "Pakai pakaian cepat kering, kasut air atau sandal, dan bawa pakaian dan tuala gantian.",
                    weather: "Lawatan dijalankan dalam hujan atau panas; aktiviti mungkin disesuaikan mengikut keadaan sungai.",
                    fitness: "Kecergasan asas diperlukan; sesuai untuk pemula tanpa pengalaman kayak sebelum ini.",
                    safety: "Jaket keselamatan mesti dipakai sepanjang masa semasa berkayak dan body rafting.",
                    age: "Umur minimum ialah 5 tahun. Kanak-kanak mesti ditemani orang dewasa."
                }
            },
            {
                name: "Pengembaraan Katak Malam di Taman Negara Kubah",
                location: "Taman Negara Kubah, Matang, 93050 Kuching, Sarawak, Malaysia",
                description: "Masuki dunia ajaib Taman Negara Kubah selepas matahari terbenam dan alami hutan hujan yang hidup dengan bunyi dan cahaya malam. Lawatan malam berpandu ini memfokuskan kepada pencarian pelbagai spesies katak berwarna-warni, kebanyakannya endemik Borneo. Pengalaman memukau yang sesuai untuk pencinta alam, peminat hidupan liar, dan jurugambar!",
                details: {
                    departure: "Berlepas dari hotel anda dalam kenderaan berhawa dingin, perjalanan lebih kurang 30 minit ke Taman Negara Kubah.",
                    trail: "Jalan kaki berpandu sejauh 3 km pergi balik dengan kenaikan kira-kira 100 meter dari Pejabat Taman ke Kolam Katak dan kembali.",
                    highlights: [
                        "Lebih 60 spesies katak termasuk Katak Bertanduk Borneo dan Katak Kaca",
                        "Kemungkinan ternampak serangga ranting, labah-labah tarantula, burung tidur, atau musang",
                        "Pemandu alam semula jadi berpengalaman",
                        "Pengalaman hutan hujan waktu malam"
                    ]
                },
                inclusions: [
                    "Pengangkutan pergi balik dari hotel-hotel di bandar Kuching",
                    "Pemandu alam semula jadi profesional berbahasa Inggeris",
                    "Bayaran masuk ke Taman Negara Kubah",
                    "Air minuman botol",
                    "Lampu suluh/headlamp (pinjaman)"
                ],
                exclusions: [
                    "Makanan dan perbelanjaan peribadi",
                    "Tip (pilihan)",
                    "Headlamp peribadi (digalakkan bawa sendiri)"
                ],
                notes: {
                    clothing: "Pakai baju berlengan panjang, seluar panjang dan kasut hiking yang selesa. Bawa jaket hujan ringan.",
                    gear: "Bawa penghalau serangga, lampu suluh/headlamp peribadi dan beg kalis air untuk barangan elektronik.",
                    fitness: "Sederhana. Laluan tidak rata, lembap atau berlumpur, dengan pendakian perlahan.",
                    weather: "Lawatan diteruskan walaupun hujan; katak lebih aktif selepas hujan!",
                    photography: "Fotografi dengan flash dibenarkan untuk katak (elak flash berpanjangan).",
                    safety: "Ikut rapat kumpulan dan arahan pemandu.",
                    age: "Sesuai untuk kanak-kanak berumur 10 tahun ke atas."
                }
            },
            {
                name: "Pendakian Puncak Gunung Kinabalu",
                location: "Taman Kinabalu, 89300 Ranau, Sabah, Malaysia",
                description: "Alami pengembaraan seumur hidup dengan mendaki Gunung Kinabalu, puncak tertinggi di Borneo dan salah satu gunung ikonik di Asia Tenggara. Ekspedisi dua hari ini membawa anda merentasi hutan hujan, landskap alpina unik, dan puncak granit, dengan kemuncaknya pemandangan matahari terbit yang tidak dapat dilupakan.",
                details: {
                    elevation: "Gunung Kinabalu berketinggian 4,095 meter (13,435 kaki) dan diiktiraf sebagai Tapak Warisan Dunia UNESCO.",
                    biodiversity: "Dihuni lebih 5,000 spesies tumbuhan serta pelbagai mamalia, burung dan serangga.",
                    itinerary: {
                        day1: "Bermula di Pintu Timpohon dan mendaki selama 4–6 jam melalui hutan montane ke Laban Rata (~3,200m).",
                        day2: "Pendakian sebelum subuh ke Puncak Low untuk pemandangan matahari terbit. Lalui permukaan granit dan nikmati panorama Banjaran Crocker."
                    },
                    challenge: "Mencabar tetapi boleh dilakukan untuk pendaki yang cergas. Flora unik seperti periuk kera dan orkid jarang boleh dijumpai.",
                    note: "Permit terhad setiap hari untuk melindungi ekosistem. Tempahan awal amat disyorkan."
                },
                inclusions: [
                    "Pengangkutan pergi balik dari hotel di Kota Kinabalu",
                    "Permit mendaki dan insurans",
                    "Pemandu gunung (1 untuk 5 pendaki)",
                    "1 malam penginapan di Laban Rata (atau setaraf)",
                    "Makanan (Hari 1: makan tengah hari berbungkus, makan malam | Hari 2: makan awal, sarapan)",
                    "Bayaran masuk ke Taman Kinabalu",
                    "Sijil Penyertaan (bagi yang berjaya sampai puncak)"
                ],
                exclusions: [
                    "Perkhidmatan porter (dikenakan caj tambahan)",
                    "Sewa peralatan peribadi (jaket, tongkat, sarung tangan, lampu kepala, dll.)",
                    "Tip (pilihan)",
                    "Insurans perjalanan"
                ],
                notes: {
                    clothing: "Pakaian berlapis dan hangat, fleece, jaket kalis air, sarung tangan dan topi disyorkan untuk pagi mendaki.",
                    fitness: "Perlu kecergasan baik. Latihan kardiovaskular dan mendaki tangga digalakkan sebelum lawatan.",
                    altitude: "Mungkin berlaku mabuk altitud ringan. Minum air secukupnya dan naik secara beransur.",
                    packing: "Bawa lampu kepala, tongkat, botol air, snek, pelindung matahari dan kit kecemasan asas.",
                    weather: "Suhu di puncak boleh jatuh bawah 5°C dan cuaca sukar diramal.",
                    children: "Umur minimum biasanya 16 tahun; pengecualian boleh dibuat dengan pengawasan ibu bapa."
                }
            },
            {
                name: "Pengembaraan Taman Negara Bako",
                location: "Taman Negara Bako, Kuching, Sarawak, Malaysia",
                description: "Terokai keindahan liar Taman Negara Bako, di mana hutan purba, pantai berbatu dan laluan rahsia menanti. Jejaki pelbagai ekosistem dan temui hidupan liar eksotik seperti monyet Proboscis yang unik.",
                details: {
                    overview: "Ditubuhkan pada tahun 1957, Bako ialah taman negara tertua di Sarawak dan antara yang paling mudah diakses. Walaupun kecil, ia mengandungi hampir semua jenis tumbuhan Borneo.",
                    wildlife: [
                        "Monyet Proboscis (unik di Borneo)",
                        "Monyet daun perak",
                        "Monyet ekor panjang",
                        "Babi berjanggut",
                        "Biawak",
                        "Pelbagai spesies burung"
                    ],
                    trails: "Pelbagai laluan dari mudah ke mencabar. Laluan Teluk Pandan Kecil sangat disyorkan — tamat di pantai tersembunyi diapit tebing batu pasir.",
                    accessibility: "Hanya boleh diakses dengan bot, menambahkan rasa pengembaraan dan terpencil."
                },
                inclusions: [
                    "Pengangkutan pergi balik dari hotel-hotel di bandar Kuching",
                    "Pemandu pelancong berbahasa Inggeris",
                    "Bayaran masuk ke Taman Negara Bako",
                    "Pengangkutan bot ke dan dari Bako",
                    "Air minuman botol"
                ],
                exclusions: [
                    "Makanan dan perbelanjaan peribadi",
                    "Tip (pilihan)",
                    "Insurans perjalanan"
                ],
                notes: {
                    clothing: "Pakaian ringan dan cepat kering; kasut hiking atau sandal yang mencengkam; topi pelindung matahari.",
                    bring: "Baju hujan, penghalau serangga, pelindung matahari, tuala, pakaian ganti, beg kalis air.",
                    etiquette: "Jaga jarak dari haiwan liar, jangan beri makanan, ikut arahan pemandu.",
                    weather: "Lawatan berjalan walaupun hujan. Bersedia untuk hujan tropika secara tiba-tiba.",
                    fitness: "Kecergasan sederhana disyorkan kerana laluan boleh curam dan licin.",
                    bestSeason: "Musim kering (Mac–Oktober) lebih sesuai untuk trekking dan melihat hidupan liar."
                }
            },
            {
                name: "Lawatan Pengembaraan Gua Mulu",
                location: "Taman Negara Gunung Mulu, Mulu, Sarawak, Malaysia",
                description: "Alami perjalanan mendalam ke dunia bawah tanah di Taman Negara Gunung Mulu, rumah kepada gua terbesar dan paling menakjubkan di dunia. Terpesona dengan ruang besar, sungai bawah tanah dan formasi batu kapur dramatik dalam pengembaraan yang tidak dapat dilupakan.",
                details: {
                    overview: "Tapak Warisan Dunia UNESCO yang terkenal dengan sistem gua batu kapur dan biodiversiti yang kaya.",
                    highlights: [
                        "Gua Rusa: Antara laluan gua terbesar di dunia, terkenal dengan pintu masuk besar dan eksodus kelawar setiap malam.",
                        "Gua Air Jernih: Sungai bawah tanah yang indah dengan formasi batu kapur yang rumit.",
                        "Dewan Sarawak: Dewan gua terbesar di dunia berdasarkan keluasan.",
                        "Lawatan berpandu dengan pemandangan stalaktit dan stalagmit menakjubkan.",
                        "Opsyen: Pengalaman gua ekstrem untuk pengembara lasak.",
                        "Trek Pinnacles Mulu: Trek hutan mencabar ke puncak batu kapur yang tajam dengan pemandangan memukau."
                    ],
                    warning: "⚠️ Eksplorasi gua ekstrem adalah sukan lasak yang memerlukan peralatan khas, pemandu pakar dan kecergasan tinggi. Risiko termasuk sesat, banjir kilat dan formasi rapuh. Hanya sesuai untuk penggua berpengalaman."
                },
                inclusions: [
                    "Pengangkutan pergi balik dari Lapangan Terbang Mulu atau hotel berdekatan",
                    "Bayaran masuk ke Taman Negara Gunung Mulu",
                    "Lawatan berpandu ke gua utama (Gua Rusa, Gua Lang, Gua Air Jernih dan Gua Angin)",
                    "Pemandu tempatan berbahasa Inggeris",
                    "Air minuman botol"
                ],
                exclusions: [
                    "Makanan dan perbelanjaan peribadi",
                    "Insurans perjalanan (sangat disyorkan)",
                    "Lawatan gua ekstrem (opsyenal dan perlu tempahan berasingan)"
                ],
                notes: {
                    clothing: "Pakaian mendaki yang selesa, kasut tidak licin, jaket hujan.",
                    bring: "Lampu kepala/lampu suluh dengan bateri tambahan, penghalau serangga, beg kalis air, pakaian ganti.",
                    weather: "Iklim tropika dan lembap sepanjang tahun; hujan kerap dijangka.",
                    fitness: "Kecergasan sederhana untuk lawatan biasa; tahap tinggi diperlukan untuk Pinnacles dan gua ekstrem.",
                    bestSeason: "Musim kering (Jun–September) sesuai untuk trekking dan eksplorasi gua."
                }
            },
            {
                name: "Arung Jeram Ekstrem Borneo",
                location: "Sungai Padas, Beaufort, Sabah, Malaysia",
                description: "Bersedia untuk pengembaraan penuh adrenalin di Sungai Padas — destinasi arung jeram paling liar dan mencabar di Malaysia. Lalui jeram deras di tengah keindahan hutan hujan — pengalaman mencabar untuk penggemar sukan ekstrem.",
                details: {
                    overview: "Sungai Padas menawarkan jeram kelas III dan IV, antara arung jeram paling mencabar di Borneo. Sesuai untuk mereka yang berpengalaman.",
                    highlights: [
                        "Jeram Intensif: Arus deras, turunan tinggi dan selekoh tajam memerlukan kerjasama dan kemahiran.",
                        "Pemandangan Indah: Hutan hujan subur dengan kemungkinan melihat hidupan liar.",
                        "Adrenalin Tinggi: Setiap jeram memberikan cabaran dan keterujaan baru."
                    ],
                    warning: "⚠️ Arung jeram Sungai Padas ialah sukan ekstrem. Risiko termasuk terbalik dan arus kuat. Peserta mesti cergas, pandai berenang dan berpengalaman. Pemandu profesional dan peralatan keselamatan disediakan."
                },
                inclusions: [
                    "Pengangkutan pergi balik dari Kota Kinabalu (termasuk kereta api ke tapak arung jeram)",
                    "Pemandu arung jeram profesional",
                    "Peralatan lengkap (topi keledar, pendayung, jaket keselamatan)",
                    "Taklimat keselamatan dan latihan",
                    "Makan tengah hari berbungkus atau bufet tempatan",
                    "Perlindungan insurans aktiviti arung jeram"
                ],
                exclusions: [
                    "Perbelanjaan peribadi",
                    "Insurans tambahan (pilihan tetapi disyorkan)"
                ],
                notes: {
                    clothing: "Pakai pakaian sukan cepat kering dan kasut selamat (bukan selipar). Bawa pakaian ganti.",
                    bring: "Beg kalis air, pelindung matahari, tuala, ubat peribadi.",
                    weather: "Aktiviti bergantung kepada cuaca. Lawatan dibatalkan jika keadaan sungai tidak selamat.",
                    fitness: "Perlu kecergasan tinggi. Hanya sesuai untuk individu yang sihat dan aktif.",
                    bestSeason: "Aktiviti sepanjang tahun, lebih mencabar semasa musim hujan (Nov–Feb)."
                }
            }
        ],
        culture: [
            {
                name: "Tasik Batang Ai dan Pengalaman Kaum Iban",
                location: "Pusat Hidupan Liar Semenggoh, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description: "Merentasi jauh ke dalam Sarawak menuju Tasik Batang Ai — pintu masuk ke hutan hujan asli, komuniti kaum Iban terpencil, dan hidupan liar menakjubkan.",
                details: {
                    overview: "275 km dari Kuching, Batang Ai menempatkan penempatan Iban tertua di Sarawak, menawarkan gabungan sejarah, alam semula jadi dan budaya asli.",
                    highlights: [
                        "Belayar di Tasik Batang Ai dikelilingi bukit hijau.",
                        "Lawatan ke rumah panjang Iban yang autentik dan makan tengah hari tradisional.",
                        "Tonton pertunjukan meniup sumpit dan kisah dongeng tradisional.",
                        "Pilihan berjalan kaki di hutan untuk melihat hidupan liar seperti orangutan liar."
                    ]
                },
                inclusions: [
                    "Pengangkutan pergi balik dari Kuching",
                    "Perjalanan bot merentasi Tasik Batang Ai",
                    "Lawatan ke rumah panjang Iban",
                    "Makan tengah hari gaya Iban",
                    "Demonstrasi budaya dan pilihan trek hutan",
                    "Pemandu berbahasa Inggeris"
                ],
                exclusions: [
                    "Perbelanjaan peribadi",
                    "Peralatan trekking untuk perjalanan jauh"
                ],
                notes: {
                    clothing: "Pakaian luar, kasut trekking, topi dan jaket hujan.",
                    bring: "Penghalau serangga, pelindung matahari, air, hadiah pilihan untuk tuan rumah.",
                    fitness: "Sederhana — termasuk berjalan kaki dan pilihan trek hutan.",
                    weather: "Beroperasi walaupun hujan, penyesuaian dibuat semasa cuaca buruk."
                }
            },
            {
                name: "Sungai Lemanak & Pengenalan Kaum Iban",
                location: "Pusat Hidupan Liar Semenggoh, Off To Jalan Puncak Borneo, Siburan 93250 Malaysia",
                description: "Mengembara secara budaya menyusuri Sungai Lemanak dengan penginapan satu malam di rumah panjang Iban tradisional serta pengalaman mendalam tentang kehidupan mereka.",
                details: {
                    highlights: [
                        "Pemandangan indah dan lawatan ke ladang lada",
                        "Perjalanan bot panjang di Sungai Lemanak",
                        "Penginapan satu malam di Rumah Panjang Serubah",
                        "Persembahan budaya dan penceritaan tradisional",
                        "Berjalan kaki berpandu ke tanah perkuburan tradisional",
                        "Demonstrasi kemahiran bertahan hidup tradisional"
                    ]
                },
                inclusions: [
                    "Pengangkutan pergi balik dari Kuching",
                    "Pemindahan bot panjang",
                    "Penginapan satu malam di rumah panjang",
                    "Makanan gaya Iban",
                    "Aktiviti budaya dan hutan",
                    "Pemandu berbahasa Inggeris"
                ],
                exclusions: [
                    "Perbelanjaan peribadi",
                    "Tip pilihan",
                    "Minuman beralkohol"
                ],
                notes: {
                    clothing: "Pakaian luar, kasut trekking, jaket hujan.",
                    bring: "Penghalau serangga, lampu suluh, kelengkapan diri, air, hadiah untuk tuan rumah.",
                    fitness: "Aktiviti ringan ke sederhana dengan penginapan asas desa."
                }
            },
            {
                name: "Kampung Budaya Sarawak",
                location: "Kampung Budaya Sarawak, Pantai Damai, 93050 Kuching, Sarawak, Malaysia",
                description: "Terokai kepelbagaian budaya etnik Borneo dalam muzium hidup di kaki Gunung Santubong.",
                details: {
                    highlights: [
                        "Lawatan ke rumah panjang etnik autentik",
                        "Persembahan langsung budaya dan muzik tradisional",
                        "Bengkel kraftangan (tenunan, manik)",
                        "Perayaan besar seperti Gawai Dayak dan Festival Muzik Hutan Hujan"
                    ]
                },
                inclusions: [
                    "Bayaran masuk",
                    "Akses ke rumah panjang dan pameran",
                    "Persembahan budaya",
                    "Sesi kraftangan dengan artisan"
                ],
                exclusions: [
                    "Perbelanjaan peribadi",
                    "Makanan dan minuman"
                ],
                notes: {
                    bring: "Pakaian selesa, kasut berjalan, air, topi, pelindung matahari.",
                    time: "2–3 jam untuk pengalaman penuh.",
                    etiquette: "Fotografi biasanya dibenarkan, tetapi hormati budaya."
                }
            },
            {
                name: "Pasar Kraftangan Kota Kinabalu",
                location: "Pasar Kraftangan Kota Kinabalu, Jalan Tun Razak, Kota Kinabalu, Sabah, Malaysia",
                description: "Terokai identiti budaya Sabah melalui kraftangan buatan tangan, tekstil, dan barangan tradisional dalam pasar terbuka yang meriah.",
                details: {
                    highlights: [
                        "Pelbagai hasil kraftangan tempatan",
                        "Anyaman, manik, ukiran tangan",
                        "Bertemu artisan dan dengar kisah budaya mereka",
                        "Paparan warna-warni barangan tradisional dan snek tempatan"
                    ]
                },
                inclusions: [
                    "Akses ke pasar dan interaksi dengan penjual"
                ],
                exclusions: [
                    "Pembelian peribadi",
                    "Makanan dan minuman"
                ],
                notes: {
                    bring: "Wang tunai, kamera, pakaian selesa.",
                    time: "1–2 jam untuk lawatan menyeluruh.",
                    bestTime: "Pagi atau lewat petang untuk pilihan terbaik dan kurang sesak."
                }
            },
            {
                name: "Ladang Tenusu Desa",
                location: "Desa Dairy Farm, Mesilau, 89300 Ranau, Sabah, Malaysia",
                description: "Alami pertanian tenusu moden bersama pandangan budaya tradisional Kadazan-Dusun di kaki Gunung Kinabalu.",
                details: {
                    highlights: [
                        "Aktiviti pertanian tenusu (memerah susu, memberi makan)",
                        "Ketahui tradisi pertanian Kadazan-Dusun",
                        "Pameran budaya interaktif dan rasa makanan tempatan",
                        "Pemandangan indah Gunung Kinabalu",
                        "Amalan lestari dan mesra alam"
                    ]
                },
                inclusions: [
                    "Lawatan ladang berpandu",
                    "Pameran budaya",
                    "Aktiviti ladang",
                    "Rasa makanan tempatan"
                ],
                exclusions: [
                    "Pembelian peribadi",
                    "Tip dan ganjaran"
                ],
                notes: {
                    bring: "Pakaian selesa, kamera, pelindung matahari.",
                    time: "2–3 jam.",
                    bestTime: "Awal pagi atau lewat petang."
                }
            },
            {
                name: "Kampung Long Pasia",
                location: "Long Pasia, 89308, Sabah, Malaysia",
                description: "Terokai kampung gunung terpencil Long Pasia dan alami kehidupan tradisional kaum Lundayeh melalui inap desa, upacara, dan trekking.",
                details: {
                    highlights: [
                        "Menginap di rumah panjang tradisional",
                        "Pelajari adat dan kepercayaan kaum Lundayeh",
                        "Sertai aktiviti kraf dan upacara tradisional",
                        "Trekking ke air terjun, sungai, dan laluan hutan",
                        "Tinggalkan dunia moden dan sambung dengan alam semula jadi"
                    ]
                },
                inclusions: [
                    "Inap desa bersama keluarga tempatan",
                    "Makanan masakan rumah",
                    "Lawatan dan bengkel budaya",
                    "Trekking ke tarikan semula jadi",
                    "Penyertaan dalam upacara (jika ada)"
                ],
                exclusions: [
                    "Pembelian peribadi",
                    "Tip dan ganjaran"
                ],
                notes: {
                    bring: "Pakaian trekking, kamera, penghalau serangga.",
                    time: "2–3 hari untuk pengalaman penuh.",
                    bestTime: "Musim kering (April–Oktober)."
                }
            },
            {
                name: "Poring Hot Springs",
                location: "Poring Hot Springs, Ranau, Sabah, Malaysia",
                description: "Bersantai di kolam mineral semula jadi dan terokai budaya Kadazan-Dusun dalam suasana hutan hujan yang tenang.",
                details: {
                    highlights: [
                        "Berendam dalam kolam air panas terapi",
                        "Ketahui kepentingan budaya kolam ini",
                        "Jambatan gantung dengan pemandangan hutan",
                        "Trekking semula jadi dan pemerhatian hidupan liar",
                        "Tradisi penyembuhan asli"
                    ]
                },
                inclusions: [
                    "Akses ke kolam air panas",
                    "Lawatan budaya berpandu",
                    "Jambatan gantung",
                    "Laluan semula jadi dan pilihan trekking"
                ],
                exclusions: [
                    "Pembelian peribadi",
                    "Tip dan ganjaran"
                ],
                notes: {
                    bring: "Pakaian renang, kasut selesa, penghalau serangga, kamera.",
                    time: "Disyorkan 1 hari.",
                    bestTime: "Musim kering (April–Oktober)."
                }
            },
            {
                name: "Gua Niah",
                location: "Taman Negara Gua Niah, 98000 Miri, Sarawak, Malaysia",
                description: "Terokai seni gua prasejarah dan penemuan arkeologi di salah satu tapak tertua di Asia Tenggara, dipenuhi legenda kaum Iban.",
                details: {
                    highlights: [
                        "Lukisan gua purba berusia lebih 40,000 tahun",
                        "Ketahui tentang peneroka awal manusia dan penemuan arkeologi",
                        "Dengar kisah rakyat Iban berkaitan gua",
                        "Laluan hutan dengan pengetahuan tumbuhan asli"
                    ]
                },
                inclusions: [
                    "Lawatan berpandu dalam gua",
                    "Jalan kaki dalam hutan",
                    "Panduan budaya daripada pemandu tempatan"
                ],
                exclusions: [
                    "Pembelian peribadi",
                    "Tip dan ganjaran"
                ],
                notes: {
                    bring: "Kasut berjalan, kamera, pelindung matahari, penghalau serangga, air.",
                    time: "Sekurang-kurangnya 2–3 jam.",
                    bestTime: "Musim kering (April–Oktober)."
                }
            }
        ],
        nature: [
        {
            name: "Gunung Kinabalu dan Hidupan Liar Deramakot",
            location: "Taman Kinabalu, Hutan Simpan Deramakot, Sabah, Malaysia",
            description:
            "Gabungkan keindahan puncak tertinggi Borneo dengan safari hidupan liar yang mendebarkan di Hutan Deramakot — perjalanan penuh biodiversiti, kolam air panas semula jadi dan eko-pelancongan.",
            highlights: [
            "Terokai Taman Kinabalu, Tapak Warisan Dunia UNESCO",
            "Nikmati Spa Ikan Luanti di sungai semula jadi",
            "Safari siang dan malam di Deramakot untuk melihat orangutan, gajah kerdil dan banyak lagi"
            ],
            inclusions: [
            "Pemanduan safari di Hutan Simpan Deramakot",
            "Jalan kaki berpandu dan ceramah pendidikan hidupan liar",
            "Peluang melihat spesies terancam di habitat semula jadi"
            ],
            exclusions: ["Pembelian peribadi", "Tip dan ganjaran"],
            notes: {
            bring: "Kasut berjalan, teropong, kamera, pelindung matahari, penghalau serangga, topi",
            duration: "Disyorkan 3–4 hari",
            bestSeason: "Musim kering (April–Oktober)"
            }
        },
        {
            name: "Kawasan Pemuliharaan Lembah Danum",
            location: "Lembah Danum, Lahad Datu, Sabah, Malaysia",
            description:
            "Terokai salah satu hutan hujan primer terakhir di Borneo, rumah kepada hidupan liar terancam, laluan kanopi, air terjun dan pemandangan rimba asli.",
            highlights: [
            "Hidupan liar: orangutan, gajah kerdil, badak Sumatera",
            "Laluan kanopi dan menara pemerhatian burung",
            "Air terjun tersembunyi, sungai dan trek hutan"
            ],
            inclusions: [
            "Penginapan di Borneo Rainforest Lodge atau Lupa Masa Jungle Camp",
            "Trek berpandu harian dan lawatan hidupan liar",
            "Makanan dan akses ke laluan kanopi"
            ],
            exclusions: ["Perbelanjaan peribadi", "Ganjaran", "Insurans perjalanan"],
            notes: {
            bring: "Kasut trekking, penghalau serangga, kamera, pakaian hujan, keperluan peribadi",
            bestSeason: "Musim kering (April–Oktober)"
            }
        },
        {
            name: "Pusat Pemulihan Orangutan Sepilok",
            location: "Sepilok, Sandakan, Sabah, Malaysia",
            description:
            "Pusat pemuliharaan yang berdedikasi untuk memulihkan anak orangutan yatim piatu dan melepaskannya kembali ke hutan.",
            highlights: [
            "Sesi pemberian makanan orangutan setiap hari",
            "Jalan kaki berpandu dalam Hutan Kabili-Sepilok",
            "Ceramah pendidikan dan pameran pemulihan hutan"
            ],
            inclusions: [
            "Bayaran masuk ke pusat",
            "Jalan kaki berpandu dan akses ke Pusat Penemuan Hutan Hujan"
            ],
            exclusions: ["Perbelanjaan peribadi", "Ganjaran", "Insurans perjalanan"],
            notes: {
            bring: "Kasut hutan, penghalau serangga, teropong, pakaian hujan",
            bestSeason: "Sepanjang tahun (musim kering disyorkan)"
            }
        },
        {
            name: "Sanctuari Monyet Proboscis Teluk Labuk",
            location: "Off Jalan Labuk, Sandakan, Sabah, Malaysia",
            description:
            "Lihat monyet Proboscis endemik Borneo dari dekat dalam habitat asli hutan paya bakau mereka.",
            highlights: [
            "Platform pemerhatian untuk melihat monyet dengan dekat",
            "Monyet daun perak, memerang, enggang",
            "Ceramah pemuliharaan pendidikan"
            ],
            inclusions: [
            "Bayaran masuk ke sanctuari",
            "Panduan pendidikan hidupan liar",
            "Akses ke platform dan laluan hutan"
            ],
            exclusions: ["Perbelanjaan peribadi", "Ganjaran", "Insurans perjalanan"],
            notes: {
            bring: "Kasut berjalan, penghalau serangga, teropong, pakaian hujan",
            bestSeason: "Mac–Oktober (awal pagi atau lewat petang disyorkan)"
            }
        },
        {
            name: "Taman Marin Tunku Abdul Rahman",
            location: "Kota Kinabalu, Sabah, Malaysia",
            description:
            "Bersiar-siar dari pulau ke pulau merentasi lima pulau indah dengan terumbu karang, hidupan marin dan pantai memukau untuk snorkeling dan menyelam.",
            highlights: [
            "Snorkeling dan menyelam bersama penyu laut dan ikan karang",
            "Laluan pulau, pantai berpasir putih, dan pendakian indah",
            "Kepelbagaian marin dan keindahan tropika"
            ],
            inclusions: [
            "Pemindahan bot dari Kota Kinabalu",
            "Akses ke pulau, pantai dan laluan",
            "Lawatan snorkeling/menyelam berpandu (pilihan)"
            ],
            exclusions: ["Sewa peralatan menyelam", "Perbelanjaan peribadi", "Insurans perjalanan"],
            notes: {
            bring: "Pakaian renang, pelindung matahari, kamera, peralatan snorkeling, penghalau serangga",
            bestSeason: "Mac–Oktober (keadaan terbaik untuk aktiviti air)"
            }
        },
        {
            name: "Pulau Penyu Selingan",
            location: "Pulau Selingan, Sabah, Malaysia",
            description:
            "Saksikan penyu bertelur dan pelepasan anak penyu di salah satu sanctuary marin terpenting Borneo.",
            highlights: [
            "Lawatan malam untuk melihat penyu bertelur",
            "Pengumpulan telur, penandaan dan pelepasan anak penyu",
            "Snorkeling dan bersantai di pantai pada siang hari"
            ],
            inclusions: [
            "Perjalanan bot dari Sandakan",
            "Lawatan penyu bersama renjer",
            "Peralatan snorkeling (pilihan)"
            ],
            exclusions: ["Perbelanjaan peribadi", "Insurans perjalanan"],
            notes: {
            bring: "Pakaian renang, tuala, penghalau serangga, kamera, peralatan snorkeling",
            bestSeason: "Julai–Oktober (frekuensi bertelur lebih tinggi)"
            }
        },
        {
            name: "Pelayaran Sungai Wetlands Klias",
            location: "Wetlands Klias, Beaufort, Sabah, Malaysia",
            description:
            "Nikmati pelayaran sungai tenang melalui hutan paya, melihat monyet Proboscis dan menyaksikan cahaya kelip-kelip memukau.",
            highlights: [
            "Pemerhatian hidupan liar: monyet, burung raja udang, enggang",
            "Pertunjukan kelip-kelip menakjubkan semasa matahari terbenam",
            "Bufet makan malam tempatan di tepi sungai yang damai"
            ],
            inclusions: [
            "Pelayaran sungai dan lawatan hidupan liar",
            "Makan malam bufet dengan hidangan tempatan",
            "Sesi melihat kelip-kelip"
            ],
            exclusions: ["Perbelanjaan peribadi", "Insurans perjalanan"],
            notes: {
            bring: "Teropong, kamera, penghalau serangga, pakaian selesa",
            bestSeason: "Lewat petang hingga malam (Mac–Oktober terbaik)"
            }
        },
        {
            name: "Taman Negara Ulu Temburong",
            location: "Daerah Temburong, Brunei",
            description:
            "Kawasan perlindungan hutan hujan di Brunei dengan laluan kanopi, pemerhatian hidupan liar, trekking dan penginapan eko.",
            highlights: [
            "Jambatan kanopi dengan pemandangan hutan yang menakjubkan",
            "Trek hutan dan mandi sungai jernih",
            "Kepelbagaian spesies: enggang, loris, monyet ekor panjang"
            ],
            inclusions: [
            "Lawatan hutan dan jambatan kanopi berpandu",
            "Penginapan eko-lodge",
            "Pengalaman mandi sungai"
            ],
            exclusions: ["Perbelanjaan peribadi", "Insurans perjalanan"],
            notes: {
            bring: "Kasut hiking, pakaian tropika ringan, pakaian renang, penghalau serangga, beg kalis air",
            bestSeason: "Mac–Oktober (musim kering sesuai untuk aktiviti luar)"
            }
        }
        ],
        package: [
        {
            name: "Borneo Liar: Pengalaman Hidupan Liar & Suku Kaum",
            duration: "5 Hari 4 Malam",
            price: "Dari RM2,880 seorang",
            image: "wild_borneo.jpg",
            includes: ["Penginapan", "Pengangkutan", "Yuran masuk taman", "Pemandu pelancong", "Makanan seperti dinyatakan"],
            perfectFor: "Pengembara budaya dan pencinta alam semula jadi",
            itinerary: [
            {
                day: "Hari 1",
                schedule: [
                { time: "9:00 AM", activity: "Ketibaan dan pemindahan ke Pusat Hidupan Liar Semenggoh" },
                { time: "2:00 PM", activity: "Sesi pemberian makan orangutan" },
                { time: "7:00 PM", activity: "Makan malam dan taklimat di penginapan tempatan" }
                ]
            },
            {
                day: "Hari 2",
                schedule: [
                { time: "9:00 AM", activity: "Berlepas ke Taman Negara Bako" },
                { time: "1:00 PM", activity: "Trekking hutan dan pencarian hidupan liar" },
                { time: "6:00 PM", activity: "Terokai laluan pantai dan pulang" }
                ]
            },
            {
                day: "Hari 3",
                schedule: [
                { time: "8:00 AM", activity: "Pemindahan ke Sungai Lemanak" },
                { time: "2:00 PM", activity: "Pengalaman kaum Iban dan pelayaran sungai" },
                { time: "7:00 PM", activity: "Makan malam tradisional Iban dan penceritaan" }
                ]
            },
            {
                day: "Hari 4",
                schedule: [
                { time: "9:00 AM", activity: "Jalan hutan sekitar Batang Ai" },
                { time: "1:00 PM", activity: "Aktiviti budaya bersama penduduk rumah panjang" },
                { time: "6:00 PM", activity: "Demonstrasi masakan tempatan dan makan malam" }
                ]
            },
            {
                day: "Hari 5",
                schedule: [
                { time: "10:00 AM", activity: "Lawatan ke Kampung Budaya Sarawak" },
                { time: "1:00 PM", activity: "Persembahan etnik interaktif" },
                { time: "4:00 PM", activity: "Berlepas dan ke lapangan terbang" }
                ]
            }
            ]
        },
        {
            name: "Ekspedisi Gua & Hutan Hujan",
            duration: "4 Hari 3 Malam",
            price: "Dari RM2,350 seorang",
            image: "caves.jpg",
            includes: ["Penerbangan domestik", "Penginapan", "Permit", "Pemandu"],
            perfectFor: "Peminat pengembaraan, jurugambar dan pencinta alam",
            itinerary: [
            {
                day: "Hari 1",
                schedule: [
                { time: "10:00 AM", activity: "Penerbangan ke Mulu, daftar masuk ke lodge" },
                { time: "2:00 PM", activity: "Lawatan ke Gua Rusa dan Gua Lang" },
                { time: "7:00 PM", activity: "Tonton eksodus kelawar dan makan malam" }
                ]
            },
            {
                day: "Hari 2",
                schedule: [
                { time: "9:00 AM", activity: "Perjalanan bot ke Gua Air Jernih dan Gua Angin" },
                { time: "1:00 PM", activity: "Berkelah dan mandi sungai" },
                { time: "6:00 PM", activity: "Masa bebas dan bermalam di Mulu" }
                ]
            },
            {
                day: "Hari 3",
                schedule: [
                { time: "8:00 AM", activity: "Penerbangan ke Niah, lawatan ke Gua Niah" },
                { time: "1:00 PM", activity: "Lawatan ke tapak lukisan prasejarah" },
                { time: "7:00 PM", activity: "Pengembaraan katak malam di Kubah" }
                ]
            },
            {
                day: "Hari 4",
                schedule: [
                { time: "9:00 AM", activity: "Pengembaraan kayak hutan hujan" },
                { time: "1:00 PM", activity: "Makan tengah hari dan pemulangan peralatan" },
                { time: "4:00 PM", activity: "Berlepas dari lapangan terbang" }
                ]
            }
            ]
        },
        {
            name: "Gunung Kinabalu & Penemuan Tanah Tinggi",
            duration: "4 Hari 3 Malam",
            price: "Dari RM2,750 seorang",
            image: "mount.jpg",
            includes: ["Permit pendakian", "Pemandu gunung", "Makanan", "Penginapan"],
            perfectFor: "Pengembara aktif dan pencinta pengembaraan",
            itinerary: [
                {
                day: "Hari 1",
                schedule: [
                    { time: "9:00 AM", activity: "Ketibaan di Ibu Pejabat Taman Kinabalu" },
                    { time: "1:00 PM", activity: "Semakan peralatan dan orientasi" },
                    { time: "6:00 PM", activity: "Makan malam dan bermalam di lodge taman" }
                ]
                },
                {
                day: "Hari 2",
                schedule: [
                    { time: "7:00 AM", activity: "Pendakian ke Kem Pangkalan Panalaban" },
                    { time: "12:00 PM", activity: "Makan tengah hari dan rehat di kem" },
                    { time: "7:00 PM", activity: "Tidur awal untuk persiapan ke puncak" }
                ]
                },
                {
                day: "Hari 3",
                schedule: [
                    { time: "2:00 AM", activity: "Pendakian ke Puncak Low's untuk lihat matahari terbit" },
                    { time: "9:00 AM", activity: "Turun semula dan makan tengah hari di pangkalan" },
                    { time: "3:00 PM", activity: "Bersantai di Poring Hot Springs" }
                ]
                },
                {
                day: "Hari 4",
                schedule: [
                    { time: "10:00 AM", activity: "Lawatan ke Desa Dairy Farm" },
                    { time: "1:00 PM", activity: "Makan tengah hari tempatan dan beli cenderamata" },
                    { time: "4:00 PM", activity: "Berlepas" }
                ]
                }
            ]
            },
            {
            name: "Keajaiban Hidupan Liar Sabah",
            duration: "6 Hari 5 Malam",
            price: "Dari RM3,980 seorang",
            image: "wildlife.jpg",
            includes: ["Penginapan", "Pengangkutan dalaman", "Permit", "Makanan", "Pemandu"],
            perfectFor: "Peminat hidupan liar dan jurugambar",
            itinerary: [
                {
                day: "Hari 1",
                schedule: [
                    { time: "9:00 AM", activity: "Ketibaan di Sandakan, lawatan ke Pusat Orangutan Sepilok" },
                    { time: "2:00 PM", activity: "Lawatan ke Pusat Pemuliharaan Beruang Matahari Borneo" },
                    { time: "7:00 PM", activity: "Makan malam di lodge hutan hujan" }
                ]
                },
                {
                day: "Hari 2",
                schedule: [
                    { time: "9:00 AM", activity: "Sanctuari Monyet Proboscis Teluk Labuk" },
                    { time: "2:00 PM", activity: "Bertolak ke Kinabatangan" },
                    { time: "5:00 PM", activity: "Pelayaran sungai untuk melihat hidupan liar" }
                ]
                },
                {
                day: "Hari 3",
                schedule: [
                    { time: "6:00 AM", activity: "Pelayaran sungai pagi" },
                    { time: "12:00 PM", activity: "Pemindahan ke Lembah Danum" },
                    { time: "8:00 PM", activity: "Jalan malam di hutan" }
                ]
                },
                {
                day: "Hari 4",
                schedule: [
                    { time: "9:00 AM", activity: "Trekking dan penjejakan hidupan liar" },
                    { time: "2:00 PM", activity: "Pemerhatian dari kanopi hutan" },
                    { time: "7:00 PM", activity: "Bersantai di eco-lodge" }
                ]
                },
                {
                day: "Hari 5",
                schedule: [
                    { time: "8:00 AM", activity: "Pemindahan ke Hutan Deramakot" },
                    { time: "3:00 PM", activity: "Safari petang mencari haiwan liar jarang ditemui" },
                    { time: "9:00 PM", activity: "Bermalam di stesen lapangan" }
                ]
                },
                {
                day: "Hari 6",
                schedule: [
                    { time: "7:00 AM", activity: "Pemerhatian terakhir hidupan liar pagi" },
                    { time: "12:00 PM", activity: "Pulang ke bandar" },
                    { time: "3:00 PM", activity: "Berlepas" }
                ]
                }
            ]
            },
            {
            name: "Percutian Marin & Pulau Borneo",
            duration: "3 Hari 2 Malam",
            price: "Dari RM1,950 seorang",
            image: "island.jpg",
            includes: ["Feri", "Makanan", "Peralatan snorkeling", "Yuran taman"],
            perfectFor: "Peminat pantai, pasangan bulan madu, keluarga",
            itinerary: [
                {
                day: "Hari 1",
                schedule: [
                    { time: "10:00 AM", activity: "Feri ke Pulau Penyu Selingan" },
                    { time: "2:00 PM", activity: "Masa di pantai dan taklimat penyu" },
                    { time: "9:00 PM", activity: "Pemerhatian penyu bertelur pada waktu malam" }
                ]
            },
            {
            day: "Hari 2",
            schedule: [
                { time: "10:00 AM", activity: "Pemindahan ke Taman Marin Tunku Abdul Rahman" },
                { time: "1:00 PM", activity: "Sesi snorkeling dan menyelam" },
                { time: "7:00 PM", activity: "Makan malam tepi pantai" }
            ]
            },
            {
            day: "Hari 3",
            schedule: [
                { time: "9:00 AM", activity: "Lawatan ke Pasar Kraftangan Kota Kinabalu" },
                { time: "1:00 PM", activity: "Makan tengah hari dan beli-belah akhir" },
                { time: "4:00 PM", activity: "Berlepas" }
            ]
            }
            ]
            },
            {
            name: "Adrenalin Borneo: Sungai & Hutan",
            duration: "3 Hari 2 Malam",
            price: "Dari RM1,850 seorang",
            image: "jungle.jpg",
            includes: ["Peralatan", "Penginapan", "Pemandu", "Makanan"],
            perfectFor: "Pencinta pengembaraan, kumpulan sahabat",
            itinerary: [
                {
                day: "Hari 1",
                schedule: [
                    { time: "9:00 AM", activity: "Ketibaan dan taklimat keselamatan rafting" },
                    { time: "11:00 AM", activity: "Arung jeram di Sungai Padas/Kiulu" },
                    { time: "7:00 PM", activity: "Makan malam dan unggun api malam" }
                ]
                },
                {
                day: "Hari 2",
                schedule: [
                    { time: "10:00 AM", activity: "Pelayaran Wetlands Klias" },
                    { time: "5:00 PM", activity: "Lihat matahari terbenam & kelip-kelip" },
                    { time: "8:00 PM", activity: "Bermalam di eco-lodge" }
                ]
                },
                {
                day: "Hari 3",
                schedule: [
                    { time: "9:00 AM", activity: "Lawatan pilihan ke Ulu Temburong" },
                    { time: "1:00 PM", activity: "Laluan kanopi dan air terjun" },
                    { time: "5:00 PM", activity: "Pulang dan berlepas" }
                ]
                }
            ]
            },
            {
            name: "Long Pasia & Kampung Tersembunyi",
            duration: "4 Hari 3 Malam",
            price: "Dari RM2,480 seorang",
            image: "villages.jpg",
            includes: ["Pemindahan 4WD", "Makanan inap desa", "Pemandu tempatan"],
            perfectFor: "Pengembara luar biasa dan pencinta budaya",
            itinerary: [
                {
                day: "Hari 1",
                schedule: [
                    { time: "7:00 AM", activity: "Perjalanan 4WD ke Long Pasia" },
                    { time: "1:00 PM", activity: "Daftar masuk inap desa dan rehat" },
                    { time: "6:00 PM", activity: "Makan malam sambutan bersama tuan rumah" }
                ]
                },
                {
                day: "Hari 2",
                schedule: [
                    { time: "9:00 AM", activity: "Trekking hutan dan air terjun" },
                    { time: "2:00 PM", activity: "Mencari makanan hutan dan makan tengah hari tradisional" },
                    { time: "7:00 PM", activity: "Unggun api dan malam cerita rakyat" }
                ]
                },
                {
                day: "Hari 3",
                schedule: [
                    { time: "10:00 AM", activity: "Terokai ritual budaya Lundayeh" },
                    { time: "3:00 PM", activity: "Aktiviti kraf tangan atau masakan" },
                    { time: "8:00 PM", activity: "Malam persembahan budaya" }
                ]
                },
                {
                day: "Hari 4",
                schedule: [
                    { time: "9:00 AM", activity: "Sarapan perpisahan" },
                    { time: "11:00 AM", activity: "Perjalanan pulang 4WD" },
                    { time: "5:00 PM", activity: "Berlepas" }
                ]
                }
            ]
            }
        ],
        faq: [
            {
                description: "Ada soalan? Berikut adalah antara soalan yang paling kerap kami terima.",
            },
            {
                question: "Perlukah saya membeli insurans perjalanan?",
                answer: "Ya. Walaupun tidak diwajibkan untuk semua pakej, kami amat mengesyorkan agar anda membeli insurans perjalanan yang komprehensif bagi melindungi diri daripada kecemasan perubatan, pembatalan, atau kehilangan bagasi."
            },
            {
                question: "Bolehkah saya menyesuaikan lawatan?",
                answer: "Sudah tentu. Kami menawarkan jadual perjalanan yang disesuaikan mengikut minat, jadual dan saiz kumpulan anda. Hubungi kami untuk membina pengembaraan peribadi anda."
            },
            {
                question: "Adakah pengambilan dari lapangan terbang termasuk dalam pakej?",
                answer: "Kebanyakan pakej kami termasuk pengangkutan dari dan ke lapangan terbang. Sila rujuk penerangan setiap lawatan atau hubungi kami untuk pengesahan."
            },
            {
                question: "Apa yang berlaku jika cuaca buruk?",
                answer: "Keselamatan anda adalah keutamaan kami. Sekiranya berlaku cuaca yang melampau, aktiviti tertentu mungkin dijadual semula atau digantikan dengan alternatif yang lebih selamat. Kami menghargai fleksibiliti dan kefahaman anda."
            }
        ],
        blogPost: [
            {
                id: 1,
                title: "Terokai Jantung Borneo Melalui Pelancongan Pendidikan",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxp83xfIWQVRvzMh5-57ub5nybkAc1P1nKpg&s",
                excerpt: "Terokai ekosistem, hidupan liar, dan budaya orang asal Borneo melalui perjalanan pendidikan yang bermakna dan menyeluruh.",
                content: `Borneo ialah tanah di mana alam semula jadi dan budaya berpadu, mencipta destinasi yang bukan sahaja menakjubkan tetapi juga mencerahkan. Bagi pengembara yang inginkan makna mendalam, pelancongan pendidikan di Borneo menawarkan pengalaman yang unik dan transformatif. Pelawat digalakkan untuk menyertai, belajar dan berinteraksi secara langsung dengan ekosistem, hidupan liar dan komuniti orang asal pulau ini.

            Perjalanan sering bermula di tempat seperti Pusat Hidupan Liar Semenggoh atau Pusat Pemulihan Orangutan Sepilok, di mana pelancong belajar secara langsung mengenai usaha pemuliharaan. Pengalaman pendidikan tidak terhenti pada hidupan liar. Di Kampung Budaya Sarawak atau rumah panjang Batang Ai dan Sungai Lemanak, pelancong akan didedahkan kepada tradisi dan cerita pelbagai etnik Borneo.

            Bagi mereka yang berminat dalam ekologi dan geologi, destinasi seperti Gua Mulu dan Kawasan Pemuliharaan Lembah Danum berfungsi sebagai bilik darjah terbuka. Lawatan berpandu sering dikendalikan oleh penyelidik atau naturalis yang memberikan penjelasan saintifik secara mudah dan menarik.

            Pelancongan pendidikan di Borneo sesuai untuk pelajar sekolah, universiti, keluarga, atau sesiapa yang mahu belajar lebih mendalam. Ia menanamkan rasa ingin tahu, memberi inspirasi, dan meningkatkan rasa hormat terhadap alam sekitar serta warisan budaya.`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "Pelancongan Pendidikan",
                tags: ["Borneo", "Pelancongan Pendidikan", "Pemuliharaan Hidupan Liar", "Penyerapan Budaya"]
            },
            {
                id: 2,
                title: "Kembara dengan Tujuan: Mengapa Pelancongan Mampan di Borneo Penting",
                image: "https://www.rainforesttrust.org/app/uploads/2022/01/pygmy-elephants-aspect-ratio-1920-1300.jpg",
                excerpt: "Ketahui bagaimana pelancongan mampan di Borneo memelihara biodiversiti dan memperkasa komuniti sambil menawarkan pengalaman bermakna.",
                content: `Dalam dunia hari ini, pelancongan tidak boleh sekadar hiburan — ia mesti bertanggungjawab. Borneo, sebagai salah satu hotspot biodiversiti dunia, memerlukan pelancongan mampan. Spesies terancam seperti orangutan, gajah kerdil dan monyet proboscis semuanya memerlukan perlindungan.

            Pelancongan mampan melibatkan pemilihan penginapan eco, pengurangan sisa, menyokong komuniti tempatan dan menghormati adat. Di Lembah Danum atau Sungai Kinabatangan, penggunaan tenaga solar, makanan tempatan dan penglibatan pemandu komuniti mengekalkan pendapatan dalam kawasan tersebut.

            Lawatan ke kampung seperti di Sungai Lemanak dan Long Pasia memberi pulangan ekonomi dan budaya, serta menggalakkan pemuliharaan alam sekitar apabila pelancongan menjadi insentif untuk melindungi sumber semula jadi. Ia tidak bermakna mengorbankan keselesaan — tetapi membuat pilihan yang lebih bijak dan bertanggungjawab.`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "Pelancongan Mampan",
                tags: ["Borneo", "Pelancongan Mampan", "Eko-Pelancongan", "Pemberdayaan Komuniti"]
            },
            {
                id: 3,
                title: "Perjalanan yang Mengubah Hidup: Diari Kembara Saya dari Borneo",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6vF6hFwLEUZwhLKDZlY_KL4g45YOHU867A&s",
                excerpt: "Ikuti perjalanan luar biasa seorang pengembara — dari mendaki Gunung Kinabalu hingga hubungan budaya yang menyentuh hati di Long Pasia.",
                content: `Ada percutian, dan ada perjalanan yang mengubah cara kita melihat dunia. Lawatan saya ke Borneo tergolong dalam yang kedua. Mendaki Gunung Kinabalu hingga ke Lembah Danum, dan akhirnya ke kampung Long Pasia, setiap momen sarat dengan pengajaran dan emosi.

            Di puncak Low’s Peak, saya menyaksikan matahari terbit bersama rakan pendaki dan pemandu gunung yang sabar. Di Lembah Danum, saya berjalan dalam hutan perawan, melihat kelip-kelip dan memerhati harimau dahan. Di Long Pasia, saya tinggal bersama keluarga tempatan, memasak bersama mereka, menyertai majlis tradisional dan mengenali warisan mereka yang kaya.

            Hari terakhir saya dihabiskan di Taman Laut Tunku Abdul Rahman, menyelam dalam perairan jernih penuh terumbu karang. Saya pulang bukan sahaja dengan gambar, tetapi dengan ilham dan perspektif baharu terhadap kehidupan.`,
                author: "Lim Yi Ting",
                date: "2025-06-24",
                category: "Diari Kembara",
                tags: ["Borneo", "Diari Perjalanan", "Gunung Kinabalu", "Pengalaman Budaya", "Kehidupan Marin"]
            },
            {
                id: 4,
                title: "5 Cara Mudah Melancong Secara Mampan di Borneo",
                image: "https://media.audleytravel.com/-/media/images/home/southeast-asia/borneo/letterbox-images/hd-hero-images/istock_24697573_female_orangutan_borneo_15975736_3000x1000.jpg?q=79&w=1920&h=685",
                excerpt: "Jadikan perjalanan anda bermakna—lima cara mudah untuk melancong secara bertanggungjawab dan melindungi khazanah alam serta budaya Borneo.",
                content: `Borneo ialah destinasi utama bagi pencinta alam sekitar. Tapi bagaimana untuk melancong tanpa merosakkannya? Berikut lima cara mudah:

            1. Menginap di tempat penginapan mesra alam — cari yang menggunakan tenaga boleh diperbaharui dan menggaji pekerja tempatan.
            2. Hormati hidupan liar — jangan sentuh atau beri makan haiwan, dan sertai lawatan dengan pemandu bertauliah.
            3. Sokong komuniti tempatan — beli kraf tangan asli, makan di kedai milik keluarga, dan sertai lawatan oleh penduduk asli.
            4. Kurangkan plastik — bawa botol air sendiri dan elak barangan pakai buang.
            5. Pilih kumpulan pelancong kecil — kurang kesan kepada alam, lebih banyak interaksi bermakna.

            Pelancongan lestari bermula dengan keputusan bijak — di Borneo, ia menyelamatkan hutan hujan, budaya dan hidupan liar.`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "Tip Eko",
                tags: ["Borneo", "Tip Lestari", "Eko-Pelancongan", "Pelancongan Bertanggungjawab"]
            },
            {
                id: 5,
                title: "Mengapa Borneo Destinasi Terbaik untuk Jiwa Ingin Tahu",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWAYt8HWieoXmJ1HjRxN7PHpAWtdvYXtTdPg&s",
                excerpt: "Dari gua, budaya ke pemuliharaan, Borneo menawarkan pengalaman pembelajaran mendalam untuk pelancong yang mahukan lebih daripada lawatan biasa.",
                content: `Jika anda gemar belajar dan menemui sesuatu yang baharu dalam setiap perjalanan, Borneo adalah pilihan tepat. Ia bukan sekadar tempat lawatan, tetapi bilik darjah alam terbuka.

            Di tempat seperti Sanctuary Monyet Proboscis atau Sungai Kinabatangan, anda belajar daripada panduan profesional. Tinggal di rumah panjang pula membolehkan anda mengenali adat tradisi dari generasi ke generasi.

            Gua Mulu dan hutan hujan Kubah pula mengajar anda tentang sejarah bumi dan hidupan malam yang jarang dilihat. Sama ada bersendirian, berpasangan, atau bersama keluarga, setiap langkah di Borneo menawarkan penemuan baharu.

            Di sini, rasa ingin tahu disambut mesra dan dijawab dengan pengalaman sebenar yang mendalam.`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "Pelancongan Berpengalaman",
                tags: ["Borneo", "Pelancongan Berpengalaman", "Pembelajaran Pengembaraan", "Penerokaan Budaya"]
            }
        ],
        aboutBorneo: [
            {
                id: "geo",
                title: "Geografi",
                text:
                "Terletak di garisan khatulistiwa, Borneo ialah pulau ketiga terbesar di dunia yang dikongsi oleh Malaysia, Indonesia, dan Brunei. Negeri Sabah dan Sarawak serta Wilayah Persekutuan Labuan membentuk Malaysia Timur di bahagian utara pulau ini. Dengan hutan hujan yang subur, gunung megah seperti Gunung Kinabalu, dan kedudukan strategik yang bersempadan dengan Laut China Selatan, Borneo menawarkan kepelbagaian semula jadi dan geografi yang menakjubkan untuk diterokai."
            },
            {
                id: "region-weather",
                title: "Wilayah dan Cuaca",
                text:
                "Borneo menikmati iklim khatulistiwa yang panas sepanjang tahun, dengan suhu antara 23°C hingga 32°C — sesuai untuk aktiviti luar dan lawatan ke hutan hujan. Hujan kerap turun, menyuburkan biodiversiti luar biasa pulau ini dan menghasilkan landskap hijau malar yang ideal untuk ekopelancongan, pelayaran sungai, dan penerokaan budaya pada bila-bila masa."
            },
            {
                id: "origins-industry",
                title: "Asal-usul dan Industri",
                text:
                "Kaya dengan warisan dan sejarah perdagangan purba, Borneo dibentuk oleh budaya orang asal serta hubungan awal dengan pedagang dari China dan India. Hari ini, pulau ini menyokong pelbagai industri seperti ekopelancongan, pertanian, serta minyak dan gas — memberikan pelawat gambaran tentang landskap ekonomi yang dinamik serta tradisi yang mendalam."
            },
            {
                id: "citizens-lifestyle",
                title: "Rakyat dan Gaya Hidup",
                text:
                "Dihuni oleh pelbagai kumpulan etnik termasuk masyarakat asal seperti Dayak, Iban, dan Kadazan-Dusun, Borneo menyambut pelawat dengan keramahan dan budaya yang meriah. Dari rumah panjang tradisional hingga perayaan yang penuh warna-warni, pelancong dijemput untuk menyelami rentak kehidupan harian dan gaya hidup pelbagai komuniti tempatan."
            },
            {
                id: "religion",
                title: "Agama yang Dianuti",
                text:
                "Borneo merupakan tanah yang kaya dengan kepelbagaian agama. Islam merupakan agama utama di Malaysia dan Indonesia, manakala agama Kristian dan kepercayaan tradisional kekal penting dalam kalangan pelbagai kumpulan etnik. Pelawat boleh menemui masjid, gereja, dan tapak budaya yang dipelihara indah — mencerminkan keharmonian dan warisan keagamaan di pulau ini."
            },
            {
                id: "lang",
                title: "Bahasa Pertuturan",
                text:
                "Bahasa Malaysia ialah bahasa rasmi di Borneo Malaysia, manakala Bahasa Indonesia digunakan di Kalimantan. Bahasa Inggeris turut difahami secara meluas di bandar dan destinasi pelancongan utama, memudahkan komunikasi bagi kebanyakan pelawat. Pulau ini juga kaya dengan pelbagai bahasa dan dialek etnik, memberikan peluang kepada pelancong untuk menyelami kepelbagaian budaya dan linguistik yang menjadikan Borneo unik."
            }
        ],
        steppingBorneo: [
            {
            id: "arrival",
            title: "Melangkah ke Borneo",
            text: "Tiba di Borneo lebih mudah daripada yang anda fikirkan! Sama ada anda terbang, menyeberangi sempadan melalui darat, atau tiba melalui laut, terdapat pelbagai cara untuk memulakan perjalanan anda. Walau bagaimana sekalipun cara anda memilih untuk datang, Borneo sedia menyambut anda dengan pengalaman yang tidak akan dilupakan."
            },
            {
            id: "air",
            title: "Melalui Udara",
            text: "Cara paling mudah dan popular untuk sampai ke Borneo adalah melalui udara. Sabah dan Sarawak mempunyai lapangan terbang antarabangsa utama seperti Lapangan Terbang Antarabangsa Kota Kinabalu (BKI) dan Lapangan Terbang Antarabangsa Kuching (KCH), yang dihubungkan dengan baik ke Kuala Lumpur dan destinasi antarabangsa lain. Syarikat penerbangan seperti Malaysia Airlines, AirAsia, dan Batik Air mengendalikan penerbangan harian antara Semenanjung Malaysia dan Borneo. Lapangan terbang ini juga menawarkan penerbangan serantau dari Singapura, Brunei, Indonesia, dan Filipina, memberikan akses mudah ke kawasan utara Borneo."
            },
            {
            id: "land",
            title: "Melalui Darat",
            text: "Melancong ke Borneo Malaysia melalui darat merupakan pilihan yang mudah bagi pengunjung dari Brunei atau Kalimantan (Borneo Indonesia), serta untuk perjalanan antara bandar dalam Sabah dan Sarawak. Sama ada anda memandu sendiri atau menggunakan pengangkutan awam, Borneo menyediakan banyak pintu masuk dan jalan raya yang baik untuk perjalanan darat yang lancar.",
            sections: [
                {
                id: "car",
                title: "Kereta",
                text: "Dari Brunei:\n\nUntuk memasuki Sarawak atau Sabah dengan kereta berdaftar di Brunei, pelancong mesti mendapatkan Permit Peredaran Antarabangsa (ICP) dan mempunyai lesen memandu yang sah. Pintu sempadan utama termasuk Sungai Tujoh (ke Miri, Sarawak), Kuala Lurah (ke Limbang), dan Labu (ke Lawas). Pastikan anda menyemak waktu operasi dan keadaan jalan semasa sebelum merancang perjalanan.\n\nDari Kalimantan (Indonesia):\n\nPintu masuk dari Borneo Indonesia ke Borneo Malaysia termasuk Tebedu–Entikong (ke Sarawak). Rancangan sedang dijalankan untuk laluan Serudong–Simanggaris (ke Sabah). Seperti masuk dari Brunei, ICP, pasport sah, dan dokumen kenderaan diperlukan. Sesetengah kawasan mungkin memerlukan masa perjalanan yang lebih lama kerana keadaan kawasan pedalaman, jadi perancangan yang rapi amat penting."
                },
                {
                id: "bus",
                title: "Bas",
                text: "Bas ekspres harian beroperasi antara bandar utama di Borneo dan destinasi merentas sempadan di Brunei dan Indonesia. Laluan popular termasuk Brunei–Miri, Brunei–Kota Kinabalu, Pontianak–Kuching, dan Tawau–Nunukan. Bas-bas ini selesa, mampu milik, dan menawarkan cara yang boleh dipercayai untuk menerokai rantau ini. Tempahan awal boleh dibuat melalui platform seperti Easybook dan BusOnlineTicket."
                },
                {
                id: "van",
                title: "Van Shuttle atau Minibas",
                text: "Untuk perjalanan tempatan yang lebih singkat atau merentas sempadan, van shuttle dan minibas sering digunakan, terutamanya antara Brunei dan Sarawak atau Sabah. Ia kerap, fleksibel, dan sering lebih pantas daripada bas untuk perjalanan ke bandar berhampiran. Pengendali tempatan menawarkan perkhidmatan yang boleh ditempah lebih awal atau di lokasi pengambilan utama di bandar sempadan."
                }
            ]
            },
            {
            id: "sea",
            title: "Melalui Laut",
            text: "Bagi pelancong yang suka mencuba sesuatu yang berbeza, memasuki Borneo melalui laut juga merupakan pilihan. Perkhidmatan feri menghubungkan Labuan dengan Kota Kinabalu atau Limbang, dan terdapat juga sambungan dari Brunei ke pelabuhan Malaysia seperti Lawas dan Limbang. Kapal persiaran kadangkala berlabuh di pelabuhan utama seperti Kota Kinabalu, Sandakan, dan Kuching, menawarkan pelancong satu permulaan yang indah ke pulau ini. Walaupun kurang biasa berbanding penerbangan, kemasukan melalui laut memberikan pengalaman unik dan menarik untuk memulakan perjalanan ke Borneo."
            },
            {
            id: "entry-requirements",
            title: "Keperluan Kemasukan",
            text: "Untuk memasuki Borneo Malaysia, pelancong antarabangsa mesti memenuhi keperluan imigresen umum Malaysia. Ini termasuk memiliki pasport yang sah sekurang-kurangnya enam bulan, mempunyai tiket pulang atau seterusnya, dan cukup dana untuk tempoh tinggal. Semua pelancong juga mesti melengkapkan Kad Ketibaan Digital Malaysia (MDAC) secara dalam talian dalam masa 3 hari sebelum ketibaan. MDAC diperlukan untuk kelulusan imigresen yang lancar dan boleh diakses melalui portal rasmi Jabatan Imigresen Malaysia."
            },
            {
            id: "visa",
            title: "Maklumat Visa",
            text: "Kebanyakan warga ASEAN, kecuali Myanmar, boleh memasuki Malaysia tanpa visa untuk tempoh sehingga 30 hari. Warganegara Brunei dan Singapura mungkin menikmati tempoh tinggal yang lebih lama tanpa visa. Bagi negara bukan ASEAN, visa pelancong yang sah mungkin diperlukan bergantung pada kewarganegaraan anda. Permohonan visa boleh dibuat di kedutaan Malaysia terdekat atau melalui Portal eVISA dalam talian yang mudah. Adalah disyorkan untuk menyemak keperluan visa terkini dan kelayakan dengan melayari laman web rasmi Jabatan Imigresen Malaysia."
            }
        ],
        touringBorneo: [
            {
                id: "air",
                title: "Melalui Udara",
                text: "Menerokai Borneo melalui udara adalah pantas, mudah dan mempesona. Penerbangan domestik menghubungkan bandar-bandar utama seperti Kota Kinabalu, Sandakan, Tawau, Lahad Datu, Kuching, Sibu, Miri dan Bintulu. Pelancong boleh menikmati penerbangan singkat antara destinasi sambil menyaksikan pemandangan menghijau dan pesisir pantai Borneo. Syarikat penerbangan seperti AirAsia, Firefly, Batik Air dan Malaysia Airlines menyediakan laluan yang kerap dan berpatutan di seluruh Malaysia Timur, menjadikan perjalanan udara sesuai untuk merentasi jarak jauh dengan cepat."
            },
            {
                id: "land",
                title: "Melalui Darat",
                text: "Borneo mempunyai rangkaian jalan raya yang semakin berkembang, menghubungkan bandar dan kawasan luar bandar di Sabah dan Sarawak. Menyewa kereta merupakan pilihan popular untuk meneroka dengan kadar anda sendiri. Permit Memandu Antarabangsa (IDP) diperlukan bagi kebanyakan pelawat asing, terutamanya dari luar negara ASEAN. Perkhidmatan sewa kereta yang boleh dipercayai seperti SOCAR, GoCar dan Hertz Malaysia beroperasi di bandar-bandar utama. Pelawat harus memahami jenis-jenis jalan tempatan: jalan persekutuan, jalan negeri, dan lebuh raya tanpa tol. Sentiasa patuhi undang-undang keselamatan jalan raya, termasuk pemakaian tali pinggang keledar dan had laju yang ditetapkan.",
                sections: [
                {
                    id: "train",
                    title: "Melalui Kereta Api",
                    text: "Walaupun terhad, Borneo menawarkan pengalaman kereta api yang menarik melalui Kereta Api Borneo Utara di Sabah. Laluan ini menghubungkan Tanjung Aru (berdekatan Kota Kinabalu) ke Tenom, melalui bukit-bukau, terowong dan sungai yang indah. Ia amat sesuai bagi mereka yang menginginkan pengalaman perjalanan yang nostalgik dan santai merentasi kawasan pedalaman Sabah."
                },
                {
                    id: "bus",
                    title: "Melalui Bas",
                    text: "Rangkaian bas awam di Borneo adalah baik di kawasan bandar dan menyediakan perjalanan antara bandar dengan harga berpatutan. Bas ekspres menghubungkan bandar utama seperti Kuching, Miri dan Sibu, manakala van mini dan bas tempatan menawarkan laluan yang fleksibel di pekan-pekan kecil. Platform dalam talian seperti Easybook dan BusOnlineTicket memudahkan perancangan serta tempahan perjalanan bas di seluruh Sabah dan Sarawak."
                },
                {
                    id: "e-hailing",
                    title: "Perkhidmatan E-Hailing",
                    text: "Bergerak di bandar-bandar Borneo kini lebih mudah dengan aplikasi e-hailing seperti Grab. Hanya dengan beberapa sentuhan, anda boleh menempah perjalanan berpatutan di Kota Kinabalu, Kuching, Miri dan kawasan sekitarnya. Perkhidmatan e-hailing ialah pilihan yang selamat dan cekap untuk perjalanan jarak pendek dan sangat digemari oleh penduduk tempatan serta pelancong."
                }
                ]
            },
            {
                id: "sea",
                title: "Melalui Laut",
                text: "Feri dan bot laju menghubungkan tanah besar dengan pulau-pulau di sekitar Borneo, menjadikan perjalanan laut sebahagian indah daripada pengalaman anda. Dari Kota Kinabalu, pelawat boleh menaiki bot ke pulau-pulau di Taman Marin Tunku Abdul Rahman, manakala Semporna menjadi pintu masuk ke Sipadan, Mabul dan Kapalai — destinasi menyelam terkenal dunia. Perkhidmatan feri juga menghubungkan Labuan ke Brunei dan Sabah. Perjalanan ini bukan sahaja menyediakan pengangkutan, malah pengalaman tidak terlupakan melihat keindahan pesisir Borneo."
            }
        ],
        travelGuide: [
            {
                id: "currency",
                title: "Mata Wang",
                text: {
                description:
                    "Mata wang rasmi Malaysia ialah Ringgit Malaysia, disingkatkan sebagai RM dan dikodkan sebagai MYR. Di bawah ialah gambaran keseluruhan tentang denominasi dan kaedah pembayaran yang biasa digunakan di negara ini.",
                table: [
                    { category: "Wang Kertas", details: ["RM1", "RM5", "RM10", "RM20", "RM50", "RM100"] },
                    { category: "Syiling", details: ["5 sen", "10 sen", "20 sen", "50 sen"] },
                    { category: "Kad Diterima", details: ["Visa", "MasterCard", "American Express"] },
                    { category: "Pembayaran Digital", details: ["Touch ’n Go", "GrabPay", "Boost", "Pemindahan Bank"] }
                ],
                note:
                    "Cek pelancong diterima di bank. Anda perlu mengisytiharkan jumlah mata wang asing yang besar semasa memasuki Malaysia."
                }
            },
            {
                id: "health",
                title: "Kesihatan",
                text:
                "Malaysia menawarkan perkhidmatan perubatan yang mudah diakses dan berkualiti tinggi melalui rangkaian hospital dan klinik awam serta swasta yang tersedia di kebanyakan bandar. Hospital kerajaan beroperasi 24 jam dan menyediakan rawatan yang berpatutan. Oleh kerana iklim tropika, pelawat disarankan untuk kekal terhidrat, memakai pakaian yang selesa, dan memakai pelindung matahari. Piawaian kebersihan makanan umumnya tinggi dan air botol mudah didapati untuk ketenangan minda."
            },
            {
                id: "time",
                title: "Zon Masa",
                text:
                "Malaysia menggunakan Waktu Piawai Malaysia (GMT+8:00), iaitu 16 jam lebih awal daripada Waktu Piawai Pasifik AS. Tiada waktu penjimatan siang, jadi masa kekal konsisten sepanjang tahun."
            },
            {
                id: "public-holidays",
                title: "Cuti Umum",
                text:
                "Malaysia menyambut pelbagai cuti umum kebangsaan dan keagamaan termasuk Hari Raya Aidilfitri, Tahun Baru Cina, Deepavali, Hari Krismas, Wesak, Hari Kebangsaan (31 Ogos) dan Hari Malaysia (16 September). Cuti sekolah biasanya berlaku pada bulan Mac, Mei, September dan Disember, menyebabkan peningkatan permintaan pelancongan dan tarikan yang lebih sesak—rancang awal untuk lawatan yang lebih lancar."
            },
            {
                id: "electricity",
                title: "Elektrik",
                text:
                "Malaysia menggunakan bekalan standard 240V dengan frekuensi 50Hz. Jenis palam yang biasa digunakan ialah Palam 3-pin G gaya British. Pelancong disarankan membawa penyesuai sejagat sekiranya peranti mereka menggunakan jenis palam yang berbeza."
            },
            {
                id: "telecom",
                title: "Telefon & Kad SIM",
                text:
                "Penyedia telekom utama Malaysia termasuk CelcomDigi, Maxis, Umobile dan Tune Talk. Kad SIM prabayar pelancong dengan data dan minit panggilan mudah didapati di lapangan terbang, pusat beli-belah dan kedai serbaneka. Kad ini menawarkan sambungan yang boleh dipercayai dan sesuai untuk pelawat jangka pendek."
            },
            {
                id: "etiquette",
                title: "Apa Boleh & Jangan Buat",
                text: {
                do: [
                    "Berpakaian sopan, terutamanya di tempat ibadat.",
                    "Gunakan tangan kanan semasa makan atau menyerahkan sesuatu.",
                    "Minta kebenaran sebelum mengambil gambar di tempat ibadat atau kawasan peribadi."
                ],
                dont: [
                    "Elakkan menunjukkan kasih sayang secara terbuka di tempat awam.",
                    "Jangan menuding dengan jari telunjuk—gunakan ibu jari sebagai ganti.",
                    "Jangan masuk ke ruang ibadat dengan memakai kasut."
                ]
                }
            },
            {
                id: "advice",
                title: "Nasihat Perjalanan",
                text:
                "Pastikan urusan perjalanan anda dibuat melalui agensi pelancongan dan pemandu yang berlesen serta diiktiraf oleh Kementerian Pelancongan, Seni dan Budaya Malaysia. Menggunakan ejen yang tidak berlesen boleh mengakibatkan kekurangan perlindungan undang-undang atau liputan insurans. Sentiasa baca terma pakej anda dan sahkan kelayakan pemandu sebelum memulakan lawatan."
            },
            {
                id: "emergency",
                title: "Bantuan Kecemasan",
                text:
                "Untuk kecemasan, dail 999 untuk perkhidmatan polis atau ambulans, dan 994 untuk bomba. Bantuan berkaitan pelancongan boleh didapati melalui Tourism Infoline di 1300 885 776. Polis bantuan juga ditempatkan di kawasan pelancongan untuk keselamatan dan sokongan tambahan."
            },
            {
                id: "wifi",
                title: "Akses WiFi",
                text:
                "WiFi percuma tersedia secara meluas di tempat awam termasuk lapangan terbang, pusat beli-belah, kafe dan restoran. Sesetengah rangkaian mungkin memerlukan pendaftaran atau log masuk ringkas. Kebanyakan penginapan pelancong juga menawarkan akses WiFi percuma kepada tetamu."
            },
            {
                id: "food-drinks",
                title: "Makanan & Minuman",
                text:
                "Borneo dan Malaysia merupakan syurga kulinari yang kaya dengan gabungan masakan Melayu, Cina, India dan etnik tempatan. Hidangan yang wajib dicuba termasuk laksa, satay, nasi lemak dan kek lapis Sarawak. Makanan halal mudah didapati dan pilihan antarabangsa turut terdapat di kawasan bandar."
            },
            {
                id: "weather",
                title: "Cuaca",
                text:
                "Malaysia mengalami iklim tropika yang panas dan lembap sepanjang tahun, dengan suhu antara 23°C hingga 32°C. Hujan turun sekali-sekala menyuburkan kehijauan semula jadi kawasan ini. Bawalah pakaian ringan, pelindung matahari dan payung untuk keselesaan maksimum."
            },
            {
                id: "souvenirs",
                title: "Hadiah & Cenderamata",
                text:
                "Cenderamata popular dari Malaysia termasuk batik tradisional, songket, makanan ringan tempatan, mutiara Sabah, kraftangan, barangan timah dan buku dari kedai seperti Karangkraf. Anda boleh menemui barangan ini di pasar utama, kedai pelancongan dan platform dalam talian—mudah untuk membawa pulang kenangan dari pengembaraan anda di Borneo."
            }
        ],
        event: [
            {
                month: "Januari",
                events: [
                {
                    date: "1 Januari",
                    name: "Sambutan Tahun Baru",
                    location: "Seluruh Borneo",
                    description: "Perayaan dan persembahan budaya menandakan permulaan tahun baharu di bandar-bandar dan pekan-pekan di seluruh Borneo.",
                    categories: ["Festival", "Seni & Budaya"]
                },
                {
                    date: "7 Januari",
                    name: "Tarikh Sejarah - Penubuhan Muzium Sarawak",
                    location: "Sarawak, Malaysia",
                    description: "Memperingati penubuhan Muzium Sarawak pada tahun 1891, salah satu muzium tertua di Asia Tenggara.",
                    categories: ["Seni & Budaya"]
                },
                {
                    date: "15 – 20 Januari",
                    name: "Bazar Artisan Tempatan Borneo",
                    location: "Kota Kinabalu, Sabah",
                    description: "Pasar yang meriah mempamerkan kraf tangan, tekstil, dan produk tempatan daripada artisan Borneo.",
                    categories: ["Seni & Budaya", "Makanan & Minuman"]
                },
                {
                    date: "21 – 23 Januari",
                    name: "Persidangan Majlis Penyelidikan Borneo ke-15",
                    location: "Kota Kinabalu, Sabah",
                    description: "Persidangan akademik menghimpunkan penyelidik, sarjana dan pemimpin komuniti untuk membincangkan budaya, alam sekitar dan warisan Borneo.",
                    categories: ["Seni & Budaya", "Alam Semula Jadi"]
                }
                ]
            },
            {
                month: "Februari",
                events: [
                {
                    date: "8 Februari",
                    name: "Pertunjukan Budaya - Sambutan Tahun Baru Cina",
                    location: "Bandar Utama di Seluruh Borneo",
                    description: "Perarakan berwarna-warni, tarian singa, hiasan tanglung dan persembahan budaya meraikan Tahun Baru Cina.",
                    categories: ["Festival", "Seni & Budaya", "Hiburan"]
                },
                {
                    date: "14 Februari",
                    name: "Promosi Hari Kekasih",
                    location: "Hotel & Resort",
                    description: "Pakej romantik istimewa dan pengalaman makan malam yang ditawarkan oleh hotel dan resort di seluruh Borneo.",
                    categories: ["Makanan & Minuman"]
                },
                {
                    date: "20 – 23 Februari",
                    name: "Ekspo Pengguna Antarabangsa Borneo",
                    location: "Kuching, Sarawak",
                    description: "Pameran perdagangan berskala besar yang menampilkan barangan pengguna, produk gaya hidup, inovasi tempatan dan rangkaian perniagaan.",
                    categories: ["Hiburan"]
                },
                {
                    date: "25 – 26 Februari",
                    name: "EIC Connect Energy Borneo 2025",
                    location: "Kuching, Sarawak",
                    description: "Persidangan dan pameran serantau yang memfokuskan kepada pembangunan tenaga, infrastruktur dan pelaburan di Borneo.",
                    categories: ["Alam Semula Jadi"]
                }
                ]
            },
            {
                month: "Mac",
                events: [
                {
                    date: "10 Mac",
                    name: "Promosi Alam - Minggu Pemuliharaan Hidupan Liar",
                    location: "Lembangan Maliau, Sabah",
                    description: "Acara seminggu memupuk kesedaran pemuliharaan melalui ceramah pendidikan, lawatan eko dan program sukarelawan di kawasan paling biodiversiti di Borneo.",
                    categories: ["Alam Semula Jadi"]
                },
                {
                    date: "19 – 29 Mac",
                    name: "Borneo Mega Raya Fest",
                    location: "Kota Kinabalu, Sabah",
                    description: "Pesta pra-Raya dengan pertunjukan budaya, bazar Raya, pertunjukan fesyen dan persembahan muzik meraikan semangat Aidilfitri.",
                    categories: ["Festival", "Muzik", "Seni & Budaya"]
                },
                {
                    date: "23 Mac",
                    name: "Tarikh Sejarah - Hari Penubuhan Ibu Negara Brunei",
                    location: "Bandar Seri Begawan, Brunei",
                    description: "Meraikan penubuhan ibu kota Brunei pada tahun 1888 dengan pameran, lawatan sejarah dan acara rasmi.",
                    categories: ["Seni & Budaya"]
                },
                {
                    date: "28 Mac",
                    name: "Festival Makanan - Fiesta Makanan Jalanan Borneo",
                    location: "Kuching, Sarawak",
                    description: "Syurga bagi pencinta makanan dengan pelbagai makanan jalanan tempatan, hidangan fusion dan demonstrasi masakan secara langsung.",
                    categories: ["Makanan & Minuman", "Festival"]
                }
                ]
            },
            {
                month: "April",
                events: [
                {
                    date: "5 – 6 April",
                    name: "Pameran Pelancongan Sarawak MATTA",
                    location: "Kuching, Sarawak",
                    description: "Ekspo pelancongan utama dengan tawaran istimewa, persembahan budaya dan promosi pelancongan tempatan dan antarabangsa.",
                    categories: ["Festival", "Seni & Budaya"]
                },
                {
                    date: "13 April",
                    name: "Maraton Miri 2025",
                    location: "Miri, Sarawak",
                    description: "Maraton tahunan dengan kategori penuh, separuh dan larian santai menarik pelari dari seluruh Asia Tenggara.",
                    categories: ["Sukan"]
                },
                {
                    date: "19 – 20 April",
                    name: "KLK Borneo Sevens 2025",
                    location: "Sandakan, Sabah",
                    description: "Kejohanan ragbi tujuh sebelah dengan pasukan serantau dan antarabangsa dalam hujung minggu sukan dan komuniti.",
                    categories: ["Sukan"]
                },
                {
                    date: "26 April",
                    name: "Hyatt Regency Kinabalu Classic 2025",
                    location: "Kota Kinabalu, Sabah",
                    description: "Kejohanan golf berprestij yang menarik minat pemain amatur dan peminat, diadakan di padang golf terbaik Sabah.",
                    categories: ["Sukan"]
                }
                ]
            },
            {
                month: "Mei",
                events: [
                {
                    date: "1 Mei",
                    name: "Cuti Umum Hari Pekerja",
                    location: "Sarawak",
                    description: "Cuti umum kebangsaan menghargai sumbangan pekerja, disambut dengan acara awam dan perarakan.",
                    categories: ["Festival"]
                },
                {
                    date: "23 – 25 Mei",
                    name: "Festival Orang Asal Borneo",
                    location: "TBC",
                    description: "Sambutan budaya yang mempamerkan pakaian tradisional, muzik, tarian, kraf tangan dan makanan komuniti pribumi Borneo.",
                    categories: ["Festival", "Seni & Budaya", "Makanan & Minuman", "Muzik"]
                },
                {
                    date: "24 – 27 Mei",
                    name: "Pameran Koko Antarabangsa Malaysia 2025",
                    location: "Kota Kinabalu, Sabah",
                    description: "Ekspo perdagangan dan pengguna yang menumpukan kepada produk koko, inovasi dan jaringan perniagaan dalam industri coklat Malaysia.",
                    categories: ["Makanan & Minuman"]
                },
                {
                    date: "30 – 31 Mei",
                    name: "Pesta Kaamatan",
                    location: "Sabah & Labuan",
                    description: "Pesta menuai masyarakat Kadazan-Dusun dengan persembahan budaya, pertandingan ratu cantik, permainan tradisional dan upacara kesyukuran.",
                    categories: ["Festival", "Seni & Budaya", "Hiburan"]
                }
                ]
            },
            {
                month: "Jun",
                events: [
                {
                    date: "1 Jun",
                    name: "Hari Gawai Dayak",
                    location: "Sarawak",
                    description: "Perayaan menuai utama oleh masyarakat Dayak dengan muzik tradisional, tarian, upacara dan perhimpunan komuniti di seluruh Sarawak.",
                    categories: ["Festival", "Seni & Budaya", "Muzik"]
                },
                {
                    date: "1 Jun",
                    name: "Separuh Maraton Borneo Kuala Lumpur 2025",
                    location: "Kuala Lumpur",
                    description: "Acara larian tahunan yang mempromosikan identiti dan budaya Borneo di ibu negara Malaysia.",
                    categories: ["Sukan"]
                },
                {
                    date: "10 Jun",
                    name: "Tarikh Sejarah - Penubuhan Kesultanan Brunei",
                    location: "Brunei",
                    description: "Memperingati penubuhan Kesultanan Brunei yang mencerminkan warisan sejarah dan budaya yang berpanjangan.",
                    categories: ["Seni & Budaya"]
                },
                {
                    date: "20 – 22 Jun",
                    name: "Festival Muzik Hutan Hujan Dunia",
                    location: "Kuching, Sarawak",
                    description: "Festival muzik bertaraf dunia yang menghimpunkan artis tempatan dan antarabangsa dalam persembahan, bengkel dan pertukaran budaya di hutan hujan tropika.",
                    categories: ["Festival", "Muzik", "Alam Semula Jadi"]
                }
                ]
            },
            {
                month: "Julai",
                events: [
                {
                    date: "5 – 6 Julai",
                    name: "Pertandingan Muzik RockFest [Pusingan Awal Borneo Live]",
                    location: "Kota Kinabalu, Sabah",
                    description: "Pertandingan muzik bertenaga tinggi menampilkan band rock baharu dari seluruh Borneo.",
                    categories: ["Muzik", "Hiburan"]
                },
                {
                    date: "15 Julai",
                    name: "Tarikh Sejarah - Hari Kemerdekaan Sarawak",
                    location: "Sarawak",
                    description: "Menandakan pemerintahan sendiri Sarawak pada 1963 sebelum menyertai Malaysia. Disambut dengan acara patriotik dan persembahan budaya.",
                    categories: ["Seni & Budaya"]
                },
                {
                    date: "25 Julai – 17 Ogos",
                    name: "Pesta Kuching 2025",
                    location: "Kuching, Sarawak",
                    description: "Festival tahunan dengan pesta makanan, persembahan pentas, pameran, pertandingan dan acara budaya meraikan kepelbagaian Kuching.",
                    categories: ["Festival", "Seni & Budaya", "Makanan & Minuman", "Muzik"]
                },
                {
                    date: "30 Julai",
                    name: "Promosi - Pelancaran \"Tawaran Pengembaraan Borneo\"",
                    location: "Dalam Talian & Agensi Pelancongan",
                    description: "Kempen pelancongan promosi dengan diskaun terhad untuk lawatan, pakej dan pengalaman pengembaraan Borneo.",
                    categories: ["Alam Semula Jadi"]
                }
                ]
            },
            {
                month: "Ogos",
                events: [
                {
                    date: "8 Ogos",
                    name: "Acara Budaya - Festival Permainan Tradisional Borneo",
                    location: "TBC",
                    description: "Perhimpunan budaya yang menampilkan permainan tradisional, muzik dan makanan Borneo — mempromosikan warisan dan kesatuan.",
                    categories: ["Festival", "Seni & Budaya", "Sukan", "Makanan & Minuman", "Muzik"]
                },
                {
                    date: "17 Ogos",
                    name: "Hari Akhir Festival Kuching 2025",
                    location: "Kuching, Sarawak",
                    description: "Hari terakhir festival sebulan yang penuh dengan sajian kulinari, hiburan dan pertunjukan budaya.",
                    categories: ["Festival", "Hiburan", "Makanan & Minuman"]
                },
                {
                    date: "20 Ogos",
                    name: "Acara Pendidikan Alam - Hari \"Bertemu Orangutan\"",
                    location: "Pusat Pemulihan Orangutan Sepilok, Sabah",
                    description: "Hari kesedaran pemuliharaan khas dengan lawatan pendidikan, pameran interaktif dan ceramah awam tentang pemulihan orangutan.",
                    categories: ["Alam Semula Jadi"]
                },
                {
                    date: "31 Ogos",
                    name: "Hari Kebangsaan Malaysia",
                    location: "Seluruh Negara",
                    description: "Memperingati kemerdekaan Malaysia daripada pemerintahan British pada tahun 1957 dengan perarakan dan sambutan patriotik di seluruh negara.",
                    categories: ["Festival", "Seni & Budaya"]
                }
                ]
            }
        ]
    },
    /************ CHINESE **************/
    zh: {
        title: "中文",
        adventures: [
            {
                name: "砂拉越红毛猩猩 Semenggoh 野生中心之旅",
                location: "Semenggoh Wildlife Centre, Off To Jalan Puncak Borneo, Siburan 93250 马来西亚",
                description: "参观砂拉越主要的红毛猩猩康复中心之一。乘坐空调车前往 Semenggoh 野生中心，在森林小径漫步，尝试寻找半野生的红毛猩猩。如果幸运的话，还能赶上定时喂食时段！",
                details: {
                background: "成立于1975年，作为受伤和孤儿红毛猩猩的避难所。现已成为半野生红毛猩猩及其幼崽的家园。",
                feeding: "当森林果实稀缺时，红毛猩猩会返回喂食平台。能否看到取决于森林状况，并无法保证。",
                transfer: "从古晋市中心出发，约20分钟车程到达 Semenggoh 野生中心。",
                rehabilitation: "红毛猩猩在此学习如何在野外生存，有些仍部分依赖人类。"
                },
                inclusions: [
                "古晋市酒店往返接送",
                "英语导游",
                "Semenggoh 野生中心入门票",
                "瓶装饮用水"
                ],
                exclusions: [
                "餐食和个人开销",
                "小费（自愿）"
                ],
                notes: {
                clothing: "穿着舒适的步行鞋及轻便透气的衣物。",
                weather: "无论晴雨皆照常出团；建议携带雨衣或伞具。",
                etiquette: "禁止使用闪光灯拍照。请保持安全距离并遵从导游指示。",
                feedingTime: "请提早到达，喂食准时开始，持续约30至40分钟。",
                bestSeason: "最佳旅游季节为旱季（3月至10月），红毛猩猩出没几率更高。"
                }
            },
            {
                name: "雨林皮划艇探险",
                location: "Semadang 河段皮划艇路线，砂拉越，马来西亚（古晋酒店出发）",
                description: "通过这次刺激的皮划艇探险，从全新角度探索婆罗洲雨林。沿着宁静河流滑行，两岸绿意盎然、高大树木与石灰岩奇景交相辉映。这是一场结合大自然、文化与户外趣味的全天体验，远离大众景点。",
                details: {
                departure: "从您的酒店出发，乘坐空调车前往全天皮划艇行程。",
                kayaking: "根据河流水势与节奏，划行时间约为1.5至2小时。",
                highlights: [
                    "Aruang Piin Trusan 小瀑布 – 可戏水与拍照",
                    "Sibudak 河岸 – 喂食野生鱼群与放松",
                    "漂浮体验 – 顺水漂流放松身心",
                    "在比达友族村享用传统午餐"
                ]
                },
                inclusions: [
                "古晋市酒店往返接送",
                "专业英语导游/教练",
                "皮划艇装备与安全配件（救生衣、头盔、防水袋）",
                "瓶装饮用水",
                "比达友族村午餐",
                "门票与活动费用"
                ],
                exclusions: [
                "个人开销",
                "小费（自愿）",
                "不包含在清单内的零食或饮品"
                ],
                notes: {
                clothing: "穿着快干衣物、水鞋或凉鞋，并携带更换衣物及毛巾。",
                weather: "风雨无阻；行程将依河况适当调整。",
                fitness: "需基本体能；适合无经验者参与。",
                safety: "划行与漂浮时必须穿着救生衣。",
                age: "最低年龄为5岁。儿童需由成人陪同。"
                }
            },
            {
                name: "古巴国家公园夜间蛙类探险",
                location: "古巴国家公园，Matang，93050 古晋，砂拉越，马来西亚",
                description: "在夜晚踏入魔幻的古巴国家公园，感受热带雨林夜间生机盎然的景象。此次导览徒步专注于寻找多种色彩斑斓的青蛙，其中许多为婆罗洲特有。是大自然爱好者、野生动物摄影师与探险者的不二选择！",
                details: {
                departure: "从酒店搭乘空调车出发，约30分钟车程抵达古巴国家公园。",
                trail: "全程3公里的导览步道，来回包含约100米高差，从游客中心前往青蛙池后返回。",
                highlights: [
                    "超过60种青蛙，包括婆罗洲角蛙与玻璃蛙",
                    "可能看到竹节虫、狼蛛、熟睡中的鸟类或麝香猫",
                    "经验丰富的自然导游",
                    "热带雨林夜间生态体验"
                ]
                },
                inclusions: [
                "古晋市酒店往返接送",
                "专业英语自然导游",
                "古巴国家公园门票",
                "瓶装饮用水",
                "手电筒或头灯（借用）"
                ],
                exclusions: [
                "餐食与个人开销",
                "小费（自愿）",
                "私人头灯（建议自备）"
                ],
                notes: {
                clothing: "穿着长袖衬衫、长裤及舒适登山鞋，建议携带轻便雨衣。",
                gear: "请携带驱虫剂、个人头灯及防水袋以保护电子产品。",
                fitness: "中等体能要求。地面湿滑或不平坦，并有缓坡。",
                weather: "无论晴雨皆照常进行；雨后青蛙活跃度更高！",
                photography: "允许对青蛙使用闪光灯拍摄（避免长时间照射）。",
                safety: "请紧跟团队并听从导游指示。",
                age: "适合10岁以上儿童参加。"
                }
            },
            {
                name: "神山登顶探险",
                location: "Kinabalu Park, 89300 Ranau, 沙巴，马来西亚",
                description: "踏上毕生难忘的冒险旅程，攀登婆罗洲最高峰——京那巴鲁山（神山），这也是东南亚最具代表性的高峰之一。为期两天的登山探险将带您穿越郁郁葱葱的雨林、独特的高山地貌和崎岖的花岗岩峰顶，最终在日出时分登上顶峰，尽览群山之美。",
                details: {
                elevation: "神山海拔4,095米（13,435英尺），为联合国教科文组织世界遗产地。",
                biodiversity: "栖息着超过5,000种植物及众多哺乳动物、鸟类与昆虫。",
                itinerary: {
                    day1: "从 Timpohon 大门出发，穿越山地森林，步行4至6小时抵达 Laban Rata 休息站（约3,200米海拔）。",
                    day2: "黎明前出发，攀登至 Low's Peak 迎接日出。沿途需跨越花岗岩岩壁，饱览 Crocker 山脉壮丽风光。"
                },
                challenge: "属于高强度徒步，适合有良好体能者。沿途可见瓶子草与珍稀兰花等独特植物。",
                note: "每日登山许可数量有限，以保护生态系统。建议提前预约。"
                },
                inclusions: [
                "亚庇市区酒店往返接送",
                "登山许可证与保险",
                "山导（每5人配置1位）",
                "Laban Rata 或同等级住宿1晚",
                "餐食（第1天：便当午餐+晚餐；第2天：凌晨轻食+早餐）",
                "神山公园门票",
                "登顶证书（仅限成功登顶者）"
                ],
                exclusions: [
                "挑夫服务（额外付费）",
                "个人装备租赁（如外套、手杖、手套、头灯等）",
                "小费（自愿）",
                "旅游保险"
                ],
                notes: {
                clothing: "建议穿戴多层保暖衣物、抓绒、冲锋衣、手套与保暖帽。",
                fitness: "需良好体能。建议登山前进行有氧训练与楼梯训练。",
                altitude: "可能出现轻微高山反应。请保持水分并循序渐进地攀升。",
                packing: "建议携带头灯、登山杖、可重复使用水壶、零食、防晒与基本急救包。",
                weather: "山顶气温可低至5°C以下，天气变化迅速。",
                children: "一般最低年龄为16岁，特殊情况需家长陪同可例外。"
                }
            },
            {
                name: "巴哥国家公园探险之旅",
                location: "巴哥国家公园，古晋，砂拉越，马来西亚",
                description: "深入探索巴哥国家公园的野性之美，感受古老雨林、陡峭海岸线和隐秘沙滩的奇妙融合。穿越多样生态系统，邂逅珍稀野生动物，如特有的长鼻猴。",
                details: {
                overview:
                    "巴哥国家公园成立于1957年，是砂拉越最古老且最易抵达的国家公园。虽面积不大，却拥有几乎所有婆罗洲的植被类型，从红树林湿地到海崖沙滩应有尽有。",
                wildlife: [
                    "长鼻猴（婆罗洲特有）",
                    "银叶猴",
                    "长尾猕猴",
                    "胡须猪",
                    "巨蜥",
                    "多种鸟类"
                ],
                trails:
                    "设有多条难度不一的登山步道，从轻松木板路至高强度雨林徒步皆有。推荐路线为 Teluk Pandan Kecil 步道，终点为一处被砂岩峭壁环绕的隐秘海滩。",
                accessibility:
                    "仅可乘船抵达，更添野趣与探险氛围。"
                },
                inclusions: [
                "古晋市酒店往返接送",
                "英语自然导游",
                "巴哥国家公园门票",
                "来回船只接送",
                "瓶装饮用水"
                ],
                exclusions: [
                "餐食与个人开销",
                "小费（自愿）",
                "旅游保险"
                ],
                notes: {
                clothing:
                    "穿着轻便快干衣物、防滑登山鞋或凉鞋、遮阳帽。",
                bring:
                    "携带雨衣、防蚊液、防晒、毛巾、更换衣物、防水袋以保护电子产品。",
                etiquette:
                    "请与野生动物保持安全距离，勿喂食，并听从导游指示。",
                weather:
                    "无论晴雨皆照常出团，建议准备应对突发热带阵雨。",
                fitness:
                    "建议具中等体能，因部分步道陡峭且湿滑。",
                bestSeason:
                    "旱季（3月至10月）较适合徒步及动物观赏。"
                }
            },
            {
                name: "姆禄洞穴冒险之旅",
                location: "姆禄国家公园，姆禄，砂拉越，马来西亚",
                description:
                "踏上一段令人惊叹的地底旅程，探索姆禄国家公园内世界上最大最壮观的洞穴系统。您将看到巨大洞厅、地下河流和令人赞叹的石灰岩地貌，是不可错过的地底奇观之旅。",
                details: {
                overview:
                    "联合国教科文组织世界遗产地，以其庞大的石灰岩洞穴系统和丰富生物多样性而闻名。",
                highlights: [
                    "鹿洞：世界最大洞穴通道之一，以巨大的入口和成千上万蝙蝠黄昏飞出而闻名。",
                    "清水洞：地底河流蜿蜒，石灰岩景观瑰丽壮观。",
                    "砂拉越厅：目前世界已知面积最大的洞穴大厅。",
                    "导览洞穴行程，探索钟乳石、石笋与教堂般的洞厅。",
                    "可选：极限探洞体验，适合富挑战精神的探险者。",
                    "姆禄尖峰远足：挑战性的雨林远足路线，终点为锯齿状石灰岩尖峰与山景。"
                ],
                warning:
                    "⚠️ 高级探洞为极限运动，需要专业装备、高体能与经验丰富的向导。风险包括迷路、突发洪水与脆弱结构。仅限有经验的洞穴探险者参与。"
                },
                inclusions: [
                "姆禄机场或周边酒店往返接送",
                "姆禄国家公园入门票",
                "主要洞穴导览行程（鹿洞、Lang's 洞、清水洞、风洞）",
                "英语向导",
                "瓶装饮用水"
                ],
                exclusions: [
                "餐食与个人开销",
                "旅游保险（强烈建议购买）",
                "极限探洞行程（另行预订，需额外费用）"
                ],
                notes: {
                clothing:
                    "舒适轻便的登山衣物、防滑鞋、雨衣。",
                bring:
                    "头灯/手电筒与备用电池、防蚊液、防水袋、备用衣物。",
                weather:
                    "全年炎热潮湿，频繁降雨。",
                fitness:
                    "标准行程需中等体能；尖峰远足与探洞需高强度体能。",
                bestSeason:
                    "旱季（6月至9月）最适合徒步与探洞活动。"
                }
            },
            {
                name: "婆罗洲激流泛舟之旅",
                location: "巴达斯河，保佛，沙巴，马来西亚",
                description:
                "在巴达斯河开启惊险刺激的泛舟之旅——这是马来西亚最狂野、最令人肾上腺素飙升的激流地点之一。穿越咆哮激流，享受热带雨林环绕的景致，带来真正挑战极限的冒险体验！",
                details: {
                overview:
                    "巴达斯河设有三级与四级激流，是婆罗洲极限泛舟圣地。适合有经验的泛舟者。",
                highlights: [
                    "强烈激流：快速水流、高落差与急转弯，考验团队协作与技巧。",
                    "壮丽景致：雨林环绕，有时可见野生动物。",
                    "极限快感：每段激流都带来全新挑战与快感。"
                ],
                warning:
                    "⚠️ 巴达斯河泛舟属极限运动。风险包括翻船与强水流。参与者需身体健康、擅长游泳，并有泛舟经验。专业导游与强制安全装备配备齐全。"
                },
                inclusions: [
                "从亚庇出发的往返接送（含火车前往泛舟起点）",
                "专业泛舟教练",
                "全套泛舟装备（头盔、船桨、救生衣）",
                "安全简报与训练",
                "便当或本地自助午餐",
                "活动保险"
                ],
                exclusions: [
                "个人开销",
                "额外保险（建议自费购买）"
                ],
                notes: {
                clothing:
                    "请穿快干运动服与固定鞋（禁止拖鞋），并携带更换衣物。",
                bring:
                    "防水袋、防晒、毛巾与个人药品。",
                weather:
                    "受天气影响。若水位危险，行程可能取消或延期。",
                fitness:
                    "需具高体能，仅适合身体健康者。",
                bestSeason:
                    "全年皆可；雨季（11月至2月）水流更湍急，挑战性更高。"
                }
            }
        ],
        culture: [
            {
                name: "巴当艾湖与部落文化体验",
                location: "Semenggoh 野生中心，婆罗洲之巅路旁，Siburan 93250 马来西亚",
                description: "深入砂拉越腹地，前往巴当艾湖，探访原始雨林、伊班族原住民社区及丰富的野生动植物生态。",
                details: {
                overview: "距离古晋275公里，巴当艾是砂拉越最古老的伊班族定居地之一，融合了历史、自然与原住民文化。",
                highlights: [
                    "在绿意盎然的山丘环抱下乘船横渡巴当艾湖",
                    "拜访正宗伊班族长屋，享用传统午餐",
                    "观赏吹箭狩猎展示及口述传统故事",
                    "可选择参与丛林健行，有机会发现野生红毛猩猩"
                ]
                },
                inclusions: [
                "古晋出发的往返交通",
                "巴当艾湖游船",
                "参观伊班族长屋",
                "传统伊班风味午餐",
                "文化表演及可选的丛林健行",
                "英语导游服务"
                ],
                exclusions: [
                "个人开销",
                "长途徒步所需装备"
                ],
                notes: {
                clothing: "户外服装、登山鞋、帽子与雨衣",
                bring: "防蚊液、防晒、水，以及可选的送礼品以示尊重",
                fitness: "中等体力需求 — 包含步行与可选丛林探索",
                weather: "风雨无阻，如遇极端天气将做适当调整"
                }
            },
            {
                name: "勒曼那河与部落融入体验",
                location: "Semenggoh 野生中心，婆罗洲之巅路旁，Siburan 93250 马来西亚",
                description: "展开文化探险之旅，沿勒曼那河深入热带雨林，入住伊班传统长屋，深度体验原住民生活。",
                details: {
                highlights: [
                    "风景秀丽的车程途中参观胡椒园",
                    "搭乘长舟游览勒曼那河",
                    "夜宿 Serubah 伊班长屋",
                    "观赏文化表演与部落故事讲述",
                    "丛林导览至部落墓地",
                    "传统生存技能展示"
                ]
                },
                inclusions: [
                "古晋往返交通",
                "长舟接送",
                "长屋住宿一晚",
                "伊班风味餐食",
                "文化与丛林活动",
                "英语导游服务"
                ],
                exclusions: [
                "个人开销",
                "自愿性小费",
                "酒精饮料"
                ],
                notes: {
                clothing: "适合户外的服装、登山鞋、雨衣",
                bring: "防蚊液、手电筒、个人盥洗用品、水、可送给主人家的小礼物",
                fitness: "轻至中等强度活动，住宿条件为乡村风格"
                }
            },
            {
                name: "砂拉越文化村",
                location: "砂拉越文化村，Pantai Damai，93050 古晋，砂拉越，马来西亚",
                description: "在圣图邦山脚下的活历史博物馆中，沉浸体验婆罗洲多元土著文化。",
                details: {
                highlights: [
                    "探索原汁原味的各族长屋",
                    "欣赏传统歌舞与音乐表演",
                    "参与编织与串珠等传统手工艺体验",
                    "见证如达雅丰收节、世界雨林音乐节等重大文化庆典"
                ]
                },
                inclusions: [
                "门票",
                "参观长屋与展览",
                "文化表演",
                "与工艺师互动的手工艺体验"
                ],
                exclusions: [
                "个人消费",
                "餐饮"
                ],
                notes: {
                bring: "舒适服装、步行鞋、水、帽子、防晒",
                time: "建议预留2至3小时以完整体验",
                etiquette: "通常可摄影，但请尊重展演者与导览规则"
                }
            },
            {
                name: "亚庇手工艺市场",
                location: "亚庇手工艺市场，敦拉萨路，亚庇，沙巴，马来西亚",
                description: "在色彩斑斓的露天市场中，探索沙巴的文化风采，包括手工艺品、传统纺织与地方小吃。",
                details: {
                highlights: [
                    "琳琅满目的原住民工艺品",
                    "编织篮子、串珠、木雕等手工艺",
                    "与工匠面对面交流，了解其文化背景",
                    "感受传统商品与本地零食的活力摆设"
                ]
                },
                inclusions: [
                "自由进入市场，与摊主互动"
                ],
                exclusions: [
                "个人购物开销",
                "餐饮费用"
                ],
                notes: {
                bring: "现金、相机、舒适服装",
                time: "建议安排1至2小时深度探索",
                bestTime: "上午或傍晚人潮较少，选择较多"
                }
            },
            {
                name: "Desa 乳品牧场",
                location: "Desa Dairy Farm，Mesilau，89300 Ranau，沙巴，马来西亚",
                description: "在神山脚下，感受现代乳牛牧场结合卡达山-杜顺族文化传承的独特体验。",
                details: {
                highlights: [
                    "亲自动手体验挤奶与喂食",
                    "了解卡达山-杜顺族的农业传统",
                    "互动式文化展览与本地美食试吃",
                    "眺望神山的绝美景色",
                    "强调可持续生态农业理念"
                ]
                },
                inclusions: [
                "牧场导览",
                "文化展区参观",
                "农场活动体验",
                "试吃本地特产"
                ],
                exclusions: [
                "个人购物开销",
                "小费与小礼金"
                ],
                notes: {
                bring: "舒适服装、相机、防晒用品",
                time: "建议安排2至3小时",
                bestTime: "清晨或傍晚较凉爽，光线好"
                }
            },
            {
                name: "龙巴西亚村庄文化探秘",
                location: "龙巴西亚村，89308，沙巴，马来西亚",
                description: "走入龙巴西亚偏远山村，透过民宿、部落仪式与自然健行，深入体验伦达耶族的传统生活。",
                details: {
                highlights: [
                    "入住传统长屋",
                    "学习伦达耶族习俗与信仰",
                    "参与传统手工艺与仪式活动",
                    "探索瀑布、河流与丛林步道",
                    "远离都市喧嚣，与自然重新连结"
                ]
                },
                inclusions: [
                "与当地家庭共住民宿",
                "家常餐食",
                "文化导览与工作坊",
                "前往自然景点的徒步行程",
                "视情况参与仪式活动"
                ],
                exclusions: [
                "个人购物开销",
                "小费与赠礼"
                ],
                notes: {
                bring: "登山服装、相机、防蚊液",
                time: "建议停留2至3天以完整体验",
                bestTime: "旱季（4月至10月）为佳"
                }
            },
            {
                name: "波令温泉与文化之旅",
                location: "波令温泉，Ranau，沙巴，马来西亚",
                description: "在宁静雨林中，浸泡于天然矿泉池，同时探索卡达山-杜顺族的文化与疗愈传统。",
                details: {
                highlights: [
                    "享受具有疗效的天然温泉浴",
                    "了解温泉的文化与精神意义",
                    "漫步树顶吊桥，俯瞰雨林美景",
                    "自然步道探索与动物观察",
                    "体验原住民传统疗愈方式"
                ]
                },
                inclusions: [
                "温泉入场券",
                "文化导览服务",
                "吊桥体验",
                "自然步道与健行活动"
                ],
                exclusions: [
                "个人开销",
                "小费与打赏"
                ],
                notes: {
                bring: "泳衣、舒适鞋、防蚊液、相机",
                time: "建议安排整天体验",
                bestTime: "旱季（4月至10月）最舒适"
                }
            },
            {
                name: "尼亚洞穴文化遗迹探访",
                location: "尼亚洞穴国家公园，98000 美里，砂拉越，马来西亚",
                description: "探访东南亚最古老的史前洞穴遗址之一，探索古老壁画、考古发现及与伊班族传说相连的文化脉络。",
                details: {
                highlights: [
                    "洞内有超过4万年历史的古老壁画",
                    "了解早期人类定居遗迹与考古成果",
                    "听导游讲述伊班族与洞穴相关的传说",
                    "穿越雨林步道，认识原生植物与用途"
                ]
                },
                inclusions: [
                "洞穴导览行程",
                "雨林健行",
                "由当地导游讲解文化背景"
                ],
                exclusions: [
                "个人消费",
                "小费与感谢金"
                ],
                notes: {
                bring: "步行鞋、相机、防晒、防蚊液、饮用水",
                time: "建议安排至少2至3小时",
                bestTime: "旱季（4月至10月）利于探访"
                }
            }
        ],
        nature: [
            {
                name: "神山与 Deramakot 野生动物之旅",
                location: "神山公园、Deramakot 森林保护区，沙巴，马来西亚",
                description: "结合婆罗洲最高峰的壮丽景色与 Deramakot 森林保护区的野生动物探险，展开一段富含生态多样性、温泉疗愈与生态旅游的旅程。",
                highlights: [
                "探索联合国教科文组织世界遗产地——神山公园",
                "在天然河流中享受 Luanti 鱼疗",
                "参与 Deramakot 日间与夜间野生动物车游，寻找红毛猩猩、侏儒象等珍稀动物"
                ],
                inclusions: [
                "Deramakot 森林保护区内的野生动物车游",
                "导览式自然徒步与野生动物讲解",
                "邂逅濒危动物的机会"
                ],
                exclusions: [
                "个人购物",
                "小费与服务费"
                ],
                notes: {
                bring: "步行鞋、望远镜、相机、防晒、防蚊液、帽子",
                duration: "建议 3–4 天行程",
                bestSeason: "旱季（4月至10月）"
                }
            },
            {
                name: "达农谷自然保护区",
                location: "达农谷，拿笃，沙巴，马来西亚",
                description: "探索婆罗洲最后的原始雨林之一，这里栖息着濒危野生动物、树冠步道、瀑布与未被破坏的丛林景致。",
                highlights: [
                "野生动物：红毛猩猩、侏儒象、苏门答腊犀牛",
                "树冠吊桥与观鸟塔",
                "隐藏瀑布、清溪与雨林徒步"
                ],
                inclusions: [
                "婆罗洲雨林旅馆或 Lupa Masa 丛林营住宿",
                "每日导览徒步与野生动物探索",
                "含餐与树冠吊桥通行"
                ],
                exclusions: [
                "个人消费",
                "小费",
                "旅游保险"
                ],
                notes: {
                bring: "登山鞋、防蚊液、相机、雨具、个人用品",
                bestSeason: "旱季（4月至10月）"
                }
            },
            {
                name: "山打根西必洛红毛猩猩康复中心",
                location: "西必洛，山打根，沙巴，马来西亚",
                description: "此保育中心致力于拯救孤儿红毛猩猩并协助它们重返野外生活。",
                highlights: [
                "每日红毛猩猩喂食观赏时段",
                "导览 Kabili-Sepilok 森林徒步行程",
                "教育讲座与森林复育展示"
                ],
                inclusions: [
                "康复中心入场券",
                "导览步行及雨林探索中心参观"
                ],
                exclusions: [
                "个人消费",
                "小费",
                "旅游保险"
                ],
                notes: {
                bring: "防滑雨林鞋、防蚊液、望远镜、雨具",
                bestSeason: "全年（旱季最佳）"
                }
            },
            {
                name: "拉卜湾长鼻猴保护区",
                location: "Labuk 路旁，山打根，沙巴，马来西亚",
                description: "在天然红树林栖息地中近距离观察婆罗洲特有的长鼻猴。",
                highlights: [
                "设有观景台，近距离观赏长鼻猴",
                "银叶猴、水獭、犀鸟等动物常见",
                "生态保护教育讲座"
                ],
                inclusions: [
                "保护区入场券",
                "导览式野生动物教育活动",
                "观景台与步道使用"
                ],
                exclusions: [
                "个人开销",
                "小费",
                "旅游保险"
                ],
                notes: {
                bring: "步行鞋、防蚊液、望远镜、雨具",
                bestSeason: "3月至10月（建议清晨或傍晚时段）"
                }
            },
            {
                name: "东姑阿都拉曼海洋公园",
                location: "亚庇，沙巴，马来西亚",
                description: "跳岛游览五座美丽海岛，享受珊瑚礁、海洋生物与沙滩浮潜的完美结合。",
                highlights: [
                "与海龟及珊瑚礁鱼群一同浮潜与潜水",
                "岛屿步道、白沙滩与美景徒步",
                "丰富的海洋生态与热带海岛风情"
                ],
                inclusions: [
                "亚庇出发的船只接送",
                "各岛屿、沙滩与步道通行",
                "可选导览浮潜/潜水行程"
                ],
                exclusions: [
                "潜水装备租赁",
                "个人消费",
                "旅游保险"
                ],
                notes: {
                bring: "泳装、防晒、相机、浮潜装备、防蚊液",
                bestSeason: "3月至10月（水上活动最佳时节）"
                }
            },
            {
                name: "沙巴仙本那龟岛",
                location: "沙巴 Selingan 岛，马来西亚",
                description: "在婆罗洲最重要的海洋保护区之一，见证海龟上岸产卵与放生小龟的过程。",
                highlights: [
                "夜间海龟产卵导览之旅",
                "蛋收集、标记与放生幼龟",
                "白天可享受浮潜与沙滩时光"
                ],
                inclusions: [
                "从山打根出发的船只交通",
                "护林员导览龟类生态活动",
                "可选浮潜装备"
                ],
                exclusions: [
                "个人开销",
                "旅游保险"
                ],
                notes: {
                bring: "泳衣、毛巾、防蚊液、相机、浮潜装备",
                bestSeason: "7月至10月（产卵频率较高）"
                }
            },
            {
                name: "Klias 湿地河流游船",
                location: "Klias 湿地，保佛，沙巴，马来西亚",
                description: "在红树林湿地上展开宁静的河流生态之旅，寻找长鼻猴，并欣赏黄昏后的萤火虫奇景。",
                highlights: [
                "野生动物观赏：猴子、翠鸟、犀鸟等",
                "日落后梦幻萤火虫点点闪烁",
                "享用本地风味自助晚餐"
                ],
                inclusions: [
                "河流生态游船",
                "本地风味自助晚餐",
                "萤火虫观赏环节"
                ],
                exclusions: [
                "个人消费",
                "旅游保险"
                ],
                notes: {
                bring: "望远镜、相机、防蚊液、舒适衣物",
                bestSeason: "下午至傍晚（3月至10月最佳）"
                }
            },
            {
                name: "乌鲁淡布隆国家公园",
                location: "汶莱淡布隆区",
                description: "位于汶莱的原始热带雨林保护区，拥有树冠步道、野生动物、登山步道与生态旅宿。",
                highlights: [
                "树冠吊桥俯瞰雨林全景",
                "丛林徒步与清澈河流畅游",
                "丰富生态：犀鸟、懒猴、猕猴等"
                ],
                inclusions: [
                "导览雨林与树冠吊桥体验",
                "生态旅宿",
                "清凉河水戏水体验"
                ],
                exclusions: [
                "个人消费",
                "旅游保险"
                ],
                notes: {
                bring: "登山鞋、轻便热带衣物、泳装、防蚊液、防水袋",
                bestSeason: "3月至10月（旱季适合户外活动）"
                }
            }
        ],
        package: [
            {
                name: "野性婆罗洲：野生动物与部落体验",
                duration: "5天4夜",
                price: "每人起价 RM2,880",
                image: "wild_borneo.jpg",
                includes: ["住宿", "交通", "公园门票", "导游", "指定餐食"],
                perfectFor: "文化探索者与自然爱好者",
                itinerary: [
                {
                    day: "第1天",
                    schedule: [
                    { time: "上午9:00", activity: "抵达并前往 Semenggoh 野生中心" },
                    { time: "下午2:00", activity: "红毛猩猩喂食时间" },
                    { time: "晚上7:00", activity: "在本地旅馆享用晚餐与简报" }
                    ]
                },
                {
                    day: "第2天",
                    schedule: [
                    { time: "上午9:00", activity: "出发前往巴哥国家公园" },
                    { time: "下午1:00", activity: "热带雨林徒步与野生动物观察" },
                    { time: "下午6:00", activity: "探索海岸步道后返回" }
                    ]
                },
                {
                    day: "第3天",
                    schedule: [
                    { time: "上午8:00", activity: "前往勒曼那河" },
                    { time: "下午2:00", activity: "伊班部落体验与河上巡游" },
                    { time: "晚上7:00", activity: "享用传统伊班风味晚餐并聆听故事" }
                    ]
                },
                {
                    day: "第4天",
                    schedule: [
                    { time: "上午9:00", activity: "巴当艾丛林步行" },
                    { time: "下午1:00", activity: "与长屋居民进行文化交流" },
                    { time: "下午6:00", activity: "当地烹饪示范与晚餐" }
                    ]
                },
                {
                    day: "第5天",
                    schedule: [
                    { time: "上午10:00", activity: "参观砂拉越文化村" },
                    { time: "下午1:00", activity: "互动式民族文化表演" },
                    { time: "下午4:00", activity: "返回并送往机场" }
                    ]
                }
                ]
            },
            {
                name: "洞穴与雨林探险之旅",
                duration: "4天3夜",
                price: "每人起价 RM2,350",
                image: "caves.jpg",
                includes: ["国内航班", "住宿", "入园许可证", "导游"],
                perfectFor: "冒险爱好者、摄影师与自然狂热者",
                itinerary: [
                {
                    day: "第1天",
                    schedule: [
                    { time: "上午10:00", activity: "搭机前往姆禄并入住旅舍" },
                    { time: "下午2:00", activity: "参观鹿洞与朗洞" },
                    { time: "晚上7:00", activity: "观赏蝙蝠出洞并享用晚餐" }
                    ]
                },
                {
                    day: "第2天",
                    schedule: [
                    { time: "上午9:00", activity: "乘船前往清水洞与风洞" },
                    { time: "下午1:00", activity: "野餐午餐与清凉戏水" },
                    { time: "下午6:00", activity: "自由活动并住宿姆禄" }
                    ]
                },
                {
                    day: "第3天",
                    schedule: [
                    { time: "上午8:00", activity: "搭机前往尼亚，探索尼亚洞穴" },
                    { time: "下午1:00", activity: "参观史前岩画遗址" },
                    { time: "晚上7:00", activity: "古巴夜间青蛙冒险之旅" }
                    ]
                },
                {
                    day: "第4天",
                    schedule: [
                    { time: "上午9:00", activity: "雨林皮划艇探险活动" },
                    { time: "下午1:00", activity: "享用午餐并归还装备" },
                    { time: "下午4:00", activity: "机场送别" }
                    ]
                }
                ]
            },
            {
                name: "神山与高原探索之旅",
                duration: "4天3夜",
                price: "每人起价 RM2,750",
                image: "mount.jpg",
                includes: ["登山许可证", "登山向导", "餐食", "住宿"],
                perfectFor: "体能训练者与冒险爱好者",
                itinerary: [
                {
                    day: "第1天",
                    schedule: [
                    { time: "上午9:00", activity: "抵达神山公园总部" },
                    { time: "下午1:00", activity: "检查装备并进行行前说明" },
                    { time: "晚上6:00", activity: "在公园旅馆晚餐并休息" }
                    ]
                },
                {
                    day: "第2天",
                    schedule: [
                    { time: "上午7:00", activity: "开始攀登前往 Panalaban 基地营" },
                    { time: "中午12:00", activity: "在基地营午餐与休息" },
                    { time: "晚上7:00", activity: "早睡准备凌晨登顶" }
                    ]
                },
                {
                    day: "第3天",
                    schedule: [
                    { time: "凌晨2:00", activity: "登顶 Low's Peak 欣赏日出" },
                    { time: "上午9:00", activity: "下山并享用午餐" },
                    { time: "下午3:00", activity: "前往波令温泉放松" }
                    ]
                },
                {
                    day: "第4天",
                    schedule: [
                    { time: "上午10:00", activity: "参观 Desa 奶牛牧场" },
                    { time: "下午1:00", activity: "享用在地午餐与采购纪念品" },
                    { time: "下午4:00", activity: "行程结束" }
                    ]
                }
                ]
            },
            {
                name: "沙巴野生动物奇观",
                duration: "5天4夜",
                price: "每人起价 RM2,990",
                image: "wildlife_sabah.jpg",
                includes: ["住宿", "导览交通", "保护区门票", "餐食"],
                perfectFor: "野生动物摄影师与家庭游客",
                itinerary: [
                    {
                    day: "第1天",
                    schedule: [
                        { time: "上午10:00", activity: "抵达山打根并入住旅舍" },
                        { time: "下午2:00", activity: "参观塞比洛红毛猩猩中心" },
                        { time: "下午4:00", activity: "漫步热带雨林步道" }
                    ]
                    },
                    {
                    day: "第2天",
                    schedule: [
                        { time: "上午9:00", activity: "前往拉卜湾长鼻猴保护区" },
                        { time: "下午12:30", activity: "享用本地午餐后自由活动" },
                        { time: "下午5:00", activity: "傍晚返回住宿" }
                    ]
                    },
                    {
                    day: "第3天",
                    schedule: [
                        { time: "上午8:00", activity: "前往京那巴当岸河" },
                        { time: "下午1:00", activity: "入住河畔旅馆并进行傍晚游船" },
                        { time: "晚上7:00", activity: "享用晚餐并夜间观星" }
                    ]
                    },
                    {
                    day: "第4天",
                    schedule: [
                        { time: "上午6:00", activity: "晨间游船观鸟" },
                        { time: "上午10:00", activity: "探索热带林地步道" },
                        { time: "下午4:00", activity: "返回山打根并休息" }
                    ]
                    },
                    {
                    day: "第5天",
                    schedule: [
                        { time: "上午9:00", activity: "参观雨林探索中心" },
                        { time: "中午12:00", activity: "机场送机" }
                    ]
                    }
                ]
            },
            {
            name: "婆罗洲海洋与海岛度假之旅",
            duration: "4天3夜",
            price: "每人起价 RM2,150",
            image: "marine.jpg",
            includes: ["交通", "住宿", "浮潜装备", "午餐"],
            perfectFor: "情侣、朋友与海岛爱好者",
            itinerary: [
                {
                day: "第1天",
                schedule: [
                    { time: "上午10:00", activity: "抵达亚庇后转往岛屿度假村" },
                    { time: "下午2:00", activity: "浮潜活动与日光浴" },
                    { time: "晚上7:00", activity: "海滩烧烤晚餐" }
                ]
                },
                {
                day: "第2天",
                schedule: [
                    { time: "上午9:00", activity: "跳岛游：马穆迪岛与沙比岛" },
                    { time: "下午2:00", activity: "海上皮划艇与海底探索" },
                    { time: "下午6:00", activity: "返回主岛并放松" }
                ]
                },
                {
                day: "第3天",
                schedule: [
                    { time: "上午8:00", activity: "生态导览：海龟保护及珊瑚培育" },
                    { time: "下午1:00", activity: "享用岛上美食与购物" },
                    { time: "下午6:00", activity: "观看日落并进行自由活动" }
                ]
                },
                {
                day: "第4天",
                schedule: [
                    { time: "上午10:00", activity: "退房并送往机场" }
                ]
                }
            ]
            },
            {
            name: "极限婆罗洲：激流与丛林探险",
            duration: "5天4夜",
            price: "每人起价 RM2,980",
            image: "adventure.jpg",
            includes: ["导游", "户外活动装备", "住宿", "餐食"],
            perfectFor: "挑战极限与热爱自然者",
            itinerary: [
                {
                day: "第1天",
                schedule: [
                    { time: "上午10:00", activity: "抵达哥打京那巴鲁并行前简报" },
                    { time: "下午2:00", activity: "参观神山公园并适应高原气候" }
                ]
                },
                {
                day: "第2天",
                schedule: [
                    { time: "上午9:00", activity: "激流泛舟挑战" },
                    { time: "下午1:00", activity: "丛林徒步与瀑布探索" },
                    { time: "晚上7:00", activity: "营地野餐与夜间观察" }
                ]
                },
                {
                day: "第3天",
                schedule: [
                    { time: "上午7:00", activity: "登山挑战至观景台" },
                    { time: "中午12:00", activity: "高原午餐与休息" },
                    { time: "下午3:00", activity: "峡谷探险与溯溪" }
                ]
                },
                {
                day: "第4天",
                schedule: [
                    { time: "上午9:00", activity: "高空滑索与绳索挑战" },
                    { time: "下午2:00", activity: "在野外基地自由活动" },
                    { time: "晚上7:00", activity: "团队篝火晚会" }
                ]
                },
                {
                day: "第5天",
                schedule: [
                    { time: "上午10:00", activity: "清理营地并送往机场" }
                ]
                }
            ]
            },
            {
            name: "龙巴西亚秘境与原住民文化之旅",
            duration: "6天5夜",
            price: "每人起价 RM3,200",
            image: "longpasia.jpg",
            includes: ["部落向导", "住宿（长屋）", "交通", "餐食"],
            perfectFor: "寻求深度文化与原始探险者",
            itinerary: [
                {
                day: "第1天",
                schedule: [
                    { time: "上午8:00", activity: "从丹南出发前往龙巴西亚村落" },
                    { time: "下午1:00", activity: "欢迎仪式与部落午餐" },
                    { time: "下午4:00", activity: "探访草药园与传统手工坊" }
                ]
                },
                {
                day: "第2天",
                schedule: [
                    { time: "上午9:00", activity: "深山丛林徒步，观赏野生动植物" },
                    { time: "下午1:00", activity: "森林烹饪体验" },
                    { time: "晚上6:00", activity: "篝火夜话与传统舞蹈" }
                ]
                },
                {
                day: "第3天",
                schedule: [
                    { time: "上午8:00", activity: "溯溪至秘境瀑布" },
                    { time: "下午12:00", activity: "野餐午餐并进行摄影活动" },
                    { time: "下午5:00", activity: "返回村落并自由活动" }
                ]
                },
                {
                day: "第4天",
                schedule: [
                    { time: "上午10:00", activity: "狩猎文化示范与吹箭体验" },
                    { time: "下午2:00", activity: "手工艺制作工作坊" },
                    { time: "晚上7:00", activity: "文化晚宴与送别仪式" }
                ]
                },
                {
                day: "第5天",
                schedule: [
                    { time: "上午8:00", activity: "骑行探索周边村落与稻田" },
                    { time: "下午1:00", activity: "返程准备与简报总结" }
                ]
                },
                {
                day: "第6天",
                schedule: [
                    { time: "上午10:00", activity: "送回丹南并行程结束" }
                ]
                }
            ]
            }
        ],
        faq: [
            {
                description: "有疑问吗？以下是我们最常被问到的一些问题。",
            },
            {
                question: "我需要购买旅游保险吗？",
                answer: "需要。虽然不是所有配套都强制要求，但我们强烈建议您购买全面的旅游保险，以防医疗紧急情况、取消行程或行李丢失等情况。"
            },
            {
                question: "我可以定制旅游行程吗？",
                answer: "当然可以。我们提供量身定制的行程安排，以配合您的兴趣、时间表和团队人数。欢迎联系我们，为您打造专属旅程。"
            },
            {
                question: "配套是否包含机场接送？",
                answer: "我们的大多数配套都包含机场接送服务。请参考各个行程的说明或联系工作人员确认。"
            },
            {
                question: "遇到恶劣天气怎么办？",
                answer: "您的安全是我们的首要任务。如遇极端天气状况，某些活动可能会被重新安排或替代为更安全的选项。感谢您的理解与配合。"
            }
        ],
        blogPost: [
            {
                id: 1,
                title: "通过教育旅行探索婆罗洲的心脏",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxp83xfIWQVRvzMh5-57ub5nybkAc1P1nKpg&s",
                excerpt: "通过沉浸式、有意义的教育之旅，探索婆罗洲的生态系统、野生动物与原住民文化。",
                content: `婆罗洲是一个自然与文化交汇的神奇之地，为旅人提供启发心灵的非凡旅程。对于那些寻求更深层意义的旅行者而言，婆罗洲的教育旅行提供了独特且具变革性的体验。游客不只是远距离观察，而是亲身参与、学习并融入岛上的生态系统、野生动物及原住民社区。

                旅程通常始于如Semenggoh野生动物中心或Sepilok猩猩康复中心等地，旅人可第一时间了解保护濒危物种的努力。这些庇护所不仅赋予猩猩重新回归自然的机会，也向游客传达它们所面临的森林砍伐与栖息地流失问题。与其阅读相关资料，不如亲眼看见康复猩猩在树林间自由荡漾。

                教育体验不止于野生动物。在Sarawak文化村或Batang Ai与Lemanak河的长屋，游客将沉浸于婆罗洲多族群的传统、故事与手工艺之中。您可以学习烹饪传统美食，观赏部落舞蹈，甚至参与仪式。这些时刻与当地人民和文化建立了情感连结，是一般观光活动所无法比拟的。

                对生态与地质有兴趣者，可前往如Mulu洞穴和Danum谷保护区等地，这些地点如同天然教室。穿越古老石灰岩地形与原始雨林的导览行程，让游客亲身探索世界上最丰富的生态环境之一。这些行程通常由研究人员或博物学家带领，透过引人入胜的方式分享科学知识。

                婆罗洲的教育旅行非常适合学校团体、大学生、家庭，或任何渴望深入探索的人。这些经历激发好奇心、鼓舞行动、培养对自然环境与文化遗产的尊重。最终，旅人收获的不仅是照片与纪念品，更是知识、同理心，以及对世界的新视角。`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "教育旅行",
                tags: ["婆罗洲", "教育旅行", "野生动物保护", "文化沉浸"]
            },
            {
                id: 2,
                title: "有目的地旅行：婆罗洲可持续旅游的重要性",
                image: "https://www.rainforesttrust.org/app/uploads/2022/01/pygmy-elephants-aspect-ratio-1920-1300.jpg",
                excerpt: "了解可持续旅游如何保护婆罗洲的生物多样性、赋能社区，并带来有意义的旅行体验。",
                content: `在当今社会，旅行不仅仅是一种享乐行为——它必须负责任。可持续旅游变得尤为重要，尤其是在像婆罗洲这样的生物多样性热点地区，大规模旅游和工业开发的影响可能非常严重。选择可持续旅游，是旅客为环境保护和当地社区福祉做出贡献的重要方式。

                婆罗洲是众多濒危物种的家园，包括婆罗洲猩猩、侏儒象与长鼻猴。这里亦拥有复杂的生态系统与古老的文化。可持续旅游确保游客在探索的同时，也将这些珍宝留给未来世代。这意味着选择获得环保认证的住宿、减少废弃物、支持社区旅游，并尊重当地风俗。

                在如Danum谷或Kinabatangan河等目的地，可持续旅游实践包括使用太阳能的低影响住宿、本地采购的食材，以及聘请当地导游。这不仅带来真实体验，也确保旅游收入留在当地，促进传统与环境的保护。

                拜访Lemanak河或Long Pasia等部落社区时，若以可持续方式进行，将形成互惠的文化交流。游客获得原住民知识与文化的洞见，社区则在经济与社会层面受益。最重要的是，旅游也可成为推动环境保护的强大动因——若社区因旅游而看重自然环境的价值，他们更有可能保护这些资源。

                可持续旅游不代表必须牺牲舒适。它是关于做出更好的选择——使用可重复使用的水瓶、避免野生动物剥削、以小型团队旅行来减少环境影响。这是一种从“消费者”转向“有意识旅行者”的改变。

                在婆罗洲有目的地旅行是一种守护的承诺。它支持一个旅游与保护共存的未来。回报则是：更充实的旅行体验、更深的连结，以及一份来自内心的平静，因为你知道自己的旅程成就了更大的善意。`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "可持续旅行",
                tags: ["婆罗洲", "可持续旅行", "生态旅游", "社区赋权"]
            },
            {
                id: 3,
                title: "改变人生的旅程：我在婆罗洲的旅行日记",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6vF6hFwLEUZwhLKDZlY_KL4g45YOHU867A&s",
                excerpt: "跟随一位旅者难忘的婆罗洲之旅——从攀登神山到在Long Pasia村庄的文化连结。",
                content: `有些假期只是短暂逃离，而有些旅程却能彻底改变你看世界的方式。我的婆罗洲之行，正是后者。从巍峨山峰到热带雨林，从部落村庄到原始海洋公园，每一步都让我充满惊叹与敬畏。

                旅程的开始是挑战性的神山（京那巴鲁山）攀登。我仍清晰记得站在Low’s Peak看着日出时的瞬间——橘紫交织的天空、脚下翻腾的云海。这不仅是体能上的征服，更是与同行者建立的友谊、登山导游的耐心指导，以及挑战自我后的成就感。

                接着我前往Danum谷自然保护区。那里没有手机讯号，没有人潮，只有浓密的热带雨林与自然的声音。我在自然学者的带领下徒步探险，他能从数百米外辨识出犀鸟的踪迹。夜晚更是梦幻：萤火虫如灯笼般闪耀、长臂猿的叫声回荡在林间，甚至还偶遇罕见的云豹。

                最让我感动的，是在Long Pasia村庄的时光。我住在一户当地人家中，一起准备饭菜，并参与他们传统的夜间聚会。他们教我采集药草、介绍神圣遗址，也向我倾诉对未来的期许。这不仅是文化体验，更是真挚的情感连结。

                最后几天我在海边度过，于东姑阿都拉曼海洋公园浮潜。与森林的浓密相比，这片珊瑚世界仿佛另一种奇幻国度——缤纷、生机盎然、宁静。

                回首这段旅程，婆罗洲给予我的不只是冒险，更是深刻的心灵触动。我带回的不只是照片与纪念品，而是一份启发。这片土地拥有灵魂，一旦你感受到它，你将终生难忘。`,
                author: "Lim Yi Ting",
                date: "2025-06-24",
                category: "旅行日记",
                tags: ["婆罗洲", "旅行日记", "京那巴鲁山", "文化体验", "海洋生态"]
            },
            {
                id: 4,
                title: "在婆罗洲可持续旅游的五大实用方式",
                image: "https://media.audleytravel.com/-/media/images/home/southeast-asia/borneo/letterbox-images/hd-hero-images/istock_24697573_female_orangutan_borneo_15975736_3000x1000.jpg?q=79&w=1920&h=685",
                excerpt: "让你的旅程发挥影响力——以下是五种简单有效的方式，帮助你在旅行中保护婆罗洲的自然与文化瑰宝。",
                content: `婆罗洲拥有非凡的生物多样性与文化丰富性，是生态友好旅者的理想目的地。但你是否想过，如何确保自己的旅程是助益而非破坏？以下是五个实用建议，帮助你以负责任的方式探索婆罗洲。

                1. 选择环保住宿：寻找使用再生能源、回收废弃物并支持当地就业的住宿点。如今许多雨林旅舍与民宿都拥有生态认证，或遵循可持续原则。入住这些地方，能直接支持负责任的旅游业，并减少环境足迹。

                2. 尊重野生动物与自然栖息地：保持安全距离观察动物，切勿喂食。避免参与利用野生动物的景点。选择由合格导游带领的团体，他们遵守伦理规范，确保你的野生动物体验既教育性强又安全、尊重自然。

                3. 支持当地与原住民社区：购买当地手工艺品、在家庭经营的餐厅用餐、参与原住民导游带领的行程。这能确保旅游收入直接回馈最需要的群体，帮助保护文化遗产并改善社区生活。

                4. 减少塑料浪费：婆罗洲的偏远地区常面临废物处理挑战。自备可重复使用的水瓶、购物袋与餐具。尽可能拒绝一次性塑料，并协助保持环境清洁，造福野生动物与未来旅客。

                5. 选择小型团体旅游：小团体意味着较低的环境影响与更个性化的体验。你将更安静地穿梭于野生动物区域，并与当地社区建立更深层次的互动。小规模旅游较不具侵扰性，往往也更有意义。

                可持续旅游关乎有意识的选择。在婆罗洲，每一个明智的决定都帮助保护原始森林、濒危物种与多彩文化。你的每一个负责任的决定，都是让旅游成为善的力量的一步。`,
                author: "Chin Zi Qi",
                date: "2025-06-24",
                category: "生态小贴士",
                tags: ["婆罗洲", "可持续小贴士", "生态旅游", "负责任旅游"]
            },
            {
                id: 5,
                title: "为什么婆罗洲是好奇心旺盛旅者的终极目的地",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWAYt8HWieoXmJ1HjRxN7PHpAWtdvYXtTdPg&s",
                excerpt: "从洞穴到文化再到保育，婆罗洲为渴望深入体验的旅人提供沉浸式学习机会。",
                content: `如果你理想中的旅行充满了学习、探索与有意义的连结，那么婆罗洲应当列入你的首选清单。这座由马来西亚、印尼和文莱共同拥有的岛屿，是生物多样性、传统与冒险的熔炉——对好奇心旺盛的旅人而言，是理想的探索天堂。

                婆罗洲的特别之处，在于它通过亲身体验进行教育。不只是观看野生动物，而是理解牠们的行为、学习牠们的栖息地、并亲身参与保育。在拉卜湾长鼻猴保护区或京那巴当岸河等地，游客可在专家导游的带领下观察动物，并获得深入的生态解说。

                婆罗洲的文化体验远非表面演出。当你住在传统长屋中，或参与部落社区活动时，你会深入了解流传数百年的习俗。你将听见祖先传承的故事、品尝家常料理，并见证原住民文化在现代挑战中展现出的坚韧与智慧。

                就连婆罗洲的地貌也能讲述故事。探访姆鲁洞穴不仅是体能挑战，更是一场横跨数百万年的地质旅程。夜间在古巴国家公园与导游一同探索雨林，揭示出大多数旅人未曾见过的夜行动物世界。

                婆罗洲为好奇旅者提供广泛体验：自然徒步、文化交流、志工保育与实践式学习。无论是独旅、情侣出行或家庭旅行，每一步都是获取新见解的机会。

                在婆罗洲，好奇不仅被欢迎，更会被奖赏。对渴望理解世界而不仅仅是看世界的人来说，这座奇迹之岛是最好的课堂。`,
                author: "Lee Sii Ca",
                date: "2025-06-24",
                category: "体验式旅游",
                tags: ["婆罗洲", "体验式旅行", "探险学习", "文化探索"]
            },
        ],
        aboutBorneo: [
            {
                id: "geo",
                title: "地理",
                text:
                "婆罗洲位于赤道线上，是世界第三大岛屿，由马来西亚、印度尼西亚和文莱共同分享。马来西亚的沙巴和砂拉越州以及联邦直辖区纳闽组成了岛屿北部的东马区域。婆罗洲拥有茂密的热带雨林、雄伟的京那巴鲁山，以及濒临南中国海的战略地理位置，展现出自然奇观与地理多样性的完美融合，等待旅人探索。"
            },
            {
                id: "region-weather",
                title: "地区与气候",
                text:
                "婆罗洲全年享有温暖的赤道气候，气温介于23°C至32°C之间，十分适合户外探险与雨林之旅。频繁的降雨滋养了岛上令人惊叹的生物多样性，形成四季常青的生态环境，非常适合生态旅游、河流巡航及各种文化探索活动。"
            },
            {
                id: "origins-industry",
                title: "历史与产业",
                text:
                "婆罗洲历史悠久，受本土文化和早期与中国及印度商人的交流所影响，孕育出丰富的传统与遗产。如今，岛上的主要产业涵盖生态旅游、农业，以及石油与天然气等领域，为旅人呈现出一个兼具传统底蕴与现代经济活力的独特面貌。"
            },
            {
                id: "citizens-lifestyle",
                title: "居民与生活方式",
                text:
                "婆罗洲居住着多元的族群，包括达雅族、伊班族及卡达山-杜顺族等原住民族群，他们以热情好客和丰富多彩的文化传统欢迎旅人的到来。从传统长屋到缤纷节庆，旅人将有机会沉浸在当地居民的日常生活与多样文化之中。"
            },
            {
                id: "religion",
                title: "宗教信仰",
                text:
                "婆罗洲是宗教多元共存的地区，伊斯兰教在马来西亚与印尼广泛信奉，基督教与原住民传统信仰亦在不同族群中占有重要地位。游客将能看到保存良好的清真寺、教堂及文化遗址，展现岛上宗教和谐与多元的文化遗产。"
            },
            {
                id: "lang",
                title: "语言",
                text:
                "马来西亚婆罗洲的官方语言为马来语（Bahasa Malaysia），而加里曼丹地区则通行印尼语（Bahasa Indonesia）。城市及热门旅游景点普遍能使用英语，旅人沟通无碍。此外，岛上亦保有丰富的原住民语言与方言，提供旅人探索文化与语言多样性的绝佳机会。"
            }
        ],
        steppingBorneo: [
            {
                id: "arrival",
                title: "踏上婆罗洲",
                text: "前往婆罗洲比你想象的要容易！无论是乘飞机、陆路穿越边境，还是通过海路抵达，这里都有多种方式开启你的旅程。无论你选择哪种交通方式，婆罗洲都张开双臂欢迎你的到来，并为你带来难忘的体验。"
            },
            {
                id: "air",
                title: "航空出行",
                text: "最便捷且最受欢迎的前往婆罗洲方式就是乘飞机。沙巴和砂拉越拥有主要的国际机场，如亚庇国际机场（BKI）和古晋国际机场（KCH），与吉隆坡及其他国际目的地有良好连接。马来西亚航空、亚航和Batik Air 等航空公司每天提供从马来西亚半岛飞往婆罗洲的航班。这些机场还服务于来自新加坡、文莱、印尼和菲律宾的区域航班，为前往婆罗洲北部提供了便利。"
            },
            {
                id: "land",
                title: "陆路出行",
                text: "对于来自文莱或印尼加里曼丹（印尼婆罗洲）的旅客，或是在沙巴与砂拉越之间进行城际旅行，陆路前往马来西亚婆罗洲是一个方便的选择。无论是自驾还是搭乘公共交通，婆罗洲都设有多个入境口岸和良好的道路网络，助你轻松踏上旅途。",
                sections: [
                {
                    id: "car",
                    title: "私家车",
                    text:
                    "从文莱出发：\n\n使用文莱注册的车辆进入砂拉越或沙巴，旅客需申请国际通行证（ICP）并持有有效驾照。主要的边境检查站包括 Sungai Tujoh（通往砂拉越美里）、Kuala Lurah（通往林梦）和 Labu（通往 Lawas）。请在出行前查询通关时间及当前路况。\n\n从印尼加里曼丹出发：\n\n可通过 Tebedu–Entikong（通往砂拉越）等口岸进入马来西亚婆罗洲。Serudong–Simanggaris（通往沙巴）通道也在规划中。与从文莱入境类似，需提供 ICP、有效护照及车辆文件。部分地区因地势偏远可能需要较长时间通行，因此务必提前做好规划。"
                },
                {
                    id: "bus",
                    title: "长途巴士",
                    text: "每日都有长途巴士往返于婆罗洲主要城市与文莱及印尼边境城市之间。热门路线包括文莱–美里、文莱–亚庇、坤甸–古晋及斗湖–努努坎。这些巴士舒适、价格合理，是探索婆罗洲区域的可靠选择。可通过 Easybook 或 BusOnlineTicket 平台提前订票。"
                },
                {
                    id: "van",
                    title: "穿梭面包车或小型巴士",
                    text: "在较短的区域旅行或边境过境中，穿梭面包车与小型巴士较为常见，尤其是在文莱与砂拉越或沙巴之间。它们班次频繁、灵活且比巴士更快捷，适用于临近城镇。当地营运商提供此类服务，可提前预约或在边境城镇的指定接送点乘坐。"
                }
                ]
            },
            {
                id: "sea",
                title: "海路出行",
                text: "对于喜欢冒险的旅人，海路进入婆罗洲也是一个选择。轮渡服务连接纳闽与亚庇或林梦，也有从文莱通往马来西亚港口如 Lawas 和 Limbang 的航线。邮轮偶尔也会停靠亚庇、山打根与古晋等主要港口，为旅客带来别具一格的风景式抵达体验。尽管不像空中交通普遍，海路入境婆罗洲却充满独特魅力。"
            },
            {
                id: "entry-requirements",
                title: "入境要求",
                text: "进入马来西亚婆罗洲的国际旅客需遵守马来西亚的一般入境规定，包括持有有效期不少于六个月的护照、返程或转机机票及足够的旅行资金。所有旅客也必须在抵达前三天内在线填写马来西亚数字入境卡（MDAC）。此卡是顺利通关的必要文件，可通过马来西亚移民局官网填写提交。"
            },
            {
                id: "visa",
                title: "签证信息",
                text: "大多数东盟国家公民（除缅甸外）可在马来西亚免签停留最多 30 天。文莱与新加坡公民的免签时间则更长。非东盟国家的旅客则可能需视国籍申请有效的旅游签证。签证申请可在马来西亚驻各地大使馆办理，或通过方便的 eVISA 在线门户申请。建议访问马来西亚移民局官网查询最新签证政策及资格信息。"
            }
        ],
        touringBorneo: [
            {
                id: "air",
                title: "航空交通",
                text:
                "通过航空探索婆罗洲快捷、便利且风景优美。国内航班连接多个主要城市，如哥打京那巴鲁、山打根、斗湖、拿笃、古晋、诗巫、美里和民都鲁。旅客可以在短时间内穿梭各地，同时欣赏婆罗洲郁郁葱葱的山林与海岸线。亚航（AirAsia）、飞萤航空（Firefly）、巴迪航空（Batik Air）以及马来西亚航空（Malaysia Airlines）等公司提供频密且实惠的航班，使航空旅行成为快速覆盖长距离的理想选择。"
            },
            {
                id: "land",
                title: "陆路交通",
                text:
                "婆罗洲拥有不断扩展的道路网络，将沙巴与砂拉越的城镇及乡村连接起来。租车是旅人依个人节奏探索各地的热门选择。大多数外国游客，尤其是非东盟国家的旅客，需持有国际驾照（IDP）。如 SOCAR、GoCar 和 Hertz Malaysia 等可靠的租车服务公司遍布主要城市。旅客应了解当地道路分类：联邦道路、州道路与无收费高速公路。记得遵守交通安全法规，包括系上安全带和遵守限速规定。",
                sections: [
                {
                    id: "train",
                    title: "火车",
                    text:
                    "尽管铁路服务有限，但婆罗洲仍提供一段独特的火车旅程：北婆罗铁路（North Borneo Railway）。此线路从丹绒亚路（靠近哥打京那巴鲁）通往丹南，沿途穿越山丘、隧道与河流，适合寻求怀旧且悠闲旅行体验的旅客。"
                },
                {
                    id: "bus",
                    title: "巴士",
                    text:
                    "婆罗洲的公共巴士网络在城市区域发展完善，提供实惠的城际交通服务。特快巴士连接古晋、美里、诗巫等主要城市，而小型巴士和本地巴士则在乡镇间提供灵活路线。Easybook 与 BusOnlineTicket 等线上平台让规划与预订巴士行程更加简便。"
                },
                {
                    id: "e-hailing",
                    title: "电子召车服务",
                    text:
                    "在婆罗洲的城市出行变得前所未有的便利，得益于 Grab 等电子召车应用程序。只需几下点击，您便可在哥打京那巴鲁、古晋、美里等地预约实惠的行程。电子召车是短程出行安全且高效的选择，深受本地人与旅客欢迎。"
                }
                ]
            },
            {
                id: "sea",
                title: "海上交通",
                text:
                "渡轮与快艇将婆罗洲本土与周边岛屿连接起来，为旅程增添迷人风景。从哥打京那巴鲁出发，旅客可乘船前往东姑阿都拉曼国家公园的各个岛屿；而仙本那则是前往诗巴丹、马布及卡帕莱等世界级潜水胜地的门户。定期渡轮亦连接纳闽与文莱及沙巴。海上航程不仅是交通方式，更是一段欣赏婆罗洲壮丽海岸风光的难忘体验。"
            }
        ],
        travelGuide: [
            {
                id: "currency",
                title: "货币",
                text: {
                description:
                    "马来西亚的官方货币是马来西亚令吉，缩写为 RM，代码为 MYR。以下是马来西亚常用面额和支付方式的简要概览：",
                table: [
                    { category: "纸币", details: ["RM1", "RM5", "RM10", "RM20", "RM50", "RM100"] },
                    { category: "硬币", details: ["5仙", "10仙", "20仙", "50仙"] },
                    { category: "可用信用卡", details: ["Visa", "MasterCard", "American Express"] },
                    { category: "电子支付", details: ["Touch ’n Go", "GrabPay", "Boost", "银行转账"] }
                ],
                note:
                    "旅行支票可在银行兑换。入境马来西亚时须申报大量外币。"
                }
            },
            {
                id: "health",
                title: "健康",
                text:
                "马来西亚拥有完善且高品质的医疗服务体系，遍布大多数城市的公立和私立医院与诊所均可提供服务。政府医院全天候开放，费用合理。由于属于热带气候，游客应保持充足水分，穿着透气衣物，并使用防晒霜。食物卫生水平普遍较高，瓶装水也随处可得，让旅途更安心。"
            },
            {
                id: "time",
                title: "时区",
                text:
                "马来西亚采用马来西亚标准时间（GMT+8:00），比美国太平洋标准时间快 16 小时。全年不实行夏令时，因此时间始终一致。"
            },
            {
                id: "public-holidays",
                title: "公共假期",
                text:
                "马来西亚庆祝多种国家和宗教公共假期，包括开斋节、农历新年、屠妖节、圣诞节、卫塞节、国庆日（8月31日）和马来西亚日（9月16日）。学校假期一般落在三月、五月、九月及十二月，这些期间的旅游需求较高，景点也更为拥挤——建议提前规划以获得更顺畅的旅行体验。"
            },
            {
                id: "electricity",
                title: "电力",
                text:
                "马来西亚使用标准 240V、50Hz 的电源供应，插头类型为英式三脚 Type G。若携带的电器插头不同，建议游客准备万用转换插头。"
            },
            {
                id: "telecom",
                title: "电话与SIM卡",
                text:
                "马来西亚主要电信公司包括 CelcomDigi、Maxis、Umobile 和 Tune Talk。预付型旅游 SIM 卡在机场、商场和便利店均可轻松购买，包含数据和通话服务，适合短期游客使用，提供稳定可靠的网络连接。"
            },
            {
                id: "etiquette",
                title: "礼仪须知",
                text: {
                do: [
                    "在宗教场所应穿着得体。",
                    "用右手进食或传递物品。",
                    "在宗教场所或私人场合拍照前应先征求许可。"
                ],
                dont: [
                    "避免公众场合亲昵行为。",
                    "不要用食指指人——应改用拇指指示方向。",
                    "进入宗教场所时请勿穿鞋。"
                ]
                }
            },
            {
                id: "advice",
                title: "旅行建议",
                text:
                "请确保您的行程是通过马来西亚旅游、艺术及文化部认证的合法旅行社或导游安排。使用非法代理可能导致无法获得法律保障或保险赔偿。在出发前，请阅读旅游套餐条款并确认导游资格。"
            },
            {
                id: "emergency",
                title: "紧急协助",
                text:
                "如遇紧急情况，请拨打 999 联络警察或救护车服务，拨打 994 报警火灾。旅游相关协助可拨打 1300 885 776（Tourism Infoline）。此外，旅游区也设有辅助警察保障游客安全。"
            },
            {
                id: "wifi",
                title: "无线网络",
                text:
                "公共场所如机场、购物中心、咖啡馆和餐厅等普遍提供免费 WiFi。有些网络可能需要简单注册或登录步骤。大多数旅游住宿也为住客提供免费无线网络服务。"
            },
            {
                id: "food-drinks",
                title: "美食与饮品",
                text:
                "婆罗洲及马来西亚是美食爱好者的天堂，融合了马来、华人、印度及原住民风味。必试佳肴包括叻沙、沙爹、椰浆饭以及砂拉越千层蛋糕。清真食物在全境广泛提供，城市地区也常见国际料理选择。"
            },
            {
                id: "weather",
                title: "气候",
                text:
                "马来西亚常年为炎热潮湿的热带气候，气温介于 23°C 到 32°C 之间。偶尔降雨为这片绿意盎然的土地提供充足滋养。建议穿着轻便透气的衣物，准备防晒品及雨伞以提升舒适度。"
            },
            {
                id: "souvenirs",
                title: "伴手礼与纪念品",
                text:
                "马来西亚热门纪念品包括传统蜡染布（Batik）、宋吉布（Songket）、本地零食、沙巴珍珠、手工艺品、锡器制品以及如 Karangkraf 等书局出版的本地书籍。这些特色商品可在中央市场、旅游商店及网络平台上找到，为旅途增添美好回忆。"
            }
        ],
        event: [
            {
                month: "一月",
                events: [
                {
                    date: "1月1日",
                    name: "元旦庆典",
                    location: "婆罗洲各地",
                    description: "城市和乡镇通过庆典和文化表演迎接新的一年。",
                    categories: ["节日", "艺术与文化"]
                },
                {
                    date: "1月7日",
                    name: "历史纪念日 - 砂拉越博物馆成立日",
                    location: "马来西亚砂拉越",
                    description: "纪念1891年成立的砂拉越博物馆，是东南亚最古老的博物馆之一。",
                    categories: ["艺术与文化"]
                },
                {
                    date: "1月15日至20日",
                    name: "婆罗洲本地工艺市集",
                    location: "沙巴哥打京那巴鲁",
                    description: "一个充满活力的市集，展示婆罗洲手工艺品、纺织品和本地产品。",
                    categories: ["艺术与文化", "美食与饮品"]
                },
                {
                    date: "1月21日至23日",
                    name: "第十五届婆罗洲国际研究理事会会议",
                    location: "沙巴哥打京那巴鲁",
                    description: "学术会议，聚集研究者、学者和社区领袖，共同探讨婆罗洲的文化、环境与遗产。",
                    categories: ["艺术与文化", "自然"]
                }
                ]
            },
            {
                month: "二月",
                events: [
                {
                    date: "2月8日",
                    name: "文化展演 - 农历新年庆典",
                    location: "婆罗洲主要城镇",
                    description: "多彩游行、舞狮、灯笼展示和文化表演庆祝农历新年。",
                    categories: ["节日", "艺术与文化", "娱乐"]
                },
                {
                    date: "2月14日",
                    name: "情人节促销活动",
                    location: "各大酒店与度假村",
                    description: "酒店和度假村提供浪漫套餐和特别用餐体验，庆祝情人节。",
                    categories: ["美食与饮品"]
                },
                {
                    date: "2月20日至23日",
                    name: "婆罗洲国际消费展",
                    location: "砂拉越古晋",
                    description: "大型展销会，展示消费品、生活方式产品、本地创新和商业交流机会。",
                    categories: ["娱乐"]
                },
                {
                    date: "2月25日至26日",
                    name: "2025年婆罗洲能源EIC大会",
                    location: "砂拉越古晋",
                    description: "专注于婆罗洲能源发展、基础设施与投资的区域会议与展览。",
                    categories: ["自然"]
                }
                ]
            },
            {
                month: "三月",
                events: [
                {
                    date: "3月10日",
                    name: "自然推广 - 野生动物保护周",
                    location: "沙巴马辽盆地",
                    description: "为期一周的活动，通过讲座、生态之旅与志愿者项目提升保护意识。",
                    categories: ["自然"]
                },
                {
                    date: "3月19日至29日",
                    name: "婆罗洲斋戒月嘉年华",
                    location: "沙巴哥打京那巴鲁",
                    description: "斋戒月前夕举办的庆典，包含文化表演、巴札、时装秀和音乐演出。",
                    categories: ["节日", "音乐", "艺术与文化"]
                },
                {
                    date: "3月23日",
                    name: "历史纪念日 - 汶莱首都成立周年",
                    location: "汶莱斯里巴加湾市",
                    description: "庆祝1888年汶莱首都成立，包括展览、历史导览和仪式活动。",
                    categories: ["艺术与文化"]
                },
                {
                    date: "3月28日",
                    name: "美食节 - 婆罗洲街头美食嘉年华",
                    location: "砂拉越古晋",
                    description: "展示本地街头小吃、融合美食和现场厨艺表演的美食天堂。",
                    categories: ["美食与饮品", "节日"]
                }
                ]
            },
            {
                month: "四月",
                events: [
                {
                    date: "4月5日至6日",
                    name: "砂拉越MATTA旅游展",
                    location: "砂拉越古晋",
                    description: "大型旅游博览会，提供特别旅游优惠、目的地展示和文化演出。",
                    categories: ["节日", "艺术与文化"]
                },
                {
                    date: "4月13日",
                    name: "2025年美里马拉松",
                    location: "砂拉越美里",
                    description: "年度国际马拉松，包括全程、半程及欢乐跑，吸引东南亚各地跑者。",
                    categories: ["体育"]
                },
                {
                    date: "4月19日至20日",
                    name: "2025年KLK婆罗洲七人制橄榄球赛",
                    location: "沙巴山打根",
                    description: "地区与国际球队参赛，为期两天的竞技与社区运动精神庆典。",
                    categories: ["体育"]
                },
                {
                    date: "4月26日",
                    name: "2025年亚庇凯悦高尔夫锦标赛",
                    location: "沙巴哥打京那巴鲁",
                    description: "在顶级高尔夫球场举办的业余高尔夫锦标赛，吸引众多爱好者参与。",
                    categories: ["体育"]
                }
                ]
            },
            {
                month: "五月",
                events: [
                {
                    date: "5月1日",
                    name: "劳动节公共假期",
                    location: "砂拉越",
                    description: "全国性公共假期，透过活动与游行纪念劳动者的贡献。",
                    categories: ["节日"]
                },
                {
                    date: "5月23日至25日",
                    name: "婆罗洲原住民节",
                    location: "待定",
                    description: "通过传统服饰、音乐、舞蹈、手工艺与美食展现婆罗洲原住民文化。",
                    categories: ["节日", "艺术与文化", "美食与饮品", "音乐"]
                },
                {
                    date: "5月24日至27日",
                    name: "2025年马来西亚国际可可展",
                    location: "沙巴哥打京那巴鲁",
                    description: "专注于可可产品与创新的消费与贸易博览会，推动本地巧克力产业发展。",
                    categories: ["美食与饮品"]
                },
                {
                    date: "5月30日至31日",
                    name: "丰收节 Kaamatan",
                    location: "沙巴与纳闽",
                    description: "由卡达山-杜顺族群庆祝的丰收节，包含文化表演、选美、传统游戏和感恩仪式。",
                    categories: ["节日", "艺术与文化", "娱乐"]
                }
                ]
            },
            {
                month: "六月",
                events: [
                {
                    date: "6月1日",
                    name: "达雅丰收节 Gawai Dayak",
                    location: "砂拉越",
                    description: "由达雅族群庆祝的重要丰收节，包含传统音乐、舞蹈、仪式及社群聚会。",
                    categories: ["节日", "艺术与文化", "音乐"]
                },
                {
                    date: "6月1日",
                    name: "2025年吉隆坡婆罗洲半马拉松",
                    location: "吉隆坡",
                    description: "在首都举办的年度跑步赛事，推广婆罗洲身份与文化，吸引全国参与者。",
                    categories: ["体育"]
                },
                {
                    date: "6月10日",
                    name: "历史纪念日 - 汶莱苏丹国成立",
                    location: "汶莱",
                    description: "纪念汶莱苏丹国的建立，反映其深远的历史与文化遗产。",
                    categories: ["艺术与文化"]
                },
                {
                    date: "6月20日至22日",
                    name: "热带雨林世界音乐节",
                    location: "砂拉越古晋",
                    description: "国际知名音乐节，汇集本地与国际艺术家进行表演、工作坊与文化交流。",
                    categories: ["节日", "音乐", "自然"]
                }
                ]
            },
            {
                month: "七月",
                events: [
                {
                    date: "7月5日至6日",
                    name: "摇滚音乐大赛 - 婆罗洲现场初赛",
                    location: "沙巴哥打京那巴鲁",
                    description: "一场充满活力的音乐比赛，展现婆罗洲新兴摇滚乐团，优胜者将晋级全国决赛。",
                    categories: ["音乐", "娱乐"]
                },
                {
                    date: "7月15日",
                    name: "历史纪念日 - 砂拉越独立日",
                    location: "砂拉越",
                    description: "纪念1963年砂拉越获得自治权，活动包括爱国庆典、展览与文化演出。",
                    categories: ["艺术与文化"]
                },
                {
                    date: "7月25日至8月17日",
                    name: "2025年古晋节嘉年华",
                    location: "砂拉越古晋",
                    description: "一年一度的城市节庆，包括美食展、舞台表演、展览、比赛与多元文化活动。",
                    categories: ["节日", "艺术与文化", "美食与饮品", "音乐"]
                },
                {
                    date: "7月30日",
                    name: "旅游促销活动 - \"婆罗洲探险优惠\" 启动",
                    location: "线上与旅行社",
                    description: "旅游促销活动，通过合作平台提供限时婆罗洲探险旅游与套餐折扣。",
                    categories: ["自然"]
                }
                ]
            },
            {
                month: "八月",
                events: [
                {
                    date: "8月8日",
                    name: "文化活动 - 婆罗洲传统游戏节",
                    location: "待定",
                    description: "以传统婆罗洲游戏、音乐和美食为特色的文化聚会，促进传承、团结与社区互动。",
                    categories: ["节日", "艺术与文化", "体育", "美食与饮品", "音乐"]
                },
                {
                    date: "8月17日",
                    name: "2025年古晋节嘉年华闭幕",
                    location: "砂拉越古晋",
                    description: "为期一个月的古晋节最后一天，充满美食、娱乐与文化展示。",
                    categories: ["节日", "娱乐", "美食与饮品"]
                },
                {
                    date: "8月20日",
                    name: "自然教育日 - \"与猩猩见面\" 日",
                    location: "沙巴西必洛猩猩康复中心",
                    description: "以猩猩康复为主题的保护意识日，包含教育导览、互动展览与公众讲座。",
                    categories: ["自然"]
                },
                {
                    date: "8月31日",
                    name: "马来西亚国庆日",
                    location: "全国各地",
                    description: "纪念1957年马来西亚脱离英国独立，全国举行游行、爱国表演与庆典活动。",
                    categories: ["节日", "艺术与文化"]
                }
                ]
            }
        ]
    }
};

export default data;