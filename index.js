const form = document.getElementById('form');
const nameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    validateForm();
});

function validateForm() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let isValid = true;

    // Validate Name
    if (name === "") {
        setError(nameInput, "Username is required");
        isValid = false;
    } else {
        setSuccess(nameInput);
    }

    // Validate Email
    if (email === "") {
        setError(emailInput, "Email is required");
        isValid = false;
    } else if (!isValidEmail(email)) {
        setError(emailInput, "Enter a valid email");
        isValid = false;
    } else {
        setSuccess(emailInput);
    }

    // Validate Message
    if (message === "") {
        setError(messageInput, "Message is required");
        isValid = false;
    } else {
        setSuccess(messageInput);
    }

    if (isValid) {
        document.getElementById('lastmessage').innerText = "Message submitted successfully! 🎉";
        console.log("Form submitted successfully!", { name, email, message });
        form.reset();
        setTimeout(() => {
            document.getElementById('lastmessage').innerText = "";
        }, 5000);
    }
}

function setError(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('small');
    small.innerText = message;
    formControl.className = "form-control error";
}

function setSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = "form-control success";
    const small = formControl.querySelector('small');
    small.innerText = "";
}

function isValidEmail(email) {
    // A more robust regex for email validation
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    }


                   // weather 
document.getElementById('getWeatherButton1').addEventListener('click', () => {
    const location = document.getElementById('locationInput').value.trim();

    if (!location) {
        alert("Please enter a location");
        return;
    }

    const apikey = 'e8eaaa023f6848f2a4b21640251806'; 
    const url = `https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${location}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Location not found");
            }
            return response.json();
        })
        .then(data => {
            const weather = data.current;
            const temperature = weather.temp_c;
            const condition = weather.condition.text;
            const icon = weather.condition.icon; // WeatherAPI provides an icon

            const weatherResult = document.getElementById("weatherResult");
            weatherResult.innerHTML = `
                <div class="weather-box">
                    <img src="https:${icon}" alt="${condition}" class="weather-icon">
                    <div>
                        <p><strong>Temperature:</strong> ${temperature} °C</p>
                        <p><strong>Condition:</strong> ${condition}</p>
                    </div>
                </div>
            `;
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            const weatherResult = document.getElementById("weatherResult");
            weatherResult.innerHTML = `<p style="color:red;">⚠️ Error: ${error.message}</p>`;
        });
});

