export const API_KEY = "1cbca22c119400d70c3ebad2bce03e5d";
export const CURRENT_WEATHER = "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric";
export const Reverse_Geocoding = 'http://api.openweathermap.org/geo/1.0/reverse?lat={lat}&lon={lon}&limit=1&appid={API key}';
export const HOURLY_WEATHER = 'https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}&units=metric';
export const SEARCH_API = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric';

export async function readFromOpenWeatherMap(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const weather_data = await response.json();
        return weather_data;
        

    } catch(error) {
        console.log('Fetch operation failed', error.message);
        throw error;
    }
}