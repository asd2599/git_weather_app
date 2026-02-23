import { useEffect, useState } from "react";
import {
  getCurrentWeather,
  getCurrentWeatherByCoord,
  getWeatherForecast,
  getWeatherForecastByCoord,
} from "../utils/weatherAPI";

const useWeather = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [unit, setUnit] = useState("C");

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getWeatherForecast(city),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unknown error occurred",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoord = async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeatherByCoord(lat, lon),
        getWeatherForecastByCoord(lat, lon),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unknown error occurred",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherByCity("seoul");
  }, []);

  return {
    loading,
    error,
    currentWeather,
    forecast,
    unit,
    fetchWeatherByCity,
    fetchWeatherByCoord,
  };
};

export default useWeather;
