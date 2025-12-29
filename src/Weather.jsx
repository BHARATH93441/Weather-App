import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [isNight, setIsNight] = useState(false);

  function getWeather() {
    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9dfd905dd877a044d31e68f06c225703`
    ).then((res) => {
      const data = res.data;

      setWeather(data.weather[0].main);
      setDesc(data.weather[0].description);
      setTemp((data.main.temp - 273.15).toFixed(1));

      // 🌙 Day / Night Detection
      const currentTime = data.dt;
      setIsNight(currentTime < data.sys.sunrise || currentTime > data.sys.sunset);
    });
  }

  // 🎨 Dynamic Background
  const getBackground = () => {
    if (isNight)
      return "from-slate-900 via-indigo-900 to-black";

    if (weather === "Rain")
      return "from-gray-700 via-gray-600 to-gray-500";

    if (weather === "Clouds")
      return "from-sky-400 via-sky-300 to-gray-200";

    if (weather === "Clear")
      return "from-blue-400 via-cyan-300 to-yellow-200";

    return "from-sky-400 to-blue-300";
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-3 transition-all duration-700 bg-gradient-to-b ${getBackground()} relative overflow-hidden`}
    >
      {/* ☁️ Clouds (Only if Cloudy) */}
      {weather === "Clouds" && !isNight && (
        <>
          <div className="absolute top-10 left-6 w-40 h-40 bg-white/40 rounded-full blur-3xl"></div>
          <div className="absolute top-24 right-10 w-56 h-56 bg-white/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-1/3 w-64 h-64 bg-white/30 rounded-full blur-3xl"></div>
        </>
      )}

      {/* 🌧️ Rain overlay */}
      {weather === "Rain" && (
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"></div>
      )}

      {/* 🌙 Stars for Night */}
      {isNight && (
        <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.15)_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
      )}

      {/* Weather Card */}
      <div className="relative w-full max-w-sm bg-white/30 backdrop-blur-xl rounded-3xl shadow-xl p-6 text-white">

        <h1 className="text-lg font-semibold">Today Weather</h1>
        <p className="text-sm opacity-80">Live weather update</p>

        {/* Input */}
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Enter city"
            className="flex-1 px-3 py-2 rounded-lg text-black outline-none"
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={getWeather}
            className="bg-blue-600 px-4 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Go
          </button>
        </div>

        {/* Weather Info */}
        {weather && (
          <div className="mt-6 text-center">
            <div className="text-6xl">
              {isNight ? "🌙" : weather === "Rain" ? "🌧️" : weather === "Clouds" ? "☁️" : "☀️"}
            </div>

            <h2 className="text-5xl font-bold mt-2">{temp}°C</h2>
            <p className="text-lg font-medium">{weather}</p>
            <p className="text-sm capitalize opacity-80">{desc}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
