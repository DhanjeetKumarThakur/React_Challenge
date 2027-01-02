import EmployeeDashboard from "./component/EmployeeDashboard";

/*
const App = () => {

  const [showDashboard, setShowDashboard] = useState(true);

  return (
    <>
      <Button onClick={() => setShowDashboard(prev => !prev)}>
        Toggle Dashboard
      </Button>

      {showDashboard && <EmployeeDashboard />}
    </>
  );
};

*/

const App = () => {
  return (
    <>
      <EmployeeDashboard />
    </>
  )
}
export default App;
