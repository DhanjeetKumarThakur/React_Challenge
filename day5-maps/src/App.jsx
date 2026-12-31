import { useState } from "react";
import EmployeeCard from "./component/EmployeeCard";
import { Box, FormControl, Select, MenuItem, InputLabel, Typography } from "@mui/material";

const App = () => {

  const initialEmployees = [
    { id: 101, name: "Rahul", email: "rahul@example.com", role: "Developer", department: "IT", active: true },
    { id: 102, name: "Priya", email: "priya@example.com", role: "Tester", department: "QA", active: true },
    { id: 103, name: "Amit", email: "amit@example.com", role: "Designer", department: "Design", active: false }
  ];


  const [displayeeEmployee, setDisplayEmployee] = useState([]);


  const handleChange = (event) => {
    let value = event.target.value;

    if (typeof value === "string") {
      return setDisplayEmployee(initialEmployees);
    }
    let filteredEmployees = initialEmployees.filter((employee) => employee.active === value);
    return setDisplayEmployee(filteredEmployees);
  }

  return (

    <div>
      <h1>Welcome to the ETM Application</h1>

      {/* Sticky Employee Filter */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1100,
          backgroundColor: "#fff",
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.08)"
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: "#1976d2"
          }}
        >
          Currently Visible Employees: {displayeeEmployee.length}
        </Typography>

        <FormControl
          size="small"
          sx={{
            width: {
              xs: "100%",
              sm: "220px"
            }
          }}
        >
          <InputLabel id="demo-simple-select-label">
            Select Employees
          </InputLabel>

          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            label="Select Employees"
            defaultValue="all"
            onChange={handleChange}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value={true}>Active</MenuItem>
            <MenuItem value={false}>Inactive</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Employee Cards */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px"
        }}
      >
        {displayeeEmployee.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            email={employee.email}
            role={employee.role}
            department={employee.department}
            active={employee.active}
          />
        ))}
      </Box>
    </div>

  );
};

export default App;
