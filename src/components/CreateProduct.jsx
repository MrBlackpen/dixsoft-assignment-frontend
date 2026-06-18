import { useState } from "react";
import { createProduct } from "../api/productApi";
import "./create-product.css";
import { ToastContainer, toast } from "react-toastify";

function CreateProduct({ refreshProducts, open, onClose }) {

  const [prodName, setProdName] = useState("");
  const [unitCost, setUnitCost] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [internalShow, setInternalShow] = useState(false);
  const show = typeof open === "boolean" ? open : internalShow;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await createProduct({
        prodName,
        unitCost: Number(unitCost)
      });

      console.log(response.data);
      toast.success("Product created successfully!", {
        position: "top-right",
        autoClose: 3000,});
      refreshProducts();

      setProdName("");
      setUnitCost("");
      if (onClose) onClose(); else setInternalShow(false);

    } catch (error) {
      console.error(error);
      const message =
        error?.response?.data?.message ||
        "Failed to create product";
      setErrorMessage(message);
      toast.error(message, {
        position: "top-right",
        autoClose: 3000,});
    }
  };

  const handleCancel = () => {
    setProdName("");
    setUnitCost("");
    if (onClose) onClose(); else setInternalShow(false);
  };

  return (
    <div>
      <ToastContainer />
      {typeof open !== "boolean" && (
        <button className="cp-open-btn" onClick={() => setInternalShow(true)}>
          Add Product
        </button>
      )}

      {show && (
        <div className="cp-modal-overlay" onClick={() => (onClose ? onClose() : setInternalShow(false))}>
          <div className="cp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cp-header">
              <h2>Create Product</h2>
              <button className="cp-close" onClick={() => (onClose ? onClose() : handleCancel())} aria-label="Close">×</button>
            </div>

            <form className="cp-form" onSubmit={handleSubmit}>
              <label className="cp-label">Product Name</label>
              <input
                className="cp-input"
                type="text"
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                required
              />

              <label className="cp-label">Unit Cost</label>
              <input
                className="cp-input"
                type="number"
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                required
                min="0"
                step="0.01"
              />

              {errorMessage && (
                <div className="cp-error-message">{errorMessage}</div>
              )}
              <div className="cp-actions">
                <button type="submit" className="cp-submit">Create</button>
                <button type="button" className="cp-cancel" onClick={handleCancel}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateProduct;