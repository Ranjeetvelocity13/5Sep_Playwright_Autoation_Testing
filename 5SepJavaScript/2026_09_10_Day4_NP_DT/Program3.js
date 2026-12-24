// ============================================================
// 3. Function
// ============================================================

// A function is a reusable block of code that performs
// a specific task.
//
// Functions help us:
// 1. Reuse code
// 2. Avoid duplicate code
// 3. Improve code readability
// 4. Make code easier to maintain
// 5. Create reusable methods in automation testing


// ============================================================
// 1. Function Syntax
// ============================================================

/*
function functionName() {
    // code
}
*/


// ============================================================
// 2. Simple Function
// ============================================================

function hello() {
    console.log("Hello JavaScript");
}

// typeof function

console.log(typeof hello);

// Output:
// function


// Calling the function

hello();
hello();
hello();

// The same function can be called multiple times.
// This is called code reusability.


// ============================================================
// 3. Function with Parameters
// ============================================================

// Parameters are variables written inside the function
// definition.
//
// Syntax:
//
// function functionName(parameter1, parameter2) {
//     // code
// }

function addition(a, b) {
    let sum = a + b;
    console.log(sum);
}


// ============================================================
// 4. Calling Function with Arguments
// ============================================================

// Arguments are the actual values passed to a function
// when the function is called.
//
// Syntax:
// functionName(argument1, argument2);

addition(10, 20);

// Output:
// 30


// ============================================================
// 5. Parameter vs Argument
// ============================================================

/*
Parameter:
- A variable written in the function definition.
- It receives the value passed to the function.

Example:
function addition(a, b) {
    ...
}

a and b → Parameters


Argument:
- The actual value passed when calling the function.

Example:
addition(10, 20);

10 and 20 → Arguments
*/


// ============================================================
// 7. Variables and Data Types - Quick Revision
// ============================================================

/*
var
- Older way of declaring variables.
- Function-scoped.
- Can be re-declared.
- Can be re-assigned.

let
- Introduced in ES6 (2015).
- Block-scoped.
- Cannot be re-declared in the same scope.
- Can be re-assigned.

const
- Introduced in ES6 (2015).
- Block-scoped.
- Cannot be re-declared in the same scope.
- Cannot be re-assigned.
- Must be initialized during declaration.
*/


// ============================================================
// 8. Can const Be Changed?
// ============================================================

// A const variable cannot be re-assigned.
//
// Example:

const country = "India";

// country = "USA";
// TypeError: Assignment to constant variable.


// Important:
// const prevents reassignment of the variable.
// It does not make objects or arrays completely immutable.
//
// Example:

const fruits = ["Apple", "Banana"];

fruits.push("Mango");

console.log(fruits);

// Output:
// ["Apple", "Banana", "Mango"]
//
// The variable fruits still refers to the same array,
// so modifying the array contents is allowed.


// ============================================================
// 9. undefined vs null
// ============================================================

/*
undefined:
- Variable is declared but no value is assigned.
- Usually assigned automatically by JavaScript.

Example:
let username;


null:
- Represents an intentionally empty value.
- Explicitly assigned by the developer.

Example:
let selectedUser = null;
*/


// Example:

let username;

let selectedUser = null;

console.log(username);
console.log(selectedUser);

console.log(typeof username);
console.log(typeof selectedUser);

// Output:
//
// undefined
// null
// undefined
// object
//
// Important:
// typeof null returns "object".
// This is a historical behavior in JavaScript.