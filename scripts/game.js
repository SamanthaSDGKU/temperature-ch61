let positionLeft = 350;
let character = document.getElementById("character");

function moveLeft(){
    positionLeft=positionLeft - 10;
    character.style.left = positionLeft + "px";
    console.log(positionLeft);


    // if position less than 0 - stop
}