// Exercise 2: Function - Array and Object
// Function that takes array and returns object with firstElement, lastElement, length

function analyzeArray(arr) {
    return {
        firstElement: arr[0],
        lastElement: arr[arr.length - 1],
        length: arr.length
    };
}

// Test with first example
const testArray1 = [4, 8, 12, 5, 20];
const result1 = analyzeArray(testArray1);
console.log("Input: [4, 8, 12, 5, 20]");
console.log("Result:", result1);

// Test with second example
const testArray2 = ["a", 2, "Hello", 6, [4, 5], "bye", {name: "Alice", score: 98}];
const result2 = analyzeArray(testArray2);
console.log("Input: [\"a\", 2, \"Hello\", 6, [4, 5], \"bye\", {name: \"Alice\", score: 98}]");
console.log("Result:", result2);