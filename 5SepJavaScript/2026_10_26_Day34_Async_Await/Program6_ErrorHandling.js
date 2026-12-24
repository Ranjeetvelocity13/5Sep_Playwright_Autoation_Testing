// ============================================================
// 1. Promise style: .then() / .catch() / .finally()
// ============================================================

function orderPizza() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Out of stock");
        }, 2000);
    });
}

orderPizza()
    .then((result) => console.log(result))
    .catch((error) => console.log("Order failed:", error))
    .finally(() => console.log("Counter closed"));

/*
Output:

Order failed: Out of stock
Counter closed

Explanation:

- reject() puts the Promise in the rejected state.
- .catch() receives the rejection reason.
- .finally() always runs, whether fulfilled or rejected.
*/


// ============================================================
// 2. async/await style: try...catch...finally
// ============================================================

async function eatPizza() {
    try {
        const result = await orderPizza();
        console.log(result);
    } catch (error) {
        console.log("Order failed:", error);
    } finally {
        console.log("Counter closed");
    }
}

eatPizza();

/*
Output:

Order failed: Out of stock
Counter closed

Explanation:

- If the Promise rejects, await throws the rejection reason.
- try...catch handles that thrown value, like a normal exception.
- finally runs in both cases and is useful for cleanup.

Both styles above give the same safety; choose one per codebase.
*/
