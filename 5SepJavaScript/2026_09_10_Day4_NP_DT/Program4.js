// ============================================================
// 1. Swap Two Numbers Using Temporary Variable
// ============================================================

// Swap means exchanging the values of two variables.
//
// Before Swap:
// a = 10
// b = 20
//
// After Swap:
// a = 20
// b = 10

let a = 10;
let b = 20;

console.log("Before Swap: a =", a, "b =", b);

let temp = a;
a = b;
b = temp;

console.log("After Swap: a =", a, "b =", b);


// ============================================================
// 2. Swap Two Numbers Using Destructuring
// ============================================================

// JavaScript provides a shorter way to swap values
// using array destructuring.
//
// Syntax:
// [variable1, variable2] = [variable2, variable1];

let x = 10;
let y = 20;

[x, y] = [y, x];

console.log("After Swap: x =", x, "y =", y);


// ============================================================
// 3. Calculate Salary
// ============================================================

// Given:
// Basic Salary = 50,000
// HRA = 40% of Basic Salary
// DA = 20% of Basic Salary
// PF = 12% of Basic Salary
//
// Gross Salary:
// Basic Salary + HRA + DA
//
// Net Salary:
// Gross Salary - PF

const basicSalary = 50000;

let hra = basicSalary * 0.40;
let pf = basicSalary * 0.12;
let da = basicSalary * 0.20;

const grossSalary = basicSalary + hra + da;
const netSalary = grossSalary - pf;

console.log("Basic: " + basicSalary);
console.log("HRA: " + hra);
console.log("DA: " + da);
console.log("PF: " + pf);
console.log("Gross Salary: " + grossSalary);
console.log("Net Salary: " + netSalary);


// ============================================================
// 4. Calculate Age
// ============================================================

// Age = Current Year - Birth Year

const birthYear = 2000;
const currentYear = 2026;

const age = currentYear - birthYear;

console.log("Age: " + age);


// ============================================================
// 5. Find Area of Rectangle
// ============================================================

// Formula:
// Area = Length × Width

const length = 15;
const width = 10;

const area = length * width;

console.log("Area of Rectangle: " + area);


// ============================================================
// 6. Calculate Simple Interest
// ============================================================

// Formula:
//
// Simple Interest = (Principal × Rate × Time) / 100
//
// Total Amount:
// Principal + Simple Interest

const principal = 100000;
const rate = 8.5;
const time = 3;

const simpleInterest = (principal * rate * time) / 100;
const totalAmount = principal + simpleInterest;

console.log("Simple Interest: " + simpleInterest);
console.log("Total Amount: " + totalAmount);