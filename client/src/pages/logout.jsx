export default function LogoutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: "url('/images/ski-logout-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-3xl w-full mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-10 md:p-16 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-3xl">👋</span>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-gray-800 mb-4">Goodbye for now!</h1>
        <p className="text-gray-600 text-base md:text-lg mb-8">
          You've successfully signed out of this device. Sign back in to get access to all of your photos, travel plans, and everything else you’ve saved on your account.
        </p>

        <a
          href="/login"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-3 rounded-full transition"
        >
          Back to Login
        </a>
      </div>
    </div>
  );
}