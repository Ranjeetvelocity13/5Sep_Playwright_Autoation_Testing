// ============================================================
// 1. var, let and const
// ============================================================

// ============================================================
// 1. var
// ============================================================

// var was the traditional way to declare variables in JavaScript.

// Re-declaration is allowed
var name1 = "Rahul";

var name1 = "Virat"; // Re-declaration

// Re-assignment is allowed
name1 = "Rohit"; // Re-assignment

console.log(name1);

// Output:
// Rohit


// ============================================================
// 2. let
// ============================================================

// let was introduced in ES6 (2015).
// let is used when the value of a variable can change.

// Re-declaration is NOT allowed in the same scope
let test = "JavaScript";

// let test = "Python";
// SyntaxError: Identifier 'test' has already been declared

// Re-assignment is allowed
test = "Java";

console.log(test);

// Output:
// Java

// JavaScript is dynamically typed.
// Therefore, a let variable can store a different data type
// after re-assignment.

test = 10;

console.log(test);

// Output:
// 10


// ============================================================
// Java vs JavaScript - Data Type Example
// ============================================================

// In Java, a variable has a fixed data type.
//
// String s1 = "Test";
// s1 = 20;
// Error because s1 is a String variable.
//
// Java is statically typed.

// In JavaScript, let variables can hold different data types.
//
// Example:
let value = "Test";
value = 20;

console.log(value);

// Output:
// 20
//
// JavaScript is dynamically typed.


// ============================================================
// 3. const
// ============================================================

// const was introduced in ES6 (2015).
// const is used when the variable should not be re-assigned.
//
// const is similar to final in Java.

const demo = "Test";

console.log(demo);

// Re-declaration is NOT allowed
// const demo = "Java";

// Re-assignment is NOT allowed
// demo = "Test1";
// TypeError: Assignment to constant variable.


// ============================================================
// 4. var vs let vs const
// ============================================================

/*
Feature          var              let              const
--------------------------------------------------------------
Introduced       ES1 - 1997       ES6 - 2015       ES6 - 2015
Scope            Function         Block            Block
Re-declaration   Allowed          Not Allowed      Not Allowed
Re-assignment    Allowed          Allowed          Not Allowed
Initialization   Optional         Optional         Required
Use case         Legacy code      Changing value   Fixed reference
*/


// ============================================================
// 5. Scope in JavaScript
// ============================================================

// Scope means the area of the program where a variable
// can be accessed.
//
// Main types of scope:
// 1. Global Scope
// 2. Function Scope
// 3. Block Scope
// 4. Local Scope
//
// We will understand each type with examples.


// ============================================================
// 6. Hoisting
// ============================================================

// Hoisting is JavaScript's behavior where variable and
// function declarations are processed before the code
// is executed.
//
// var is hoisted and initialized with undefined.
