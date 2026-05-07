const apiKey = "YOUR_API_KEY"; // Replace with real API key
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        // Example Mock Logic (Replace URL with OpenWeather API call)
        document.getElementById('cityName').innerText = city;
        document.getElementById('temp').innerText = "22°C";
        document.getElementById('desc').innerText = "Partly Cloudy";
    }
});
