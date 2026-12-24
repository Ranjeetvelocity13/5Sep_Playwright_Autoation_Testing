// ============================================================
// 1. Creating a Promise
// ============================================================

const pizzaOrder = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Pizza is ready!");
    }, 2000);

});

pizzaOrder.then((result) => {
    console.log(result);
});

/*
Output (after approximately 2 seconds):

Pizza is ready!

Explanation:

- new Promise() creates a Promise.
- The executor function runs immediately.
- setTimeout() simulates the time needed to prepare the pizza.
- resolve() signals success and delivers the value.
- reject() signals failure.
- .then() runs the callback when the Promise is fulfilled.

While the pizza is being prepared, the Promise is in the pending state.
*/


// ============================================================
// 2. Three states of a Promise
// ============================================================

// Pending  -> result is not ready yet
// Fulfilled -> the operation succeeded
// Rejected -> the operation failed

const pendingOrder = new Promise((resolve) => {
    setTimeout(() => resolve("Delivered"), 1500);
});

console.log(pendingOrder); // Promise { <pending> }

pendingOrder.then((value) => {
    console.log("State after settle:", value);
});

/*
Output:

Promise { <pending> }      // logged immediately
State after settle: Delivered

Explanation:

- At the time of the first console.log, the Promise has not settled,
  so it is pending.
- After resolve() runs, it becomes fulfilled and .then() receives "Delivered".
*/


// ============================================================
// 3. Promise methods
// ============================================================

// resolve()  -> fulfils a Promise with a result
// reject()   -> rejects a Promise with a reason
// .then()    -> handles a fulfilled Promise
// .catch()   -> handles a rejected Promise
// .finally() -> runs after the Promise settles (either way)
