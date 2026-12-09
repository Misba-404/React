import ExerciseSwitcher from "./components/ExerciseSwitcher";
import { projects } from "./components/Project";
import "./App.css"

function App() {
  return (
    <>
      <ExerciseSwitcher projects={projects} />
      <h2>Select a file to get started</h2>
    </>
  );
}

export default App;