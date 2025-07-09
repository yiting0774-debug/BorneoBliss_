import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Header from "../components/header";
import Footer from "../components/footer";
import bg from "../assets/batik.jpg";
import geo from "../assets/borneo-bg.webp";
import rumahPanjang from "../assets/rumahpanjang.jpg";
import rel from "../assets/religion.jpg";
import brushstrokeMask from "../assets/brush.png";
import rainforestSound from "../assets/rainforestSound.mp3";
import clock from "../assets/clock_tower.jpg";
import guide from "../assets/tour_guide.webp";
import customs from "../assets/customs.jpeg";
import air from "../assets/air.jpg";
import sea from "../assets/sea.jpg";
import seat from "../assets/seat.png";
import mask from "../assets/mask2.png";
import { FaCircleInfo } from "react-icons/fa6";
import { IoCompass, IoFootsteps } from "react-icons/io5";
import { IoIosCheckmarkCircle, IoMdCloseCircle } from "react-icons/io";
import { FaChevronDown, FaChevronUp, FaMapMarkedAlt, FaRegPauseCircle, FaRegPlayCircle } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToTopButton from "../components/scroll2TopButton";

const FlipCard = ({ title, icon, text, variant = "default" }) => {
  return (
    <div
      className={`${
        variant === "figure"
          ? "card-scene"
          : "w-full md:w-[300px] h-[250px]"
      } group relative perspective-[1200px]`}
    >
      <div
        id={`card-${title}`}
        className={`relative w-full h-full transition-transform duration-700 ease-in-out group-hover:rotate-y-180`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 bg-[var(--color-primary)] text-[var(--color-tertiary)] rounded-xl p-6 flex flex-col items-center justify-center"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div className="text-4xl">{icon}</div>
          <h3 className="mt-2 text-xl font-semibold text-center">{title}</h3>
          <span className="mt-4 text-sm text-[var(--color-quanternary)] opacity-70">Flip Me ！</span>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0 bg-[var(--color-primary)] text-[var(--color-quaternary)] rounded-xl p-4 flex items-center justify-center overflow-y-auto transform rotate-y-180"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <p className="text-sm leading-relaxed text-center">{text}</p>
        </div>
      </div>
    </div>
  );
};

const ImageCard = ({ title, imageUrl, text }) => {
  const handleMouseEnter = (e) => {
    e.currentTarget.querySelector(".card-inner").style.transform = "rotateY(180deg)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.querySelector(".card-inner").style.transform = "rotateY(0deg)";
  };

  return (
    <div
      className="relative w-[480px] h-[400px] m-4"
      style={{ perspective: "2000px" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="card-inner w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute top-0 left-0 w-full h-full backface-hidden"
          style={{
            zIndex: 2,
            transform: "rotateY(0deg)",
            backfaceVisibility: "hidden",
          }}
        >
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Back */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-[var(--color-tertiary)] text-black p-5 overflow-y-auto"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
          }}
        >
          <h2 className="text-2xl text-[var(--color-accent)] font-bold uppercase py-2">{title}</h2>
          <p className="text-base leading-6">{text}</p>
        </div>
      </div>
    </div>
  );
};

const linkMap = {
  "Malaysia Digital Arrival Card (MDAC)": {
    url: "https://imigresen-online.imi.gov.my/mdac/main",
  },
  "official portal of the Immigration Department of Malaysia": {
    url: "https://www.imi.gov.my/",
  },
  "online eVISA Portal": {
    url: "https://malaysiavisa.imi.gov.my/evisa/evisa.jsp",
  },
  "official Immigration Department of Malaysia website": {
    url: "https://www.imi.gov.my/",
  },
};

const injectLinks = (text) => {
  const parts = [];
  let lastIndex = 0;

  const regex = new RegExp(
    `(${Object.keys(linkMap)
      .map((phrase) => phrase.replace(/[-\\^$*+?.()|[\]{}]/g, "\\$&"))
      .join("|")})`,
    "g"
  );

  const matches = [...text.matchAll(regex)];

  for (const match of matches) {
    const matchedPhrase = match[0];
    const index = match.index;

    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }

    parts.push(
      <a
        key={index}
        href={linkMap[matchedPhrase].url}
        className="text-[var(--color-primary)] underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {matchedPhrase}
      </a>
    );

    lastIndex = index + matchedPhrase.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
};

const SteppingSection = ({ t }) => {
  const [collapseStates, setCollapseStates] = useState({
    air: false,
    land: false,
    sea: false,
  });

  const handleToggle = (id) => {
    setCollapseStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const sections = t("steppingBorneo", { returnObjects: true });

  let hasRenderedCustomsImage = false;

  return (
    <div className="text-base space-y-10 leading-relaxed">
      {sections.map((section) => {
        const isCollapsible = ["air", "land", "sea"].includes(section.id);
        const isEntryOrVisa =
          section.id === "entry-requirements" || section.id === "visa";

        const renderTitle = (() => {
          const title = section.title;
          const boldPhrases = ["From Brunei:", "From Kalimantan (Indonesia):"];
          for (const phrase of boldPhrases) {
            if (title.includes(phrase)) {
              const [before, after] = title.split(phrase);
              return (
                <>
                  {before}
                  <strong>{phrase}</strong>
                  {after}
                </>
              );
            }
          }
          return title;
        })();

        if (isEntryOrVisa && !hasRenderedCustomsImage) {
          hasRenderedCustomsImage = true;
          const groupedSections = sections.filter(
            (s) => s.id === "entry-requirements" || s.id === "visa"
          );

          return (
            <div
              key="customs-wrapper"
              className="flex gap-6 flex-wrap md:flex-nowrap"
            >
              <img
                src={customs}
                alt="Customs"
                className="w-full md:w-1/3 object-cover rounded-md shadow-md"
              />
              <div className="flex-1 space-y-10">
                {groupedSections.map((subSection) => (
                  <div key={subSection.id}>
                    <h2 className="text-xl font-semibold mb-2 after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-1/5">
                      {subSection.title}
                    </h2>
                    <p className="text-gray-700 whitespace-pre-line">
                      {injectLinks(subSection.text)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (isEntryOrVisa) return null;

        return (
          <div key={section.id} className="animated-section">
            <h2
              className="text-xl font-bold mb-2 cursor-pointer group"
              onClick={() => isCollapsible && handleToggle(section.id)}
            >
              <div className="flex items-center gap-6 w-full">
                {isCollapsible && (
                  <span className="text-[var(--color-primary)] text-lg">
                    {collapseStates[section.id] ? (
                      <FaChevronDown />
                    ) : (
                      <FaChevronUp />
                    )}
                  </span>
                )}
                <span>{renderTitle}</span>
              </div>
            </h2>

            {!isCollapsible && (
              <p className="text-gray-700 whitespace-pre-line">{section.text}</p>
            )}

            {isCollapsible && (
              <div
                className={`transition-all duration-300 overflow-hidden rounded-md shadow-sm ${
                  collapseStates[section.id]
                    ? "max-h-screen p-4 mt-3 bg-[var(--color-quaternary)] border border-[var(--color-secondary)]"
                    : "max-h-0 p-0"
                }`}
              >
                {collapseStates[section.id] && (
                  <>
                    <p className="text-gray-700 whitespace-pre-line">
                      {section.text}
                    </p>

                    {section.sections && (
                      <div className="pl-4 space-y-6 mt-4">
                        <ul className="list-disc pl-6 space-y-6">
                            {section.sections.map((sub) => {
                                const boldPhrases = ["From Brunei:", "From Kalimantan (Indonesia):"];

                                const renderSubTitle = (() => {
                                for (const phrase of boldPhrases) {
                                    if (sub.title.includes(phrase)) {
                                    const [before, after] = sub.title.split(phrase);
                                    return (
                                        <>
                                        {before}
                                        <strong>{phrase}</strong>
                                        {after}
                                        </>
                                    );
                                    }
                                }
                                return sub.title;
                                })();

                                return (
                                <li key={sub.id}>
                                    <h3 className="text-lg font-semibold mb-1">{renderSubTitle}</h3>
                                    <div className="text-gray-700 space-y-4">
                                    {sub.text.split(/\n\n/).map((raw, idx) => {
                                        const paragraph = raw.trim();
                                        if (!paragraph) return null;

                                        const match = boldPhrases.find((phrase) => {
                                        const variants = [phrase, phrase.replace(":", "：")];
                                        return variants.some((variant) => paragraph.startsWith(variant));
                                        });

                                        if (match) {
                                        const variantUsed = paragraph.startsWith(match)
                                            ? match
                                            : match.replace(":", "：");
                                        return (
                                            <p key={idx}>
                                            <strong>{variantUsed}</strong>
                                            {paragraph.slice(variantUsed.length)}
                                            </p>
                                        );
                                        }

                                        return <p key={idx}>{paragraph}</p>;
                                    })}
                                    </div>
                                </li>
                                );
                            })}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default function AboutBorneoPage() {
    const [activeSection, setActiveSection] = useState("about-borneo");
    const [isPlaying, setIsPlaying] = useState(false);
    const [showRegion, setShowRegion] = useState(false);
    const { t } = useTranslation();

    const geoRef = useRef(null);
    const regionRef = useRef(null);
    const regionTitleRef = useRef(null);
    const imgRef = useRef(null);
    const audioRef = useRef(null);

    gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    const sections = document.querySelectorAll(".animated-section");

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 50 },
        {
          duration: 0.2,
          autoAlpha: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    const typing = (el, text, callback) => {
      let index = 0;
      const interval = setInterval(() => {
        if (el && index <= text.length) {
          el.innerText = text.slice(0, index);
          index++;
        } else {
          clearInterval(interval);
          if (callback) callback();
        }
      }, 15);
    };

    typing(geoRef.current, t("aboutBorneo.0.text"), () => {
      setShowRegion(true);
      setTimeout(() => {
        if (regionTitleRef.current) {
          regionTitleRef.current.style.opacity = 1;
        }
        typing(regionRef.current, t("aboutBorneo.1.text"));
      }, 300);
    });

    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { autoAlpha: 0, scale: 0.9 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top 90%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [activeSection, t]);

  const handleMouseEnter = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleMouseLeave = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleAudio = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="bg-[var(--color-quaternary)]">
      <Header />
      <div className="min-h-screen font-sans text-[#000] px-6 md:px-20 py-10">
        {/* Top Section */}
        <div
          style={{ backgroundImage: `url(${bg})` }}
          className="relative w-full bg-no-repeat bg-cover bg-center min-h-[500px] flex items-center justify-between px-12 mb-12 
                        rounded-tr-4xl rounded-bl-4xl rounded-tl-none rounded-br-none"
        >
          <div className="absolute inset-0 bg-black/40 
                            rounded-tr-4xl rounded-bl-4xl rounded-tl-none rounded-br-none" />
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-white drop-shadow-2xl bg-black/50 px-6 py-2 rounded">
              {t("about")}
            </h1>
          </div>
          <div className="relative z-10 flex flex-col gap-4">
            <button onClick={() => setActiveSection("about-borneo")} className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-200 ${activeSection === "about-borneo" ? "bg-[#002F5F] text-white border-white font-semibold" : "bg-[#A7B8FF] text-black border-[#A7B8FF] hover:bg-[#8fa4ff] font-semibold"}`}>
              <FaCircleInfo /> {t("about")}
            </button>
            <button onClick={() => setActiveSection("stepping-into-borneo")} className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-200 ${activeSection === "stepping-into-borneo" ? "bg-[#002F5F] text-white border-white font-semibold" : "bg-[#A7B8FF] text-black border-[#A7B8FF] hover:bg-[#8fa4ff] font-semibold"}`}>
              <IoFootsteps /> {t("stepping")}
            </button>
            <button onClick={() => setActiveSection("touring-borneo")} className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-200 ${activeSection === "touring-borneo" ? "bg-[#002F5F] text-white border-white font-semibold" : "bg-[#A7B8FF] text-black border-[#A7B8FF] hover:bg-[#8fa4ff] font-semibold"}`}>
              <FaMapMarkedAlt /> {t("touring")}
            </button>
            <button onClick={() => setActiveSection("travel-guide")} className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-200 ${activeSection === "travel-guide" ? "bg-[#002F5F] text-white border-white font-semibold" : "bg-[#A7B8FF] text-black border-[#A7B8FF] hover:bg-[#8fa4ff] font-semibold"}`}>
              <IoCompass /> {t("guide")}
            </button>
          </div>
        </div>

        {/* Section: About Borneo */}
        {activeSection === "about-borneo" && (
          <div className="space-y-16 text-sm md:text-base leading-relaxed">
            <div className="animated-section flex flex-col md:flex-row justify-between items-start gap-8 px-6 py-8">
              <div className="md:w-2/3">
                <h2 className="font-bold text-lg relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-2/2">
                  {t("aboutBorneo.0.title")}
                </h2>
                <p ref={geoRef}></p>
                {showRegion && (
                  <>
                    <h2
                      ref={regionTitleRef}
                      className="font-bold text-lg mt-6 relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-2/3"
                      style={{ opacity: 0, transition: "opacity 0.3s ease-in" }}
                    >
                      {t("aboutBorneo.1.title")}
                    </h2>
                    <p ref={regionRef}></p>
                  </>
                )}
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  ref={imgRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="relative group w-[460px] h-[320px] rounded-lg bg-cover bg-center"
                  style={{ backgroundImage: `url(${geo})` }}
                >
                  <button
                    onClick={handleToggleAudio}
                    className="absolute inset-0 z-10 flex items-center justify-center text-white text-3xl bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {isPlaying ? <FaRegPauseCircle /> : <FaRegPlayCircle />}
                  </button>
                </div>
                <audio ref={audioRef} src={rainforestSound} preload="auto" />
              </div>
            </div>

            <div className="animated-section flex flex-col md:flex-row justify-between items-start gap-8 px-6 py-8">
              <div className="md:w-[380px] w-full h-[260px] rounded-lg bg-cover bg-center shadow-inner" style={{ backgroundImage: `url(${rumahPanjang})` }} />
              <div className="flex flex-col gap-6 md:w-2/3">
                {t("aboutBorneo", { returnObjects: true }).slice(2, 4).map((section) => (
                  <div key={section.id}>
                    <h2 className="font-bold text-lg relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-1/3">
                        {section.title}
                    </h2>
                    <p>{section.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start gap-6 px-6 py-8">
                <div className="md:w-2/3 space-y-6">
                    {t("aboutBorneo", { returnObjects: true }).slice(4).map((section) => (
                    <div key={section.id} className="animated-section">
                        <h2 className="font-bold text-lg relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-1/3">
                        {section.title}
                        </h2>
                        <p>{section.text}</p>
                    </div>
                    ))}
                </div>

                <div className="w-3xl flex justify-center">
                    <div
                        className="w-full h-80 bg-cover bg-center relative"
                        style={{
                            backgroundImage: `url(${rel})`,
                            WebkitMaskImage: `url(${brushstrokeMask})`,
                            WebkitMaskSize: 'cover',
                            maskImage: `url(${brushstrokeMask})`,
                            maskSize: 'cover',
                        }}
                        />
                    </div>
                </div>
          </div>
        )}

        {/* Section: Stepping into Borneo */}
        {activeSection === "stepping-into-borneo" && (
            <SteppingSection t={t} />
        )}

        {/* Section: Touring Borneo */}
        {activeSection === "touring-borneo" && (
            <div className="space-y-16 text-base">
                {t("touringBorneo", { returnObjects: true }).map((item, index) => {

                let bgImage;
                if (item.id === "air") bgImage = air;
                else if (item.id === "land") bgImage = seat;
                else if (item.id === "sea") bgImage = sea;

                return (
                    <div key={item.id || index} className="animated-section">
                    <div className="relative w-3xl h-[32rem] m-auto rounded-xl overflow-hidden">
                        <div
                            className="w-full h-full"
                            style={{
                            backgroundImage: `url(${bgImage})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            WebkitMaskImage: `url(${mask})`,
                            WebkitMaskSize: "cover",
                            WebkitMaskRepeat: "no-repeat",
                            WebkitMaskPosition: "center",
                            maskImage: `url(${mask})`,
                            maskSize: "cover",
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            }}
                        />

                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            {[0, 500, 1000, 1500, 2000].map((delay, i) => (
                            <span
                                key={i}
                                className="absolute rounded-full border border-white/30"
                                style={{
                                width: "20px",
                                height: "20px",
                                animation: `ripple 5s infinite`,
                                animationDelay: `${delay}ms`,
                                }}
                            />
                            ))}
                        </div>

                        <style>{`
                            @keyframes ripple {
                            0% {
                                width: 20px;
                                height: 20px;
                                opacity: 0.4;
                            }
                            100% {
                                width: 800px;
                                height: 400px;
                                opacity: 0;
                            }
                            }
                        `}
                        </style>
                    </div>

                    <h3 className="text-xl md:text-2xl font-semibold text-primary mb-3">
                        {item.title}
                    </h3>
                    <p className="text-gray-700 whitespace-pre-line mb-4">
                        {item.text}
                    </p>

                    {item.sections && (
                        <div className="space-y-4 pl-4 border-l-4 border-primary">
                        {item.sections.map((sub, subIndex) => (
                            <div key={sub.id || subIndex}>
                            <h4 className="text-lg font-medium text-secondary mb-1">
                                {sub.title}
                            </h4>
                            <p className="text-gray-600 whitespace-pre-line">
                                {sub.text}
                            </p>
                            </div>
                        ))}
                        </div>
                    )}
                    </div>
                );
                })}
            </div>
        )}

        {/* Section: Travel Guide */}
        {activeSection === "travel-guide" && (
            <div className="text-base space-y-10">
                {(() => {
                const imageCardItems = {
                    health: "https://www.laingbuissonnews.com/wp-content/uploads/sites/3/2021/06/Malaysia-healthcare-scaled.jpg",
                };

                const flipCardIds = ["electricity", "wifi", "souvenirs"];
                const guideItems = t("travelGuide", { returnObjects: true });

                const healthItem = guideItems.find((item) => item.id === "health");
                const currencyItem = guideItems.find((item) => item.id === "currency");

                const flipCards = guideItems.filter((item) => flipCardIds.includes(item.id));
                const otherCards = guideItems.filter(
                    (item) =>
                    !["health", "currency", "time", "public-holidays", "weather", "telecom", ...flipCardIds].includes(item.id)
                );
                const travelEnv = guideItems.filter((item) =>
                    ["time", "public-holidays", "weather", "telecom"].includes(item.id)
                );

                return (
                    <>
                    {/* Other Cards */}
                    <div className="flex flex-col md:flex-row items-start gap-6 px-6 py-8">
                        <div className="md:w-2/3 space-y-6">
                        {otherCards
                            .filter((item) => item.id !== "etiquette")
                            .map((item, index) => (
                            <div key={item.id || index} className="animated-section">
                                <h2 className="font-bold text-lg relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-1/3">
                                {item.title}
                                </h2>
                                <p className="text-sm leading-relaxed text-gray-800">{item.text}</p>
                            </div>
                            ))}
                        </div>
                        <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-full h-80 bg-cover bg-center rounded-lg shadow-md"
                            style={{ backgroundImage: `url(${guide})` }}
                        />
                        </div>
                    </div>

                    {/* Time, Public Holidays, Weather, Telecom */}
                    <div className="animated-section flex flex-col md:flex-row justify-between items-start gap-8 px-6 py-8">
                        <div
                        className="md:w-[380px] w-full h-[460px] rounded-lg bg-cover bg-center shadow-inner"
                        style={{ backgroundImage: `url(${clock})` }}
                        />
                        <div className="flex flex-col gap-6 md:w-2/3">
                        {travelEnv.map((section) => (
                            <div key={section.id}>
                            <h2 className="font-bold text-lg relative inline-block after:block after:h-1 after:bg-[var(--color-secondary)] after:mt-1 after:w-2/3">
                                {section.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-gray-800">{section.text}</p>
                            </div>
                        ))}
                        </div>
                    </div>

                    {/* Currency & Health */}
                    <div className="flex flex-col md:flex-row gap-16 px-6">
                        {currencyItem && typeof currencyItem.text === "object" && (
                            <div className="w-full md:w-1/2 bg-white text-gray-800 p-6 rounded-xl shadow hover:shadow-md transition duration-300">
                                <h3 className="text-lg font-bold mb-4">{currencyItem.title}</h3>
                                <p className="text-sm mb-4">{currencyItem.text.description}</p>

                                <div className="overflow-x-auto">
                                <table className="min-w-full text-sm border border-gray-300 rounded-lg overflow-hidden mb-4">
                                    <thead className="bg-gray-100">
                                    <tr>
                                        {currencyItem.text.table.length > 0 &&
                                        Object.keys(currencyItem.text.table[0]).map((key) => (
                                            <th
                                            key={key}
                                            className="p-3 border-b border-gray-300 capitalize text-left"
                                            >
                                            {key.replace(/([A-Z])/g, " $1")}
                                            </th>
                                        ))}
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {currencyItem.text.table.map((row, idx) => (
                                        <tr key={idx} className="even:bg-white odd:bg-gray-50">
                                        {Object.values(row).map((val, i) => (
                                            <td
                                            key={i}
                                            className="p-3 border-b border-gray-200 text-gray-800 align-top"
                                            >
                                            {Array.isArray(val) ? val.join(", ") : val}
                                            </td>
                                        ))}
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                                </div>

                                <p className="text-sm italic text-gray-600">{currencyItem.text.note}</p>
                            </div>
                        )}

                        {healthItem && (
                            <ImageCard
                                key={healthItem.id}
                                title={healthItem.title}
                                text={healthItem.text}
                                imageUrl={imageCardItems[healthItem.id]}
                            />
                        )}
                    </div>

                    {/* FlipCards */}
                    <div className="flex flex-wrap justify-center gap-6 px-6">
                        {flipCards.map((item, index) => (
                        <FlipCard
                            key={item.id || index}
                            title={item.title}
                            text={item.text}
                            icon={item.icon}
                        />
                        ))}
                    </div>

                    {/* Etiquette Section */}
                    {otherCards
                        .filter((item) => item.id === "etiquette" && typeof item.text === "object")
                        .map((item) => {
                        const dos = item.text.do || [];
                        const donts = item.text.dont || [];
                        const maxLength = Math.max(dos.length, donts.length);

                        return (
                            <div
                            key={item.id}
                            className="w-full h-full max-w-5xl p-6 mx-auto"
                            >
                            <div className="overflow-x-auto">
                                <div className="rounded-xl border-2 border-[var(--color-primary)] overflow-hidden">
                                <table className="min-w-full text-sm table-auto bg-white divide-y divide-gray-300">
                                    <thead className="bg-[var(--color-primary)] text-white">
                                    <tr className="divide-x divide-white">
                                        {Object.entries(item.text).map(([key]) => (
                                        <th
                                            key={key}
                                            className="p-3 w-1/2 text-center font-semibold"
                                        >
                                            <div className="flex items-center justify-center gap-2">
                                            {key === "dos" && <IoIosCheckmarkCircle className="text-green-300 text-xl" />}
                                            {key === "donts" && <IoMdCloseCircle className="text-red-300 text-xl" />}
                                            {key.toUpperCase()}
                                            </div>
                                        </th>
                                        ))}
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-300">
                                    {[...Array(maxLength)].map((_, i) => (
                                        <tr key={i} className="divide-x divide-gray-300">
                                        <td className="p-4 text-gray-800 align-top">
                                            {dos[i] || <span className="text-gray-400 italic">—</span>}
                                        </td>
                                        <td className="p-4 text-gray-800 align-top">
                                            {donts[i] || <span className="text-gray-400 italic">—</span>}
                                        </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                                </div>
                            </div>
                            </div>
                        );
                        })}
                    </>
                );
                })()}
            </div>
        )}
    </div>
    
    <ScrollToTopButton />
    
    <Footer />
    </div>
  );
}