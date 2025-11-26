import { HashRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Page1 from "./pages/page1";
import Page2 from "./pages/page2";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
