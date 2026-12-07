const buttonDot = document.getElementById("buttonDot");
const buttonResult = document.getElementById("buttonResult");
const buttonClear = document.getElementById("buttonClear");
const myResult = document.getElementById("myResult");
const numbers = document.querySelectorAll(".numbers");
const operators = document.querySelectorAll(".operators");
const ERROR_TEXT = "ERROR";
let operator = "";
let result = 0;
let isResultShown = false;
let isItFirstCalculate = true;

function calculate() {
  let firstValue = Number(myResult.value);
  if (isItFirstCalculate) {
    result = firstValue;
    isItFirstCalculate = false;
    return;
  }
  switch (operator) {
    case "+":
      result += firstValue;
      break;
    case "-":
      result -= firstValue;
      break;
    case "*":
      result *= firstValue;
      break;
    case "/":
      if (firstValue === 0) {
        myResult.value = ERROR_TEXT;
        operator = "";
        return;
      }
      result /= firstValue;
      break;
  }
}

function checkingForAZero() {
  if (myResult.value == "0") {
    myResult.value = "";
  }
}
const displayNumber = (element) => {
  element.addEventListener("click", () => {
    if (myResult.value === ERROR_TEXT || isResultShown == true) return;
    checkingForAZero();
    let temp = myResult.value;
    myResult.value = temp + element.value;
  });
};

const usingOperator = (element) => {
  element.addEventListener("click", () => {
    if (myResult.value === ERROR_TEXT) return;

    if (operator !== "" || isResultShown == true) {
      calculate();
      operator = String(element.value);
    } else {
      operator = String(element.value);
      calculate();
    }
    isResultShown = false;
    myResult.value = 0;
  });
};

buttonResult.onclick = function () {
  if (!operator || myResult.value === ERROR_TEXT) return;
  calculate();
  if (myResult.value === ERROR_TEXT) return;
  isResultShown = true;
  result = Number(result.toFixed(10));
  myResult.value = String(result);
  operator = "";
};

buttonClear.onclick = function () {
  myResult.value = 0;
  operator = "";
  result = 0;
  isResultShown = false;
  isItFirstCalculate = true;
};

buttonDot.onclick = function () {
  if (
    myResult.value.includes(".") ||
    myResult.value === ERROR_TEXT ||
    isResultShown == true
  ) {
    return;
  }
  let temp = myResult.value;
  myResult.value = temp + buttonDot.value;
};

numbers.forEach(displayNumber);
operators.forEach(usingOperator);
