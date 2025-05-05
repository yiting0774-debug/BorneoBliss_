import { useTranslation } from "react-i18next";
import Load from "../assets/load.gif";

export default function Loading() {
  const { t } = useTranslation();
  return (
    <div className="z-10 flex flex-col items-center bg-[#D3EEFF] w-full h-full">
        <div className="flex flex-row items-center" role="status" aria-busy="true">
            <img src={Load} alt="Animated loading indicator" />
        </div>

        <p className="text-[18px] md:text-[20px] text-[#856161] mt-2">
            {t("loading")} . . .
        </p>
    </div>
  );
}