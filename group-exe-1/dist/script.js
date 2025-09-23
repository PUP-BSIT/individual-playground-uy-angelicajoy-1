var Department;
(function (Department) {
    Department["HR"] = "Human Resources";
    Department["IT"] = "Information Technology";
    Department["SALES"] = "Sales";
    Department["MARKETING"] = "Marketing";
    Department["FINANCE"] = "Finance";
})(Department || (Department = {}));
//TODO: UY
const Uy = {
    id: 405,
    name: "Alice",
    age: 30,
    department: Department.IT,
    salary: 70000,
    print: function () {
        console.log(`--- Employee Profile ${this.id} ---`);
        console.log(`Employee Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Department: ${this.department}`);
        console.log(`Salary: $${this.salary}`);
    },
};
Uy.print();
export {};
//# sourceMappingURL=script.js.map