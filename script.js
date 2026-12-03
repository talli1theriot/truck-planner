const citySelect = document.getElementById("city");
const dayBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
    const url= `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`
    console.log("Asking for:", url);


    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    results.textContent = "";

    for(let i = 0; i <data.daily.time.length; i++) {
        const row = document.createElement("li");
        row.className = "list.group.item";
        row.textContent =`Data: ${data.daily.time[i]} High Temp: ${data.daily.temperature_2m_max[i]}\u00B0F Precipitation: ${data.daily.percipitation_proability_max[i]}% chance of rain`;
        results.appendChild(row);
    }
}

forecastBtn.addEventListener("click", getForecast)