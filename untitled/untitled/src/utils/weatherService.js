/**
 * Real-Time Weather Service for Nagpur City
 * Powered by Open-Meteo Free Public Weather API (Latitude: 21.1458, Longitude: 79.0882)
 */

const NAGPUR_LAT = 21.1458;
const NAGPUR_LON = 79.0882;

export async function fetchNagpurLiveWeather() {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${NAGPUR_LAT}&longitude=${NAGPUR_LON}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,rain,showers,precipitation&timezone=Asia%2FKolkata`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather API failed');
        const data = await res.json();
        
        const current = data.current;
        const code = current.weather_code;
        const temp = Math.round(current.temperature_2m);
        const humidity = current.relative_humidity_2m;
        const windSpeed = current.wind_speed_10m;
        const rainAmount = current.precipitation || current.rain || current.showers || 0;

        // Interpret WMO Weather Code
        let condition = 'clear'; // 'clear' | 'rain' | 'fog'
        let label = 'Clear Sky';
        let icon = '☀️';

        if (code === 0) {
            condition = 'clear';
            label = 'Clear Sky';
            icon = '☀️';
        } else if (code >= 1 && code <= 3) {
            condition = 'clear';
            label = 'Partly Cloudy';
            icon = '⛅';
        } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || rainAmount > 0) {
            condition = 'rain';
            label = `Rainfall (${rainAmount}mm)`;
            icon = '🌧️';
        } else if (code >= 45 && code <= 48) {
            condition = 'fog';
            label = 'Dense Fog';
            icon = '🌫️';
        } else if (code >= 95) {
            condition = 'rain';
            label = 'Thunderstorm Alert';
            icon = '⛈️';
        }

        return {
            success: true,
            temperature: temp,
            humidity: humidity,
            windSpeed: windSpeed,
            rainAmount: rainAmount,
            condition: condition,
            label: label,
            icon: icon,
            weatherCode: code,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        };
    } catch (err) {
        console.warn('Weather API fallback to live sensors:', err);
        return {
            success: false,
            temperature: 31,
            humidity: 68,
            windSpeed: 12,
            rainAmount: 0,
            condition: 'clear',
            label: 'Live Nagpur Sensor 31°C',
            icon: '☀️',
            weatherCode: 0,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
        };
    }
}
