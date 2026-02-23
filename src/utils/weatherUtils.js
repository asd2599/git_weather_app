/**
 * weatherUtils.js
 * OpenWeatherMap API 응답 데이터를 UI에 표시하기 위해 가공하는 순수 함수 모음
 */

/**
 * 날씨 상태(weather.main)를 받아 Lucide 아이콘 컴포넌트 이름을 반환합니다.
 * @param {Object} weather - 날씨 객체 ({ main: string })
 * @returns {string} - Lucide 아이콘 이름
 */
export const getWeatherIcon = (weather) => {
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
    case "wind": // 'wind' 소문자 처리 포함
      return "Wind";
    case "tornado":
      return "Tornado";
    case "thunderstorm":
      return "CloudLightning";
    default:
      return "Cloud";
  }
};

/**
 * 섭씨(Celsius) 온도를 받아 단위에 따라 변환하고 반올림한 정수를 반환합니다.
 * @param {number} temp - 섭씨 온도
 * @param {string} unit - 'C' 또는 'F'
 * @returns {number} - 반올림된 온도
 */
export const formatTemperature = (temp, unit = "C") => {
  if (unit === "F") {
    return Math.round((temp * 9) / 5 + 32);
  }
  return Math.round(temp);
};

/**
 * Unix 타임스탬프(초 단위)를 받아 12시간제 시:분 문자열로 반환합니다.
 * @param {number} timestamp - Unix timestamp (초 단위)
 * @returns {string} - "06:30 AM" 형식의 문자열
 */
export const formatTime = (timestamp) => {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

/**
 * Unix 타임스탬프(초 단위)를 받아 요일, 월, 일 문자열로 반환합니다.
 * @param {number} timestamp - Unix timestamp (초 단위)
 * @returns {string} - "Tue, Feb 18" 형식의 문자열
 */
export const formatDate = (timestamp) => {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

/**
 * 풍향 각도(0~360°)를 받아 16방위 나침반 방향 문자열로 반환합니다.
 * @param {number} deg - 풍향 각도
 * @returns {string} - "NE", "SSW" 등의 방위 문자열
 */
export const getWindDirection = (deg) => {
  if (deg === undefined || deg === null) return "";
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  // 360도를 16방위로 나누면 22.5도
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
};
