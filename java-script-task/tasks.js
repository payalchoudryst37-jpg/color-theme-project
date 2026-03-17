let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        let result = eval(display.value);
        if (result === Infinity || result === -Infinity) {     
            alert("Division by zero is not allowed!");
            clearDisplay();
        } else {
            display.value = result;
        }
    } catch (e) {
        alert("Invalid Expression!");
        clearDisplay();
    }
}
