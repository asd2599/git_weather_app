import { MapPin, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { searchCities } from "../utils/weatherAPI";

const SearchBar = ({ onSearch, onSearchByCoord, loading }) => {
  const [city, setCity] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const searchRef = useRef(null);

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (city.length > 2) {
        setSearchLoading(true);
        try {
          const data = await searchCities(city);
          setSuggestions(data);
          setShowSuggestions(true);
          //console.log(data);
        } catch (error) {
          console.error("Error fetching suggestions:", error);
        } finally {
          setSearchLoading(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);
    return () => clearTimeout(searchTimeout);
  }, [city]);

  const handleClear = () => {
    setCity("");
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (city) => {
    const cityName = city.name ? `${city.name}, ${city.state}` : city.name;
    onSearch(cityName);
    setCity("");
    setShowSuggestions(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLocationClick = (e) => {
    e.preventDefault();
    if (!navigator.geolocation) {
      alert("브라우저가 위치 정보를 지원하지 않아.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onSearchByCoord(latitude, longitude);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("위치 정보를 가져오는 데 실패했어. 권한 설정을 확인해봐!");
      },
    );
  };

  return (
    <div className="relative w-full max-w-2xl" ref={searchRef}>
      <form action="" className="relative">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-50 w-5 h-5 group-focus-within:text-white transition-all z-50" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city or zip code..."
            className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300 ease-in-out"
          />
          {city && (
            <button
              type="submit"
              className="absolute right-15 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 ease-in-out"
              onClick={handleClear}
            >
              <X />
            </button>
          )}
          <button
            type="button"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 rounded-full text-white transition-all duration-300 ease-in-out"
            onClick={handleLocationClick}
          >
            <MapPin />
          </button>
        </div>
      </form>
      {showSuggestions && (suggestions.length > 0 || searchLoading) && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-white/10 backdrop-blur-xl border-white/20 rounded-2xl shadow-2x1 overflow-hidden z-50">
          {searchLoading ? (
            <div className="p-6 text-center text-white/70">
              <div className="animate-spin rounded-full h-6 w-6 border-2 border-white/30 border-t-white mx-auto"></div>
              <p className="mt-2">Loading weather data...</p>
            </div>
          ) : (
            suggestions.map((city, index) => (
              <button
                className="w-full px-6 py-4 text-left hover:bg-white/10 transition-all duration-200 flex items-center justify-between group border-b border-white/10 last:border-none"
                key={index}
                onClick={() => handleSuggestionClick(city)}
              >
                <div>
                  <div className="font-medium text-white group-hover:text-white/90">
                    {city.name}{" "}
                    {city.state && (
                      <span className="text-white/70">{city.state}</span>
                    )}
                  </div>
                  <div className="text-sm text-white/60">{city.country}</div>
                </div>
                <Search className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-all" />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
