// Assignment 1
// Toss

function toss() {

    let randomNumber = Math.floor(Math.random() * 2);

    if (randomNumber == 0) {

        document.getElementById("tossResult").innerText = "Head";

    } else {

        document.getElementById("tossResult").innerText = "Tail";

    }

}


// Assignment 2
// Store random number from 1 to 10

let randomNumber = Math.floor(Math.random() * 10) + 1;


function checkNumber() {

    // Get number from user

    let userNumber = document.getElementById("userNumber").value;


    // Check number

    if (userNumber == randomNumber) {

        document.getElementById("numberResult").innerText =
            "Congratulations!";

    } else {

        document.getElementById("numberResult").innerText =
            "Better luck next time";

    }

}