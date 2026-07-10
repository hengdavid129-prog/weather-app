/**
 * Adds a specific distance in kilometers to an existing latitude and longitude.
 * @param {number} lat - The starting latitude
 * @param {number} lon - The starting longitude
 * @param {number} distanceKm - The distance to add in kilometers (e.g., 10 or 20)
 * @returns {object} An object containing the new coordinates for North, South, East, and West
 */

export function getNearbyCoordinates(lat, lon, distanceKm = 20) {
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

export function formatDateTime(dt) {
    const date = new Date(dt * 1000);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    
    return `${day}.${month}.${year}`;
}

export function formatHour(timestr) {
    let h =  parseInt(timestr.split(':')[0], 10);

    const period = h >= 12 ? 'PM' : 'AM';

    h = h % 12 || 12

    return `${h} ${period}`;
}

export function convertToDay (dateString) {
    const [year, month, day] = dateString.split('-');
    const date = new Date(year, month -1, day)

    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const dayName = daysOfWeek[date.getDay()];

    return `${dayName}`;
}

export function convertToMonthDay(dateString) {

    const parts = dateString.split('-');

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const mmm = months[parseInt(parts[1], 10) - 1];
    const dd = parts[2]; // "10"

    const result = `${mmm} ${dd}`;
    
    return result;
}

export function today() {
    const today = new Date();
    const todayName = today.toLocaleDateString('en-US', {weekday: 'long'});
    
    return `${todayName}`;
}