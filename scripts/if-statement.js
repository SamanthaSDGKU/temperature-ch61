console.log("conditionals");

// if-statement (condition y/n)
// if(condition){
//  code to be executed if the conditon is true
//}

let result = 30;

if(result > 40){
    console.log("You passed the exam!");
}

let result1 = 45;
let result2 = 45;

if(result1==result2){
    console.log("The values are the same!")
}

// case 1: 5 == 5 -> true
// case 2: 5 == "5" -> true == compare the value
// case 3: 5 === "5" -> false because === compares the value and the datatype

// if-else statement
// if(condition){
//  code to be executed if the conditon is true
//}else{
//  code to be executed if the condition is false
//}

if(result > 40){
    console.log("You passed the exam!");
}else{
    console.log("You did NOT pass the exam!");
}

let waterTemp = 105;

if(waterTemp >= 100){
    console.log("The water is boiling");
}else{
    console.log("The water is NOT boiling");
}

// else-if statement
// if(condition){
//  code to be executed if the conditon is true
//}else if(condition2){
//  code to be executed if condition2 is true
//}else{
//  code to be executed if the conditions are false
//}

function ageCalculator(){
    let age = prompt("Enter the age: ");

    if(age < 13){
        console.log("You are a child");
    }else if(age < 21){
        console.log("You are a teenager");
    }else if(age < 64){
        console.log("You are an adult");
    }else{
        console.log("You are a senior");
    }
}

// challenge 2: 

// Scenario:
// You're designing a tiny system for self-driving bikes.
// Instructions:
// Ask for the traffic light color 
// ("green", "yellow", or "red") and tell the 
// bike what to do (Go!, Slow down, stop)

function traffic(){
    let light = prompt("Enter a color:");

    if(light == "green"){
        console.log("Go!");
    }else if(light=="yellow"){
        console.log("Slow Down!");
    }else if(light == "red"){
        console.log("Stop!");
    }else{
        console.error("Unknown light color. Please proceed with caution.");
    }
}

function ticketCalculator(){

    let age = prompt("Enter your age");
    let price = 0;

    if(age<12){
        price=5;
    }else if(age<18){
        price=8;
    }else{
        price=10;
    }

    document.getElementById("results").innerHTML="Your ticket price is " + price;
}

// function weatherOutfit(){
//     let tmp = prompt("Enter the temperature");
//     let outfit="";
//     const p = document.getElementById("result");

//     if(tmp<15){
//         outfit="Jacket";
//     }else if(tmp<25){
//         outfit="sweater";
//     }else{
//         outfit="t-shirt";
//     }

//     p.innerHTML="You should wear: " + outfit;  
// }

function weatherOutfit(){
    let tmp = prompt("Enter the temperature");
    let outfit="";
    const p = document.getElementById("results");
    p.classList.remove("hot","cold","normal");

    if(tmp<15){
        p.classList.add("cold");
        outfit="Jacket";
    }else if(tmp<25){
        p.classList.add("normal");
        outfit="sweater";
    }else{
        p.classList.add("hot");
        outfit="t-shirt";
    }

    p.innerHTML="You should wear: " + outfit;  
}

// Switch-case
// use it for checking one single variable or expression

let action = prompt("Choose an action: Jump or Run");

switch(action){
    case "J":
        console.log("You jumped over an obj!");
        break;
    case "R":
        console.log("You are running!");
        break;
    default:
        console.log("Unknown action");
}