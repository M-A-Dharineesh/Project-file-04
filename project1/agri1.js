// --- Crop data ---
const cropSeasons = {
  rice: "June to September (Monsoon season)",
  wheat: "November to February (Cool, less rain)",
  maize: "March to May (Before heavy rains)",
  tomato: "September to December / February to April"
};

const cropSelect = document.getElementById('crop-select');
const cropInfo = document.getElementById('crop-info');

cropSelect.addEventListener('change', function() {
  const crop = cropSelect.value;
  if (crop && cropSeasons[crop]) {
    cropInfo.innerHTML = "<p>Best time to cultivate <strong>" + crop + "</strong> is: <em>" + cropSeasons[crop] + "</em>.</p>";
  } else {
    cropInfo.innerHTML = "";
  }
});

// --- Weather fetching ---
const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your actual API key

const cityInput = document.getElementById('city-input');
const btn = document.getElementById('get-weather-btn');
const weatherInfoDiv = document.getElementById('weather-info');
const errorDiv = document.getElementById('weather-error');

btn.addEventListener('click', function() {
  const city = cityInput.value.trim();
  if (!city) {
    errorDiv.textContent = "Please enter a city name.";
    weatherInfoDiv.style.display = 'none';
    return;
  }
  errorDiv.textContent = "";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById('city-name').textContent = data.name;
      document.getElementById('temp').textContent = data.main.temp.toFixed(1);
      document.getElementById('weather-desc').textContent = data.weather[0].description;
      document.getElementById('humidity').textContent = data.main.humidity;
      weatherInfoDiv.style.display = 'block';
    })
    .catch(err => {
      errorDiv.textContent = "Error: " + err.message;
      weatherInfoDiv.style.display = 'none';
    });
});
