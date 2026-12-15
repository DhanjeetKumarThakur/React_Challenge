import MyApproach from './component/MyApproach';
import Divider from '@mui/material/Divider';
import BetterApproach from './component/BetterApproach'
import Chip from '@mui/material/Chip';


const App = () => {
  return (
    <>
      <MyApproach />
      <Divider>
        <Chip label="Better Approach" size="medium" variant="outlined" />
      </Divider>
      <BetterApproach />
    </>
  )
}

export default App;