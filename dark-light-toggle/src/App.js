import Navbar from "./components/Navbar";
import "./styles.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <h1>Welcome to Theme Weaver</h1>
        <p>Choose your preferred theme from the top right.</p>
      </main>
    </div>
  );
}

export default App;
