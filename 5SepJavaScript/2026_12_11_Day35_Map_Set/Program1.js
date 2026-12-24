
// WHY DO WE NEED MAP AND SET?

/*
MAP:
When we want to store data in key-value pairs,
we can use JavaScript Map.

Example:
101 - Rahul
102 - Rohit
103 - Virat

SET:
When we want to store only unique values,
we can use JavaScript Set.

Example:
8484848434
8484848423
8484848434
8484848412

Set will remove duplicate values.
*/


// ========================================
// JAVASCRIPT MAP
// ========================================

/*
What is Map?

A Map is a built-in JavaScript collection
that stores data in the form of key-value pairs.

Each key must be unique, but values can be duplicated.

Syntax:
const mapName = new Map();
*/


// Example 1: Creating an empty Map

const student = new Map();

console.log(student);


// Adding elements using set()

student.set(101, "Rohit");
student.set(102, "Amit");
student.set(103, "Rohit");

console.log(student);


// Getting values using get()

console.log(student.get(101)); // Rohit
console.log(student.get(111)); // undefined
console.log(student.get(102)); // Amit


// Duplicate keys in Map

const student1 = new Map();

student1.set(101, "Ketan");
student1.set(102, "Akshay");
student1.set(101, "Virat");

console.log(student1);

// Existing key updates its value.
// Map does not create another entry for the same key.


// Duplicate values in Map

const student2 = new Map();

student2.set(101, "Ketan");
student2.set(102, "Akshay");
student2.set(103, "Ketan");

console.log(student2);

// Duplicate values are allowed because
// Map requires unique keys, not unique values.


// Checking whether a key exists using has()

console.log(student2.has(101)); // true
console.log(student2.has(110)); // false


// Removing an element using delete()

student2.delete(103);

console.log(student2);


// Getting the number of elements using size

const student3 = new Map();

student3.set(101, "Ketan");
student3.set(102, "Akshay");
student3.set(103, "Ketan");

console.log("Total Entries:", student3.size);


// Removing all elements using clear()

// Uncomment to clear the Map.

// console.log("Before Clear:", student3.size);
// student3.clear();
// console.log("After Clear:", student3.size);


// Getting all keys using keys()

console.log(student3.keys());

for (const key of student3.keys()) {
    console.log(key);
}


// Getting all values using values()

console.log(student3.values());

for (const value of student3.values()) {
    console.log(value);
}


// Getting key-value pairs using entries()

console.log(student3.entries());

for (const entry of student3.entries()) {
    console.log(entry);
}


// Destructuring key-value pairs

for (const [key, value] of student3.entries()) {
    console.log("ID:", key, "Name:", value);
}


// Using forEach()

// forEach callback order: value first, key second

student3.forEach((value, key) => {
    console.log("ID:", key, "Name:", value);
});


// ========================================
// DIFFERENT DATA TYPES AS MAP KEYS
// ========================================

const data = new Map();

data.set(101, "Number Key");
data.set("Name", "String Key");
data.set(true, "Boolean Key");

console.log(data);

console.log(data.get(101));    // Number Key
console.log(data.get("Name")); // String Key
console.log(data.get(true));   // Boolean Key


// ========================================
// MAP WITH OBJECT AS VALUE
// ========================================

const employee = new Map();

employee.set(101, {
    name: "Rahul",
    department: "QA",
    salary: 50000
});

employee.set(102, {
    name: "Rohit",
    department: "Development",
    salary: 60000
});

employee.set(103, {
    name: "Amit",
    department: "Automation Testing",
    salary: 70000
});

console.log(employee);

console.log(employee.get(101).name);
console.log(employee.get(102).department);
console.log(employee.get(103).salary);

console.log("Total Employees:", employee.size);


// ========================================
// MAP IS ITERABLE
// ========================================

for (const [id, details] of employee) {
    console.log(
        "ID:", id,
        "Name:", details.name,
        "Department:", details.department,
        "Salary:", details.salary
    );
}

/*
 Map vs Object comparison

Feature	        Object       	       Map
Data structure	Key-value pairs	    Key-value pairs
Keys	        String or Symbol	Any data type
Size	        No built-in size    property	map.size
Add data	    obj.key = value	    map.set(key, value)
Retrieve data	obj.key	            map.get(key)
Delete data	    delete obj.key	    map.delete(key)
Clear all	    No direct           clear method	map.clear()
Iteration	    Not directlyiterable Directly iterable

Method / Property	Purpose
set()	Add or update key-value pair
get()	Retrieve value using key
has()	Check whether key exists
delete()	Delete an entry
clear()	Remove all entries
keys()	Get all keys
values()	Get all values
entries()	Get all key-value pairs
forEach()	Iterate through Map
size	Get total number of entries
*/