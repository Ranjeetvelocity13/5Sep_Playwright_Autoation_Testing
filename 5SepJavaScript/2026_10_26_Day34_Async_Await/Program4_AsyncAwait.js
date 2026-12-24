// ============================================================
// 1. async makes a function return a Promise
// ============================================================

async function orderPizza() {
    return "Pizza is ready!";
}

console.log(orderPizza());

/*
Output (exact display depends on the environment):

Promise { 'Pizza is ready!' }

Explanation:

- An async function ALWAYS returns a Promise.
- Returning a normal value is wrapped in an already-fulfilled Promise.
- To read the actual value, use .then().
*/

orderPizza().then((result) => {
    console.log(result);
});

/*
Output:

Pizza is ready!
*/


// ============================================================
// 2. await waits for the Promise's result
// ============================================================

function makePizza() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Pizza is ready!");
        }, 2000);

    });
}

async function eatPizza() {

    console.log("1. Ordering pizza");

    const result = await makePizza();

    console.log("2.", result);

    console.log("3. Start eating pizza");
}

eatPizza();

/*
Output:

1. Ordering pizza
// wait approximately 2 seconds
2. Pizza is ready!
3. Start eating pizza

Explanation:

1. eatPizza() starts executing.
2. It prints "1. Ordering pizza".
3. makePizza() returns a Promise.
4. await suspends eatPizza() until the Promise settles.
5. Once fulfilled, result receives "Pizza is ready!".
6. The remaining statements execute.

Important:
await pauses the current async function, NOT the entire JavaScript program.
*/


// ============================================================
// 3. await on a plain (non-Promise) value
// ============================================================

async function getPizza() {

    console.log("Ordering pizza");

    let result = await orderPizza(); // already a Promise

    console.log(result);
    console.log("Eat pizza");
}

getPizza();

/*
Output:

Ordering pizza
Pizza is ready!
Eat pizza
*/
