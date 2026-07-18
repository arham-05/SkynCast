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
        "01n": cloud_icon,
        "03d": cloud_icon,
        "03n": cloud_icon,
        "04d": drizzle_icon,
        "04n": drizzle_icon,
        "09d": rain_icon,
        "09n": rain_icon,
        "010d": rain_icon,
        "010n": rain_icon,
        "013d": snow_icon,
        "013n": snow_icon,
      }


function Weather() {
  const inputRef = useRef("")

  const [weatherData, setWeatherData] = useState(false)

  const search = async (city) => {
    if (city === "") {
      alert("Please Enter City Name")
      return
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

    
      const response = await fetch(url)
      const data = await response.json()
      const icon = allIcons[data.weather[0].icon] || clear_icon // clear means icon ki value hai
      if (!response.ok) {
        alert(data.message)
        return
      }
      console.log(data)
      setWeatherData({
        humidity: data.main.humidity,
        wind: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      })
    } catch (error) {
      setWeatherData(false)
      console.error("Error is Fetch the data")
    }
  }
  // console.log(weatherData.humidity)

  useEffect(() => {
    search("Mumbai")
  }, [])

  return (
    <div className="min-h-screen bg-[#162543] flex items-center justify-center p-4 font-poppins">
      <div className="w-full max-w-md rounded-3xl bg-gradient-to-b from-blue-400 to-purple-300 p-6 shadow-2xl">
        {/* Heading */}
        <h1 className="text-center text-3xl sm:text-4xl font-bold text-white">
          Check Our City Weather
        </h1>

        {/* Search */}
        <div className="mt-6 flex items-center gap-3">
          <input
            ref={inputRef}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                search(inputRef.current.value)
              }
            }}
            type="text"
            placeholder="Search City"
            className="flex-1 rounded-full px-5 py-3 outline-none text-black bg-white"
          />

          <button
            className="bg-white rounded-full p-3"
            onClick={() => search(inputRef.current.value)}
          >
            <img src={search_icon} alt="search" className="w-5 h-5" />
          </button>
        </div>

        {weatherData ? (
          <>
            <div className="flex justify-center mt-8">
              <img
                src={weatherData.icon}
                alt="weather"
                className="w-28 sm:w-36"
              />
            </div>

            <h2 className="text-center text-white text-5xl font-semibold mt-4">
              {weatherData.temperature}°C
            </h2>

            <p className="text-center text-white text-3xl mt-2">
              {weatherData.location}
            </p>

            <div className="mt-8 flex justify-between">
              <div className="flex items-center gap-3">
                <img src={humidity} alt="" className="w-10 h-10" />
                <div>
                  <p className="text-white text-xl font-semibold">
                    {weatherData.humidity}%
                  </p>
                  <p className="text-white text-sm">Humidity</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img src={wind} alt="" className="w-10 h-10" />
                <div>
                  <p className="text-white text-xl font-semibold">
                    {weatherData.wind}Km/hr
                  </p>
                  <p className="text-white text-sm">Wind Speed</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  )
}

export default Weather
