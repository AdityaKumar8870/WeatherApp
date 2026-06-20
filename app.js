// Step 1: elements select karo
let input = document.querySelector("input");
let button = document.querySelector("button");
let result = document.getElementById("result");

// Step 2: button click
button.addEventListener("click", async function () {

    // ✅ input clean + lowercase
    let city = input.value.trim().toLowerCase().replace(/\s+/g, " ");

    // ✅ empty check
    if (city === "") {
        result.innerText = "⚠️ Please enter a city";
        return;
    }

    // API key
    let apiKey = "2605b3c274644df56ba13285fc8f3b6b";

    // URL
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try {
        // fetch data
        let response = await fetch(url);
        let data = await response.json();

        console.log(data);

        // ✅ API error handle
        if (data.cod !== 200) {
            result.innerText = "❌ City not found";
            return;
        }

        // temperature (Kelvin → Celsius)
        let temp = (data.main.temp - 273.15).toFixed(2);

        // weather condition
        let weather = data.weather[0].main;

        // ✅ display city nicely
        let displayCity = city.charAt(0).toUpperCase() + city.slice(1);

        // show result
        result.innerText = `📍 ${displayCity}\n🌡️ ${temp}°C | ${weather}`;

    } catch (error) {
        result.innerText = "⚠️ Something went wrong";
    }

});