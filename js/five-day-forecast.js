import {readFromOpenWeatherMap, SEARCH_API, API_KEY, HOURLY_WEATHER} from './fetch.js';
import { formatHour ,convertToDay, convertToMonthDay, today} from './helper.js';

let dailyForecast = [];

window.onload = function() {
    window.navigator.geolocation.getCurrentPosition(position => {
        const {latitude, longitude} = position.coords;

        loadFiveDayForecast(latitude, longitude);
    });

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
    
        await loadFiveDayForecast(lat, lon);
        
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

async function loadFiveDayForecast(latitude, longitude) {
    let five_day_forecast_weather_url = HOURLY_WEATHER.replace("{API key}", API_KEY);
    five_day_forecast_weather_url = five_day_forecast_weather_url.replace("{lat}", latitude);
    five_day_forecast_weather_url = five_day_forecast_weather_url.replace("{lon}", longitude);

    const weather_data = await readFromOpenWeatherMap(five_day_forecast_weather_url);

    console.log(weather_data);

    const { list } = weather_data;

    let tonightWeather = [];
    let secondWeather = [];
    let thirdWeather = [];
    let fourthWeather = [];
    let fifthWeather = [];

    // let tonightWeather = list[0];
    // let secondWeather = list[6];
    // let thirdWeather = list[14];
    // let fourthWeather = list[22];
    // let fifthWeather = list[30];

    for (let i = 0; i <= 5; i++) {
        tonightWeather.push(list[i]);
    }

    for (let i = 6; i <= 13; i++) {
        secondWeather.push(list[i]);
    }

    for (let i = 14; i <= 21; i++) {
        thirdWeather.push(list[i]);
    }

    for (let i = 22; i <= 29; i++) {
        fourthWeather.push(list[i]);
    }

    for (let i = 30; i <= 36; i++) {
        fifthWeather.push(list[i]);
    }
    
    console.log(tonightWeather);

    let dayCarName;
    if (today() === convertToDay(tonightWeather[0].dt_txt.split(' ')[0])) {
        dayCarName = 'TONIGHT';
    }

    dailyForecast = [tonightWeather, secondWeather, thirdWeather, fourthWeather, fifthWeather]

    document.querySelector('.weather-card').innerHTML = `
            <div class="fiveday-card">
                <div class="fiveday-item" onClick="handleCardClick(0)">
                    <div class="weather-day">
                        ${dayCarName}
                    </div>
                    <div class="weather-date">
                        ${convertToMonthDay(tonightWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${tonightWeather[0].weather[0].icon}@2x.png" />
                    </div>
                    <div class="weather-temp">
                        ${Math.ceil(tonightWeather[0].main.temp)}&deg;C
                    </div>
                    <div class="weather-description">
                        ${tonightWeather[0].weather[0].description}
                    </div>
                </div>
                <div class="fiveday-item" onClick="handleCardClick(1)">
                    <div class="weather-day">
                        ${convertToDay(secondWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-date">
                        ${convertToMonthDay(secondWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${secondWeather[0].weather[0].icon}@2x.png" />
                    </div>
                    <div class="weather-temp">
                        ${Math.ceil(secondWeather[0].main.temp)}&deg;C
                    </div>
                    <div class="weather-description">
                        ${secondWeather[0].weather[0].description}
                    </div>
                </div>
                <div class="fiveday-item" onClick="handleCardClick(2)">
                    <div class="weather-day">
                        ${convertToDay(thirdWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-date">
                        ${convertToMonthDay(thirdWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${thirdWeather[0].weather[0].icon}@2x.png" />
                    </div>
                    <div class="weather-temp">
                        ${Math.ceil(thirdWeather[0].main.temp)}&deg;C
                    </div>
                    <div class="weather-description">
                        ${thirdWeather[0].weather[0].description}
                    </div>
                </div>
                <div class="fiveday-item" onClick="handleCardClick(3)">
                    <div class="weather-day">
                        ${convertToDay(fourthWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-date">
                        ${convertToMonthDay(fourthWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${fourthWeather[0].weather[0].icon}@2x.png" />
                    </div>
                    <div class="weather-temp">
                        ${Math.ceil(fourthWeather[0].main.temp)}&deg;C
                    </div>
                    <div class="weather-description">
                        ${fourthWeather[0].weather[0].description}
                    </div>
                </div>
                <div class="fiveday-item" onClick="handleCardClick(4)">
                    <div class="weather-day">
                        ${convertToDay(fifthWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-date">
                        ${convertToMonthDay(fifthWeather[0].dt_txt.split(' ')[0])}
                    </div>
                    <div class="weather-icon">
                        <img src="https://openweathermap.org/img/wn/${fifthWeather[0].weather[0].icon}@2x.png" />
                    </div>
                    <div class="weather-temp">
                        ${Math.ceil(fifthWeather[0].main.temp)}&deg;C
                    </div>
                    <div class="weather-description">
                        ${fifthWeather[0].weather[0].description}
                    </div>
                </div>
            </div>
    `;

    handleCardClick(0);
}

window.handleCardClick = function(index) {
    const selectedDay = dailyForecast[index];
    const weatherTable = document.querySelector('.hourly-weather-table');

    weatherTable.querySelector('thead').innerHTML = `
        <tr>
            <th>${convertToDay(selectedDay[0].dt_txt.split(' ')[0])}</th>
            <th>${formatHour(selectedDay[0].dt_txt.split(' ')[1])}</th>
            <th>${formatHour(selectedDay[1].dt_txt.split(' ')[1])}</th>
            <th>${formatHour(selectedDay[2].dt_txt.split(' ')[1])}</th>
            <th>${formatHour(selectedDay[3].dt_txt.split(' ')[1])}</th>
            <th>${formatHour(selectedDay[4].dt_txt.split(' ')[1])}</th>
            <th>${formatHour(selectedDay[5].dt_txt.split(' ')[1])}</th>
        </tr>
    `;

    weatherTable.querySelector('tbody').innerHTML = `
        <tr>
            <td></td>
            <td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[0].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td>
            <td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[1].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[2].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[3].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td><td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[4].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td>
            <td>
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${selectedDay[5].weather[0].icon}@2x.png" alt=""/>
                <div>
            </td>
        </tr>
        <tr>
            <td>Forecast</td>
            <td>${selectedDay[0].weather[0].main}</td>
            <td>${selectedDay[1].weather[0].main}</td>
            <td>${selectedDay[2].weather[0].main}</td>
            <td>${selectedDay[3].weather[0].main}</td>
            <td>${selectedDay[4].weather[0].main}</td>
            <td>${selectedDay[5].weather[0].main}</td>
            
        </tr>
        <tr>
            <td>Temp(&deg;C)</td>
            <td>${Math.ceil(selectedDay[0].main.temp)}&deg;</td>
            <td>${Math.ceil(selectedDay[1].main.temp)}&deg;</td>
            <td>${Math.ceil(selectedDay[2].main.temp)}&deg;</td>
            <td>${Math.ceil(selectedDay[3].main.temp)}&deg;</td>
            <td>${Math.ceil(selectedDay[4].main.temp)}&deg;</td>
            <td>${Math.ceil(selectedDay[5].main.temp)}&deg;</td>
        </tr>
        <tr>
            <td>RealFeel</td>
            <td>${Math.ceil(selectedDay[0].main.feels_like)}&deg;</td>
            <td>${Math.ceil(selectedDay[1].main.feels_like)}&deg;</td>
            <td>${Math.ceil(selectedDay[2].main.feels_like)}&deg;</td>
            <td>${Math.ceil(selectedDay[3].main.feels_like)}&deg;</td>
            <td>${Math.ceil(selectedDay[4].main.feels_like)}&deg;</td>
            <td>${Math.ceil(selectedDay[5].main.feels_like)}&deg;</td>  
        </tr>
        <tr>
            <td>Wind (km/h)</td>
            <td>${Math.round(selectedDay[0].wind.speed)} ESE</td>
            <td>${Math.round(selectedDay[1].wind.speed)} ESE</td>
            <td>${Math.round(selectedDay[2].wind.speed)} ESE</td>
            <td>${Math.round(selectedDay[3].wind.speed)} ESE</td>
            <td>${Math.round(selectedDay[4].wind.speed)} ESE</td>
            <td>${Math.round(selectedDay[5].wind.speed)} ESE</td>
        </tr>
    `;
}
