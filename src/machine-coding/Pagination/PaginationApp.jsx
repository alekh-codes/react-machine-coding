import "./style.css";
import { useState, useEffect } from "react";
import Pagination from "./Pagination.jsx";

export default function PaginationApp() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  useEffect(() => {
    async function getData() {
      const data = await fetch("https://dummyjson.com/products?limit=500");
      const response = await data.json();
      setProducts(response.products);
    }
    getData();
  }, []);
  const itemPerpage = 8;
  const totalProducts = products.length;
  const noOfPage = Math.ceil(totalProducts / itemPerpage);
  const start = currentPage * itemPerpage;
  const end = start + itemPerpage;
  const handlePages = (n) => {
    setCurrentPage(n);
  };
  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };
  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };
  return !products.length ? (
    <p>no data available</p>
  ) : (
    <Pagination
      products={products}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      itemPerpage={itemPerpage}
      totalProducts={totalProducts}
      noOfPage={noOfPage}
      start={start}
      end={end}
      handlePages={handlePages}
      handleNext={handleNext}
      handlePrev={handlePrev}
    />
  );
}
