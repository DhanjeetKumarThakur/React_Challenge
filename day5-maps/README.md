
## Task 1: Dynamic Employee Directory (Day 5)
Create an employee directory using this initial data:
```
const initialEmployees = [
    {
        id: 101,
        name: "Rahul",
        email: "rahul@example.com",
        role: "Developer",
        department: "IT",
        active: true
    },
    {
        id: 102,
        name: "Priya",
        email: "priya@example.com",
        role: "Tester",
        department: "QA",
        active: true
    },
    {
        id: 103,
        name: "Amit",
        email: "amit@example.com",
        role: "Designer",
        department: "Design",
        active: false
    }
];
```

Requirements:
- Render employees using map().
- Create a reusable EmployeeCard.
- Use employee IDs as keys.
- Display employee details.
- Display Active/Inactive status.
Task 2: Employee Filtering (Day 5)
Implement:
- Show All Employees.
- Show Active Employees.
- Show Inactive Employees.
Also display the count of currently visible employees.
