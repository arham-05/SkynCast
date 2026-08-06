import React, { useEffect, useRef, useState } from "react"
import search_icon from "../assets/search.png"
import clear_icon from "../assets/clear.png"
import cloud_icon from "../assets/cloud.png"
import rain_icon from "../assets/rain.png"
import drizzle_icon from "../assets/drizzle.png"
import snow_icon from "../assets/snow.png"
import humidity from "../assets/humidity.png"
import wind from "../assets/wind.png"

const allIcons = {
  "01d": clear_icon,
  "01n": clear_icon,
  "02d": cloud_icon,
  "02n": cloud_icon,
  "03d": cloud_icon,
  "03n": cloud_icon,
  "04d": drizzle_icon,
  "04n": drizzle_icon,
  "09d": rain_icon,
  "09n": rain_icon,
  "10d": rain_icon,
  "10n": rain_icon,
  "13d": snow_icon,
  "13n": snow_icon,
}

function Weather() {
  const inputRef = useRef(null)

  const [weatherData, setWeatherData] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const search = async (city) => {
    if (!city || city.trim() === "") {
      setError("Please enter a city name")
      return
    }
    setLoading(true)
    setError("")
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "City not found")
        setWeatherData(false)
        return
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon
      setWeatherData({
        humidity: data.main.humidity,
        wind: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      })
    } catch (error) {
      setWeatherData(false)
      setError("Something went wrong. Please try again.")
      console.error("Error fetching the data", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    search("Mumbai")
  }, [])

  return (
    <div className="min-h-screen bg-[#162543] flex items-center justify-center p-4 sm:p-6 font-poppins">
      <div className="w-full max-w-sm sm:max-w-md rounded-3xl bg-gradient-to-b from-blue-400 to-purple-300 p-5 sm:p-8 shadow-2xl">
        {/* Heading */}
        <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
          Live Weather Forecast
        </h1>

        {/* Search */}
        <div className="mt-5 sm:mt-6 flex items-center gap-2 sm:gap-3">
          <input
            ref={inputRef}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                search(inputRef.current.value)
              }
            }}
            type="text"
            placeholder="Search City"
            className="flex-1 min-w-0 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 outline-none text-black bg-white text-sm sm:text-base focus:ring-2 focus:ring-white/70 transition-shadow"
          />

          <button
            className="shrink-0 bg-white rounded-full p-2.5 sm:p-3 hover:bg-gray-100 active:scale-95 transition disabled:opacity-60"
            onClick={() => search(inputRef.current.value)}
            disabled={loading}
          >
            {loading ? (
              <span className="block w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <img src={search_icon} alt="search" className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="mt-4 text-center text-sm font-medium text-white bg-red-500/70 rounded-lg py-2 px-3">
            {error}
          </p>
        )}

        {/* Loading skeleton */}
        {loading && !weatherData && (
          <div className="mt-8 flex flex-col items-center gap-4 animate-pulse">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/30" />
            <div className="w-24 h-8 rounded bg-white/30" />
            <div className="w-32 h-5 rounded bg-white/30" />
          </div>
        )}

        {weatherData && (
          <>
            <div className="flex justify-center mt-6 sm:mt-8">
              <img
                src={weatherData.icon}
                alt="weather"
                className="w-24 sm:w-28 md:w-36"
              />
            </div>

            <h2 className="text-center text-white text-4xl sm:text-5xl font-semibold mt-3 sm:mt-4">
              {weatherData.temperature}°C
            </h2>

            <p className="text-center text-white text-xl sm:text-2xl md:text-3xl mt-1 sm:mt-2 truncate px-2">
              {weatherData.location}
            </p>

            <div className="mt-6 sm:mt-8 flex justify-between gap-3">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <img src={humidity} alt="" className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-lg sm:text-xl font-semibold truncate">
                    {weatherData.humidity}%
                  </p>
                  <p className="text-white/90 text-xs sm:text-sm">Humidity</p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <img src={wind} alt="" className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-lg sm:text-xl font-semibold truncate">
                    {weatherData.wind} Km/hr
                  </p>
                  <p className="text-white/90 text-xs sm:text-sm">Wind Speed</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Weather