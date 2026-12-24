// ============================================================
// 1. Asynchronous JavaScript with setTimeout()
// ============================================================

console.log("Task 1");

setTimeout(() => {
    console.log("Task 2");
}, 2000);

console.log("Task 3");

/*
Output:

Task 1
Task 3
Task 2   // printed after approximately 2 seconds

Explanation:

1. "Task 1" is printed.
2. setTimeout() schedules the "Task 2" callback to run after ~2 seconds.
3. JavaScript does not wait; it continues and prints "Task 3" immediately.
4. After the delay, the callback runs and prints "Task 2".

Key point:
Asynchronous operations let JavaScript continue other work instead of
blocking while waiting.
*/


// ============================================================
// 2. setTimeout() does NOT return a Promise
// ============================================================

const timerId = setTimeout(() => {
    console.log("This runs later");
}, 1000);

console.log("Type of setTimeout result:", typeof timerId);

/*
Output:

Type of setTimeout result: number      // in browsers
Type of setTimeout result: object      // in Node.js
This runs later

Explanation:

- setTimeout() returns a timer ID, not a Promise.
- To get a Promise we must wrap it: new Promise((resolve) => ...)
- The timer ID can be used with clearTimeout() to cancel the timer.
*/
