const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetScreen = false;

// Screen update
function updateDisplay() {
    currentDisplay.textContent = currentValue;

    if (previousValue !== null && operator !== null) {
        previousDisplay.textContent =
            `${previousValue} ${getOperatorSymbol(operator)}`;
    } else {
        previousDisplay.textContent = "";
    }
}

// Operator symbol
function getOperatorSymbol(op) {
    if (op === "+") return "+";
    if (op === "-") return "−";
    if (op === "*") return "×";
    if (op === "/") return "÷";
}

// Number input
function appendNumber(number) {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
    } else if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}

// Decimal input
function addDecimal() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0.";
        shouldResetScreen = false;
    } else if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}

// Delete last character
function deleteNumber() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}

// Positive / Negative
function changeSign() {
    if (currentValue === "Error") return;

    if (currentValue !== "0") {
        currentValue = currentValue.startsWith("-")
            ? currentValue.slice(1)
            : "-" + currentValue;
    }

    updateDisplay();
}

// Percentage
function calculatePercent() {
    if (currentValue === "Error") return;

    currentValue = String(Number(currentValue) / 100);
    shouldResetScreen = true;

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = Number(currentValue);
    operator = selectedOperator;
    shouldResetScreen = true;

    updateDisplay();
}

// Main calculation
function calculate() {
    if (operator === null || previousValue === null) {
        return;
    }

    const current = Number(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = previousValue + current;
            break;

        case "-":
            result = previousValue - current;
            break;

        case "*":
            result = previousValue * current;
            break;

        case "/":
            if (current === 0) {
                currentValue = "Error";
                previousValue = null;
                operator = null;
                shouldResetScreen = true;

                updateDisplay();
                return;
            }

            result = previousValue / current;
            break;
    }

    if (!Number.isFinite(result)) {
        currentValue = "Error";
    } else {
        // Avoid long floating point results
        result = Number(result.toPrecision(12));
        currentValue = String(result);
    }

    previousValue = null;
    operator = null;
    shouldResetScreen = true;

    updateDisplay();
}

// Button click events
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        switch (action) {
            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "decimal":
                addDecimal();
                break;

            case "sign":
                changeSign();
                break;

            case "percent":
                calculatePercent();
                break;

            case "equals":
                calculate();
                break;
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    if (key === ".") {
        addDecimal();
    }

    if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteNumber();
    }

    if (key === "Escape") {
        clearCalculator();
    }

    if (key === "%") {
        calculatePercent();
    }
});

// Initial display
updateDisplay();