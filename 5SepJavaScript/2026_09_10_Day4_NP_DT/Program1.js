// ============================================================
// 1. Non-Primitive Data Types
// ============================================================

// Non-primitive data types are used to store complex data
// or collections of multiple values.
//
// Main non-primitive data types:
// 1. Object
// 2. Array
// 3. Function


// ============================================================
// 2. Object
// ============================================================

// An object is a collection of related data stored
// in key-value pairs.
//
// Key   → Property name
// Value → Property value
//
// Example:
// name: "John Doe"
// name → Key / Property name
// "John Doe" → Value / Property value


// ============================================================
// 3. Object Syntax
// ============================================================

/*
let/const objectName = {
    key1: value1,
    key2: value2,
    key3: value3
};
*/


// ============================================================
// 4. Creating an Object
// ============================================================

let employee = {
    name: "John Doe",
    department: "Engineering",
    salary: 90000
};

console.log(employee);


// ============================================================
// 5. Accessing Object Properties
// ============================================================

// There are two common ways to access object properties:
//
// 1. Dot Notation
// 2. Bracket Notation


// ============================================================
// 6. Dot Notation
// ============================================================

// Syntax:
// objectName.propertyName

console.log(employee.name);
console.log(employee.department);
console.log(employee.salary);


// ============================================================
// 7. Bracket Notation
// ============================================================

// Syntax:
// objectName["propertyName"]

console.log(employee["name"]);
console.log(employee["department"]);
console.log(employee["salary"]);


// ============================================================
// 8. Update Object Property
// ============================================================

// Existing object properties can be updated.
//
// Syntax:
// objectName.propertyName = newValue;

employee.salary = 95000;

console.log(employee.salary);
console.log(employee);


// ============================================================
// 9. Add New Property
// ============================================================

// A new property can be added to an existing object.
//
// Syntax:
// objectName.newProperty = value;

employee.city = "Pune";

console.log(employee);


// ============================================================
// 10. Delete Object Property
// ============================================================

// The delete operator is used to remove a property
// from an object.
//
// Syntax:
// delete objectName.propertyName;

delete employee.department;

console.log(employee);


// ============================================================
// 11. Student Object Example
// ============================================================

let student = {
    rollNo: 101,
    name: "Rahul",
    course: "Playwright",
    fees: 25000,
    isPlaced: true
};

console.log(student);


// Accessing student properties

console.log(student.rollNo);
console.log(student.name);
console.log(student.course);
console.log(student.fees);
console.log(student.isPlaced);


// Adding a new property

student.lang = "JavaScript";

console.log(student);


// ============================================================
// 12. Object with Different Data Types
// ============================================================

// An object can contain different types of values.
//
// Number
// String
// Boolean
// Array
// Object
// etc.

let product = {
    id: 1001,
    name: "Seeds",
    sku: "Test123",
    price: 50,
    units: 10,
    isAvailable: true
};


// ============================================================
// 13. Practical Object Example
// ============================================================

// Calculate total inventory value

let totalValue = product.price * product.units;

console.log(totalValue);


// Using String Concatenation

console.log("Product Name: " + product.name);
console.log("Price: " + product.price);
console.log("Units: " + product.units);


// Using Template Literals

console.log(`Product Name: ${product.name}`);
console.log(`Price: ${product.price}`);
console.log(`Units: ${product.units}`);


// ============================================================
// 14. typeof Object
// ============================================================

// typeof is used to check the data type of a value.

console.log(typeof product);

// Output:
// object


// ============================================================
// 15. Important Points About Objects
// ============================================================

// 1. Object stores data in key-value pairs.
//
// 2. Keys are also called property names.
//
// 3. Values can be of different data types.
//
// 4. Object properties can be accessed using:
//    - Dot notation
//    - Bracket notation
//
// 5. Existing properties can be updated.
//
// 6. New properties can be added.
//
// 7. Properties can be deleted.
//
// 8. Objects are commonly used in automation testing
//    to store test data.
//
// Example:
//
// let user = {
//     username: "Admin",
//     password: "admin123",
//     valid: true
// };
//
// This type of object is commonly used in
// data-driven testing.