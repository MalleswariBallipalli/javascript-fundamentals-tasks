
let marks = 75;

console.log("===== Task 1 =====");

let result = marks >= 35 ? "Pass" : "Fail";
console.log("Result :", result);

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("No Grade");
}




console.log("===== Task 2 =====");

let salary = 25000;
let bonus = salary * 0.10;
let finalSalary = salary + bonus;

console.log("Original Salary :", salary);
console.log("Bonus :", bonus);
console.log("Final Salary :", finalSalary);




console.log("===== Task 3 =====");

let email = "admin@gmail.com";
let password = "12345";

if (email === "admin@gmail.com" && password === "12345") {
    console.log("Login Success");
} else {
    console.log("Login Failed");
}



console.log("===== Task 4 =====");

let price = 2000;

let finalAmount = price > 1000
    ? price - (price * 0.20)
    : price;

console.log("Original Price :", price);
console.log("Final Amount :", finalAmount);



console.log("===== Task 5 =====");

let products = ["Laptop", "Mobile", "Mouse", "Keyboard"];

console.log("First Product :", products[0]);
console.log("Last Product :", products[products.length - 1]);
console.log("Total Products :", products.length);



console.log("===== Task 6 =====");

let employee = {
    name: "Naveen",
    department: "Development",
    salary: 30000
};

console.log("Employee Details :", employee);
console.log("Employee Name :", employee.name);
console.log("Employee Salary :", employee.salary);



console.log("===== Task 7 =====");

let shirt = 500;
let pant = 1000;
let shoe = 1500;

let totalBill = shirt + pant + shoe;
let discount = totalBill * 0.10;
let finalBill = totalBill - discount;

console.log("Total Bill :", totalBill);
console.log("Discount :", discount);
console.log("Final Amount :", finalBill);




console.log("===== Task 8 =====");

let age = 19;

if (age >= 18) {
    console.log("Eligible for Voting");
} else {
    console.log("Not Eligible");
}




console.log("===== Task 9 =====");

let a = 10;

console.log("Initial Value :", a);

a++;
console.log("After a++ :", a);

++a;
console.log("After ++a :", a);

a--;
console.log("After a-- :", a);

--a;
console.log("After --a :", a);



console.log("===== Task 10 =====");

let isPresent = true;
let completedTask = true;

if (isPresent && completedTask) {
    console.log("Eligible for Salary");
} else {
    console.log("Not Eligible");
}




console.log("===== Bonus Task =====");

let employeeData = {
    id: 101,
    name: "John",
    department: "Development",
    salary: 35000,
    experience: 2
};

console.log("Employee ID :", employeeData.id);
console.log("Employee Name :", employeeData.name);
console.log("Department :", employeeData.department);
console.log("Salary :", employeeData.salary);
console.log("Experience :", employeeData.experience, "Years");

let employeeBonus = employeeData.salary * 0.10;
let employeeFinalSalary = employeeData.salary + employeeBonus;

console.log("Bonus :", employeeBonus);
console.log("Final Salary :", employeeFinalSalary);

let performanceStatus =
    employeeData.experience >= 2 ? "Good" : "Average";

console.log("Performance Status :", performanceStatus);