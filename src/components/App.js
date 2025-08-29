import "../App.css";
import Rating from "./Rating";
import List from "./List";
function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Оцените наш сервис</h1>
      <Rating />

      <h1 style={{ textAlign: "center" }}>Задание 2</h1>
      <List />
    </div>
  );
}

export default App;
