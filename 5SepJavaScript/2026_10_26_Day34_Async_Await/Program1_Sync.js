// ============================================================
// 1. Synchronous JavaScript
// ============================================================

console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

/*
Output:

Task 1
Task 2
Task 3

Explanation:

- Synchronous means statements execute one after another.
- Each statement finishes before the next one begins.
- JavaScript runs Task 1, then Task 2, then Task 3.
*/


// ============================================================
// 2. Same idea with a calculation in between
// ============================================================

console.log("Start");

let sum = 10 + 20;
console.log("Sum:", sum);

console.log("End");

/*
Output:

Start
Sum: 30
End

Explanation:

- The calculation completes before "Sum: 30" prints.
- "End" prints only after the previous statements are done.
*/
