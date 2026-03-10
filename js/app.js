const citySelect = document.querySelector("#citySelect")
const container = document.querySelector("#weatherContainer")

const cities = {
santiago:{lat:-33.45,lon:-70.66},
london:{lat:51.50,lon:-0.12},
tokyo:{lat:35.68,lon:139.69},
newyork:{lat:40.71,lon:-74.00}
}

async function getWeather(city){

const coords = cities[city]

const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`

const response = await fetch(url)

const data = await response.json()

showWeather(city,data.current_weather)

}

function showWeather(city,weather){

container.innerHTML=""

const card = document.createElement("div")

card.classList.add("card")

card.innerHTML=`

<h3>${city.toUpperCase()}</h3>
<p>Temperatura: ${weather.temperature}°C</p>
<p>Viento: ${weather.windspeed} km/h</p>
<p>Hora: ${weather.time}</p>

`

container.appendChild(card)

}

citySelect.addEventListener("change",(e)=>{

getWeather(e.target.value)

})

getWeather("santiago")