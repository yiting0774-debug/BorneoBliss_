import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ForgotPassword() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form className="flex flex-col items-center w-full max-w-lg p-8">
                <div className="mb-6 text-center">
                    <h3 className="text-2xl font-bold mb-2">{t("forgot_password")}</h3>
                    <p className="text-sm text-gray-600">
                        To reset your password, please provide your username. An email will be sent with instructions to proceed.
                    </p>
                </div>

                <div className="flex w-full items-center mb-6 gap-4">
                    <label htmlFor="username" className="w-1/3 text-lg font-medium text-gray-900">
                        {t("username")}
                    </label>
                    <input
                        id="username"
                        type="text"
                        className="w-2/3 p-2 border border-black rounded-md"
                        placeholder=""
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-2 px-4 font-semibold rounded mb-3"
                >
                    {t("send_mail")}
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="w-full bg-white text-black py-2 px-4 font-semibold rounded border border-black"
                >
                    {t("back2home")}
                </button>
            </form>
        </div>
    );
}