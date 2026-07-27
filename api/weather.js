export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { lat, lon, unit } = req.query;

  if (!lat || !lon) {
    res.status(400).json({ error: 'lat and lon query parameters are required' });
    return;
  }

  const tempUnit = unit === 'fahrenheit' ? 'fahrenheit' : 'celsius';

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&temperature_unit=${tempUnit}`;
    const r = await fetch(url);
    const data = await r.json();

    if (data.error) {
      res.status(502).json({ error: data.reason || 'Open-Meteo API error' });
      return;
    }

    const temperature = Math.round(data.current.temperature_2m);
    const condition = wmoToCondition(data.current.weather_code);

    res.status(200).json({ temperature, condition });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
}

function wmoToCondition(code) {
  if (code <= 1) return 'clear';
  if (code <= 3) return 'clouds';
  if (code <= 49) return 'mist';
  if (code <= 59) return 'drizzle';
  if (code <= 69) return 'rain';
  if (code <= 79) return 'snow';
  if (code <= 84) return 'drizzle';
  if (code <= 94) return 'snow';
  if (code <= 99) return 'thunderstorm';
  return 'clouds';
}
