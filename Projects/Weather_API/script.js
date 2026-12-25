// To make sure DOM is loaded first
document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.querySelector("#city-input");

  const getWeatherBtn = document.querySelector("#get-weather-btn");

  const weatherInfo = document.querySelector("#weather-info");

  const cityName = document.querySelector("#city-name");

  const temper = document.querySelector("#temperature");

  const descrpt = document.querySelector("#description");

  const errorMsg = document.querySelector("#error-message");

  let blankAlert = document.querySelector("h4");

  const API_KEY = "dbf4f3e10722088fd3f0379bb8a85a20";

  // console.table(cityInput, getWeatherBtn,weatherInfo, cityName, temper, descrpt)

  getWeatherBtn.addEventListener("click", async() => {
    let city = cityInput.value.trim();
    if (city === "") {
      blankAlert.style.display = "block";
    } else {
      try {
        const weatherData = await fetchWeatherData(city)
        displayWeatherData(weatherData)
      } catch (error) {
        displayError()
      }
    }
  });

  const fetchWeatherData = async(city) => {
    // gets the data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

    const response = await fetch(url)
    console.log(response);
    console.log(typeof response);

    if(!response.ok){
      throw new error(displayError())
    }
    const data = await response.json()
    return data

  };

  const displayWeatherData = (data) => {
    // display the data
    weatherInfo.classList.remove("hidden");
    console.log(data);
    const{name,main,weather} = data
    cityName.textContent = name
    temper.textContent = `Temperature: ${main.temp}`
    descrpt.textContent = weather[0].description
  };

  const displayError = () => {
    // display Error
    weatherInfo.classList.add("hidden");
    errorMsg.classList.remove("hidden");
  };
});
