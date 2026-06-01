import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import PaginationApp from "./machine-coding/Pagination/PaginationApp";
import ProgressApp from "./machine-coding/ProgressBar/ProgressApp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pagination" element={<PaginationApp />} />
        <Route path="/progressbar" element={<ProgressApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
