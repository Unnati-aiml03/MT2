const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Array to store employee records
let employees = [
    { id: 1, name: 'Rahul Sharma', department: 'IT', salary: 60000 },
    { id: 2, name: 'Priya Verma', department: 'HR', salary: 55000 }
];

// 1. GET – Display all employee details
app.get('/employees', (req, res) => {
    res.status(200).json(employees);
});

// 2. POST – Add a new employee
app.post('/employees', (req, res) => {
    const { name, department, salary } = req.body;

    if (!name || !department || !salary) {
        return res.status(400).json({ message: 'Please provide name, department, and salary.' });
    }

    const newEmployee = {
        id: employees.length > 0 ? employees[employees.length - 1].id + 1 : 1,
        name,
        department,
        salary
    };

    employees.push(newEmployee);
    res.status(201).json({
        message: 'Employee added successfully',
        employee: newEmployee
    });
});

// 3. PUT – Update employee details using employee ID
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({ message: `Employee with ID ${id} not found.` });
    }

    const { name, department, salary } = req.body;
    if (name !== undefined) employee.name = name;
    if (department !== undefined) employee.department = department;
    if (salary !== undefined) employee.salary = salary;

    res.status(200).json({
        message: 'Employee updated successfully',
        employee
    });
});

// 4. DELETE – Remove an employee record using employee ID
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({ message: `Employee with ID ${id} not found.` });
    }

    const deletedEmployee = employees.splice(index, 1);
    res.status(200).json({
        message: 'Employee deleted successfully',
        employee: deletedEmployee[0]
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});