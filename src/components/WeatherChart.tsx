"use client";

import { WeatherData } from "@/lib/api";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";

interface WeatherChartProps {
    data: WeatherData;
    type: "temperature" | "precipitation";
}

export default function WeatherChart({ data, type }: WeatherChartProps) {
    // Transform data
    const chartData = data.time.map((time, index) => {
        // Use numeric timestamp for correct scaling and formatting
        const point: any = { time: new Date(time).getTime() };

        const sourceData = type === "temperature" ? data.temperature_2m : data.precipitation;

        Object.keys(sourceData).forEach((model) => {
            point[model] = sourceData[model][index];
        });
        return point;
    });

    const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#d0ed57"];
    const sourceData = type === "temperature" ? data.temperature_2m : data.precipitation;
    const models = Object.keys(sourceData);
    const title = type === "temperature" ? "Temperature (°C)" : "Precipitation (mm)";

    const formatXAxis = (tick: number) => {
        return new Date(tick).toLocaleDateString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    };

    const formatTooltipLabel = (label: number) => {
        return new Date(label).toLocaleString();
    };

    return (
        <div style={{ width: "100%", height: 350, marginTop: "2rem" }}>
            <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>{title}</h3>
            <ResponsiveContainer>
                {type === "temperature" ? (
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            dataKey="time"
                            type="number"
                            domain={['dataMin', 'dataMax']}
                            tickFormatter={(tick) => new Date(tick).toLocaleDateString("en-US", { month: "short", day: "2-digit" })}
                            tickCount={8}
                        />
                        <YAxis label={{ value: '°C', angle: -90, position: 'insideLeft' }} />
                        <Tooltip labelFormatter={formatTooltipLabel} />
                        <Legend />
                        {models.map((model, index) => (
                            <Line
                                key={model}
                                type="monotone"
                                dataKey={model}
                                stroke={colors[index % colors.length]}
                                strokeWidth={2}
                                dot={false}
                            />
                        ))}
                    </LineChart>
                ) : (
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            dataKey="time"
                            type="number"
                            domain={['dataMin', 'dataMax']}
                            tickFormatter={(tick) => new Date(tick).toLocaleDateString("en-US", { month: "short", day: "2-digit" })}
                            tickCount={8}
                        />
                        <YAxis label={{ value: 'mm', angle: -90, position: 'insideLeft' }} />
                        <Tooltip labelFormatter={formatTooltipLabel} />
                        <Legend />
                        {models.map((model, index) => (
                            <Bar
                                key={model}
                                dataKey={model}
                                fill={colors[index % colors.length]}
                            />
                        ))}
                    </BarChart>
                )}
            </ResponsiveContainer>
        </div>
    );
}
