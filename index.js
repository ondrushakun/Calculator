const buttonDot = document.getElementById("buttonDot");
const buttonResult = document.getElementById("buttonResult");
const buttonClear = document.getElementById("buttonClear");
const myResult = document.getElementById("myResult");
const numbers = document.querySelectorAll(".numbers");
const operators = document.querySelectorAll(".operators");
const ERROR_TEXT = "ERROR";
let firstNumber = 0;
let secondNumber = 0;
let operator = "";
let result = 0;
let isResultShown = false;

function calculate() {
  secondNumber = Number(myResult.value);
  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "-":
      result = firstNumber - secondNumber;
      break;
    case "*":
      result = firstNumber * secondNumber;
      break;
    case "/":
      if (secondNumber === 0) {
        myResult.value = ERROR_TEXT;
        operator = "";
        return;
      }
      result = firstNumber / secondNumber;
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
    isResultShown = false;
    firstNumber = Number(myResult.value);
    myResult.value = 0;
    operator = String(element.value);
  });
};

buttonResult.onclick = function () {
  if (!operator || myResult.value === ERROR_TEXT) return;

  isResultShown = true;
  result = Number(result.toFixed(10));
  myResult.value = String(result);
  operator = "";
};

buttonClear.onclick = function () {
  myResult.value = 0;
  firstNumber = 0;
  secondNumber = 0;
  operator = "";
  result = 0;
  isResultShown = false;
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
