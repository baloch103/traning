function playGame() {

    const number = Math.floor(Math.random() * 10) + 1;

    document.getElementById("result").innerHTML =
        "Your Lucky Number is: " + number;

}
