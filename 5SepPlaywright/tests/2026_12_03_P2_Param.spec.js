
import { test, expect } from "@playwright/test";
import studentData from "../TestData/studentData.json";

// Nested JSON Parameterization in Playwright

// Outer loop: Iterate through each student
for (const student of studentData.students) {

    // Create a separate test case for each student
    test(`Student - ${student.studentId}`, async ({ page }) => {

        // Access student ID
        console.log("Student ID:", student.studentId);

        // Access nested personalDetails object
        console.log("First Name:", student.personalDetails.firstName);

        // Access nested courseDetails object
        console.log("Course:", student.courseDetails.courseName);
        console.log("Fees:", student.courseDetails.fees);

        // Inner loop: Iterate through each student's subjects
        for (const subject of student.subjects) {

            console.log("Subject:", subject.subjectName);
            console.log("Marks:", subject.marks);
        }
    });
}
