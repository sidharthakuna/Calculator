// const display = document.getElementById("screen");

// let currentValue = "0";
// let previousValue = null;
// let operator = null;
// let justCalculated = false;
// let lastOperand = null;
// let lastOperator = null;

// /* ================= UTILITIES ================= */

// function isOperator(op) {
//     return ["+", "-", "×", "÷"].includes(op);
// }

// function formatNumber(numStr) {
//     if (numStr === "Error") return numStr;
//     let [intPart, decPart] = numStr.split(".");
//     intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//     return decPart ? `${intPart}.${decPart}` : intPart;
// }

// function updateDisplay() {
//     display.value = formatNumber(currentValue);
// }

// /* ================= INPUT ================= */

// function appendNumber(num) {
//     if (currentValue === "Error") return;

//     if (justCalculated) {
//         currentValue = num;
//         justCalculated = false;
//     } else {
//         currentValue = currentValue === "0" ? num : currentValue + num;
//     }
//     updateDisplay();
// }

// function appendDot() {
//     if (currentValue.includes(".")) return;
//     currentValue += ".";
//     updateDisplay();
// }

// function setOperation(op) {
//     if (currentValue === "Error") return;

//     if (operator && !justCalculated) {
//         calculate();
//     }

//     previousValue = currentValue;
//     operator = op;
//     justCalculated = true;
// }

// /* ================= CALCULATION ================= */

// function calculate() {
//     if (!operator) return;

//     let a = Number(previousValue);
//     let b = Number(currentValue);

//     // Repeated equals (iPhone behavior)
//     if (justCalculated && lastOperator) {
//         a = Number(currentValue);
//         b = lastOperand;
//         operator = lastOperator;
//     }

//     let result;

//     switch (operator) {
//         case "+":
//             result = a + b;
//             break;
//         case "-":
//             result = a - b;
//             break;
//         case "×":
//             result = a * b;
//             break;
//         case "÷":
//             if (b === 0) {
//                 currentValue = "Error";
//                 updateDisplay();
//                 return;
//             }
//             result = a / b;
//             break;
//     }

//     lastOperand = b;
//     lastOperator = operator;

//     currentValue = result.toString();
//     operator = null;
//     justCalculated = true;
//     updateDisplay();
// }

// /* ================= PERCENT (iPhone style) ================= */

// function percent() {
//     if (currentValue === "Error") return;

//     let value = Number(currentValue);

//     if (previousValue && operator) {
//         value = Number(previousValue) * (value / 100);
//     } else {
//         value = value / 100;
//     }

//     currentValue = value.toString();
//     updateDisplay();
// }

// /* ================= CLEAR / DELETE ================= */

// function clearDisplay() {
//     currentValue = "0";
//     previousValue = null;
//     operator = null;
//     justCalculated = false;
//     updateDisplay();
// }

// function deleteLast() {
//     if (justCalculated || currentValue === "Error") return;

//     currentValue =
//         currentValue.length > 1
//             ? currentValue.slice(0, -1)
//             : "0";

//     updateDisplay();
// }

// /* ================= KEYBOARD SUPPORT ================= */

// document.addEventListener("keydown", (e) => {
//     if (e.key >= "0" && e.key <= "9") appendNumber(e.key);
//     if (e.key === ".") appendDot();
//     if (e.key === "+") setOperation("+");
//     if (e.key === "-") setOperation("-");
//     if (e.key === "*") setOperation("×");
//     if (e.key === "/") setOperation("÷");
//     if (e.key === "%") percent();
//     if (e.key === "Enter" || e.key === "=") calculate();
//     if (e.key === "Backspace") deleteLast();
//     if (e.key === "Escape") clearDisplay();
// });

// /* ================= INIT ================= */

// updateDisplay();



//=================================================================================================================================>
//====================================================================================================================>

// const display = document.getElementById("screen");
// let justCalculated = false;

// /* Format number with commas */
// function formatNumber(numStr) {
//     if (!numStr) return "";
//     let [intPart, decPart] = numStr.split(".");
//     intPart = intPart.replace(/,/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//     return decPart ? intPart + "." + decPart : intPart;
// }

// /* Check if character is operator */
// function isOperator(char) {
//     return ["+", "-", "×", "÷", "%"].includes(char);
// }

// /* Append number */
// function appendNumber(num) {
//     if (justCalculated) {
//         display.value = "";
//         justCalculated = false;
//     }
//     display.value += num;
//     formatInput();
//     scrollIfNeeded();
// }

// /* Append dot */
// function appendDot() {
//     if (justCalculated) {
//         display.value = "0";
//         justCalculated = false;
//     }
//     if (!display.value.endsWith(".")) {
//         display.value += ".";
//     }
//     formatInput();
//     scrollIfNeeded();
// }

// /* Append operator */
// function setOperation(op) {
//     if (display.value === "") return;

//     const lastChar = display.value.slice(-1);
//     if (isOperator(lastChar)) {
//         display.value = display.value.slice(0, -1); // replace last operator
//     }

//     if (op === "*") display.value += "×";
//     else if (op === "/") display.value += "÷";
//     else display.value += op;

//     scrollIfNeeded();
//     justCalculated = false;
// }

// /* Clear display */
// function clearDisplay() {
//     display.value = "";
//     justCalculated = false;
//     scrollIfNeeded();
// }

// /* Delete last character */
// function deleteLast() {
//     display.value = display.value.slice(0, -1);
//     formatInput();
//     scrollIfNeeded();
// }

// /* Format input with commas */
// function formatInput() {
//     let parts = display.value.split(/([+\-×÷%])/g);
//     for (let i = 0; i < parts.length; i++) {
//         if (!isOperator(parts[i]) && parts[i] !== "") {
//             parts[i] = formatNumber(parts[i].replace(/,/g, ""));
//         }
//     }
//     display.value = parts.join("");
// }

// /* Calculate result */
// function calculate() {
//     let value = display.value.replace(/,/g, "");
//     let operator = null;
//     let index = -1;

//     // Find first operator
//     for (let i = 0; i < value.length; i++) {
//         if (isOperator(value[i])) {
//             operator = value[i];
//             index = i;
//             break;
//         }
//     }

//     if (!operator) return;

//     let num1 = Number(value.slice(0, index));
//     let num2 = Number(value.slice(index + 1));
//     let result;

//     switch (operator) {
//         case "+": result = num1 + num2; break;
//         case "-": result = num1 - num2; break;
//         case "×": result = num1 * num2; break;
//         case "÷": result = num1 / num2; break;
//         case "%": result = num1 / 100; break;
//     }

//     display.value = formatNumber(result.toString());
//     justCalculated = true;
//     scrollIfNeeded();
// }

// /* Scroll behavior */
// function scrollIfNeeded() {
//     if (display.scrollWidth > display.clientWidth) {
//         // Overflow: show leftmost part first
//         display.scrollLeft = 0;
//         display.style.textAlign = "left";
//     } else {
//         // Fits: align right
//         display.scrollLeft = 0;
//         display.style.textAlign = "right";
//     }
// }






//+============================================================

const display= document.getElementById("screen");
let justCalculated=false;
const MAX_VISIBLE = 10; // CHANGE HERE: number of characters visible on screen

//use this to control left/right display scrolling
function updatedDisplay(value, scrollToEnd = true){
    display.value = value;
    if(scrollToEnd){
        // scroll to right (typing normally)
        display.scrollLeft = display.scrollWidth;
    } else {
        // scroll to left (after calculation)
        display.scrollLeft = 0;
    }
}

//format the display automaticaly while typing 
function formatInput(){
    
    let parts = display.value.split(/([+\-×÷%])/g);
    for(let i=0;i<parts.length;i++){
        if(!isOperator(parts[i]) && parts[i]!=""){
            parts[i]=formatNumber(parts[i].replace(/,/g,""));

        }
    }
    updatedDisplay(parts.join("")); 
}

function appendNumber(num){
    if(display.value==="Error"){
        display.value="";
    }
    if(justCalculated){
        display.value="";
        justCalculated=false;
    }
    display.value+=num;
    formatInput();
}
function appendDot(){
    if(display.value==="Error"){
        display.value="";
    }
    if(justCalculated){
        display.value="0";
        justCalculated=false;
    }
    if(display.value === "" || isOperator(display.value.slice(-1))) {
        display.value += "0.";
        updatedDisplay(display.value);
        return;
    }
    let parts=display.value.split(/([+\-×÷%])/g);
    let lastPart=parts[parts.length-1]


    if(!lastPart.includes(".")){
        display.value+=".";
       
    }
    formatInput();
    updatedDisplay(display.value);
}
function isOperator(char){
    return ["+", "-", "×", "÷", "%"].includes(char);
}
function setOperation(op){
    if(display.value==="Error") return "";
    if(display.value==="") return;

    const lastChar=display.value.slice(-1);
    if(isOperator(lastChar)){
        display.value=display.value.slice(0,-1);
    }
    if(op==="*") display.value+= "×";
    else if(op==="/") display.value+="÷";
    else  display.value+=op;
    justCalculated=false;
    formatInput();
}

function clearDisplay(){
    display.value="";
    justCalculated=false;
}

function deleteLast(){
    display.value=display.value.slice(0,-1);
    formatInput();
}
//for commas
function formatNumber(numStr){
    if(!numStr) return "";
    if(numStr===".") return "0.";

    let [intPart,decPart]=numStr.split(".");
    intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    if(numStr.endsWith(".")  && !decPart) return intPart + ".";
    return decPart?intPart + "."+ decPart:intPart;
}

function calculate(){
    try{
        expression=display.value
                    .replace(/,/g,"")
                    .replace(/×/g,"*")
                    .replace(/÷/g, "/");
        if (!/^[0-9+\-*/%.]+$/.test(expression)) {
            display.value = "Error";
            return;
        }
        //for handling percentage 
        //this will replace number % with (number/100)
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
        
        let result=Function(`"use strict";return (${expression})`)();

        if(!isFinite(result)){
            display.value="Error";
            return "";
        }
        display.value=formatNumber(result.toString());
        justCalculated=true;
        updatedDisplay(display.value,false); 
    }
    catch{
        display.value="Error";
    }

}