
// ========================================
// WHAT IS SET?
// ========================================

/*
A Set is a built-in JavaScript collection
used to store unique values.

It does not allow duplicate values.

Syntax:
const setName = new Set();
*/


// 1. Creating an empty Set

const number = new Set();

console.log(number);


// 2. Adding elements using add()

number.add(10);
number.add(20);
number.add(30);

console.log(number);


// 3. Duplicate values in Set

const number1 = new Set();

number1.add(10);
number1.add(20);
number1.add(30);
number1.add(10); // Duplicate value ignored
number1.add(20); // Duplicate value ignored
number1.add(40);

console.log(number1);

// Output: Set(4) { 10, 20, 30, 40 }


// 4. Checking whether an element exists using has()

console.log(number1.has(10)); // true
console.log(number1.has(50)); // false


// 5. Removing an element using delete()

number1.delete(30);

console.log(number1);


// 6. Getting the number of elements using size

console.log("Total Elements:", number1.size);


// 7. Removing all elements using clear()

// Uncomment to remove all elements.

// number1.clear();

// console.log(number1);


// 8. Iterating through a Set using for...of

const colors = new Set();

colors.add("Red");
colors.add("Green");
colors.add("Blue");

for (const color of colors) {
    console.log(color);
}

console.log("--------------------");


// 9. Iterating through a Set using forEach()

colors.forEach((value) => {
    console.log(value);
});


// 10. Converting an Array into a Set

const student = [
    "Amit",
    "Rahul",
    "Priya",
    "Rohit",
    "Rahul",
    "Priya"
];

console.log("Original Array:", student);

const unique = new Set(student);

console.log("Unique Students:", unique);


// 11. Converting Set into Array

const uniqueStudents = [...unique];

console.log("Converted Array:", uniqueStudents);


// ========================================
// REAL-WORLD EXAMPLE: ATTENDANCE SYSTEM
// ========================================

const attendance = new Set();

function markAttendance(studentName) {

    if (attendance.has(studentName)) {

        console.log(studentName, "is already marked present");

    } else {

        attendance.add(studentName);

        console.log(studentName, "Attendance marked successfully");

    }
}

markAttendance("Rahul");
markAttendance("Rahul");
markAttendance("Amit");
markAttendance("Priya");

console.log("Total Present Students:", attendance.size);

console.log("Attendance List:");

for (const student of attendance) {
    console.log(student);
}
