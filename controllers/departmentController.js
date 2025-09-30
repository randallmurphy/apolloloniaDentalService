const Department = require('../models/Department');

exports.getDepartments = async (req, res) => {
  const departments = await Department.find();
  res.json(departments);
};

exports.createDepartment = async (req, res) => {
  const { name } = req.body;
  const department = new Department({ name });
  await department.save();
  res.status(201).json(department);
};
