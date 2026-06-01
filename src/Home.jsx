import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="head-container">
      <h1>React Machine Coding</h1>
      <div className="boxes">
        <button onClick={() => navigate("/pagination")}>Pagination</button>
      </div>
      <div className="boxes">
        <button onClick={() => navigate("/progressbar")}>Progress Bar</button>
      </div>
    </div>
  );
};

export default Home;
