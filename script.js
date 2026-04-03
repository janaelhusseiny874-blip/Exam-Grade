
function submitGrade() {

    let inputValue = document.querySelector("input").value;
    let result = document.querySelector("#result");

    if (inputValue === "") {
        result.textContent = "Please enter your grade!";
        result.style.color = "red";
        return;
    }

    let input = Number(inputValue);

    if (input < 0 || input > 100) {
        result.textContent = "Please enter a valid grade between 0 and 100.";
        result.style.color = "red";
    }
    else if (input >= 90) {
        result.textContent = "Excellent! You got an A.";
        result.style.color = "green";
    }
    else if (input >= 80) {
        result.textContent = "Good job! You got a B.";
        result.style.color = "green";
    }
    else if (input >= 70) {
        result.textContent = "You got a C. Keep trying!";
        result.style.color = "orange";
    }
    else if (input >= 60) {
        result.textContent = "You got a D. Work harder!";
        result.style.color = "red";
    }
    else {
        result.textContent = "Failed. Better luck next time!";
        result.style.color = "red";
    }
}





















