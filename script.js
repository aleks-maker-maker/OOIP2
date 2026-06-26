// Находим экран калькулятора
let panel = document.querySelector(".panel")
// Находим все кнопки с цифрами
let numberButtons = document.querySelectorAll(".cifra")
// Находим все кнопки действий: + - * / AC =
let actionButtons = document.querySelectorAll(".knopka")
// Первое число
let firstNumber = ""
// Второе число
let secondNumber = ""
// Знак действия
let znak = ""
// Сначала на экране показываем 0
panel.textContent = "0"
// Работа с цифрами
numberButtons.forEach(function(button) {
    button.onclick = function() {
        // Получаем цифру, на которую нажали
        let number = button.textContent.trim()
        // Если знак ещё не выбран,
        // значит вводим первое число
        if (znak == "") {
            firstNumber = firstNumber + number
            panel.textContent = firstNumber
        }
        // Если знак уже выбран,
        // значит вводим второе число
        else {
            secondNumber = secondNumber + number
            panel.textContent = firstNumber + " " + znak + " " + secondNumber
        }
    }
})
// Работа с кнопками действий
actionButtons.forEach(function(button) {
    button.onclick = function() {
        // Получаем действие, на которое нажали
        let action = button.textContent.trim()
        // Если нажали AC, очищаем калькулятор
        if (action == "AC") {
            firstNumber = ""
            secondNumber = ""
            znak = ""
            panel.textContent = "0"
        }
        // Если нажали + - * /
        else if (action == "+" || action == "-" || action == "*" || action == "/") {
            // Если первое число ещё не введено,
            // ничего не делаем
            if (firstNumber == "") {
                return
            }
            // Сохраняем знак действия
            znak = action
            // Показываем первое число и знак
            panel.textContent = firstNumber + " " + znak
            // Результат больше не считается показанным
            resultShown = false
        }
        // Если нажали =
        else if (action == "=") {
            // Если нет первого числа, знака или второго числа,
            // считать нельзя
            if (firstNumber == "" || secondNumber == "" || znak == "") {
                return
            }
            // Превращаем строки в числа
            let num1 = Number(firstNumber)
            let num2 = Number(secondNumber)
            // Здесь будет результат
            let result
            // Сложение
            if (znak == "+") {
                result = num1 + num2
            }
            // Вычитание
            else if (znak == "-") {
                result = num1 - num2
            }
            // Умножение
            else if (znak == "*") {
                result = num1 * num2
            }
            // Деление
            else if (znak == "/") {
                result = num1 / num2
            }
            // Показываем результат
            panel.textContent = result
        }
    }
})