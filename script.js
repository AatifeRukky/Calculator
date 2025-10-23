// Calculating using prompts and displaying results in HTML

let a = prompt("a = ?");
let b = prompt("b = ?");

[a, b] = [b, a]; // Swap values of a and b

let sum = Number(a) - Number(b);

//let difference = Number(a) - Number(b); 
document.getElementById("sum").innerHTML = "The result is " + sum;
//document.getElementById("differencce").innerHTML = "The difference is " + difference;

// How to check if a given variable exists
/*if (typeof sum !== 'undefined') 
    { 
    document.getElementById("sum").innerHTML = "This variable exists";
}*/

// Sorting an array of numbers given by the user

let num1 = prompt("Enter a number");
let num2 = prompt("Enter another number");
let num3 = prompt("Enter one more number");

let sortedNumbers = [num1, num2, num3];
sortedNumbers.sort;
document.getElementById("sort").innerHTML = "Sorted Numbers:" + sortedNumbers;