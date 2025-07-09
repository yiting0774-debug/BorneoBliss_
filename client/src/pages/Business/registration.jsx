import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../components/header";
import Footer from "../../components/footer";
import PhoneInput from "react-phone-number-input";
import { useTranslation } from "react-i18next";
import "react-phone-number-input/style.css";
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SvgIcons = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="hidden">
    <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
    </symbol>
    <symbol
      id="exclamation-triangle-fill"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
    </symbol>
  </svg>
);

const Notification = ({ message }) =>
  message.text && (
    <div
      className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 max-w-xl w-[calc(100%-40px)] px-4 py-3 rounded-md shadow-lg font-medium text-base flex items-center gap-2 ${
        message.type === "success"
          ? "bg-green-100 text-green-900 border border-green-300"
          : "bg-red-100 text-red-900 border border-red-300"
      }`}
    >
      <svg className="w-5 h-5" fill="currentColor">
        <use
          xlinkHref={`#${
            message.type === "success"
              ? "check-circle-fill"
              : "exclamation-triangle-fill"
          }`}
        />
      </svg>
      <span>{message.text}</span>
    </div>
  );

function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  error,
  onBlur,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full border px-4 py-3 rounded-lg bg-white text-gray-900 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        required={required}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}

function Section({ title, subtitle, step, children }) {
  return (
    <section
      className="py-10 px-4 md:px-0 border-b border-[var(--color-tertiary)] bg-[var(--color-quaternary)]"
      data-step={step}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-[var(--color-primary)]">
          {title}
        </h2>
        <p className="text-sm text-gray-600 mb-4">{subtitle}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
      </div>
    </section>
  );
}

function StepActions({
  step,
  setStep,
  isFinal = false,
  onNext,
  isSubmitting = false,
}) {
  const { t } = useTranslation();

  return (
    <div className="mt-8 flex justify-between col-span-2">
      {step > 1 && (
        <button
          type="button"
          onClick={() => !isSubmitting && setStep(step - 1)}
          className={`px-5 py-2 border rounded ${
            isSubmitting
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
          disabled={isSubmitting}
        >
          {t("back")}
        </button>
      )}
      <div className="flex-1" />
      {!isFinal ? (
        <button
          type="button"
          onClick={onNext}
          className={`px-6 py-2 text-white rounded ${
            isSubmitting
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-[var(--color-primary)] hover:bg-blue-900"
          }`}
          disabled={isSubmitting}
        >
          {t("next")}
        </button>
      ) : (
        <button
          type="submit"
          className={`px-6 py-2 text-white rounded flex items-center justify-center ${
            isSubmitting
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {t("submitting")}
            </>
          ) : (
            t("submit")
          )}
        </button>
      )}
    </div>
  );
}

export default function BusinessRegister() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [formData, setFormData] = useState({
    company_name: "",
    business_reg_number: "",
    phone: "",
    email: "",
    business_type: "",
    description: "",
    street: "",
    city: "",
    state: "",
    postal_code: "",
    country: "",
    full_name: "",
    role: "",
    contact_email: "",
    contact_phone: "",
    password: "",
    confirm_password: "",
    security_question: "",
    security_answer: "",
    account_manager: "",
    account_type: 2,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [countryid, setCountryid] = useState(0);
  const [stateid, setStateid] = useState(0);
  const [isDetectingPostalCode, setIsDetectingPostalCode] = useState(false);
  const [postalCodeError, setPostalCodeError] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const requiredFieldsByStep = {
    1: [
      "company_name",
      "business_reg_number",
      "phone",
      "email",
      "description",
      "business_type",
    ],
    2: ["street", "city", "state", "postal_code", "country"],
    3: ["full_name", "contact_email", "contact_phone", "account_manager"],
    4: ["password", "confirm_password", "security_question", "security_answer"],
  };

  const allowedDomains = ["gmail.com", "hotmail.com", "yahoo.com"];

  const validateField = (field, value) => {
    if (!value || typeof value !== "string" || !value.trim()) {
      if (requiredFieldsByStep[step].includes(field)) {
        return t("This field is required.");
      }
      return "";
    }

    if (field === "email" || field === "contact_email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const domain = value.split("@")[1]?.toLowerCase();
      if (!emailRegex.test(value)) return t("Invalid email format.");
      if (!allowedDomains.includes(domain))
        return t("Only Gmail, Hotmail, or Yahoo emails are allowed.");
    }

    if (field === "phone" || field === "contact_phone") {
      const digits = value.replace(/^\+?60/, "").replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 10) {
        return t("Phone number must be 9-10 digits");
      }
    }
    if (field === "business_reg_number" && !/^\d+$/.test(value)) {
      return t("Registration number must contain only numbers.");
    }

    if (field === "account_manager" && !/^\d+$/.test(value)) {
      return t("Account manager ID must contain only numbers.");
    }

    if (field === "password" && value.length < 8) {
      return t("Password must be at least 8 characters.");
    }

    if (field === "confirm_password" && value !== formData.password) {
      return t("Passwords do not match.");
    }

    return "";
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const updateField = (field) => (e) => {
    let value = e.target?.value ?? e;

    if (field === "business_reg_number" || field === "account_manager") {
      value = value.replace(/\D/g, "");
    }

    setFormData((prev) => ({ ...prev, [field]: value }));

    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handlePhoneChange = (value) => {
    const digits = value?.replace(/^\+?60/, "").replace(/\D/g, "") || "";
    if (digits.length > 10) return;
    setFormData((prev) => ({ ...prev, phone: value }));
    if (touched.phone) {
      if (digits.length < 9 || digits.length > 10) {
        setErrors((prev) => ({
          ...prev,
          phone: t("Business.validation.invalid_phone"),
        }));
      } else {
        setErrors((prev) => ({ ...prev, phone: "" }));
      }
    }
  };

  const handleContactPhoneChange = (value) => {
    const digits = value?.replace(/^\+?60/, "").replace(/\D/g, "") || "";
    if (digits.length > 10) return;
    setFormData((prev) => ({ ...prev, contact_phone: value }));
    if (touched.contact_phone) {
      if (digits.length < 9 || digits.length > 10) {
        setErrors((prev) => ({
          ...prev,
          contact_phone: t("Business.validation.invalid_phone"),
        }));
      } else {
        setErrors((prev) => ({ ...prev, contact_phone: "" }));
      }
    }
  };

  const fetchPostalCode = async (country, city) => {
    if (!country || !city) {
      setPostalCodeError(t("Business.postal_error"));
      return null;
    }

    setIsDetectingPostalCode(true);
    setPostalCodeError("");

    try {
      const searchResponse = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            q: `${city}, ${country}`,
            format: "json",
            addressdetails: 1,
            limit: 1,
          },
        }
      );

      if (!searchResponse.data || searchResponse.data.length === 0) {
        throw new Error("Location not found");
      }

      const { lat, lon } = searchResponse.data[0];

      const reverseResponse = await axios.get(
        "https://nominatim.openstreetmap.org/reverse",
        {
          params: {
            lat,
            lon,
            format: "json",
            addressdetails: 1,
          },
        }
      );

      const postalCode = reverseResponse.data?.address?.postcode;
      if (!postalCode) {
        throw new Error("Postal code not available for this location");
      }

      return postalCode;
    } catch (error) {
      console.error("Postal code detection failed:", error);
      setPostalCodeError(
        `${t("Business.messages.submit_failed")}: ${error.message}`
      );
      return null;
    } finally {
      setIsDetectingPostalCode(false);
    }
  };

  const handleCitySelect = async (selectedCity) => {
    setFormData((prev) => ({ ...prev, city: selectedCity }));

    if (formData.country && formData.state) {
      const postalCode = await fetchPostalCode(formData.country, selectedCity);
      if (postalCode) {
        setFormData((prev) => ({ ...prev, postal_code: postalCode }));
      }
    }
  };

  const handleNext = () => {
    const currentFields = requiredFieldsByStep[step];
    const newErrors = {};
    let isValid = true;

    currentFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors((prev) => ({ ...prev, ...newErrors }));
    setTouched((prev) => ({
      ...prev,
      ...Object.fromEntries(currentFields.map((f) => [f, true])),
    }));

    if (isValid) setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all required fields
    const submissionErrors = {};
    Object.keys(requiredFieldsByStep)
      .flatMap((step) => requiredFieldsByStep[step])
      .forEach((field) => {
        const error = validateField(field, formData[field]);
        if (error) submissionErrors[field] = error;
      });

    if (Object.keys(submissionErrors).length > 0) {
      setErrors(submissionErrors);
      setTouched(
        Object.fromEntries(Object.keys(submissionErrors).map((k) => [k, true]))
      );
      setMessage({ type: "error", text: t("Business.messages.submit_error") });
      return;
    }

    try {
      setIsSubmitting(true);

      // Prepare form data
      const payload = {
        ...formData,
        name: formData.company_name,
        account_type: 2, // Business account type
      };

      // Make API call
      const res = await axios.post(
        "http://localhost:5174/business/registration",
        payload
      );

      if (res.data.success) {
        // Store authentication data
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", "business");
        localStorage.setItem("userId", res.data.user_id);

        // Store user data in session storage
        sessionStorage.setItem(
          "user",
          JSON.stringify({
            name: formData.company_name,
            email: formData.email,
            role: "business",
          })
        );

        // Show success message
        setMessage({
          type: "success",
          text: res.data.message || t("Business.messages.submit_success"),
        });

        // Redirect to home page after delay
        setTimeout(() => {
          // Check if there's a redirect URL in session storage
          const redirectUrl =
            sessionStorage.getItem("redirect_after_login") || "/";
          sessionStorage.removeItem("redirect_after_login");

          // Force full page reload to update all components
          window.location.href = redirectUrl;
        }, 2000);
      } else {
        throw new Error(res.data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);

      // Handle different error cases
      let errorMessage = t("Business.messages.submit_failed");
      if (error.response) {
        if (error.response.status === 409) {
          errorMessage = t("Business.messages.account_exists");
        } else if (error.response.data?.message) {
          errorMessage = error.response.data.message;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      setMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: "", type: "" }), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <>
      <Header variant="register" />
      <SvgIcons />
      <Notification message={message} />

      {/* Loading overlay that uses isSubmitting */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-center">Submitting your registration...</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <Section
            step={1}
            title={t("Business.step1_title")}
            subtitle={t("Business.step1_subtitle")}
          >
            <InputField
              id="company_name"
              label={t("Business.company_name")}
              value={formData.company_name}
              onChange={updateField("company_name")}
              onBlur={() => handleBlur("company_name")}
              error={touched.company_name && errors.company_name}
              required
            />

            <InputField
              id="business_reg_number"
              label={t("Business.registration_number")}
              value={formData.business_reg_number}
              onChange={updateField("business_reg_number")}
              onBlur={() => handleBlur("business_reg_number")}
              error={touched.business_reg_number && errors.business_reg_number}
              required
            />

            <InputField
              id="email"
              type="email"
              label={t("Business.company_email")}
              value={formData.email}
              onChange={updateField("email")}
              onBlur={() => handleBlur("email")}
              error={touched.email && errors.email}
              required
            />

            <div>
              <label className="block text-sm mb-1">
                {t("Business.phone_number")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <PhoneInput
                defaultCountry="MY"
                value={formData.phone}
                onChange={handlePhoneChange}
                onBlur={() => handleBlur("phone")}
                className={`w-full border px-3 py-2 bg-white rounded ${
                  errors.phone ? "border-red-500" : ""
                }`}
                limitMaxLength
              />
              {touched.phone && errors.phone && (
                <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <InputField
              id="description"
              label={t("Business.description")}
              value={formData.description}
              onChange={updateField("description")}
              onBlur={() => handleBlur("description")}
              error={touched.description && errors.description}
              required
            />

            <div>
              <label className="block text-sm mb-1">
                {t("Business.type")} <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                {t("Business.types", { returnObjects: true }).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, business_type: type }));
                      handleBlur("business_type");
                    }}
                    className={`px-3 py-1 border rounded ${
                      formData.business_type === type
                        ? "bg-black text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {touched.business_type && errors.business_type && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.business_type}
                </p>
              )}
            </div>

            <StepActions
              step={step}
              setStep={setStep}
              onNext={handleNext}
              isSubmitting={isSubmitting}
            />
          </Section>
        )}

        {step === 2 && (
          <Section
            step={2}
            title={t("Business.step2_title")}
            subtitle={t("Business.step2_subtitle")}
          >
            <InputField
              id="street"
              label={t("Business.street")}
              value={formData.street}
              onChange={updateField("street")}
              onBlur={() => handleBlur("street")}
              error={touched.street && errors.street}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("Business.country")} <span className="text-red-500">*</span>
              </label>
              <CountrySelect
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    country: e.name,
                    state: "",
                    city: "",
                    postal_code: "",
                  }));
                  setCountryid(e.id);
                  setErrors((prev) => ({
                    ...prev,
                    country: "",
                    state: "",
                    city: "",
                  }));
                }}
                placeHolder={t("Business.country")}
                className={`w-full px-3 py-2 border bg-white ${
                  errors.country ? "border-red-500" : "border-gray-300"
                } rounded-md bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500`}
                dropdownClassName="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              />
              {touched.country && errors.country && (
                <p className="text-red-600 text-sm mt-1">{errors.country}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("Business.state")} <span className="text-red-500">*</span>
              </label>
              <StateSelect
                countryid={countryid}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    state: e.name,
                    city: "",
                    postal_code: "",
                  }));
                  setStateid(e.id);
                  setErrors((prev) => ({ ...prev, state: "", city: "" }));
                }}
                placeHolder={t("Business.state")}
                disabled={!countryid}
                className={`w-full px-3 py-2 border  bg-white ${
                  errors.state ? "border-red-500" : "border-gray-300"
                } rounded-md ${
                  !countryid
                    ? "bg-gray-100 cursor-not-allowed"
                    : "bg-white cursor-pointer"
                } focus:outline-none focus:ring-1 focus:ring-blue-500`}
                dropdownClassName="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              />
              {touched.state && errors.state && (
                <p className="text-red-600 text-sm mt-1">{errors.state}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("Business.city")} <span className="text-red-500">*</span>
              </label>
              <CitySelect
                countryid={countryid}
                stateid={stateid}
                onChange={async (e) => {
                  await handleCitySelect(e.name);
                  handleBlur("city");
                  setErrors((prev) => ({ ...prev, city: "" }));
                }}
                placeHolder={t("Business.city")}
                disabled={!stateid}
                className={`w-full px-3 py-2 border  bg-white ${
                  errors.city ? "border-red-500" : "border-gray-300"
                } rounded-md ${
                  !stateid
                    ? "bg-gray-100 cursor-not-allowed"
                    : "bg-white cursor-pointer"
                } focus:outline-none focus:ring-1 focus:ring-blue-500`}
                dropdownClassName="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
                optionClassName="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              />
              {touched.city && errors.city && (
                <p className="text-red-600 text-sm mt-1">{errors.city}</p>
              )}
            </div>

            <div className="relative">
              <InputField
                id="postal_code"
                label={t("Business.postal_code")}
                value={formData.postal_code}
                onChange={updateField("postal_code")}
                onBlur={() => handleBlur("postal_code")}
                error={
                  (touched.postal_code && errors.postal_code) || postalCodeError
                }
                required
              />
              <div className="flex items-center gap-2 mt-1">
                <button
                  type="button"
                  onClick={async () => {
                    if (!formData.country || !formData.city) {
                      setPostalCodeError(t("Business.postal_error"));
                      return;
                    }
                    const postalCode = await fetchPostalCode(
                      formData.country,
                      formData.city
                    );
                    if (postalCode) {
                      setFormData((prev) => ({
                        ...prev,
                        postal_code: postalCode,
                      }));
                    }
                  }}
                  disabled={isDetectingPostalCode}
                  className={`text-blue-600 text-sm underline ${
                    isDetectingPostalCode ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isDetectingPostalCode
                    ? t("Business.detecting_postal")
                    : t("Business.detect_postal")}
                </button>
                {isDetectingPostalCode && (
                  <svg
                    className="animate-spin h-4 w-4 text-blue-600"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {t("Business.postal_note")}
              </p>
            </div>

            <StepActions step={step} setStep={setStep} onNext={handleNext} />
          </Section>
        )}

        {step === 3 && (
          <Section
            step={3}
            title={t("Business.step3_title")}
            subtitle={t("Business.step3_subtitle")}
          >
            <InputField
              id="full_name"
              label={t("Business.full_name")}
              value={formData.full_name}
              onChange={updateField("full_name")}
              onBlur={() => handleBlur("full_name")}
              error={touched.full_name && errors.full_name}
              required
            />

            <InputField
              id="role"
              label={t("Business.role")}
              value={formData.role}
              onChange={updateField("role")}
              onBlur={() => handleBlur("role")}
              error={touched.role && errors.role}
            />

            <InputField
              id="contact_email"
              type="email"
              label={t("Business.contact_email")}
              value={formData.contact_email}
              onChange={updateField("contact_email")}
              onBlur={() => handleBlur("contact_email")}
              error={touched.contact_email && errors.contact_email}
              required
            />

            <div>
              <label className="block text-sm mb-1">
                {t("Business.contact_phone")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <PhoneInput
                defaultCountry="MY"
                value={formData.contact_phone}
                onChange={handleContactPhoneChange}
                onBlur={() => handleBlur("contact_phone")}
                className={`w-full  bg-white border px-3 py-2 rounded ${
                  errors.contact_phone ? "border-red-500" : ""
                }`}
                limitMaxLength
              />
              {touched.contact_phone && errors.contact_phone && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.contact_phone}
                </p>
              )}
            </div>

            <InputField
              id="account_manager"
              label={t("Business.account_manager_id")}
              value={formData.account_manager}
              onChange={updateField("account_manager")}
              onBlur={() => handleBlur("account_manager")}
              error={touched.account_manager && errors.account_manager}
              required
            />

            <StepActions step={step} setStep={setStep} onNext={handleNext} />
          </Section>
        )}

        {step === 4 && (
          <Section
            step={4}
            title={t("Business.step4_title")}
            subtitle={t("Business.step4_subtitle")}
          >
            <div className="mb-6 relative">
              <InputField
                id="password"
                type={showPassword ? "text" : "password"}
                label={t("Business.create_password")}
                value={formData.password}
                onChange={updateField("password")}
                onBlur={() => handleBlur("password")}
                error={touched.password && errors.password}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-[38px] text-gray-600 hover:text-gray-800"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? t("Hide password") : t("Show password")
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="mb-6 relative">
              <InputField
                id="confirm_password"
                type={showConfirmPassword ? "text" : "password"}
                label={t("Business.confirm_password")}
                value={formData.confirm_password}
                onChange={updateField("confirm_password")}
                onBlur={() => handleBlur("confirm_password")}
                error={touched.confirm_password && errors.confirm_password}
                required
                className="pr-12"
              />
              <button
                type="button"
                className="absolute right-3 top-[38px] text-gray-600 hover:text-gray-800"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={
                  showConfirmPassword ? t("Hide password") : t("Show password")
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("Business.security_question")}{" "}
                <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.security_question}
                onChange={updateField("security_question")}
                onBlur={() => handleBlur("security_question")}
                className={`w-full bg-white border px-3 py-2 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ${
                  errors.security_question
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                required
              >
                <option value="">{t("Business.security_question")}</option>
                {t("Business.security_options", { returnObjects: true }).map(
                  (question) => (
                    <option key={question} value={question}>
                      {question}
                    </option>
                  )
                )}
              </select>
              {touched.security_question && errors.security_question && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.security_question}
                </p>
              )}
            </div>

            <div className="mb-6">
              <InputField
                id="security_answer"
                label={t("Business.security_answer")}
                value={formData.security_answer}
                onChange={updateField("security_answer")}
                onBlur={() => handleBlur("security_answer")}
                error={touched.security_answer && errors.security_answer}
                required
              />
            </div>

            <StepActions
              step={step}
              setStep={setStep}
              isFinal
              onNext={handleNext}
            />
          </Section>
        )}
      </form>

      <Footer />
    </>
  );
}
