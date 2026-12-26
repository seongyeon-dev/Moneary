import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Header title="홈" />
      </div>
    </div>
  );
}

export default App;