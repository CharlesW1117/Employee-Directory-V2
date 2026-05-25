import express from "express";
const router = express.Router();
export default router;

import employees from "../db/employees.js";

// GET /employees and POST /employees
router
  .route("/")
  .get((req, res) => {
    res.send(employees);
  })
  .post((req, res) => {
    if (!req.body) return res.status(400).send("Request body is required.");

    const { name } = req.body;
    if (!name) return res.status(400).send("Request body requires name.");

    const newEmployee = {
      id: employees.length + 1,
      name,
    };

    employees.push(newEmployee);
    res.status(201).send(newEmployee);
  });

// GET /employees/:id
router.route("/:id").get((req, res) => {
  const { id } = req.params;
  const employee = employees.find(e => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

// GET /employees/random
router.route("/random").get((req, res) => {
  const random = employees[Math.floor(Math.random() * employees.length)];
  res.send(random);
});
