import { useState } from "react";
import EmployeeCard from "./component/EmployeeCard";
import { Box, FormControl, Select, MenuItem, InputLabel, Typography } from "@mui/material";
import Mera_EmployeeForm from "./Mera_EmployeeForm";

const Mera_App = () => {

    const initialEmployees = [
        { id: 101, name: "Rahul", email: "rahul@example.com", role: "Developer", department: "IT", active: true },
        { id: 102, name: "Priya", email: "priya@example.com", role: "Tester", department: "QA", active: true },
        { id: 103, name: "Amit", email: "amit@example.com", role: "Designer", department: "Design", active: false }
    ];


    //const [displayeeEmployee, setDisplayEmployee] = useState(initialEmployees);

    const [employees, setEmployees] = useState(initialEmployees);
    const [filter, setFilter] = useState("all");

    // const handleChange = (event) => {
    //   let value = event.target.value;

    //   let filteredEmployees = [];

    //   if (typeof value === "boolean") {
    //     filteredEmployees = displayeeEmployee.filter((employee) => employee.active === value);
    //   } else {
    //     return setDisplayEmployee(initialEmployees);
    //   }

    //   return setDisplayEmployee(filteredEmployees);
    // }


    // Filter employees
    const handleChange = (event) => {

        const value = event.target.value;

        setFilter(value);

        if (value === "all") {
            setEmployees(initialEmployees);
        }
        else if (value === "active") {
            setEmployees(
                initialEmployees.filter(employee => employee.active === true)
            );
        }
        else if (value === "inactive") {
            setEmployees(
                initialEmployees.filter(employee => employee.active === false)
            );
        }
    };

    // const addEmployee = (newEmployee) => {
    //   setDisplayEmployee(prevEmployees => [...prevEmployees, newEmployee]);
    // };


    // Add new employee
    const addEmployee = (newEmployee) => {

        const updatedEmployees = [...initialEmployees, newEmployee];

        // Update original employee list
        initialEmployees.push(newEmployee);

        // Reapply current filter
        if (filter === "active") {
            setEmployees(
                updatedEmployees.filter(employee => employee.active === true)
            );
        }
        else if (filter === "inactive") {
            setEmployees(
                updatedEmployees.filter(employee => employee.active === false)
            );
        }
        else {
            setEmployees(updatedEmployees);
        }
    };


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
                    {/* Currently Visible Employees: {displayeeEmployee.length} */}

                    Currently Visible Employees : {employees.length}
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
                        value={filter}
                        onChange={handleChange}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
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
                {employees.map((employee) => (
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

            <Box>
                <Mera_EmployeeForm handleAddEmployee={addEmployee} />
            </Box>
        </div>

    );
};

export default Mera_App;
