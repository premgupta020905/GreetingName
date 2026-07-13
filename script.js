let heading = document.getElementById("heading");
let input = document.getElementById("name");
let button = document.getElementById("btn");

button.onclick = function () {
    let userName = input.value;
    heading.innerHTML = "Hello, " + userName;
};

// box 1
let redBox = document.getElementById("red");

redBox.onclick = function () {
    redBox.style.backgroundColor = "red";
};

// box 2
let blueBox = document.getElementById("blue");

blueBox.onclick = function () {
    blueBox.style.backgroundColor = "blue";
};

// box 3
let greenBox = document.getElementById("green");

greenBox.onclick = function () {
    greenBox.style.backgroundColor = "green";
};

// box 4
let yellowBox = document.getElementById("yellow");

yellowBox.onclick = function () {
    yellowBox.style.backgroundColor = "yellow";
};