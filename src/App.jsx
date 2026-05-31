import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import PaginationApp from "./machine-coding/Pagination/PaginationApp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pagination" element={<PaginationApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;