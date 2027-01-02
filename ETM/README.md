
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

## Task 2: Employee Filtering (Day 5)
Implement:
- Show All Employees.
- Show Active Employees.
- Show Inactive Employees.
Also display the count of currently visible employees.

## Task 3: Add Employee Form (Day 6)
Create a form containing:
| Field | Input Type |
|---|---|
| Name | Text |
| Email | Email |
| Role | Select |
| Department | Select |
| Active | Checkbox |

Requirements:
- Use controlled components.
- Manage form information using an object in useState.
- Implement a reusable handleChange function wherever appropriate.
- Handle form submission.
- Prevent default browser behaviour.
- Add basic validation.

## Task 4: Add Employee to Directory
When the user submits a valid form:
1. Generate a unique employee ID.
2. Add the new employee to the existing employee list.
3. Display the newly added employee.
4. Reset the form after successful submission.
Hint: Think about how we update arrays immutably using the spread operator.

## Day 7 practical assignment
Assignment: Employee Dashboard with useEffect

Implement these three requirements:
1. Document title: Update the browser tab title whenever the employee count changes.
2. Window resize listener: Track the browser's current window width in state.
3. Cleanup: Remove the resize event listener when the component unmounts.
Suggested component structure: