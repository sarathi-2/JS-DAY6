// 5 Real-Time JavaScript Questions
// Topic : Array + Object + HOF + Spread

// 1. Student Attendance System

let presentStudents = ["Rahul", "Naveen", "Kumar"];
let absentStudents = ["Arun", "Vijay"];

// Merge arrays using spread operator
let allStudents = [...presentStudents, ...absentStudents];

// Add new student
allStudents.push("Suresh");

console.log("Final Student List:");
console.log(allStudents);

// 2. E-Commerce Cart

let mobile = {
    brand: "Samsung",
    price: 25000
};

let charger = {
    chargerType: "Fast Charger",
    chargerPrice: 1500
};

// Merge objects using spread operator
let cartDetails = {
    ...mobile,
    ...charger,
    deliveryDate: "20-May-2026"
};

console.log("Final Cart Object:");
console.log(cartDetails);


// 3. Food Delivery App

function orderFood(...items) {

    console.log("Total items ordered:", items.length);

    console.log("First item:", items[0]);

    console.log("Last item:", items[items.length - 1]);
}

orderFood("Pizza", "Burger", "Shawarma", "Juice");


// 4. Employee Salary Filter

let employees = [
    {
        name: "Rahul",
        salary: 45000
    },
    {
        name: "Naveen",
        salary: 60000
    },
    {
        name: "Arun",
        salary: 75000
    },
    {
        name: "Kumar",
        salary: 40000
    }
];

// Filter salary above 50000

let highSalaryEmployees = employees.filter(
    employee => employee.salary > 50000
);

console.log("Employees with Salary Above 50000:");
console.log(highSalaryEmployees);


// 5. Online Game Score Board

let scores = [100, 200, 150, 300, 250];

// Find total using reduce()
let totalScore = scores.reduce(
    (total, score) => total + score,
    0
);

console.log("Final Total Score:");
console.log(totalScore);