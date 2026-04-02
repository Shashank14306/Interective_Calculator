let screen = document.getElementById("screen");

// Add value
function append(value) {
    screen.value += value;
}

// Clear
function clearScreen() {
    screen.value = "";
}

// Delete last
function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

// Calculate
function calculate() {
    try {
        let expression = screen.value.replace(/%/g, "/100");
        screen.value = eval(expression);
    } catch {
        screen.value = "Error";
    }
}

// Square
function square() {
    try {
        screen.value = Math.pow(eval(screen.value), 2);
    } catch {
        screen.value = "Error";
    }
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Keyboard support
document.addEventListener("keydown", function(e) {
    if ((e.key >= 0 && e.key <= 9) || "+-*/.%".includes(e.key)) {
        append(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearScreen();
    }
});