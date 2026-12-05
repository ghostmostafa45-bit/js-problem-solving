// Choose a challenge number (1-20) when the page loads.
// Open the browser console to see the result of the selected challenge.


// 1. Personalized Greeting
function challenge1() {
    let name = prompt("Enter your name:");
    let age = Number(prompt("Enter your age:"));

    let birthYear = new Date().getFullYear() - age;

    console.log("Hello " + name + "! You are " + age +
        " years old and you were born around " + birthYear);
}


// 2. Currency Converter
function challenge2() {
    let egp = Number(prompt("Enter amount in EGP:"));

    let usd = egp / 47.22;
    let eur = egp / 54.35;
    let gbp = egp / 61.95;

    console.log(
        egp.toFixed(0) + " EGP = $" + usd.toFixed(2) +
        " USD, €" + eur.toFixed(2) +
        " EUR, £" + gbp.toFixed(2) + " GBP"
    );
}


// 3. Even or Odd Checker
function challenge3() {
    let number = Number(prompt("Enter a number:"));

    if (number % 2 === 0) {
        console.log(number + " is an even number");
    } else {
        console.log(number + " is an odd number");
    }
}


// 4. Time of Day Greeting
function challenge4() {
    let hour = Number(prompt("Enter the hour (0-23):"));

    if (hour >= 0 && hour <= 11) {
        console.log("Good morning!");
    } else if (hour >= 12 && hour <= 17) {
        console.log("Good afternoon!");
    } else if (hour >= 18 && hour <= 23) {
        console.log("Good evening!");
    } else {
        console.log("Please enter an hour between 0 and 23.");
    }
}


// 5. Average Score Calculator
function challenge5() {
    let score1 = Number(prompt("Enter the first subject score:"));
    let score2 = Number(prompt("Enter the second subject score:"));
    let score3 = Number(prompt("Enter the third subject score:"));

    let average = (score1 + score2 + score3) / 3;
    let status = average >= 50 ? "Pass" : "Fail";

    console.log("Average: " + average.toFixed(2) + ", Status: " + status);
}


// 6. Simple Calculator
function challenge6() {
    let num1 = Number(prompt("Enter the first number:"));
    let num2 = Number(prompt("Enter the second number:"));
    let operator = prompt("Enter an operator (+, -, *, /):");

    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                console.log("Cannot divide by zero.");
                return;
            }
            result = num1 / num2;
            break;
        default:
            console.log("Invalid operator.");
            return;
    }

    console.log(num1 + " " + operator + " " + num2 + " = " + result);
}


// 7. Multiplication Table
function challenge7() {
    let num = Number(prompt("Enter a number:"));

    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}


// 8. Even Numbers Printer
function challenge8() {
    let evenNumbers = [];

    for (let i = 2; i <= 10; i += 2) {
        evenNumbers.push(i);
    }

    console.log(evenNumbers.join(""));
}


// 9. Factorial Calculator
function challenge9() {
    let factorial = 1;

    for (let i = 5; i >= 1; i--) {
        factorial *= i;
    }

    console.log(factorial);
}


// 10. Smallest Integer Finder
function challenge10() {
    let n = 1;

    while (n * n <= 50) {
        n++;
    }

    console.log(n);
}


// 11. Value Swapper
function challenge11() {
    let num1 = Number(prompt("Enter the first number:"));
    let num2 = Number(prompt("Enter the second number:"));

    // Swap the values without using a third variable.
    num1 = num1 + num2;
    num2 = num1 - num2;
    num1 = num1 - num2;

    console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
}


// 12. Movie Access Checker
function challenge12() {
    let age = Number(prompt("Enter your age:"));
    let hasTicket = prompt("Do you have a ticket? (yes/no)").toLowerCase();

    let accessGranted = age >= 18 || hasTicket === "yes";

    console.log("Access granted: " + accessGranted);
}


// 13. Largest Number Finder
function challenge13() {
    let a = Number(prompt("Enter the first number:"));
    let b = Number(prompt("Enter the second number:"));
    let c = Number(prompt("Enter the third number:"));

    let largest;

    if (a >= b) {
        if (a >= c) {
            largest = a;
        } else {
            largest = c;
        }
    } else {
        if (b >= c) {
            largest = b;
        } else {
            largest = c;
        }
    }

    console.log("Largest number is: " + largest);
}


// 14. Salary Calculator
function challenge14() {
    let hours = Number(prompt("Enter hours worked:"));
    let rate = Number(prompt("Enter hourly rate:"));

    let regularHours = Math.min(hours, 40);
    let overtimeHours = Math.max(hours - 40, 0);

    let regularPay = regularHours * rate;
    let overtimePay = overtimeHours * rate * 1.5;
    let total = regularPay + overtimePay;

    console.log(
        "Regular: $" + regularPay +
        ", Overtime: $" + overtimePay +
        ", Total: $" + total
    );
}


// 15. BMI Calculator
function challenge15() {
    let weight = Number(prompt("Enter your weight in kilograms:"));
    let height = Number(prompt("Enter your height in meters:"));

    if (height <= 0) {
        console.log("Please enter a valid height.");
        return;
    }

    let bmi = weight / (height * height);
    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    console.log("BMI: " + bmi.toFixed(2) + " - " + category);
}


// 16. Shopping Cart Total
function challenge16() {
    let amount = Number(prompt("Enter purchase amount:"));

    let tax = amount * 0.10;
    let discount = amount > 100 ? amount * 0.05 : 0;
    let finalPrice = amount + tax - discount;

    console.log(
        "Subtotal: $" + amount +
        ", Tax: $" + tax +
        ", Discount: $" + discount +
        ", Final: $" + finalPrice
    );
}


// 17. ATM Simulator
function challenge17() {
    let operation = prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit");
    let currentBalance = 500;

    if (operation === "1") {
        console.log("Your balance is: $" + currentBalance);
    } else if (operation === "2") {
        let amount = Number(prompt("Enter withdrawal amount:"));

        if (amount > 0 && amount <= currentBalance) {
            currentBalance -= amount;
            console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
        } else {
            console.log("Invalid amount or insufficient balance.");
        }
    } else if (operation === "3") {
        let amount = Number(prompt("Enter deposit amount:"));

        if (amount > 0) {
            currentBalance += amount;
            console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
        } else {
            console.log("Please enter a valid amount.");
        }
    } else {
        console.log("Invalid operation.");
    }
}


// 18. FizzBuzz
function challenge18() {
    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}


// 19. Star Pattern Printer
function challenge19() {
    let rows = Number(prompt("Enter number of rows:"));

    for (let i = 1; i <= rows; i++) {
        let stars = "";

        for (let j = 1; j <= i; j++) {
            stars += "*";
        }

        console.log(stars);
    }
}


// 20. Sum of Digits
function challenge20() {
    let num = Math.abs(parseInt(prompt("Enter a number:"), 10));
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;
        sum += digit;
        num = Math.floor(num / 10);
    }

    console.log("Sum of digits: " + sum);
}




