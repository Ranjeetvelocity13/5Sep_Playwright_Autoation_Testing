// ============================================================
// 3. Boolean
// ============================================================

// Boolean can store only two values:
//
// true
// false
//
// Boolean is mainly used to represent:
// Yes / No
// Pass / Fail
// Login / Not Login
// Available / Not Available
// Valid / Invalid

let isLoggedIn = true;
let hasDiscount = false;
let isAdult = true;
let isSubscribed = false;

console.log(isLoggedIn);
console.log(typeof isLoggedIn);
console.log(typeof isSubscribed);

// Output:
// true
// boolean
// boolean


// ============================================================
// Boolean with Comparison Operators
// ============================================================

// Comparison operations return a Boolean value.
//
// >   → Greater than
// <   → Less than
// >=  → Greater than or equal to
// <=  → Less than or equal to
// ==  → Equal value
// === → Equal value and equal data type
// !=  → Not equal value
// !== → Not equal value or data type

let age3 = 20;

let isAdult1 = age3 >= 18;

console.log(isAdult1);

// Output:
// true


let isTeenager = age3 <= 18;

console.log(isTeenager);

// Output:
// false


// ============================================================
// Boolean() Function
// ============================================================

// Boolean() can be used to convert a value into
// a Boolean value.
//
// Syntax:
// Boolean(value)
//
// Some values are converted to true.
// Some values are converted to false.

// Number 1 → true
console.log(Boolean(1));

// Number 0 → false
console.log(Boolean(0));

// Empty string → false
console.log(Boolean(""));

// Space is not an empty string → true
console.log(Boolean(" "));

// Any non-empty string → true
console.log(Boolean("Hello"));


// ============================================================
// 4. Undefined
// ============================================================

// undefined means a variable has been declared,
// but no value has been assigned to it.
//
// Example:

let username;

console.log(username);
console.log(typeof username);

// Output:
// undefined
// undefined

// JavaScript automatically assigns undefined
// when a variable is declared without a value.
//
// Example:
//
// let username;
// username → undefined


// const must be initialized.
//
// Incorrect:
//
// const user;
//
// SyntaxError: Missing initializer in const declaration


// ============================================================
// 5. Null
// ============================================================

// null means an intentionally empty value.
//
// It is explicitly assigned by the developer.
//
// Example:

let selectedItem = null;

console.log(selectedItem);
console.log(typeof selectedItem);

// Output:
// null
// object
//
// Important:
// typeof null returns "object".
//
// This is a historical behavior/legacy issue in JavaScript.
// It does NOT mean that null is actually an object.


// ============================================================
// 6. undefined vs null
// ============================================================

/*
Feature          undefined                 null
--------------------------------------------------------------
Meaning          No value assigned        Intentionally empty
Who sets it?     JavaScript usually       Developer explicitly
Example          let x;                   let x = null;
typeof           "undefined"              "object"
*/

// Example:

let value1;

let value2 = null;

console.log(value1);
console.log(value2);

console.log(typeof value1);
console.log(typeof value2);


// ============================================================
// 7. BigInt
// ============================================================

// BigInt is used to store very large integer values.
//
// JavaScript Number can safely represent integers only up to:
//
// 2^53 - 1
//
// BigInt can represent integers larger than this limit.
//
// To create a BigInt, add n at the end of the integer.
//
// Syntax:
// let variableName = numbern;

let test = 1234n;

console.log(test);
console.log(typeof test);

// Output:
// 1234n
// bigint


// Example:

let bigNumber = 9007199254740993n;

console.log(bigNumber);
console.log(typeof bigNumber);


// ============================================================
// 8. Symbol
// ============================================================

// Symbol is used to create a unique value.
//
// Every Symbol is unique, even if the description is the same.
//
// Syntax:
// Symbol("description")

let sym1 = Symbol("Hi");
let sym2 = Symbol("Hello");

console.log(typeof sym1);

// Output:
// symbol


// Each Symbol creates a unique value.

console.log(sym1 == sym2);

// Output:
// false


// Even when the description is the same,
// different Symbols are still unique.

let sym3 = Symbol("Hi");
let sym4 = Symbol("Hi");

console.log(sym3 === sym4);

// Output:
// false


// ============================================================
// 9. == vs ===
// ============================================================

// == → Loose equality
// It compares values and may perform type conversion.
//
// === → Strict equality
// It compares both value and data type.

// Example:

let x3 = 10;       // Number
let x4 = "10";     // String

console.log(x3 == x4);

// Output:
// true
//
// Why?
// == converts the string "10" to number 10
// before comparison.


console.log(x3 === x4);

// Output:
// false
//
// Why?
// x3 → number
// x4 → string
//
// Values look the same, but their data types are different.
//
// Therefore, === returns false.

// ============================================================
// 11. JavaScript Data Types - Summary
// ============================================================

/*
Primitive Data Types:
1. Number
2. String
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

Non-Primitive Data Types:
1. Object
2. Array
3. Function
*/



