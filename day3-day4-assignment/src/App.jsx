import { Box, Typography, FormGroup, FormControlLabel, Switch } from "@mui/material";
import EmployeeCard from "./component/EmployeeCard";
import { useState } from "react";
import Counter from "./component/Counter";

const App = () => {

  const [details, setDetails] = useState(true);

  const handleChange = () => setDetails(prevDetails => !prevDetails)
  return (
    <>
      <Counter />
      <Typography variant="h4" sx={{ mb: 3 }}>Employee Directory</Typography>
      <FormGroup>
        <FormControlLabel control={<Switch onChange={handleChange} />} label={details ? 'Hide Employee' : 'Show Employee'} />
      </FormGroup>

      <Box sx={{ padding: '10px', display: 'flex' }}>



        {
          details && (
            <Box>
              <EmployeeCard
                name="Rahul Sharma"
                role="Java Developer"
                department="IT"
              />

              <EmployeeCard
                name="Priya Sharma"
                role="QA Engineer"
                department="Testing"
              />
            </Box>
          )
        }


      </Box>
    </>
  );
};

export default App;