// 1. Addition of Two Numbers
document.write("<h2>1. Addition of Two Numbers</h2>");

var num1 = 10;
var num2 = 20;

var sum = num1 + num2;

document.write("Sum of " + num1 + " and " + num2 + " is: " + sum + "<hr>");

// 2. Arithmetic Operations
document.write("<h2>2. Arithmetic Operations</h2>");

var a = 15;
var b = 5;

document.write("Addition: " + (a + b) + "<br>");
document.write("Subtraction: " + (a - b) + "<br>");
document.write("Multiplication: " + (a * b) + "<br>");
document.write("Division: " + (a / b) + "<br>");
document.write("Modulus: " + (a % b) + "<hr>");

// 3. Variable Initialization & Operations
document.write("<h2>3. Variable Operations</h2>");

var value = 10;

document.write("Initial Value: " + value + "<br>");
value++;
document.write("Increment: " + value + "<br>");
value += 7;
document.write("Addition of 7: " + value + "<br>");
value--;
document.write("Decrement: " + value + "<br>");
value %= 3;
document.write("division by 3: " + value + "<hr>");


// 4. Movie Ticket Cost
document.write("<h2>4. Movie Ticket Cost</h2>");

var ticketPrice = 600;
var totalTickets = 5;

var totalCost = ticketPrice * totalTickets;

document.write("Total cost to buy " + totalTickets + " tickets is: " + totalCost + " Rs<hr>");

// 5. Multiplication Table
document.write("<h2>5. Multiplication Table</h2>");

var number = 9;

document.write(number + " x 1 = " + (number * 1) + "<br>");
document.write(number + " x 2 = " + (number * 2) + "<br>");
document.write(number + " x 3 = " + (number * 3) + "<br>");
document.write(number + " x 4 = " + (number * 4) + "<br>");
document.write(number + " x 5 = " + (number * 5) + "<br>");
document.write(number + " x 6 = " + (number * 6) + "<br>");
document.write(number + " x 7 = " + (number * 7) + "<br>");
document.write(number + " x 8 = " + (number * 8) + "<br>");
document.write(number + " x 9 = " + (number * 9) + "<br>");
document.write(number + " x 10 = " + (number * 10) + "<hr>");


// 6. Temperature Converter
document.write("<h2>6. Temperature Converter</h2>");

var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;

document.write(celsius + "°C is " + fahrenheit + "°F<br>");

var f = 70;
var c = (f - 32) * 5 / 9;

document.write(f + "°F is " + c + "°C<hr>");

// 7. Shopping Cart
document.write("<h2>7. Shopping Cart</h2>");

var item1Price = 650;
var item2Price = 100;

var item1Qty = 3;
var item2Qty = 7;

var shippingCharges = 100;

var totalShoppingCost =
    (item1Price * item1Qty) +
    (item2Price * item2Qty) +
    shippingCharges;

document.write("Price of Item 1: " + item1Price + "<br>");
document.write("Quantity of Item 1: " + item1Qty + "<br>");
document.write("Price of Item 2: " + item2Price + "<br>");
document.write("Quantity of Item 2: " + item2Qty + "<br>");
document.write("Shipping Charges: " + shippingCharges + "<br><br>");
document.write("Total Cost: " + totalShoppingCost + " Rs<hr>");

// 8. Percentage Calculator
document.write("<h2>8. Percentage Calculator</h2>");

var totalMarks = 500;
var obtainedMarks = 425;

var percentage = (obtainedMarks / totalMarks) * 100;

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Obtained Marks: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<hr>");

// 9. Currency Converter
document.write("<h2>9. Currency Converter</h2>");

var dollars = 10;
var saudiRiyals = 25;

var totalPKR = (dollars * 280) + (saudiRiyals * 75);

document.write("Total Currency in PKR: " + totalPKR + "<hr>");

// 10. Multiple Arithmetic Operations
document.write("<h2>10. Multiple Arithmetic Expression</h2>");

var result = ((5 + 5) * 10) / 2;

document.write("Result of Expression: " + result + "<hr>");

// 11. Age Calculator
document.write("<h2>11. Age Calculator</h2>");

var currentYear = 2026;
var birthYear = 2008;

var age = currentYear - birthYear;

document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + age + "<hr>");

// 12. Circumference & Area of Circle
document.write("<h2>12. Circle Calculations</h2>");

var radius = 7;

var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;

document.write("Radius of Circle: " + radius + "<br>");
document.write("Circumference of Circle: " + circumference + "<br>");
document.write("Area of Circle: " + area + "<hr>");