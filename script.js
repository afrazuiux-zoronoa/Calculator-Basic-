let main = document.querySelector("main");
let theme = document.querySelector("#theme");
let container = document.querySelector("#container");
let input = document.querySelector(".input");
let grayBtn = document.querySelectorAll(".gray-btn");
let whiteBtn = document.querySelectorAll(".button-light");
let button = document.querySelectorAll(".button");
let inputBox = document.querySelector(".input-box");
let h1 = document.createElement("h1");

// Calculator theme
theme.addEventListener("click", function (e) {
    console.log(e)
    if (e.target.classList.contains("ri-sun-line")) {
        e.target.classList.remove("ri-sun-line");
        e.target.classList.add("ri-moon-line");
        e.target.style.color = "white";
        main.classList.add("main-dark");
        container.classList.add("container-dark");
        input.style.color = "white";
        grayBtn.forEach(btn => { btn.classList.add("gray-btn-dark") });
        whiteBtn.forEach(btn => { btn.classList.add("button-dark") });
        h1.style.color = "white";

    } else {
        container.classList.remove("container-dark");
        input.style.color = "black";
        e.target.classList.add("ri-sun-line");
        e.target.classList.remove("ri-moon-line");
        e.target.style.color = "#ff9b2f";
        main.classList.remove("main-dark");
        grayBtn.forEach(btn => { btn.classList.remove("gray-btn-dark") });
        whiteBtn.forEach(btn => { btn.classList.remove("button-dark") });
        h1.style.color = "black";
    }
})

// Calculator logic
let firstNum = "";
let secondNum = "";
let operator = "";

button.forEach((btn) => {
    btn.addEventListener("click", function () {

        //SIZE
        if (input.textContent.length >= 18 &&
            !btn.classList.contains('backspace') &&
            !btn.classList.contains('equal') &&
            btn.textContent !== 'C') return;

        adjustFontSize(input.textContent, input)
        // if (input.textContent.length > 8) input.style.fontSize = "2.5rem";
        // if (input.textContent.length > 12) input.style.fontSize = "1.7rem";
        // if (
        //     input.textContent.length >= 18 &&
        //     !this.classList.contains("equal") &&
        //     !this.classList.contains("backspace") &&
        //     this.textContent !== "C"
        // ) return;

        const value = btn.textContent.trim();

        // CLEAR
        if (this.textContent === ".") {
            if (operator === "") {
                if (firstNum.includes(".")) return;
                firstNum += ".";
            } else {
                if (secondNum.includes(".")) return;
                secondNum += ".";
            }
            input.textContent = firstNum + operator + secondNum;
            return;
        }

        if (value === "C") {
            firstNum = "";
            secondNum = "";
            operator = "";
            input.textContent = "";
            h1.remove();
            input.classList.remove("input-small");
            return;
        }

        // BACKSPACE
        if (btn.classList.contains("backspace")) {

            if (operator === "") {
                firstNum = firstNum.slice(0, -1);
            } else if (operator !== "" && secondNum === "") {
                operator = value;
                input.textContent = firstNum + operator;
                return;
            }
            else {
                secondNum = secondNum.slice(0, -1);
            }
            input.textContent = firstNum + operator + secondNum;
            return;
        }

        // OPERATOR
        if (btn.classList.contains("division") ||
            btn.classList.contains("multiplication") ||
            btn.classList.contains("subtraction") ||
            btn.classList.contains("addition")) {

            if (firstNum === "") return; // don't allow operator first

            if (btn.classList.contains("division")) operator = "÷";
            if (btn.classList.contains("multiplication")) operator = "x";
            if (btn.classList.contains("subtraction")) operator = "-";
            if (btn.classList.contains("addition")) operator = "+";

            input.textContent = firstNum + operator;
            return;
        }

        // EQUAL
        if (btn.classList.contains("equal")) {

            let a = Number(firstNum);
            let b = Number(secondNum);
            let result;

            //divide by zero error
            if (operator === "÷" && b === 0) {
                h1.textContent = "Cannot divide by zero";
                h1.id = "output";
                h1.style.fontSize = "3rem"
                input.classList.add("input-small");
                inputBox.append(h1);

                setTimeout(() => {
                    firstNum = "";
                    secondNum = "";
                    operator = "";
                    input.textContent = "";
                    h1.remove();
                    input.classList.remove("input-small");
                }, 2000);
                return;
            }

            if (operator === "÷") result = a / b;
            if (operator === "x") result = a * b;
            if (operator === "-") result = a - b;
            if (operator === "+") result = a + b;

            h1.id = "output";
            h1.textContent = result;
            inputBox.append(h1);
            input.style.fontSize = "";
            input.classList.add("input-small");
            adjustFontSize(h1.textContent, h1);

            firstNum = result.toString();
            secondNum = "";
            operator = "";
            return;
        }

        // NUMBER
        if (operator === "") {
            firstNum += value;
        } else {
            secondNum += value;
        }

        input.textContent = firstNum + operator + secondNum;

        //Helper FNC
        function adjustFontSize(text, element) {
            const length = text.length;
            let size = "3.5rem";
            if (length > 8 && length <= 12) size = "2.5rem";
            else if (length > 12 && length < 18) size = "1.7rem";
            element.style.fontSize = size;
        }
    });
});


// with Keyboard
document.addEventListener("keydown", handleKeyPress);

function handleKeyPress(e) {
    const key = e.key;

    const map = {
        Enter: ".equal",
        Backspace: ".backspace",
        Escape: ".gray-btn",
        "*": ".multiplication",
        "/": ".division",
        "+": ".addition",
        "-": ".subtraction"
    }
    let btn = Array.from(button).find((b) => b.textContent === key);

    if (!btn && map[key]) btn = document.querySelector(map[key]);

    if (btn) btn.click();
}