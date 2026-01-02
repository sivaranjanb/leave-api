const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/leaves', (req, res) => {
  res.json([
    { "employeeId": "E123", "employeeName": "Siva Ranjan", "leaveBalance": 12 },
    { "employeeId": "E124", "employeeName": "Abhijit Kumar", "leaveBalance": 8 },
    { "employeeId": "E125", "employeeName": "Priya Singh", "leaveBalance": 10 },
    { "employeeId": "E126", "employeeName": "Rahul Sharma", "leaveBalance": 5 },
    { "employeeId": "E127", "employeeName": "Anita Das", "leaveBalance": 15 }
  ]);
});

app.listen(port, () => console.log(`API running on port ${port}`));
