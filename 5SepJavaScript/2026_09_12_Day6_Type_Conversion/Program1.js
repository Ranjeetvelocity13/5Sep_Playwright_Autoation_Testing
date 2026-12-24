// ============================================================
// JavaScript Type Conversion
// ============================================================

// Definition:
// Type Conversion is the process of converting one data type
// into another data type.
//
// JavaScript is a Dynamically Typed Language.
//
// We do not need to declare the data type of a variable.
// JavaScript determines the data type based on the value
// assigned to the variable.

// ============================================================
// Types of Type Conversion
// ============================================================

// JavaScript has two main types of type conversion:
//
// 1. Implicit Conversion (Automatic)
// 2. Explicit Conversion (Manual)

// ============================================================
// 1. Implicit Conversion
// ============================================================

// Definition:
// JavaScript automatically converts one data type into
// another data type when required.
//
// The conversion is performed automatically by JavaScript.

// ============================================================
// Dynamic Typing Example
// ============================================================

let x = 50;

console.log(typeof x);
// number

x = "50";

console.log(typeof x);
// string

x = true;

console.log(typeof x);
// boolean

// In Java, a variable normally has a fixed declared data type.
//
// Example:
//
// int x1 = 60;
// x1 = "60";   // Error
//
// In JavaScript, the same variable can hold different
// data types because JavaScript is dynamically typed.

// ============================================================
// 2. String Conversion with + Operator
// ============================================================

// Rule:
// If one operand of the + operator is a string,
// JavaScript converts the other operand to a string
// and performs string concatenation.

// Example:

console.log("5" + 2);
// Output:
// "52"

console.log("5" + 2 + 1);
// Output:
// "521"

console.log(5 + "2" + 1);
// Output:
// "521"

// Explanation:
// 5 + "2" → "52"
// "52" + 1 → "521"

let a = "5";
let b = 2;

let c = a + b;

console.log(c);
console.log(typeof c);

// Output:
// 52
// string

// ============================================================
// 3. Arithmetic Conversion
// ============================================================

// Arithmetic operators other than + generally convert
// values to numbers automatically.
//
// These operators include:
//
// -
// *
// /
// %

// Example:

console.log("10" - 2);
// Output:
// 8

console.log("10" * 2);
// Output:
// 20

console.log("10" / 2);
// Output:
// 5

console.log("10" % 3);
// Output:
// 1

// String "10" is automatically converted to Number 10.

// ============================================================
// Boolean Conversion in Arithmetic
// ============================================================

// In numeric operations:
//
// true  → 1
// false → 0

console.log("10" - true);
// Output:
// 9

console.log("10" - false);
// Output:
// 10

// Explanation:
//
// "10" → 10
// true → 1
//
// 10 - 1 = 9
//
// "10" → 10
// false → 0
//
// 10 - 0 = 10

// ============================================================
// Null Conversion in Arithmetic
// ============================================================

// In numeric operations:
//
// null → 0

console.log("10" - null);
// Output:
// 10

console.log(null + 10);
// Output:
// 10

// ============================================================
// NaN
// ============================================================

// When JavaScript cannot convert a value into a valid number,
// the result can be NaN.
//
// NaN means:
// Not a Number

console.log("Test" - 10);

// Output:
// NaN

// "Test" cannot be converted into a valid number,
// so the arithmetic operation results in NaN.

// ============================================================
// 4. Boolean Conversion
// ============================================================

// Boolean conversion means converting a value into:
// true or false.
//
// JavaScript automatically performs Boolean conversion
// when a value is used in a Boolean context.
//
// Boolean values are divided into:
//
// 1. Falsy values
// 2. Truthy values

// ============================================================
// 5. Falsy Values
// ============================================================

// Falsy values are values that are converted to false
// when used in a Boolean context.
//
// Important falsy values:
//
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log(Boolean(false));
// false

console.log(Boolean(0));
// false

console.log(Boolean(""));
// false

console.log(Boolean(null));
// false

console.log(Boolean(undefined));
// false

console.log(Boolean(NaN));
// false

// ============================================================
// 6. Truthy Values
// ============================================================

// Truthy values are values that are converted to true
// when used in a Boolean context.
//
// Examples:

console.log(Boolean(2));
// true

console.log(Boolean(-5));
// true

console.log(Boolean("Hi"));
// true

console.log(Boolean(" "));
// true

console.log(Boolean({}));
// true

console.log(Boolean([10, 20]));
// true

// Important:
// Empty object {} is truthy.
// Empty array [] is also truthy.

// ============================================================
// 7. Type Conversion with ==
// ============================================================

// == is called Loose Equality.
//
// It compares values and can perform automatic type conversion
// before comparison.

// Example:

console.log("5" == 5);
// true
//
// "5" → String
// 5   → Number
//
// JavaScript converts the values before comparison.

// ============================================================
// 8. Loose Equality Examples
// ============================================================

console.log(0 == false);
// true

console.log("" == false);
// true

console.log(null == 0);
// false

// Important rule:
// When using ==, null is equal only to undefined,
// not to 0, false, "", or other values.

console.log(null == undefined);
// true

console.log(null == false);
// false

// ============================================================
// 9. Strict Equality ===
// ============================================================

// === is called Strict Equality.
//
// It compares:
// 1. Value
// 2. Data Type
//
// No automatic type conversion is performed.

// Example:

console.log("5" === 5);
// false
//
// "5" → String
// 5   → Number

console.log(0 === false);
// false
//
// 0     → Number
// false → Boolean

console.log("" === false);
// false
//
// ""     → String
// false  → Boolean

console.log(null === undefined);
// false
//
// null      → Null
// undefined → Undefined

console.log(5 === 5);
// true
//
// Same value
// Same data type

// ============================================================
// 10. == vs ===
// ============================================================

/*
== → Loose Equality

- Compares values
- Can perform type conversion
- Example:
  "5" == 5
  Result → true


=== → Strict Equality

- Compares value and data type
- Does not perform type conversion
- Example:
  "5" === 5
  Result → false
*/

// ============================================================
// 11. Important Rule for Automation Test Engineers
// ============================================================

// Prefer === instead of == in modern automation code.
//
// Strict equality is safer because it checks both
// value and data type.
//
// Example:
//
// let actual = "100";
// let expected = 100;
//
// actual === expected
// Result → false
//
// This helps identify data type mismatches in:
// 1. Test Data
// 2. API Responses
// 3. UI Values
// 4. Expected Results