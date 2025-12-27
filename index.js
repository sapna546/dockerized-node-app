const express = require('express');

const app = express();

// Route
app.get("/", (req, res) => {
    res.json([
        {
            id: 1,
            employeeName: "Farzeen",
            employeeSalary: 7000
        },
        {
            id: 2,
            employeeName: "Ayaan",
            employeeSalary: 8500
        },
        {
            id: 3,
            employeeName: "Sara",
            employeeSalary: 9200
        },
        {
            id: 4,
            employeeName: "Rina",
            employeeSalary: 7000,
        }
    ]);
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:4000}`);
});


