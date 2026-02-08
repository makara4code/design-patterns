import { useState } from "react";

export interface TemperatureModel {
  celsius: number;
  unit: "C" | "F";
  history: number[];
}

export function useTemperatureViewModel() {
  const [celsius, setCelsius] = useState(20);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [history, setHistory] = useState<number[]>([20]);

  const fahrenheit = Math.round(celsius * 9 / 5 + 32);
  const displayTemp = unit === "C" ? celsius : fahrenheit;
  const displayUnit = unit === "C" ? "°C" : "°F";
  const isFreezing = celsius <= 0;
  const isHot = celsius >= 35;
  const conversionFormula = unit === "C"
    ? `${celsius}°C = ${fahrenheit}°F`
    : `${fahrenheit}°F = ${celsius}°C`;

  const temperatureLabel = isFreezing
    ? "Freezing!"
    : isHot
    ? "Hot!"
    : celsius < 15
    ? "Cool"
    : "Comfortable";

  const setTemperature = (value: number) => {
    setCelsius(value);
    setHistory(prev => [...prev.slice(-19), value]);
  };

  const toggleUnit = () => {
    setUnit(prev => prev === "C" ? "F" : "C");
  };

  const reset = () => {
    setCelsius(20);
    setUnit("C");
    setHistory([20]);
  };

  // Return the model (raw data) and viewModel (computed/derived)
  return {
    // Raw model data
    model: { celsius, unit, history },
    // ViewModel computed values
    fahrenheit,
    displayTemp,
    displayUnit,
    isFreezing,
    isHot,
    conversionFormula,
    temperatureLabel,
    // Actions
    setTemperature,
    toggleUnit,
    reset,
  };
}
