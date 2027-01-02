import { useState, useEffect } from "react";
import { Box, FormControl, Select, MenuItem, InputLabel, Typography } from "@mui/material";
import EmployeeCard from './EmployeeCard';
import EmployeeForm from './EmployeeForm';

const initialEmployees = [
    { id: 101, name: "Rahul", email: "rahul@example.com", role: "Developer", department: "IT", active: true },
    { id: 102, name: "Priya", email: "priya@example.com", role: "Tester", department: "QA", active: true },
    { id: 103, name: "Amit", email: "amit@example.com", role: "Designer", department: "Design", active: false }
];

const EmployeeDashboard = () => {

    const [employees, setEmployees] = useState(initialEmployees);
    const [filter, setFilter] = useState("all");

    const handleChange = (event) => {
        setFilter(event.target.value);
    };

    const addEmployee = (newEmployee) => {
        setEmployees(prevEmployees => [...prevEmployees, newEmployee]);
    };

    const visibleEmployees = employees.filter(employee => {
        if (filter === "active") return employee.active;
        if (filter === "inactive") return !employee.active;
        return true;
    });

    /*

    Two major mistakes i did the below code
    1. Unrelated effects are inside the useEffect
    2. One effect is used in useEffect. All related code 

    useEffect(() => {

        //1. Document title: Update the browser tab title whenever the employee count changes.
        document.title = `Only ${visibleEmployees.length} Employee`;

        // 2. Window resize listener: Track the browser's current window width in state.
        
            
            window.addEventListener("resize", (event) => console.log('Window resized value', event.target.innerWidth,
                "x",
                event.target.innerHeight)
            );
        

    // You can also read window.innerWidth and window.innerHeight directly without using event:
    const eventListner = window.addEventListener("resize", () => {
        console.log(`Window resized value: ${window.innerWidth} x ${window.innerHeight}`);
    });

    // 3. Cleanup: Remove the resize event listener when the component unmounts.
        return () => {
            window.removeEventListener("resize", eventListner);
            console.log("Remove Window Listener");
        }

        }, [visibleEmployees.length])

*/

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Effect 1: Synchronize document title
    useEffect(() => {
        document.title = `Employees: ${visibleEmployees.length}`;
    }, [visibleEmployees.length]);

    // Effect 2: Synchronize browser window width
    useEffect(() => {

        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        console.log("Resize listener registered");

        return () => {
            window.removeEventListener("resize", handleResize);

            console.log("Resize listener removed");
        };

    }, []);

    return (
        <>
            <Box>
                <Box>
                    <Typography variant="h4" sx={{ fontFamily: "emoji" }}> Welcome to the ETM Application</Typography>


                    {/* Sticky Employee Filter */}
                    <Box
                        sx={{
                            position: "sticky",
                            top: 0,
                            zIndex: 1100,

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
                            Total Employees: {visibleEmployees.length}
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
                        {visibleEmployees.map(employee => (
                            <EmployeeCard
                                key={employee.id}
                                employee={employee}
                            />
                        ))}

                    </Box>

                    <Box>
                        <EmployeeForm handleAddEmployee={addEmployee} />
                    </Box>
                </Box>


            </Box>
        </>
    );
};

export default EmployeeDashboard;