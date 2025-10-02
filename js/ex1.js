// Exercise 1: Validate Input
// Ask user for number between 1-100 and validate input

const userInput = prompt("Enter a number between 1 and 100:");

// Check if input is valid number between 1-100
if (userInput === null || userInput.trim() === "") {
    console.log("Sorry,  is not a valid entry.");
} else if (isNaN(userInput)) {
    console.log(`Sorry, ${userInput} is not a valid entry.`);
} else {
    const number = Number(userInput);
    if (Number.isInteger(number) && number >= 1 && number <= 100) {
        console.log(`Thank you! You entered ${number}, a valid number.`);
    } else {
        console.log(`Sorry, ${userInput} is not a valid entry.`);
    }
}