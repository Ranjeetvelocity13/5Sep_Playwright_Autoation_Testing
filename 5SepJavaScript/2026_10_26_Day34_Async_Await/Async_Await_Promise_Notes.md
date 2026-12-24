# Async, Await & Promise in JavaScript — Detailed Notes

> Goal: understand the three ideas before starting Playwright.

| Concept | One-line meaning |
|---|---|
| **Promise** | A commitment that a result will be available later (now, later, or never). |
| **async** | Marks a function that works with Promises and always returns a Promise. |
| **await** | Waits for a Promise's result before continuing *inside the current async function*. |

> Remember: a Promise does **not** guarantee success. The order can also fail or be cancelled.

---

## 1. Real-life example: Ordering a pizza 🍕

Imagine you order a pizza at **7:00 PM**.

| Step | What happens | JavaScript equivalent |
|---|---|---|
| 1. Order the pizza | You place the order; the pizza is **not ready yet** | `new Promise(...)` → state = **pending** |
| 2. Wait for the pizza | The restaurant prepares it; it may take ~2 minutes | `setTimeout(...)` + `await` |
| 3. Pizza is ready | You receive the pizza and start eating | `resolve("Pizza is ready!")` → **fulfilled** |
| ✗ Order cancelled | The restaurant runs out of dough | `reject("Out of stock")` → **rejected** |

Connection to JavaScript:

| Real-life example | JavaScript concept |
|---|---|
| Ordering pizza — you get a *promise of delivery* | `Promise` |
| The function that manages the waiting | `async function` |
| Waiting for the pizza before eating | `await` |

---

## 2. Synchronous JavaScript (the default)

**Synchronous** = statements execute one after another, in order. Each statement finishes before the next begins.

```js
console.log("Task 1");
console.log("Task 2");
console.log("Task 3");
```

Output:

```
Task 1
Task 2
Task 3
```

JavaScript executes Task 1, then Task 2, then Task 3.

---

## 3. Asynchronous JavaScript

Now add a delay with `setTimeout()`.

```js
console.log("Task 1");

setTimeout(() => {
    console.log("Task 2");
}, 2000);

console.log("Task 3");
```

Output:

```
Task 1
Task 3
Task 2
```

**Why?**

1. JavaScript prints `Task 1`.
2. `setTimeout()` *schedules* the `Task 2` callback to run after ~2 seconds.
3. JavaScript does **not** wait — it continues and prints `Task 3`.
4. After the delay, the callback runs and prints `Task 2`.

> Key lesson: asynchronous operations let JavaScript keep working instead of blocking while waiting.
>
> `setTimeout()` schedules a callback. By itself it does **not** return a Promise.

---

## 4. What is a Promise?

A **Promise** is a JavaScript object that represents the *future result* of an operation.

### Three states

| State | Meaning |
|---|---|
| **Pending** | The result is not ready yet. |
| **Fulfilled** | The operation succeeded. |
| **Rejected** | The operation failed. |

A Promise settles **once** and cannot change afterwards.

### Creating a Promise

```js
const pizzaOrder = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Pizza is ready!");
    }, 2000);

});

pizzaOrder.then((result) => {
    console.log(result);
});
```

Output after ~2 seconds:

```
Pizza is ready!
```

### Understanding the code

| Part | Meaning |
|---|---|
| `new Promise()` | Creates a Promise (executor function runs immediately). |
| `setTimeout()` | Simulates the time needed to prepare the pizza. |
| `resolve(...)` | Signals **success** and delivers the value. |
| `reject(...)` | Signals **failure** and delivers the reason. |
| `.then(...)` | Runs the callback when the Promise is **fulfilled**. |

> For now, focus on `resolve()` and `.then()`. Error handling with `reject()` comes later.

### Promise methods overview

| Method | Purpose |
|---|---|
| `resolve()` | Fulfils a Promise with a result. |
| `reject()` | Rejects a Promise with a reason. |
| `.then()` | Handles a fulfilled Promise. |
| `.catch()` | Handles a rejected Promise. |
| `.finally()` | Runs after the Promise settles, fulfilled **or** rejected. |

---

## 5. What is `async`?

`async` is placed **before** a function to make it an async function.

```js
async function orderPizza() {
    return "Pizza is ready!";
}

console.log(orderPizza());
```

Output (exact display depends on the environment):

```
Promise { 'Pizza is ready!' }
```

**Why a Promise instead of a plain string?**

Because an **async function always returns a Promise**, even when you `return` a normal value. JavaScript wraps that value in an already-fulfilled Promise.

To get the actual value, attach `.then()`:

```js
async function orderPizza() {
    return "Pizza is ready!";
}

orderPizza().then((result) => {
    console.log(result);
});
```

Output:

```
Pizza is ready!
```

> If an error is thrown inside an async function, the returned Promise is **rejected**.

---

## 6. What is `await`?

`await` waits for a Promise to settle successfully and gives you its **fulfilled value**. If the Promise rejects, `await` **throws** the rejection reason.

```js
function orderPizza() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Pizza is ready!");
        }, 2000);

    });
}

async function eatPizza() {

    console.log("1. Ordering pizza");

    const result = await orderPizza();

    console.log("2.", result);

    console.log("3. Start eating pizza");
}

eatPizza();
```

Output:

```
1. Ordering pizza
// (wait ~2 seconds)
2. Pizza is ready!
3. Start eating pizza
```

### How it works

1. `eatPizza()` starts executing.
2. It prints `1. Ordering pizza`.
3. `orderPizza()` returns a Promise (state = pending).
4. `await` **suspends `eatPizza()`** until that Promise settles.
5. Once fulfilled, `result` receives `"Pizza is ready!"`.
6. The remaining statements execute.

> **Important:** `await` pauses the current **async function** — *not* the entire JavaScript program. Other code keeps running.

**Rules to remember**

- `await` is normally used inside an `async` function (also allowed at the top level of ES modules).
- It does not block the whole program — only the current async function.
- If the Promise rejects, `await` throws — handle it with `try...catch`.

---

## 7. Comparison table

| Concept | Simple meaning | Example |
|---|---|---|
| Promise | Represents a future result | `new Promise(...)` |
| `resolve()` | Signals successful completion | `resolve("Done")` |
| `reject()` | Signals failure | `reject("Failed")` |
| `async` | Declares an async function | `async function demo() { }` |
| `await` | Waits for a Promise's result | `const result = await task()` |
| `.then()` | Handles a fulfilled Promise | `task().then(...)` |

---

## 8. Handling errors (`reject` + `try...catch`)

Two styles give the same safety.

**Promise style — `.catch()`**

```js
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
```

**async/await style — `try...catch`**

```js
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
```

Both print:

```
Order failed: Out of stock
Counter closed
```

> `finally` runs whether the Promise fulfilled or rejected — good for cleanup.

---

## 9. Practice exercise

**Predict the output before running** the code.

```js
function getMarks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(90);
        }, 2000);
    });
}

async function displayMarks() {
    console.log("Checking marks");

    const marks = await getMarks();

    console.log("Marks:", marks);
    console.log("Result received");
}

displayMarks();
console.log("Next task");
```

**Question:** What will print, and in what order?

<details>
<summary>Show answer</summary>

```
Checking marks
Next task
// (approximately 2 seconds later)
Marks: 90
Result received
```

**Why?** `displayMarks()` pauses at `await getMarks()`. JavaScript continues with `console.log("Next task")`. When the Promise fulfils, `displayMarks()` resumes and prints the marks.
</details>

---

## 10. Common beginner mistakes

| Mistake | Problem | Fix |
|---|---|---|
| Forgetting `await` | You get a `Promise` object instead of the value | Add `await`, or use `.then()` |
| Using `await` in a non-async function | `SyntaxError` | Mark the function `async` |
| Assuming `setTimeout` is a Promise | It returns a timeout id, not a Promise | Wrap it in `new Promise(...)` |
| Not handling rejection | Unhandled promise rejection | Add `.catch()` or `try...catch` |
| Thinking `await` blocks everything | Other code still runs | Remember: only the current async function pauses |

---

## 11. Why this matters before Playwright

Playwright performs many **asynchronous** browser actions. Navigating to a website takes time, so it returns a Promise:

```js
await page.goto("https://example.com");
```

`page.goto()` returns a Promise, and `await` waits for the navigation to finish before the next statement runs.

| Playwright action | Returns |
|---|---|
| `page.goto(url)` | Promise |
| `page.click(selector)` | Promise |
| `locator.fill(text)` | Promise |
| `expect(locator).toBeVisible()` | Promise |

---

## 12. Final revision

- A **Promise** represents a future result (pending → fulfilled / rejected).
- **`async`** makes a function return a Promise.
- **`await`** waits for a Promise's result inside an async function.
- Together they let us write asynchronous code in a clear, readable way.
- Handle failures with `.catch()` or `try...catch`.
