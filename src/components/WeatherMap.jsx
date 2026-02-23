import { MapPin } from "lucide-react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import { useMemo } from "react";

const mapContainerStyle = {
  width: "100%",
  height: "100%",
  borderRadius: "1.5rem",
  overflow: "hidden",
};

const mapOptions = {
  zoomControl: true,
  mapTypeControl: false,
  scaleControl: false,
  streetViewControl: false,
  fullscreenControl: false,
};

const WeatherMap = ({ weatherData }) => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  const center = useMemo(() => {
    if (!weatherData || !weatherData.coord) return { lat: 0, lng: 0 };
    return {
      lat: weatherData.coord.lat,
      lng: weatherData.coord.lon,
    };
  }, [weatherData]);

  if (loadError) {
    return (
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 flex items-center justify-center h-40">
        <p className="text-red-300">Fail to load map</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 flex items-center justify-center h-40">
        <p className="text-red-300">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-4 border border-white/20 h-[400px] flex flex-col">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <MapPin size={20} className="text-indigo-400" />
          <h3 className="text-white font-semibold text-lg">
            {weatherData.name}, {weatherData.sys.country}
          </h3>
          <span className="text-white/60 text-sm font-medium">
            {weatherData.weather[0].description}
          </span>
        </div>
        <div className="text-white/80 text-sm font-mono bg-black/20 px-3 py-1 rounded-full">
          Lat: {weatherData.coord.lat.toFixed(2)}, Lng:{" "}
          {weatherData.coord.lon.toFixed(2)}
        </div>
      </div>
      <div className="flex-1 rounded-2xl overflow-hidden">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={10}
          options={mapOptions}
        >
          <Marker position={center} />
        </GoogleMap>
      </div>
    </div>
  );
};

export default WeatherMap;
