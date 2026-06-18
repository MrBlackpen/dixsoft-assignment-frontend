import { useState, useRef, useEffect } from "react";
import "./search-product.css";

function SearchProduct({
  onSearch,
  onShowAll,
  onAdd,
}) {

  const [searchTerm, setSearchTerm] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const inputRef = useRef(null);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      onShowAll && onShowAll();
      return;
    }

    onSearch && onSearch(searchTerm);
  };

  const handleClear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setSearchTerm("");
    onShowAll && onShowAll();
    if (inputRef.current) inputRef.current.focus();
  };

  const handleChange = (v) => {
    setSearchTerm(v);

    // cleared input -> show all
    if (!v.trim()) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      onShowAll && onShowAll();
      return;
    }

    // start live filtering when at least 3 chars entered
    if (v.trim().length >= 3) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        onSearch && onSearch(v.trim());
        timerRef.current = null;
      }, 300);
    } else {
      // less than 3 chars: cancel pending search
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  return (
    <div className="sp-container">

      <div className="sp-controls">
        <div className="sp-input-wrap">
          <input
            ref={inputRef}
            className="sp-input"
            type="text"
            placeholder="Search products by name"
            value={searchTerm}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
          />

          {searchTerm && (
            <button
              type="button"
              className="sp-clear-btn"
              onClick={handleClear}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <button className="sp-btn sp-btn-primary" onClick={handleSearch}>
          Search
        </button>

        <button className="sp-btn" onClick={() => onAdd && onAdd()}>
          Add Product
        </button>
      </div>

    </div>
  );
}

export default SearchProduct;