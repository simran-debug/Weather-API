const myKey = "5a19472a450c5d56d424342254df3597";

let userInput = document.querySelector("#city");
let weatherBtn = document.querySelector("#weatherbtn");
let weatherDisplay = document.querySelector("#display-weather");

weatherBtn.addEventListener("click", (e) => {
    e.preventDefault(); // page ko refresh hone se bachayega
    let userValue = userInput.value;
    if (userValue === "") {     // agar user ne koi value nhi di
        alert("Please enter the city name.");
        return;
    }
    console.log("you have searched for " + userValue);

    // template literals ka use kiya
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${userValue}&appid=${myKey}&units=metric`;   // Hum units=metric isliye likhte hain taaki temperature Celsius mein aaye

    // Ab hum fetch ka use karke request bhejenge
    fetch(url)
        .then((response) => {
            // Pehle check karte hain ki response mil gaya ya nahi
            return response.json();
        })
        .then((data) => {
            if (data.cod === "404") {
                alert("Please enter correct city name.");
                weatherDisplay.style.display = "none"; // Purana data chhupa do
                return;  // Yahi se wapas ho jao, niche ka code mat chalao
            }

            let iconHTML = "";
            let temp = data.main.temp; // yahan se temperature milega
            let weatherIs = data.weather[0].main;    // yaha se weather ki information 

            if (weatherIs == "Clear") {
                document.body.style.backgroundColor = "#FFF9C4";
                weatherDisplay.style.backgroundColor = "#FFF9C4"; // Sweet Yellowish Pastel
                iconHTML = '<i class="fa-solid fa-sun fa-5x" style="color: #FFD600; margin-bottom: 15px;"></i>';
            }
            else if (weatherIs == "Clouds") {
                document.body.style.backgroundColor = "#CFD8DC";
                weatherDisplay.style.backgroundColor = "#CFD8DC"; // Soft Greyish Pastel
                iconHTML = '<i class="fa-solid fa-cloud fa-5x" style="color: #90A4AE; margin-bottom: 15px;"></i>';
            }
            else if (weatherIs == "Rain") {
                document.body.style.backgroundColor = "#BBDEFB";
                weatherDisplay.style.backgroundColor = "#BBDEFB"; // Pastel Blue
                iconHTML = '<i class="fa-solid fa-cloud-showers-heavy fa-5x" style="color: #1976D2; margin-bottom: 15px;"></i>';
            }
            else {
                document.body.style.backgroundColor = "#F0F2F5";
                weatherDisplay.style.backgroundColor = "#F0F2F5"; // Default light color
                iconHTML = '<i class="fa-solid fa-cloud-sun fa-5x"></i>';
            }

            weatherDisplay.style.display = "block";
            weatherDisplay.innerHTML = `${iconHTML}
                             <h3>${data.name}</h3>
                            <h1>${Math.round(temp)}°C</h1>
                            <p>Weather: <b>${weatherIs}</b></p>
                        `;
        });
})