<<<<<<< Updated upstream
import Header from "../components/header";
import Footer from "../components/footer";
=======
>>>>>>> Stashed changes
import { motion } from "framer-motion";
import { MountainSnow, Globe2, Leaf, Users } from "lucide-react";

export default function AboutUs() {
  return (
<<<<<<< Updated upstream
    <div>
    <Header />
=======
>>>>>>> Stashed changes
    <div className="min-h-screen bg-gradient-to-b from-white to-lime-50 px-6 py-12 md:px-24 text-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-8 md:p-14 space-y-10"
      >
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-lime-700">About Us</h1>
          <p className="text-md text-gray-600">
            Borneo Bliss was founded with a passion for authentic adventure, cultural discovery, and environmental responsibility.
          </p>
        </div>

        <section className="grid md:grid-cols-2 gap-10 text-gray-700">
          <div className="flex items-start gap-4">
            <Globe2 className="text-lime-600 mt-1" size={28} />
            <div>
              <h2 className="text-xl font-semibold text-lime-800">Rooted in Borneo</h2>
              <p>
                Proudly based in Borneo, we offer tours through Sarawak, Sabah, and surrounding regions — connecting travelers to the soul of the island.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MountainSnow className="text-lime-600 mt-1" size={28} />
            <div>
              <h2 className="text-xl font-semibold text-lime-800">Unforgettable Experiences</h2>
              <p>
                From mountain climbs to river kayaking and tribal village stays, our tours go beyond sightseeing — they’re stories you’ll carry for life.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Users className="text-lime-600 mt-1" size={28} />
            <div>
              <h2 className="text-xl font-semibold text-lime-800">Locals Who Lead</h2>
              <p>
                Our team of local experts and passionate guides ensures every trip is safe, insightful, and deeply rooted in the island’s culture.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Leaf className="text-lime-600 mt-1" size={28} />
            <div>
              <h2 className="text-xl font-semibold text-lime-800">Sustainability First</h2>
              <p>
                We partner with indigenous communities and protect natural habitats — every journey supports conservation and responsible tourism.
              </p>
            </div>
          </div>
        </section>

        <div className="border-t pt-6 text-sm text-gray-500">
          Travel deeper. Discover Borneo as few ever do.
        </div>
      </motion.div>
    </div>
<<<<<<< Updated upstream
    <Footer />
    </div>
=======
>>>>>>> Stashed changes
  );
}
