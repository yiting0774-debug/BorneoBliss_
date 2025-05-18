import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import Gif from "../assets/404.gif";
import errorSound from "../assets/kwek.mp3";
import { useTranslation } from "react-i18next";

export default function PageNotFound() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    const audio = audioRef.current;
    const playAudio = () => {
      if (audio) {
        audio.volume = 0.5;
        audio.play().catch((err) => {
          console.warn('Audio autoplay was blocked:', err);
        });
      }
    };

    playAudio();

    const onClick = () => {
      playAudio();
      window.removeEventListener('click', onClick);
    };

    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFFFF7] px-4 text-center">
      <audio ref={audioRef} src={errorSound} preload="auto" />

      <div className="flex flex-row items-center gap-4">
        <h1 className="text-[120px] md:text-[150px] font-bold text-[#856161]">4</h1>

        <div
          className="rounded-full border-[5px] border-[#856161] flex items-center justify-center relative overflow-hidden"
          style={{
            background: "linear-gradient(0deg, rgba(119, 57, 224, 0.2), rgba(119, 57, 224, 0.2))",
          }}
        >
          <div className="absolute inset-0 bg-[#7739E0] opacity-20 z-10 pointer-events-none rounded-full" />
          <img
            src={Gif}
            alt="404 animation"
            className="max-w-full max-h-full object-contain z-0"
          />
        </div>

        <h1 className="text-[120px] md:text-[150px] font-bold text-[#856161]">4</h1>
      </div>

      <p className="mt-6 text-[18px] md:text-[20px] text-[#856161]">
        {t("error.not_found")}
      </p>

      <button
        onClick={() => navigate('/')}
        className="mt-4 px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
      >
        {t("back2home")}
      </button>
    </div>
  );
}