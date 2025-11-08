import "./style/index.css";
import GeneratePassBtn from "./components/GeneratePassBtn.jsx";
import GeneratePasswordOutput from "./components/GeneratePasswordOutput.jsx";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">GEN-PASS</h1>

      <GeneratePasswordOutput />

      <GeneratePassBtn />
    </div>
  );
}

export default App;
