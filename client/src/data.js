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
            }
        ]
    },

    /************ MALAY **************/
//     bm: {
//     title: "Bahasa Melayu",
//     Introduction:
//         "Borneo ialah pulau ketiga terbesar di dunia dan yang terbesar di Asia, terletak di tenggara Semenanjung Malaysia, dan merupakan sebahagian daripada Kepulauan Melayu di Kepulauan Sunda Besar. Bahagian barat laut Borneo menghadap Laut China Selatan, timur laut menghadap Laut Sulu, timur menghadap Laut Sulawesi, dan selatan menghadap Laut Jawa, menjadikannya terletak di lokasi strategik di pusat maritim Asia Tenggara. Dari segi politik, pulau ini dibahagikan kepada tiga negara: Indonesia, Malaysia, dan Brunei. Indonesia menguasai bahagian terbesar yang dikenali sebagai Kalimantan dan dibahagikan kepada lima wilayah. Bahagian utara terdiri daripada negeri Sabah dan Sarawak di Malaysia, manakala negara Islam kecil tetapi kaya, Brunei, terletak di antara keduanya. Borneo melintasi garisan khatulistiwa, dengan panjang kira-kira 830 batu (1,336 km) dan lebar kira-kira 600 batu (960 km). Bentuk muka buminya terdiri daripada banjaran gunung dan hutan hujan tropika tebal, dengan kawasan paya luas di sepanjang pantai. Titik tertinggi pulau ini ialah Gunung Kinabalu di Sabah dengan ketinggian 13,455 kaki (4,101 meter), yang juga merupakan puncak tertinggi di Malaysia. Borneo juga merupakan rumah kepada salah satu hutan hujan tertua di dunia, dianggarkan berusia lebih 130 juta tahun, dan menjadi habitat kepada kepelbagaian biodiversiti luar biasa seperti orang utan Borneo, gajah kerdil, dan harimau dahan yang unik dan terancam.",
//     LogoutPage:
//         "Anda telah berjaya log keluar dari peranti ini. Sila log masuk semula untuk mengakses semua gambar, pelan perjalanan, dan kandungan lain yang disimpan dalam akaun anda.",
//     exportToPDF: "Ralat Eksport PDF",
//     TermsAndConditions: [
//         {
//         icon: <FaRegFileAlt className="text-2xl text-blue-800" />,
//         title: "Persetujuan Terma",
//         desc: "Dengan menggunakan laman web dan perkhidmatan kami, anda bersetuju untuk mematuhi Terma & Syarat kami. Perjanjian ini mengawal pengalaman anda dengan Borneo Bliss.",
//         },
//         {
//         icon: <FaMoneyCheckAlt className="text-2xl text-blue-800" />,
//         title: "Tempahan & Pembayaran",
//         desc: "Bayaran penuh diperlukan semasa membuat tempahan. Baki perlu dibayar 14 hari sebelum berlepas. Kami menerima bayaran melalui kad kredit, pemindahan bank, atau PayPal.",
//         },
//         {
//         icon: <FaGlobeAsia className="text-2xl text-blue-800" />,
//         title: "Dasar Harga",
//         desc: "Harga dipetik dalam MYR dan mungkin berubah bergantung kepada cukai atau kadar pertukaran. Setelah pembayaran penuh dibuat, kadar anda akan dikunci.",
//         },
//         {
//         icon: <FaUserShield className="text-2xl text-blue-800" />,
//         title: "Tanggungjawab Pihak Ketiga",
//         desc: "Kami bertindak sebagai ejen untuk penginapan dan perkhidmatan. Kami tidak bertanggungjawab ke atas sebarang isu atau gangguan daripada pihak ketiga.",
//         },
//         {
//         icon: <FaPassport className="text-2xl text-blue-800" />,
//         title: "Dokumen Perjalanan",
//         desc: "Adalah tanggungjawab anda untuk memastikan anda mempunyai pasport, visa dan suntikan vaksinasi yang sah mengikut keperluan negara destinasi.",
//         },
//         {
//         icon: <FaUmbrellaBeach className="text-2xl text-blue-800" />,
//         title: "Insurans Perjalanan",
//         desc: "Insurans perjalanan menyeluruh amat disarankan bagi melindungi kecemasan perubatan, pembatalan perjalanan, atau kehilangan barangan.",
//         },
//     ],
//     Register:
//         "Sedia untuk menerokai Borneo? Sama ada anda merancang percutian peribadi atau menguruskan perjalanan berkumpulan, kami menyediakan semua keperluan anda. Cipta akaun anda sekarang dan mulakan pengembaraan anda.",
//     privacyPolicy: [
//         "Dasar Privasi",
//         "Di Borneo Bliss, kami menghargai privasi anda. Berikut ialah cara kami melindungi data anda.",
//         "Apa yang Kami Kumpul",
//         "Apabila anda membuat tempahan atau berinteraksi dengan laman web kami, kami akan mengumpul maklumat seperti nama, nombor telefon, e-mel, butiran pasport dan maklumat pembayaran anda.",
//         "Bagaimana Kami Menggunakannya",
//         "Data anda hanya digunakan untuk tujuan tempahan, komunikasi, dan penyampaian pengalaman perjalanan anda. Maklumat pembayaran anda disulitkan dan tidak disimpan.",
//         "Pemasaran",
//         "E-mel promosi hanya akan dihantar jika anda memilih untuk menerimanya. Anda boleh berhenti melanggan atau meminta penghapusan data pada bila-bila masa dengan menghubungi pasukan sokongan kami.",
//         "Tarikh kemas kini terakhir: 27 Jun 2025",
//     ]
//     },
//     /************ CHINESE **************/
//     zh: {
//         title: "中文",
//         Introduction: "婆罗洲是世界第三大岛，也是亚洲最大的岛屿，位于马来半岛东南部，属于马来群岛的大巽他群岛。婆罗洲西北濒临南中国海，东北临苏禄海，东临西里伯斯海，南临爪哇海，战略位置极佳，位于东南亚海上中心。该岛在政治上被三个国家瓜分：印度尼西亚、马来西亚和文莱。印度尼西亚占据该岛最大的一部分，称为加里曼丹，分为五个省。北部地区包括马来西亚的沙巴州和砂拉越州，而面积虽小但富裕的伊斯兰苏丹国文莱则位于两者之间。婆罗洲横跨赤道，长约 830 英里（1,336 公里），宽约 600 英里（960 公里）。婆罗洲的地形以山脉和茂密的雨林为主，沿海地区有大片沼泽低地。岛上的最高点是沙巴的京那巴鲁山，海拔13,455英尺（4,101米），是马来西亚的最高峰。婆罗洲也是地球上最古老的雨林之一的所在地，据估计已有超过1.3亿年的历史，孕育着极其丰富的生物多样性，其中包括婆罗洲猩猩、侏儒象和云豹等独特且濒危的物种。",
//         LogoutPage: "您已成功退出此设备。请重新登录以访问您帐户中保存的所有照片、旅行计划和其他所有内容。",
//         exportToPDF : "PDF 导出错误",
//         TermsAndConditions: [
//   {
//     icon: <FaRegFileAlt className="text-2xl text-blue-800" />,
//     title: "同意条款",
//     desc: "使用我们的网站和服务即表示您同意遵守我们的条款与条件。本协议将规范您在 Borneo Bliss 的使用体验。"
//   },
//   {
//     icon: <FaMoneyCheckAlt className="text-2xl text-blue-800" />,
//     title: "预订与付款",
//     desc: "预订时需全额付款。剩余余额必须在出发前14天内支付。我们接受信用卡、银行转账或 PayPal 付款。"
//   },
//   {
//     icon: <FaGlobeAsia className="text-2xl text-blue-800" />,
//     title: "价格政策",
//     desc: "所有价格以马来西亚令吉（MYR）报价，可能因税务或汇率而有所变动。一旦全额付款，价格将被锁定。"
//   },
//   {
//     icon: <FaUserShield className="text-2xl text-blue-800" />,
//     title: "第三方责任",
//     desc: "我们作为住宿和服务的代理商，不对任何第三方问题或中断承担责任。"
//   },
//   {
//     icon: <FaPassport className="text-2xl text-blue-800" />,
//     title: "旅行证件",
//     desc: "您有责任确保持有有效护照、签证以及目的地国家所要求的疫苗接种证明。"
//   },
//   {
//     icon: <FaUmbrellaBeach className="text-2xl text-blue-800" />,
//     title: "旅游保险",
//     desc: "强烈建议您购买全面的旅游保险，以保障医疗紧急情况、行程取消或遗失物品等情况。"
//   },
// ],
// Register: "准备好探索婆罗洲了吗？无论您是计划个人度假，还是组织团体旅行，我们都能为您提供所需的一切。立即创建您的帐户，开启您的旅程。",
// privacyPolicy: ["隐私政策","在 Borneo Bliss，我们重视您的隐私。以下是我们保护您数据的方式。", "我们收集的信息", "当您预订旅游或与我们的网站互动时，我们会收集您的姓名、联系电话、电子邮件、护照信息及付款信息。", "我们如何使用", "您的数据仅用于预订、沟通以及提供旅行服务。付款信息经过加密处理，不会被存储。", "市场营销", "我们仅在您选择接收时发送促销邮件。您可随时通过联系我们的支持团队取消订阅或请求删除数据。", "最后更新日期：2025年6月27日"],
//     }
};

export default data;