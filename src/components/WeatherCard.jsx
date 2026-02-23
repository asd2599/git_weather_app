import React from "react";
import {
  Cloud,
  MapPin,
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Sunrise,
  Sunset,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import {
  getWeatherIcon,
  formatTemperature,
  formatTime,
  formatDate,
  getWindDirection,
} from "../utils/weatherUtils";

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, humidity, pressure, feels_like },
    weather,
    wind: { speed, deg },
    dt,
    visibility,
  } = weatherData;

  const weatherMain = weather[0]?.main;
  const description = weather[0]?.description;
  const iconName = getWeatherIcon({ main: weatherMain });
  const WeatherIcon = LucideIcons[iconName] || Cloud;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden relative group hover:bg-white/15 transition-all duration-500 h-full flex flex-col justify-between">
      {/* Background Gradient Blob */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-500/30 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>

      {/* Header Section */}
      <div className="relative flex items-center justify-between mb-8 z-10">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-white/20 rounded-full shadow-lg backdrop-blur-sm">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-2xl tracking-wide drop-shadow-md">
              {name}
            </h2>
            <p className="text-blue-100 font-medium text-sm">{country}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-white font-semibold text-lg drop-shadow-sm">
            {formatDate(dt)}
          </div>
          <div className="text-blue-100 text-sm font-medium">
            {formatTime(dt)}
          </div>
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="relative flex flex-col md:flex-row items-center justify-between mb-10 z-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-linear-to-br from-white via-white to-white/60 drop-shadow-2xl tracking-tighter mb-2">
            {formatTemperature(temp)}°
          </div>
          <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
            <WeatherIcon className="w-5 h-5 text-white" />
            <span className="text-white font-medium text-lg capitalize">
              {description}
            </span>
          </div>
        </div>

        {/* Large Animated Icon */}
        <div className="mt-6 md:mt-0 transform transition-transform duration-500 hover:scale-110 drop-shadow-[0_10px_30px_rgba(255,255,255,0.2)]">
          <WeatherIcon
            className="w-32 h-32 md:w-40 md:h-40 text-white/80 filter drop-shadow-lg"
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            icon: Wind,
            label: "Wind",
            value: `${speed} m/s ${getWindDirection(deg)}`,
            color: "text-gray-200",
          },
          {
            icon: Droplets,
            label: "Humidity",
            value: `${humidity}%`,
            color: "text-blue-200",
          },
          {
            icon: Eye,
            label: "Visibility",
            value: `${(visibility / 1000).toFixed(1)} km`,
            color: "text-green-200",
          },
          {
            icon: Thermometer,
            label: "Feels Like",
            value: `${formatTemperature(feels_like)}°`,
            color: "text-orange-200",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-black/20 hover:bg-black/30 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center border border-white/5 transition-colors duration-300 group/item"
          >
            <item.icon
              className={`w-6 h-6 ${item.color} mb-2 group-hover/item:text-white transition-colors`}
            />
            <span className="text-blue-100/70 text-xs font-medium mb-1 uppercase tracking-wider">
              {item.label}
            </span>
            <span className="text-white font-bold text-lg text-center">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Sunrise and Sunset */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-linear-to-r from-orange-500/20 to-yellow-500/20 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center border border-white/5 transition-colors duration-300 group/item">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-orange-500 rounded-full">
              <Sunrise className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-medium text-lg">Sunrise</span>
          </div>
          <span className="text-white font-bold text-lg">
            {formatTime(sunrise)}
          </span>
        </div>
        <div className="bg-linear-to-r from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center border border-white/5 transition-colors duration-300 group/item">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-purple-500 rounded-full">
              <Sunset className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-medium text-lg">Sunset</span>
          </div>
          <span className="text-white font-bold text-lg">
            {formatTime(sunset)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
