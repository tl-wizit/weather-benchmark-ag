export interface LocationData {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    admin1?: string;
}

export async function searchLocation(query: string): Promise<LocationData[]> {
    if (!query || query.length < 3) return [];

    try {
        const res = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
        );
        const data = await res.json();
        return data.results || [];
    } catch (error) {
        console.error("Failed to fetch location:", error);
        return [];
    }
}

export interface WeatherData {
    time: string[];
    temperature_2m: {
        [model: string]: number[];
    };
    precipitation: {
        [model: string]: number[];
    };
}

export async function getWeatherForecast(lat: number, lon: number): Promise<WeatherData | null> {
    try {
        const models = [
            "gfs_seamless",
            "icon_seamless",
            "ecmwf_ifs04",
            "meteofrance_arpege_world",
            "gem_seamless"
        ];

        const params = new URLSearchParams({
            latitude: lat.toString(),
            longitude: lon.toString(),
            hourly: "temperature_2m,precipitation",
            models: models.join(","),
        });

        const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
        const data = await res.json();

        if (data.error) {
            console.error("Open-Meteo API Error:", data);
            return null;
        }

        const result: WeatherData = {
            time: data.hourly.time || [],
            temperature_2m: {},
            precipitation: {},
        };

        models.forEach(model => {
            // Temperature
            const tempKey = `temperature_2m_${model}`;
            if (data.hourly[tempKey]) {
                result.temperature_2m[model] = data.hourly[tempKey];
            } else if (data.hourly["temperature_2m"] && models.length === 1) {
                result.temperature_2m[model] = data.hourly["temperature_2m"];
            }

            // Precipitation
            const precipKey = `precipitation_${model}`;
            if (data.hourly[precipKey]) {
                result.precipitation[model] = data.hourly[precipKey];
            } else if (data.hourly["precipitation"] && models.length === 1) {
                result.precipitation[model] = data.hourly["precipitation"];
            }
        });

        return result;

    } catch (error) {
        console.error("Failed to fetch weather:", error);
        return null;
    }
}
