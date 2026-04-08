const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".num");
const operatorButtons = document.querySelectorAll(".op");
const equalButton = document.getElementById("equal");
const clearButton = document.getElementById("clear");

let expression = "";

function updateDisplay() {
  display.textContent = expression;
}

numberButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    let value = button.dataset.value;

    if (expression === "0") {
      if (value === ".") {
        expression = "0.";
      } else if (value === "00") {
        expression = "0";
      } else {

        
        expression = value;
      }
    } else {
      expression = expression + value;
    }

    updateDisplay();
  });
});

operatorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    expression = expression + button.dataset.value;
    updateDisplay();
  });
});

equalButton.addEventListener("click", function () {
  if (expression !== "") {
    let result = eval(expression);

    if (isNaN(result)) {
      expression = "0";
    } else {
      expression = String(result);
    }

    updateDisplay();
  }
});

clearButton.addEventListener("click", function () {
  expression = "0";
  updateDisplay();
});

expression = "0";
updateDisplay();
