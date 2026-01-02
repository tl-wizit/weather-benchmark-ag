"use client";

import { useState, useEffect } from "react";
import { searchLocation, LocationData } from "@/lib/api";
import { Search } from "lucide-react";

interface SearchInputProps {
    onLocationSelect: (location: LocationData) => void;
}

export default function SearchInput({ onLocationSelect }: SearchInputProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<LocationData[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.length >= 3) {
                setLoading(true);
                const data = await searchLocation(query);
                setResults(data);
                setLoading(false);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    return (
        <div style={{ position: "relative", maxWidth: "400px" }}>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc", borderRadius: "4px", padding: "8px" }}>
                <Search size={20} style={{ marginRight: "8px", opacity: 0.5 }} />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search city..."
                    style={{ border: "none", outline: "none", flex: 1, fontSize: "16px" }}
                />
                {loading && <span style={{ fontSize: "12px", color: "#666" }}>...</span>}
            </div>

            {results.length > 0 && (
                <ul style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    background: "var(--background)",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    marginTop: "4px",
                    listStyle: "none",
                    padding: 0,
                    zIndex: 10,
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                }}>
                    {results.map((loc) => (
                        <li
                            key={loc.id}
                            onClick={() => {
                                onLocationSelect(loc);
                                setQuery(loc.name);
                                setResults([]);
                            }}
                            style={{
                                padding: "8px 12px",
                                cursor: "pointer",
                                borderBottom: "1px solid #eee"
                            }}
                        >
                            {loc.name}, {loc.admin1 ? `${loc.admin1}, ` : ""}{loc.country}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
