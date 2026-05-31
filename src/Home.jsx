import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>React Machine Coding</h1>

      <button onClick={() => navigate("/pagination")}>
        Pagination
      </button>
    </div>
  );
};

export default Home;