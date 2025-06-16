const data = {
    /************ ENGLISH **************/
    en: {
        title: "English",
        categories: {
            adventure: "Adventure",
            culture: "Culture",
            nature: "Nature"
        },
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
        packages: [
            {
                name: "Wild Borneo: Wildlife & Tribal Experience",
                duration: "5 Days 4 Nights",
                price: "From RM2,880 per person",
                includes: [
                    "Accommodation",
                    "Transport",
                    "Park entrance",
                    "Guide",
                    "Meals as stated"
                ],
                highlights: [
                    "Semenggoh Wildlife Centre – Witness rescued orangutans during feeding times.",
                    "Bako National Park – Jungle trekking, wildlife spotting, and stunning coastlines.",
                    "Lemanak River & Tribal Induction – Cultural immersion with the Iban tribe and river cruise.",
                    "Batang Ai Lake – Traditional longhouse stay and jungle walks.",
                    "Sarawak Cultural Village – Interactive cultural showcase of Sarawak’s ethnic groups."
                ],
                perfectFor: "Cultural explorers and nature lovers"
            },
            {
                name: "Caves & Rainforest Expedition",
                duration: "4 Days 3 Nights",
                price: "From RM2,350 per person",
                includes: [
                    "Domestic flights",
                    "Accommodation",
                    "Permits",
                    "Guide"
                ],
                highlights: [
                    "Mulu Caves Adventure Tour – Explore UNESCO-listed cave systems including Deer and Clearwater Caves.",
                    "Niah Caves – Archaeological cave with prehistoric paintings.",
                    "Night Froggy Adventure @ Kubah – Nocturnal frog spotting and night trekking.",
                    "Rainforest Kayaking – Serene river kayaking through tropical rainforest."
                ],
                perfectFor: "Adventure seekers, photographers, and nature buffs"
            },
            {
                name: "Mount Kinabalu & Highlands Discovery",
                duration: "4 Days 3 Nights",
                price: "From RM2,750 per person",
                includes: [
                    "Climbing permit",
                    "Mountain guide",
                    "Meals",
                    "Accommodation"
                ],
                highlights: [
                    "Mount Kinabalu Summit Climb – Challenge yourself to Malaysia’s highest peak.",
                    "Poring Hot Springs – Relax in sulphuric hot water post-hike.",
                    "Desa Dairy Farm – Enjoy alpine scenery and fresh dairy produce."
                ],
                perfectFor: "Fitness-focused travelers, adventure lovers"
            },
            {
                name: "Wildlife Wonders of Sabah",
                duration: "6 Days 5 Nights",
                price: "From RM3,980 per person",
                includes: [
                    "Accommodation",
                    "Internal transport",
                    "Permits",
                    "Meals",
                    "Guide"
                ],
                highlights: [
                    "Sepilok Orangutan Rehabilitation Centre – Orangutans in natural habitat.",
                    "Labuk Bay Proboscis Monkey Sanctuary – Up-close views of proboscis monkeys.",
                    "Kinabatangan River Wildlife Safari – River cruise with wildlife sightings.",
                    "Danum Valley – Deep jungle experience with tracking activities.",
                    "Deramakot Forest – Spot pygmy elephants and rare species."
                ],
                perfectFor: "Wildlife enthusiasts and photographers"
            },
            {
                name: "Borneo Marine & Island Getaway",
                duration: "3 Days 2 Nights",
                price: "From RM1,950 per person",
                includes: [
                    "Ferry",
                    "Meals",
                    "Snorkel gear",
                    "Park fees"
                ],
                highlights: [
                    "Selingan Turtle Island – Stay overnight and watch turtle nesting.",
                    "Tunku Abdul Rahman Marine Park – Snorkeling, diving, and beach fun.",
                    "Kota Kinabalu Handicraft Market – Shop for souvenirs and local crafts."
                ],
                perfectFor: "Beachgoers, honeymooners, families"
            },
            {
                name: "Adrenaline Borneo: Rivers & Jungle",
                duration: "3 Days 2 Nights",
                price: "From RM1,850 per person",
                includes: [
                    "Equipment",
                    "Accommodation",
                    "Guide",
                    "Meals"
                ],
                highlights: [
                    "Borneo Whitewater Rafting – Class III–IV rapids on Padas or Kiulu River.",
                    "Klias Wetlands Cruise – Spot fireflies, proboscis monkeys, and sunset views.",
                    "Optional: Ulu Temburong (Brunei) – Canopy walk and jungle waterfall hike."
                ],
                perfectFor: "Adventure lovers, groups of friends"
            },
            {
                name: "Long Pasia & Hidden Villages",
                duration: "4 Days 3 Nights",
                price: "From RM2,480 per person",
                includes: [
                    "4WD transfer",
                    "Homestay meals",
                    "Local guides"
                ],
                highlights: [
                    "Long Pasia Village – Trekking, waterfalls, and traditional food in rural immersion.",
                    "Lundayeh Culture – Engage in storytelling and ancient rituals with the community."
                ],
                perfectFor: "Off-the-beaten-path explorers and cultural travelers"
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
        blog: [
            
        ]
    },

    /************ MALAY **************/
    bm: {
        title: "Bahasa Melayu"
    },

    /************ CHINESE **************/
    zh: {
        title: "中文"
    }
};

export default data;