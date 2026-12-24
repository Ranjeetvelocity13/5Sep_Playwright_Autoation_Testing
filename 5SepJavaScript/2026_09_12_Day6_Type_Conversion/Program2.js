// ============================================================
// JavaScript Explicit Type Conversion
// ============================================================

// Definition:
// Explicit Type Conversion means manually converting one
// data type into another data type using JavaScript's
// built-in functions or methods.

// JavaScript provides several built-in functions for
// explicit type conversion.

// ============================================================
// Common Type Conversion Functions
// ============================================================

// 1. String()
// 2. Number()
// 3. Boolean()
// 4. parseInt()
// 5. parseFloat()

// ============================================================
// Java vs JavaScript
// ============================================================

// Java Primitive Data Types:
// byte, short, int, long, float, double, char, boolean

// Java Wrapper Classes:
// A wrapper class is a class that represents a primitive
// data type as an object.

// Examples:
// Integer -> int
// Double  -> double
// Boolean -> boolean
// Character -> char

// JavaScript does not have primitive wrapper classes
// in the same way Java does.

// JavaScript Primitive Data Types:
// Number, String, Boolean, Undefined, Null, BigInt, Symbol

// JavaScript Non-Primitive Data Types:
// Object, Array, Function

// ============================================================
// 1. String()
// ============================================================

// Definition:
// String() converts a value into a string.

// Syntax:
// String(value)

// Number to String

let s1 = 123;
console.log(typeof s1);       // number

let s2 = String(s1);
console.log(typeof s2);       // string

// Decimal Number to String
let s3 = String(3.14);
console.log(typeof s3);       // string

// Boolean to String
let s4 = String(true);
console.log(typeof s4);       // string

// Examples
console.log(String(100));       // "100"
console.log(String(3.14));      // "3.14"
console.log(String(true));      // "true"
console.log(String(false));     // "false"
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"

// ============================================================
// 2. Number()
// ============================================================

// Definition:
// Number() converts a value into a number.

// Syntax:
// Number(value)

// String to Number
let n1 = "45";
console.log(typeof n1);       // string

let n2 = Number(n1);
console.log(typeof n2);       // number

// String Concatenation
let d1 = "123";
let d2 = "123";

console.log(d1 + d2);         // "123123"

// Number Addition
console.log(Number(d1) + Number(d2)); // 246

// Boolean to Number
console.log(Number(true));    // 1
console.log(Number(false));   // 0

// Empty String to Number
console.log(Number(""));      // 0

// Invalid String to Number
console.log(Number("Hello")); // NaN

// ============================================================
// 3. Boolean()
// ============================================================

// Definition:
// Boolean() converts a value into true or false.

// Syntax:
// Boolean(value)

// Falsy Values:
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log(Boolean(false));      // false
console.log(Boolean(0));          // false
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false

// Truthy Values:
// Any value that is not falsy is generally truthy.

console.log(Boolean(10));          // true
console.log(Boolean(-5));          // true
console.log(Boolean("Hello"));     // true
console.log(Boolean([]));          // true
console.log(Boolean({}));          // true

// ============================================================
// 4. parseInt()
// ============================================================

// Definition:
// parseInt() converts a string into an integer.
// It reads the value from left to right and returns
// the integer part.

// Syntax:
// parseInt(value)

// Decimal String
console.log(parseInt("123.44"));   // 123

// String Starting with Number
console.log(parseInt("123PI"));    // 123

// String Starting with Text
console.log(parseInt("Hi"));       // NaN

// Decimal Number
console.log(parseInt(100.34));     // 100

// ============================================================
// 5. parseFloat()
// ============================================================

// Definition:
// parseFloat() converts a string into a floating-point number.
// It preserves the decimal portion of the number.

// Syntax:
// parseFloat(value)

// Decimal String
console.log(parseFloat("3.123"));  // 3.123

// String Starting with Number
console.log(parseFloat("123.44PI")); // 123.44

// String Starting with Text
console.log(parseFloat("Hi"));      // NaN

// ============================================================
// parseInt() vs parseFloat()
// ============================================================

// parseInt() returns an integer value.
console.log(parseInt("100.50"));    // 100

// parseFloat() returns a decimal/floating-point value.
console.log(parseFloat("100.50"));  // 100.5

// ============================================================
// Boolean Values in Arithmetic
// ============================================================

// When Boolean values are used in arithmetic operations:
// true  -> 1
// false -> 0

console.log(true * 2);   // 2
console.log(false * 2);  // 0

console.log(true + 5);   // 6
console.log(false + 5);  // 5

console.log(true - 1);   // 0
console.log(false - 1);  // -1

// ============================================================
// Important Difference
// ============================================================

// Number() tries to convert the complete value into a number.

console.log(Number("123.45"));  // 123.45
console.log(Number("123PI"));   // NaN

// parseInt() extracts an integer from the beginning
// of a string when possible.

console.log(parseInt("123.45")); // 123
console.log(parseInt("123PI"));  // 123

// parseFloat() extracts a floating-point number from
// the beginning of a string when possible.

console.log(parseFloat("123.45")); // 123.45
console.log(parseFloat("123PI"));  // 123

// ============================================================
// Automation Testing Note
// ============================================================

// Explicit type conversion is useful in automation when
// test data comes from JSON, Excel, CSV, APIs, or environment
// variables because data may be received as strings.

// Example:
let expectedCount = "5";

console.log(typeof expectedCount); // string

let count = Number(expectedCount);

console.log(typeof count);         // number
console.log(count + 2);            // 7

// For Playwright automation, String(), Number(), Boolean(),
// parseInt(), and parseFloat() are the most useful conversions.