// ============================================================
// Practice Exercise
// ============================================================
// Predict the output BEFORE running the code.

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

/*
Correct output:

Checking marks
Next task
// approximately 2 seconds later
Marks: 90
Result received

Why?
- displayMarks() pauses at await getMarks().
- JavaScript continues with console.log("Next task").
- When the Promise fulfils, displayMarks() resumes and prints the marks.
*/
