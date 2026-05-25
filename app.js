import express from "express";
const app = express();
export default app;

import employees from "./db/employees.js";

// Body-parsing middleware
// This tells Express to parse and read JSON request bodies
app.use(express.json());

// Logging middleware = just log all of the requests that come through
// `app.use` means use this middleware for all requests (app-level middleware)
// `next` is a function that means: pass the request to the next middleware
app.use((req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

// POST /employees adds a new employee with the provided name from the request body
// Send 400 if request body or name is not correctly provided
// Send 201 with the new employee if name is correctly provided
// The new employee's ID should be unique (using the array index is fine!)
app.post("/employees", (req, res) => {
  if (!req.body || !req.body.name) {
    return res.status(400).send("Request body requires name.");
  }

  const newEmployee = {
    id: employees.length + 1,
    name: req.body.name,
  };

  employees.push(newEmployee);
  res.status(201).send(newEmployee);
});

// A catch-all error-handling middleware sends status 500 for uncaught errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Internal Server Error");
});
