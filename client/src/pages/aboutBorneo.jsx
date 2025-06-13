import React from "react";
import Header from "../components/header";
import SubscribeNewsletter from "../components/subscribtion";
import Footer from "../components/footer";

export default function AboutBorneoPage() {
  return (
    <div>
        <Header />

        <div className="bg-[#fdfcf7] min-h-screen font-sans text-[#000] px-6 md:px-20 py-10">
        {/* Top section */}
        <div className="bg-[#e6e6e6] p-6 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-4 md:mb-0">
            <h1 className="text-4xl font-bold">About Borneo</h1>
            </div>
            <div className="flex flex-col gap-4">
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                About Borneo
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Stepping into Borneo
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Touring Borneo with Ease
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Travel Guide
            </button>
            </div>
        </div>

        {/* Content sections */}
        <div className="space-y-16 text-sm md:text-base leading-relaxed">
            {/* Geography */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Geography</h2>
                <p>
                    Borneo is the third-largest island in the world and lies at the heart of maritime Southeast Asia. Surrounded by the South China Sea, Sulu Sea, Celebes Sea, and Java Sea, the island spans about 830 miles (1,336 km) in length and 600 miles (960 km) in width. It straddles the Equator and is largely mountainous, with lowland rainforests and swampy coastal areas. Mount Kinabalu in Sabah is the island’s highest point, standing at 13,455 feet (4,101 meters).                </p>
            </div>
            <div className="w-[160px] h-[120px] bg-[#d9d9d9] rounded-lg"></div>
            </div>

            {/* Region and Weather */}
            <div>
            <h2 className="font-bold text-lg">Region and Weather</h2>
            <p>
                Borneo’s climate is equatorial—hot, humid, and rainy throughout the year. It experiences a tropical rainforest climate with little seasonal temperature variation. The island receives heavy rainfall, especially during the monsoon season, which supports its dense rainforests and rich biodiversity. The region is known for its lush ecosystems and frequent afternoon thunderstorms.            </p>
            </div>

            {/* Origins and Industry */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="w-[160px] h-[180px] bg-[#d9d9d9] rounded-lg"></div>
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Origins and Industry</h2>
                <p>
                Borneo has a long history of indigenous cultures, early trade with Chinese and Indian merchants, and later European colonial influence. Today, its economy is driven by natural resources such as timber, oil, gas, coal, and palm oil plantations. Ecotourism is also a growing sector, fueled by the island’s unique wildlife and ancient rainforests.
                </p>

                <h2 className="font-bold text-lg mt-4">Citizens and Lifestyle</h2>
                <p>
                The people of Borneo are ethnically diverse, comprising indigenous Dayak communities, Malays, Chinese, and other groups. Life in rural areas is often centered around traditional customs and community-based living, while urban centers such as Kuching, Kota Kinabalu, and Balikpapan reflect modern lifestyles. Local culture is rich in crafts, dance, and festivals that celebrate nature and heritage.
                </p>
            </div>
            </div>

            {/* Religion and Language */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Established religion</h2>
                <p>
                Islam is the dominant religion in the Indonesian and Malaysian parts of Borneo, while Brunei is a strictly Islamic sultanate. However, the island is also home to Christians, Buddhists, and followers of indigenous animist beliefs, especially among the Dayak people in the interior regions.
                </p>

                <h2 className="font-bold text-lg mt-4">Mother tongue</h2>
                <p>
                Borneo’s linguistic landscape is diverse. Malay is the official language in Malaysia and Brunei, while Indonesian is used in Kalimantan. Indigenous languages such as Iban, Kadazan-Dusun, and various Dayak dialects are still widely spoken, preserving the island’s rich cultural heritage.
                </p>
            </div>
            <div className="w-[160px] h-[140px] bg-[#d9d9d9] rounded-lg"></div>
            </div>
        </div>
        </div>

  <script type="text/javascript" id="hs-script-loader" async defer src="//js-na2.hs-scripts.com/243043375.js"></script>

        <Footer />
    </div>
  );
}