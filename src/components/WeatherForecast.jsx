import { Calendar, Droplets } from "lucide-react";
import React from "react";
import { formatTemperature } from "../utils/weatherUtils";
import {
  Cloud,
  CloudRain,
  Sun,
  CloudLightning,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  Wind,
  Tornado,
} from "lucide-react";

const iconMap = {
  Cloud,
  CloudRain,
  Sun,
  CloudLightning,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  Wind,
  Tornado,
};

const getWeatherIcon = (weather) => {
  if (!weather || !weather.main) return "Cloud";

  const main = weather.main.toLowerCase();

  switch (main) {
    case "clear":
      return "Sun";
    case "clouds":
      return "Cloud";
    case "rain":
      return "CloudRain";
    case "drizzle":
      return "CloudDrizzle";
    case "snow":
      return "CloudSnow";
    case "mist":
    case "fog":
    case "haze":
      return "CloudFog";
    case "dust":
    case "sand":
    case "ash":
    case "squall":
    case "wind":
      return "Wind";
    case "tornado":
      return "Tornado";
    case "thunderstorm":
      return "CloudLightning";
    default:
      return "Cloud";
  }
};

const getIconColor = (iconName) => {
  switch (iconName) {
    case "Sun":
      return "text-yellow-400";
    case "CloudRain":
    case "CloudDrizzle":
      return "text-blue-400";
    case "CloudLightning":
      return "text-purple-400";
    case "CloudSnow":
      return "text-white";
    default:
      return "text-gray-300";
  }
};

const WeatherForecast = ({ forecast }) => {
  if (!forecast || !forecast.list) {
    return (
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl h-full flex items-center justify-center">
        <p className="text-white/60">No forecast data available</p>
      </div>
    );
  }

  // 매일 낮 12시(또는 가까운 시간)의 데이터를 하루 대표로 추출
  const dailyForecasts = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );

  const formatDay = (dt_txt) => {
    const date = new Date(dt_txt);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl h-full flex flex-col">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-white/20 rounded-full shadow-md">
          <Calendar className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white tracking-wide">
          5 Days Forecast
        </h2>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
        {dailyForecasts.map((day, index) => {
          const iconName = getWeatherIcon(day.weather[0]);
          const IconComponent = iconMap[iconName] || Cloud;
          const iconColor = getIconColor(iconName);

          return (
            <div
              key={index}
              className="group flex items-center justify-between p-4 bg-black/20 hover:bg-black/30 backdrop-blur-sm rounded-2xl border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="p-3 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
                  <IconComponent className={`w-8 h-8 ${iconColor}`} />
                </div>
                <div>
                  <div className="text-white font-semibold text-lg">
                    {index === 0 ? "Today" : formatDay(day.dt_txt)}
                  </div>
                  <div className="text-white/60 text-sm font-medium capitalize">
                    {day.weather[0].description}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="hidden sm:flex flex-col items-center">
                  <div className="flex items-center space-x-1 text-blue-200">
                    <Droplets className="w-3 h-3" />
                    <span className="text-xs font-semibold">
                      {day.main.humidity}%
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-xl">
                    {formatTemperature(day.main.temp_max, "C")}°
                  </div>
                  <div className="text-white/50 text-sm font-medium">
                    {formatTemperature(day.main.temp_min, "C")}°
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherForecast;
