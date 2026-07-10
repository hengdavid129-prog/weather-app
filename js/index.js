const API_KEY = "1cbca22c119400d70c3ebad2bce03e5d";
const CURRENT_WEATHER = "https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric";
const Reverse_Geocoding = 'http://api.openweathermap.org/geo/1.0/reverse?lat={lat}&lon={lon}&limit=1&appid={API key}';
const HOURLY_WEATHER = 'https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}&units=metric';
const SEARCH_API = 'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric';

window.onload = function() {
    window.navigator.geolocation.getCurrentPosition(position => {
        const {latitude, longitude} = position.coords;

        loadCurrentWeather(latitude, longitude);
        loadHourlyWeather(latitude, longitude);
        loadNearbyWeather(latitude, longitude);
        
    })

    document.getElementById('search-btn').addEventListener("click", (e) => {
        e.preventDefault();
        const cityOurCountry = document.getElementById('search-input').value;
        handleSearch(cityOurCountry);
    });
}

async function handleSearch(cityOrCountry) {
    let url = SEARCH_API.replace("{city name}", cityOrCountry)
        .replace("{API key}", API_KEY);

    const existingError = document.querySelector('.not-found-card');
    if (existingError) {
        existingError.remove();
    }

    const weatherRow = document.querySelectorAll('.main-content .row');
    weatherRow.forEach(row => {
        row.style.display = 'flex';
    });


    try {
        const cityData = await readFromOpenWeatherMap(url);
    
        // console.log(cityData);
    
        const {lat, lon} = cityData.coord;
    
        await loadCurrentWeather(lat, lon);
        await loadHourlyWeather(lat, lon);
        await loadNearbyWeather(lat, lon);
    } catch (error) {
        console.log("Data not found" ,error);

        weatherRow.forEach(row => {
            row.style.display = 'none';
        })

        document.querySelector('.main-content').insertAdjacentHTML('afterbegin',`
            <div class="not-found-card">
                <div class="not-found-text">404 Not Found!</div>
            </div>
        `)
    }
}

async function loadCurrentWeather(latitude, longitude) {

    let weather_url = CURRENT_WEATHER.replace("{API key}", API_KEY);
    weather_url = weather_url.replace("{lat}", latitude);
    weather_url = weather_url.replace("{lon}", longitude);

    let geocoding_url = Reverse_Geocoding.replace("{API key}", API_KEY);
    geocoding_url = geocoding_url.replace("{lat}", latitude);
    geocoding_url = geocoding_url.replace("{lon}", longitude);

    const weather_data = await readFromOpenWeatherMap(weather_url);

    console.log(weather_data.dt);

    const {weather:[{icon, main}], main: {temp, feels_like}, sys:{sunrise, sunset}, dt} = weather_data;

    document.getElementById('search-input').value = weather_data.name;

    document.querySelector('.date').innerText = formatDateTime(dt);
    document.querySelector('.current-weather-icon img').src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    document.querySelector('.icon-description').innerText = main;
    document.querySelector('.temp').innerText = `${Math.ceil(temp)}°C`;
    document.querySelector('.real-feel-temp').innerText = `Feels like ${Math.ceil(feels_like)}°C`;

    const sunriseTime = new Date(sunrise * 1000);
    const sunsetTime = new Date(sunset * 1000);
    const duration = sunset - sunrise
    const durationHour = Math.floor(duration / 3600);
    const durationMinute = Math.floor((duration % 3600) / 60)


    document.querySelector('.sun-rise').innerText = `Sunrise ${sunriseTime.toLocaleTimeString()}`;
    document.querySelector('.sun-set').innerText = `Sunset ${sunsetTime.toLocaleTimeString()}`;
    document.querySelector('.duration').innerText = `Duration ${durationHour}:${durationMinute} hr`;
}

async function loadHourlyWeather(latitude, longitude){

    let weather_url = HOURLY_WEATHER.replace("{API key}", API_KEY);
    weather_url = weather_url.replace("{lat}", latitude);
    weather_url = weather_url.replace("{lon}", longitude);

    const weather_data = await readFromOpenWeatherMap(weather_url);
    // console.log(weather_data);

    const { list } = weather_data;

    let headerTime = [];
    let rowIcon = [];
    let rowForecast = [];
    let rowTemp = [];
    let rowRealFeel = [];
    let rowWind = [];

    for (let i = 0; i <= 5; i++) {
        headerTime.push(formatHour(list[i].dt_txt.split(' ')[1]));
        rowIcon.push(`https://openweathermap.org/img/wn/${list[i].weather[0].icon}@2x.png`);
        rowForecast.push(list[i].weather[0].main);
        rowTemp.push(Math.ceil(list[i].main.temp));
        rowRealFeel.push(Math.ceil(list[i].main.feels_like));
        rowWind.push(Math.round(list[i].wind.speed));
    }

    const weatherTable = document.querySelector('.hourly-weather-table');

    weatherTable.querySelector('thead').innerHTML = `
        <tr>
            <th>TODAY</th>
            <th>${headerTime[0]}</th>
            <th>${headerTime[1]}</th>
            <th>${headerTime[2]}</th>
            <th>${headerTime[3]}</th>
            <th>${headerTime[4]}</th>
            <th>${headerTime[5]}</th>
        </tr>
    `;

    weatherTable.querySelector('tbody').innerHTML = `
        <tr>
            <td></td>
            <td>
                <div class="weather-icon">
                    <img src="${rowIcon[0]}" alt=""/>
                <div>
            </td>
            <td>
                <div class="weather-icon">
                    <img src="${rowIcon[1]}" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="${rowIcon[2]}" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="${rowIcon[3]}" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="${rowIcon[4]}" alt=""/>
                <div>
            </td>
            <td>
                <div class="weather-icon">
                    <img src="${rowIcon[5]}" alt=""/>
                <div>
            </td>
        </tr>
        <tr>
            <td>Forecast</td>
            <td>${rowForecast[0]}</td>
            <td>${rowForecast[1]}</td>
            <td>${rowForecast[2]}</td>
            <td>${rowForecast[3]}</td>
            <td>${rowForecast[4]}</td>
            <td>${rowForecast[5]}</td>
        </tr>
        <tr>
            <td>Temp(&deg;C)</td>
            <td>${rowTemp[0]}&deg;</td>
            <td>${rowTemp[1]}&deg;</td>
            <td>${rowTemp[2]}&deg;</td>
            <td>${rowTemp[3]}&deg;</td>
            <td>${rowTemp[4]}&deg;</td>
            <td>${rowTemp[5]}&deg;</td>
        </tr>
        <tr>
            <td>RealFeel</td>
            <td>${rowRealFeel[0]}&deg;</td>
            <td>${rowRealFeel[1]}&deg;</td>
            <td>${rowRealFeel[2]}&deg;</td>
            <td>${rowRealFeel[3]}&deg;</td>
            <td>${rowRealFeel[4]}&deg;</td>
            <td>${rowRealFeel[5]}&deg;</td>
        </tr>
        <tr>
            <td>Wind (km/h)</td>
            <td>${rowWind[0]} ESE</td>
            <td>${rowWind[1]} ESE</td>
            <td>${rowWind[2]} ESE</td>
            <td>${rowWind[3]} ESE</td>
            <td>${rowWind[4]} ESE</td>
            <td>${rowWind[5]} ESE</td>
        </tr>
    `;
}

async function loadNearbyWeather(latitude, longitude) {

    const {northPoint, southPoint, eastPoint, westPoint} = getNearbyCoordinates(latitude, longitude);

    let north_weather_url = CURRENT_WEATHER.replace("{API key}", API_KEY);
    north_weather_url = north_weather_url.replace("{lat}", northPoint.lat);
    north_weather_url = north_weather_url.replace("{lon}", northPoint.lon);

    let south_weather_url = CURRENT_WEATHER.replace("{API key}", API_KEY);
    south_weather_url = south_weather_url.replace("{lat}", southPoint.lat);
    south_weather_url = south_weather_url.replace("{lon}", southPoint.lon);

    let east_weather_url = CURRENT_WEATHER.replace("{API key}", API_KEY);
    east_weather_url = east_weather_url.replace("{lat}", eastPoint.lat);
    east_weather_url = east_weather_url.replace("{lon}", eastPoint.lon);

    let west_weather_url = CURRENT_WEATHER.replace("{API key}", API_KEY);
    west_weather_url = west_weather_url.replace("{lat}", westPoint.lat);
    west_weather_url = west_weather_url.replace("{lon}", westPoint.lon);

    const north_weather_data = await readFromOpenWeatherMap(north_weather_url);
    const south_weather_data = await readFromOpenWeatherMap(south_weather_url);
    const east_weather_data = await readFromOpenWeatherMap(east_weather_url);
    const west_weather_data = await readFromOpenWeatherMap(west_weather_url);

    // console.log(north_weather_data);

    document.querySelector('.nearby-location').innerHTML = `
        <div class="nearby-location-item">
            <div class="location-name">${north_weather_data.name}</div>
            <div class="location-weather-info">
                <div class="weather-icon"><img src="https://openweathermap.org/img/wn/${north_weather_data.weather[0].icon}@2x.png" /></div>
                <div class="temp" >${Math.ceil(north_weather_data.main.temp)}&deg;C</div>
            </div>
        </div>
        <div class="nearby-location-item">
            <div class="location-name">${south_weather_data.name}</div>
            <div class="location-weather-info">
                <div class="weather-icon"><img src="https://openweathermap.org/img/wn/${south_weather_data.weather[0].icon}@2x.png" /></div>
                <div class="temp" >${Math.ceil(south_weather_data.main.temp)}&deg;C</div>
            </div>
        </div>
        <div class="nearby-location-item">
            <div class="location-name">${east_weather_data.name}</div>
            <div class="location-weather-info">
                <div class="weather-icon"><img src="https://openweathermap.org/img/wn/${east_weather_data.weather[0].icon}@2x.png" /></div>
                <div class="temp" >${Math.ceil(east_weather_data.main.temp)}&deg;C</div>
            </div>
        </div>
        <div class="nearby-location-item">
            <div class="location-name">${west_weather_data.name}</div>
            <div class="location-weather-info">
                <div class="weather-icon"><img src="https://openweathermap.org/img/wn/${west_weather_data.weather[0].icon}@2x.png" /></div>
                <div class="temp" >${Math.ceil(west_weather_data.main.temp)}&deg;C</div>
            </div>
        </div>
    `;
}

async function readFromOpenWeatherMap(url) {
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

function formatDateTime(dt) {
    const date = new Date(dt * 1000);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    
    return `${day}.${month}.${year}`;
}

function formatHour(timestr) {
    let h =  parseInt(timestr.split(':')[0], 10);

    const period = h >= 12 ? 'PM' : 'AM';

    h = h % 12 || 12

    return `${h} ${period}`;
}

/**
 * Adds a specific distance in kilometers to an existing latitude and longitude.
 * @param {number} lat - The starting latitude
 * @param {number} lon - The starting longitude
 * @param {number} distanceKm - The distance to add in kilometers (e.g., 10 or 20)
 * @returns {object} An object containing the new coordinates for North, South, East, and West
 */

function getNearbyCoordinates(lat, lon, distanceKm = 20) {
    // 1 degree of latitude is roughly 111.32 km
    const kmPerDegree = 111.32;

    // Calculate Latitude offset (North/South)
    const latOffset = distanceKm / kmPerDegree;

    // Calculate Longitude offset (East/West)
    // We must convert latitude to radians to use Math.cos()
    const latRadians = lat * (Math.PI / 180);
    const lonOffset = distanceKm / (kmPerDegree * Math.cos(latRadians));

    return {
        northPoint: { lat: lat + latOffset, lon: lon },
        southPoint: { lat: lat - latOffset, lon: lon },
        eastPoint:  { lat: lat, lon: lon + lonOffset },
        westPoint:  { lat: lat, lon: lon - lonOffset }
    };
}