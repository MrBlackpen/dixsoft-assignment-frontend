import "./product-list.css";
import { useEffect, useMemo, useState } from "react";

function ProductList({ products, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(products.length / rowsPerPage)), [products.length, rowsPerPage]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [currentPage, totalPages]);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return products.slice(start, start + rowsPerPage);
  }, [products, currentPage, rowsPerPage]);

  function gotoPrev() {
    setCurrentPage((p) => Math.max(1, p - 1));
  }

  function gotoNext() {
    setCurrentPage((p) => Math.min(totalPages, p + 1));
  }

  function handleRowsChange(e) {
    const val = Number(e.target.value) || 5;
    setRowsPerPage(val);
    setCurrentPage(1);
  }

  return (
    <div>

      <h2>Products</h2>

      <table className="product-table">

        <thead>

          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Unit Cost</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {paginated.map((product) => (

            <tr key={product.prodId}>

              <td data-label="ID">{product.prodId}</td>
              <td data-label="Product Name">{product.prodName}</td>
              <td data-label="Unit Cost">{product.unitCost}</td>

              <td>
                <button
                  className="pl-delete-btn"
                  onClick={() => onDelete(product.prodId)}
                  aria-label={`Delete product ${product.prodName}`}
                  title="Delete"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="delete-icon"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="pl-pagination">
        <div className="pl-left-controls">
          <label className="pl-rows-label">Rows per page</label>
          <select className="pl-rows-select" value={rowsPerPage} onChange={handleRowsChange}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>

        <div className="pl-center-controls">
          <button className="pl-page-btn" onClick={gotoPrev} disabled={currentPage === 1}>Prev</button>
          <span className="pl-page-info">Page {currentPage} of {totalPages}</span>
          <button className="pl-page-btn" onClick={gotoNext} disabled={currentPage === totalPages}>Next</button>
        </div>
      </div>

    </div>
  );
}

export default ProductList;