// MAIN + 2 BACKUP KEYS
const apiKeys = [
  "761fce3563e8287488ef0c4e91b19eea",
  "7f90943f245cd173cd269d3fa4dcd6b6",
  "9fbfd906b932f9e9c4ec17718e50272f"
];

const input = document.getElementById("cityInput");
const resultDiv = document.getElementById("weatherResult");

async function getWeather() {
    const city = input.value.trim();
    if (!city) {
        alert("Please enter a city name 🙂");
        return;
    }

    let data = null;

    // Try each key until one works
    for (let i = 0; i < apiKeys.length; i++) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKeys[i]}`;

        try {
            const res = await fetch(url);
            data = await res.json();

            // 401 = invalid / blocked key
            if (data.cod !== 401 && data.cod !== "401") break;

        } catch (err) {
            console.warn("Key failed, trying next…");
        }
    }

    if (!data || data.cod === "401") {
        resultDiv.innerHTML = "<p>API key problem — check your keys 😢</p>";
        return;
    }

    if (data.cod === "404") {
        resultDiv.innerHTML = "<p>City not found 😕</p>";
        return;
    }

    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    resultDiv.innerHTML = `
        <img src="${iconUrl}">
        <div class="temp">${data.main.temp.toFixed(1)}°C</div>
        <h2>${data.name}</h2>

        <div class="info">
            🌡️ Feels like: ${data.main.feels_like.toFixed(1)}°C<br>
            ⬆️ High: ${data.main.temp_max.toFixed(1)}°C<br>
            ⬇️ Low: ${data.main.temp_min.toFixed(1)}°C<br>
            🌬️ Wind: ${data.wind.speed} km/h
        </div>
    `;

    // keep city in input
    input.value = city;
}

// press Enter to search
input.addEventListener("keypress", e => {
    if (e.key === "Enter") getWeather();
});
