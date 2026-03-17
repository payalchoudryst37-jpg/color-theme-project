// console.log("JS is working");

function updateClock() {
    const clockElement = document.getElementById("clock");
    const currentTime = new Date();
    clockElement.textContent = currentTime.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

function showGreeting() {
    const hourNow = new Date().getHours();
    const greetingElement = document.getElementById("greeting");
    if (hourNow < 12) {
        greetingElement.textContent = "Good Morning!";
    } else if (hourNow < 18) {   
        greetingElement.textContent = "Good Afternoon!";
    } else {
        greetingElement.textContent = "Good Evening!";
    }
}
showGreeting();

const quoteList = [
    "You are amazing today!",
    "Keep pushing forward!",
    "Smile, it looks good on you.",
    "Do something great today!",
    "Believe in yourself!"
];

function showQuote() {
    const quoteElement = document.getElementById("quote");
    const randomIndex = Math.floor(Math.random() * quoteList.length);
    quoteElement.textContent = quoteList[randomIndex];
}

function changeTheme(themeName) {
    document.body.className = themeName;
    localStorage.setItem("selectedTheme", themeName);
    showQuote();
}

const storedTheme = localStorage.getItem("selectedTheme") || "light";
changeTheme(storedTheme);


function showRandomNumber() {
    const outputElement = document.getElementById("extraOutput");
    const randomNum = Math.floor(Math.random() * 100);
    outputElement.textContent = "Random Number: " + randomNum;
}

function resetTheme() {
    changeTheme('light');
    localStorage.removeItem("selectedTheme");
    document.getElementById("extraOutput").textContent = "Theme reset to default.";
}

function applyRandomBackground() {
    const red = Math.floor(Math.random() * 255);
    const green = Math.floor(Math.random() * 255);
    const blue = Math.floor(Math.random() * 255);
    document.body.style.backgroundColor = `rgb(${red},${green},${blue})`;
    document.body.style.color = "#fff";
    document.getElementById("extraOutput").textContent = "Different color applied!";
}

