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

  getWeatherBtn.addEventListener("click", () => {
    let city = cityInput.value.trim();
    if (city === "") {
      blankAlert.style.display = "block";
    } else {

       
    }
  });

  const fetchWeatherData = () => {
    // gets the data
  };

  const displayWeatherData = () => {
    // display the data
  };

  const displayError = () => {
    // display Error
    weatherInfo.classList.add("hidden");
    errorMsg.classList.remove("hidden");
  };
});
