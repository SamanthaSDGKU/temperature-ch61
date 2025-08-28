console.log("function.js");

// 1. function declaration (creating a function)
function sayHello(){
    // body of the function
    console.log("Hello Cohort 61");
}

// 2. call/trigger/run/execute the function (code, console, user)
sayHello();
sayHello();

// Example 2 with 1 parameter (input)
function greet(name){
    console.log("Hello " + name);
}

greet("Jeuan");
greet("Pam");
greet("Brant");

// Example 3 with 2 parameters
function greet2(fname,lname=""){
    console.log("Welcome to the system " + fname + " " + lname);
}

greet2("Eric");

// Challenge 1: Double the Number
// Task:
// - Create a function called `doubleNumber` that takes one number as a parameter.
// - The function should display the number multiplied by 2.
// - Print the result when you call the function with 3 different numbers.

function doubleNumber(num1){
    let total = num1*2;
    console.log(total);
}

// Example 4 with the prompt
function welcome(){
    let name = prompt("Enter your name:");
    console.log("Welcome " + name);
}

// run from the console (welcome() + enter)

//Example 5 with default parameters
function add(num1=0,num2=0){
    let total = num1 + num2;
    console.log("The total is: " + total);
}

add();
add(5);// 13
add(5,8);// 13

// Challenge 2: Combine Names
// Task:
// - Create a function called `combineNames` that takes two parameters: `firstName` and `lastName`.
// - The function should return the full name in the format: `"firstName lastName"`.
// - If either parameter is missing, it should use the default value `"Unknown"` for that parameter.

function combineNames(firstName="Unknown",lastName="Unknown"){
    console.log(`${firstName} ${lastName}`);
}

combineNames("Alice","Johnson"); // Alice Johnson
combineNames("Alice");// Alice Unknown
combineNames(); // Unknown Unknown


// Challenge 3: Convert Minutes to Seconds

// Task:
// - Create a function called `convertToSeconds` that takes one parameter, `minutes`.
// - The function should return the number of seconds by multiplying the minutes by 60.
// - Call the function with different values of minutes and print the results.

// function convertToSeconds(mins = 0){
//     let sec = mins*60;
//     console.log(`${mins} min are ${sec}s`);
// }

function convertToSeconds(){
    let mins = Number(prompt("Enter the mins:"));
    let sec = mins*60;
    document.getElementById("results").innerHTML+=`
    <li class="conv"> ${mins} min are ${sec}s </li>
    `;
}