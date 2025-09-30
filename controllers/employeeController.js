const Employee = require('../models/Employee');

exports.getEmployees = async (req, res) => {
  const employees = await Employee.find().populate('department');
  res.json(employees);
};

exports.createEmployee = async (req, res) => {
  const { firstName, lastName, department } = req.body;
  const employee = new Employee({ firstName, lastName, department });
  await employee.save();
  res.status(201).json(employee);
};
