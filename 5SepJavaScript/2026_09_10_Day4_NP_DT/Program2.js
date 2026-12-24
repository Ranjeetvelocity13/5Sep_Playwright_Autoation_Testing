// ============================================================
// 2. Array
// ============================================================

// An array is an ordered collection of values.
//
// Each value inside an array is called an element.
//
// Elements are accessed using their index.
//
// Array index always starts from 0.
//
// Example:
//
// Index:
// 0 → First element
// 1 → Second element
// 2 → Third element
// 3 → Fourth element
//
// Java Example:
//
// int arr[] = {1, 3, 4, 5, 6};


// ============================================================
// 1. Array Syntax
// ============================================================

// Syntax:
// let arrayName = [item1, item2, item3, ...itemN];


// ============================================================
// 2. Creating an Array
// ============================================================

let fruits = ["Apple", "Banana", "Mango", "Orange", 10, true];

// Index:
// 0 → "Apple"
// 1 → "Banana"
// 2 → "Mango"
// 3 → "Orange"
// 4 → 10
// 5 → true


// ============================================================
// 3. Accessing Array Elements
// ============================================================

// Syntax:
// arrayName[indexNumber]

console.log(fruits[0]);
// Output: Apple

console.log(fruits[1]);
// Output: Banana

console.log(fruits[2]);
// Output: Mango

console.log(fruits[3]);
// Output: Orange

console.log(fruits[4]);
// Output: 10

console.log(fruits[5]);
// Output: true

console.log(fruits[6]);
// Output: undefined
//
// Explanation:
// Index 6 does not exist in the array,
// so JavaScript returns undefined.


// ============================================================
// 4. Array Data Types
// ============================================================

// JavaScript arrays can store different types of values
// in the same array.
//
// Example:

let arr = [10, 20, "Test", true];

// 10    → Number
// 20    → Number
// "Test" → String
// true  → Boolean
//
// JavaScript is dynamically typed, so an array can contain
// values of different data types.


// ============================================================
// 5. typeof Array
// ============================================================

console.log(typeof fruits);

// Output:
// object
//
// Important:
// In JavaScript, typeof an array returns "object".
//
// To specifically check whether a value is an array,
// we can use:
//
// Array.isArray(fruits)

console.log(Array.isArray(fruits));

// Output:
// true


// ============================================================
// 6. Java vs JavaScript Array
// ============================================================

// Java:
//
// int arr[] = {10, 20, 30};
//
// Java arrays normally contain elements of the
// same declared data type.
//
// JavaScript:
//
// let arr = [10, 20, "Test", true];
//
// JavaScript arrays can contain different data types.
//
// This is possible because JavaScript is dynamically typed.