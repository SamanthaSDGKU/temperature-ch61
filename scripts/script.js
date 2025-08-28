console.log("My script is working!");

// String value
let firstName = "Claudia";
// Numerical value
let myAge = 31;
// Boolean values
let isAprofessor = true;
let isAStudent = false;

// Display values in console
console.log(firstName);
console.log(myAge);
console.log(isAprofessor);
console.log(isAStudent);

// Mini challenge:
// Create a variable for your last name.
// Create a variable for your height.
// Finally, show each variable separately in the console.
let lastName = "Tona";
let myHeight = 5.7;
console.log(lastName);
console.log(myHeight);

// Concatenation
console.log("My name is " + firstName);
console.log("My name is " + firstName + ", I am " + myAge + " years old and my height is " + myHeight);

// Aritmetic operations
let num1 = 10;
let num2 = 2;

let addition = num1 + num2;
let subtraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;

console.log("These are the fundamental arithmetic operations for " + num1 + " and " + num2);
console.log("Addition of " + num1 + " and " + num2 + " is equals to " + addition);
console.log("Subtraction of " + num1 + " and " + num2 + " is equals to " + subtraction);
console.log("Multiplication of " + num1 + " and " + num2 + " is equals to " + multiplication);
console.log("Division of " + num1 + " and " + num2 + " is equals to " + division);

// Area of a Circle challenge
let pi = 3.1416;
let radius = 3;
let circleArea = pi * radius * radius;
console.log("The area of a circle with a radius of " + radius + "cm is " + circleArea);

// Variable challenge
// Step 1: Create the variable
let integerNumber = 1625;
// Step 2: Show its initial value
console.log("The value of integerNumber is: " + integerNumber);
// Step 3: Change the value
integerNumber = 375;
// Step 4: Add 125 to the new value and sotre it in a new variable
result = integerNumber + 125;
// Step 5: Show the result in the console
console.log("The result of 375 plus 125 is: " + result);

// Difference between variables and constants
// Definition of a variable
let aVariable;
// Assigning a value
aVariable = 20;
// Define and initialize at the same time
let otherVariable = 30;
console.log(aVariable, otherVariable);

//Changing the value of a variable and a constant
aVariable = 50;
otherVariable = 100;
console.log(aVariable, otherVariable);

// let weekDays = 7;
const weekDays = 7;
console.log(weekDays);
//delete or comment line 81
//weekDays = 10;
console.log(weekDays);

// Variables and constants challenge
// Constant: a week always has 7 days
const daysInWeek = 7;
// Variable: vacation days can change
let vacationDays = 14;
// Variable to store the total days
let totalDays = daysInWeek + vacationDays;
// Show result in console
console.log("One week plus my vacation days equals " + totalDays + " days in total.");
// Now change vacationDays
vacationDays = 21;
totalDays = daysInWeek + vacationDays;
console.log("If I take " + vacationDays + " vacation days, that equals " + totalDays + " days in total.");
