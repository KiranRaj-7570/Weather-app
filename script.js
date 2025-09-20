  const apiKey = "69a019bc53a022d83119b87224a4b04e"; 
    const searchBtn = document.getElementById("searchBtn");
    const weatherDiv = document.getElementById("weatherResult");

    searchBtn.addEventListener("click", () => {
      const city = document.getElementById("cityInput").value;
      getWeather(city);
    });

    async function getWeather(city) {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        const temp = data.main.temp;
        const condition = data.weather[0].description;
        const icon = data.weather[0].icon;
        const humidity = data.main.humidity;
        const wind = data.wind.speed;

        weatherDiv.innerHTML = `
          <h3>${data.name}</h3>
          <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
          <p>🌡 Temperature: ${temp} °C</p>
          <p>☁ Condition: ${condition}</p>
          <p>💧 Humidity: ${humidity}%</p>
          <p>🌬 Wind: ${wind} m/s</p>
        `;
      } catch (error) {
        weatherDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
      }
    }