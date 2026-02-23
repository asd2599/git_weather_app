//http://api.openweathermap.org/geo/1.0/direct?q=seoul&limit=1&appid=61b923b09cd4fa5b99f61d8f1ab3b345
//https://api.openweathermap.org/data/2.5/weather?lat=37.56&lon=127.00&appid=61b923b09cd4fa5b99f61d8f1ab3b345&units=metric
//https://api.openweathermap.org/data/2.5/forecast?q=seoul&appid=61b923b09cd4fa5b99f61d8f1ab3b345&units=metric

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;
const GEO_URL = import.meta.env.VITE_GEO_URL;

export const getCurrentWeather = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" not found`);
      } else if (response.status === 401) {
        throw new Error(`Invalid API key`);
      }
      throw new Error("Failed to fetch city coordinates");
    }
    const data = await response.json();

    if (!data.dt) {
      data.dt = Math.floor(Date.now() / 1000);
    }

    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error, Please check your internet connection");
    }
    throw error;
  }
};

export const searchCities = async (query) => {
  try {
    const response = await fetch(
      `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch city coordinates");
    }
    const data = await response.json();
    return data.map((city) => ({
      name: city.name,
      lat: city.lat,
      lon: city.lon,
      country: city.country,
      state: city.state || "",
    }));
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error, Please check your internet connection");
    }
    throw error;
  }
};

//get current weather data by coordinates
export const getCurrentWeatherByCoord = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch city coordinates");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error, Please check your internet connection");
    }
    throw error;
  }
};

export const getWeatherForecast = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`,
    );
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" not found`);
      } else if (response.status === 401) {
        throw new Error(`Invalid API key`);
      }
      throw new Error("Failed to fetch forecast data");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error, Please check your internet connection");
    }
    throw error;
  }
};

export const getWeatherForecastByCoord = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch forecast data");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error, Please check your internet connection");
    }
    throw error;
  }
};
