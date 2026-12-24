// ============================================================
// 1. Data Types in JavaScript
// ============================================================

// A data type tells JavaScript what kind of value is stored
// in a variable.
//
// Examples:
// Name → Text/String → "Raj"
// Age  → Number → 30

/*
JavaScript has two main categories of data types:

1. Primitive Data Types
   1. Number
   2. String
   3. Boolean
   4. Undefined
   5. Null
   6. BigInt
   7. Symbol

2. Non-Primitive Data Types
   1. Object
   2. Array
   3. Function
*/


// ============================================================
// 2. Number
// ============================================================

// Number is used to store numeric values.
//
// JavaScript uses the Number data type for:
// 1. Integer numbers
// 2. Decimal numbers
// 3. Positive numbers
// 4. Negative numbers

// Integer Number
let age = 40;

console.log(age);
console.log(typeof age);

// Output:
// 40
// number


// Decimal / Floating-Point Number
let price = 89.10;

console.log(price);
console.log(typeof price);

// Output:
// 89.1
// number


// Negative Number
let temperature = -10;

console.log(temperature);
console.log(typeof temperature);

// Output:
// -10
// number


// ============================================================
// 3. Arithmetic Operations
// ============================================================

// JavaScript provides arithmetic operators to perform
// mathematical calculations.
//
// +  → Addition
// -  → Subtraction
// *  → Multiplication
// /  → Division
// %  → Modulus / Remainder

// Addition
let a = 10;
let b = 20;

let sum = a + b;

console.log("Addition: " + sum);

// Output:
// Addition: 30


// Subtraction
let a1 = 100;
let b1 = 20;

let sub = a1 - b1;

console.log("Subtraction: " + sub);

// Output:
// Subtraction: 80


// Modulus (%)
// Returns the remainder after division.

let remainder = 15 % 2;

console.log("Remainder: " + remainder);

// Output:
// Remainder: 1


// ============================================================
// 4. Practical Example - Bill Calculation
// ============================================================

let itemPrice = 200;
let quantity = 3;
let discount = 50;

// Calculate subtotal
let subtotal = itemPrice * quantity;

// Calculate amount after discount
let totalAfterDiscount = subtotal - discount;

// Calculate GST
let tax = totalAfterDiscount * 0.18;

// Calculate final bill
let finalBill = totalAfterDiscount + tax;

console.log("Subtotal: " + subtotal);
console.log("After Discount: " + totalAfterDiscount);
console.log("GST: " + tax);
console.log("Final Bill: " + finalBill);


// ============================================================
// 5. String
// ============================================================

// A String is a sequence of characters enclosed inside quotes.
//
// Strings are used to store text such as:
// 1. Names
// 2. Usernames
// 3. Passwords
// 4. Messages
// 5. URLs
// 6. Test data
// 7. API data
//
// A string can contain:
// 1. Alphabets
// 2. Numbers
// 3. Special characters
// 4. Spaces


// ============================================================
// 6. Ways to Create a String
// ============================================================

// JavaScript provides three commonly used ways
// to create strings.

// 1. Single Quotes
let s1 = 'Single Quotes';

// 2. Double Quotes
let s2 = "Double Quotes";

// 3. Backticks
let s3 = `Backticks`;

console.log(s1);
console.log(s2);
console.log(s3);

console.log(typeof s1);
console.log(typeof s2);
console.log(typeof s3);

// Output:
// string
// string
// string


// ============================================================
// 7. String Concatenation
// ============================================================

// String concatenation means joining two or more strings.
//
// The + operator can be used to join strings.

let firstName = "John";
let lastName = "Sharma";

let fullName = "Hello " + firstName + " " + lastName;

console.log(fullName);

// Output:
// Hello John Sharma


// ============================================================
// 8. Template Literals
// ============================================================

// Template literals use backticks (`).
//
// ${variable} is used to insert a variable inside a string.
//
// Syntax:
// `Hello ${variableName}`

let modern = `Hello ${firstName} ${lastName}`;

console.log(modern);

// Output:
// Hello John Sharma


let name1 = "Rahul";

let message = `Hello ${name1}`;

console.log(message);

// Output:
// Hello Rahul


let age1 = 40;

let text = `I am ${age1} years old`;

console.log(text);

// Output:
// I am 40 years old


// ============================================================
// 9. Multi-line String
// ============================================================

// Using normal quotes, a string cannot normally be written
// across multiple lines.
//
// Example:
//
// let sentence = "Line 1
// Line 2
// Line 3";
//
// This will result in a syntax error.
//
// Backticks allow multi-line strings.

let sentence = `Line 1
Line 2
Line 3`;

console.log(sentence);


// ============================================================
// 10. Property and Method
// ============================================================

// A property represents or returns information about an object.
//
// A method performs an action.
//
// Property:
// We access a property without ().
//
// Method:
// We call a method using ().
//
// Example from Playwright:
//
// page.url
// → Property
// → Returns the current URL.
//
// page.click()
// → Method
// → Performs the click action.


// ============================================================
// 11. String Property - length
// ============================================================

// length is a property of a string.
//
// It returns the number of characters in the string.
//
// Syntax:
// string.length

let s5 = "Test";

console.log(s5.length);

// Output:
// 4


// ============================================================
// 12. String Method - charAt()
// ============================================================

// charAt() is a string method.
//
// It returns the character at a specified index.
//
// Syntax:
// string.charAt(index)
//
// JavaScript uses zero-based indexing.
//
// T → Index 0
// e → Index 1
// s → Index 2
// t → Index 3

console.log(s5.charAt(1));

// Output:
// e


// ============================================================
// 13. Property vs Method
// ============================================================

/*
Property:
- Represents information or a value.
- Does not use parentheses ().
- Usually returns a value.

Example:
s5.length
page.url

Method:
- Performs an action or operation.
- Uses parentheses ().
- Can accept arguments.

Example:
s5.charAt(1)
page.click()
*/

// Easy way to remember:
//
// Property → Information / Value
// Method   → Action


// ============================================================
// 14. Automation Testing Examples
// ============================================================

// Property example:
console.log(s5.length);

// Method example:
console.log(s5.charAt(1));

// Playwright examples:
//
// page.url
// → Returns the current page URL.
//
// page.title()
// → Returns the page title.
//
// page.click()
// → Performs a click action.
//
// page.fill()
// → Performs the action of entering text.
//
// page.locator()
// → Creates a locator.
//
// Remember:
//
// Property → Usually used to get information.
// Method   → Usually used to perform an operation.