"use client";

import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import WeatherChart from "@/components/WeatherChart";
import { LocationData, WeatherData, getWeatherForecast } from "@/lib/api";

export default function Home() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLocationSelect = async (loc: LocationData) => {
    setLocation(loc);
    setLoading(true);
    const data = await getWeatherForecast(loc.latitude, loc.longitude);
    setWeatherData(data);
    setLoading(false);
  };

  return (
    <main className="container">
      <h1>Weather Benchmark</h1>
      <p style={{ marginBottom: "2rem" }}>Compare weather forecasts from multiple models.</p>

      <SearchInput onLocationSelect={handleLocationSelect} />

      {location && (
        <div style={{ marginTop: "2rem" }}>
          <h2>{location.name}, {location.country}</h2>
          <p>Lat: {location.latitude}, Lon: {location.longitude}</p>
        </div>
      )}

      {loading && <p>Loading forecast...</p>}

      {weatherData && (
        <>
          <WeatherChart data={weatherData} type="temperature" />
          <WeatherChart data={weatherData} type="precipitation" />
        </>
      )}
    </main>
  );
}
