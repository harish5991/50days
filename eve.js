let num = Number(prompt("Enter a number:"));
if (num > 0) {
    if (num % 2 === 0) {
        alert("The number is positive and even");
    } else {
        alert("The number is positive but not even");
    }
} else if (num < 0) {
    if (num % 2 === 0) {
        alert("The number is not positive but even");
    } else {
        alert("The number is not positive and not even");
    }
} else {
    alert("The number is zero");
}
