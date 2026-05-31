const Pagination = ({
    products,
    currentPage,
    setCurrentPage,
    itemPerpage,
    totalProducts,
    noOfPage,
    start,
    end,
    handlePages,
    handleNext,
    handlePrev,
  }) => {
    return (
      <div className="container">
        <h1>Pagination</h1>
        <div>
          <button onClick={handlePrev} disabled={currentPage === 0}>
            Prev
          </button>
          {[...Array(noOfPage).keys()].map((n) => (
            <button
              key={n}
              onClick={() => handlePages(n)}
              className={"pageNums " + (currentPage === n ? "active" : "")}
            >
              {n}
            </button>
          ))}
          <button onClick={handleNext} disabled={currentPage === noOfPage - 1}>
            Next
          </button>
        </div>
        {products.slice(start, end).map((item) => (
          <div className="sub-container" key={item.id}>
            <h4>{item.title}</h4>
            <img className="img" src={item.thumbnail} alt={item.title} />
          </div>
        ))}
      </div>
    );
  };
  export default Pagination;
  