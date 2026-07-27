class WeatherForecastClient {
  constructor(location) {
    this.lat = location.lat;
    this.lon = location.lon;
  }

  async getWeather() {
    const unit = CONFIG.temperature.scale === "F" ? "fahrenheit" : "celsius";
    const url = `/api/weather?lat=${this.lat}&lon=${this.lon}&unit=${unit}`;
    return await fetch(url)
      .then((res) => res.json())
      .then((data) => ({
        temperature: data.temperature,
        condition: data.condition,
      }))
      .catch((err) => console.warn("Weather API returned an error:", err));
  }
}
