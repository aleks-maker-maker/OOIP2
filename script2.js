
let panel = document.querySelector(".panel")

let numberButtons = document.querySelectorAll(".cifra")

let actionButtons = document.querySelectorAll(".knopka")

let firstNumber = ""

let secondNumber = ""

let znak = ""

panel.textContent = "0"

numberButtons.forEach(function(button) {
    button.onclick = function() {
  
        let number = button.textContent.trim()
  
        if (znak == "") {
            firstNumber = firstNumber + number
            panel.textContent = firstNumber
        }

        else {
            secondNumber = secondNumber + number
            panel.textContent = firstNumber + " " + znak + " " + secondNumber
        }
    }
})

actionButtons.forEach(function(button) {
    button.onclick = function() {
        let action = button.textContent.trim()

        if (action == "AC") {
            firstNumber = ""
            secondNumber = ""
            znak = ""
            panel.textContent = "0"
        }
  
        else if (action == "+" || action == "-" || action == "*" || action == "/") {

            if (firstNumber == "") {
                return
            }

            znak = action

            panel.textContent = firstNumber + " " + znak

            resultShown = false
        }

        else if (action == "=") {

            if (firstNumber == "" || secondNumber == "" || znak == "") {
                return
            }

            let num1 = Number(firstNumber)
            let num2 = Number(secondNumber)
 
            let result

            if (znak == "+") {
                result = num1 + num2
            }

            else if (znak == "-") {
                result = num1 - num2
            }

            else if (znak == "*") {
                result = num1 * num2
            }

            else if (znak == "/") {
                result = num1 / num2
            }

            panel.textContent = result
        }
    }
})