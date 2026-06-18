import { useEffect, useState } from "react";
import { getAllProducts, getProducts, deleteProduct } from "../api/productApi";

import CreateProduct from "../components/CreateProduct";
import ProductList from "../components/ProductList";
import SearchProduct from "../components/SearchProduct";

import { ToastContainer, toast } from "react-toastify";

function ProductPage() {

  const [products, setProducts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteCandidate, setDeleteCandidate] = useState(null);

  const fetchProducts = async () => {

    try {

      const response =
        await getAllProducts();

      setProducts(response.data.data);

    } catch (error) {

      console.error(error);

    }
  };

  const searchProducts =
    async (productName) => {

      try {

        const response =
          await getProducts(
            productName
          );

        setProducts(
          response.data.data
        );

      } catch (error) {

        console.error(error);

      }
  };

  const requestDelete = (prodId) => {
    const product = products.find(
      (product) => product.prodId === prodId
    );
    setDeleteCandidate(product || { prodId });
  };

  const cancelDelete = () => {
    setDeleteCandidate(null);
  };

  const handleDelete = async () => {
    if (!deleteCandidate) return;

    try {
      await deleteProduct(deleteCandidate.prodId);

      setProducts(
        products.filter(
          (product) => product.prodId !== deleteCandidate.prodId
        )
      );

      setDeleteCandidate(null);

      toast.success("Product deleted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });

    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
        "Delete failed"
      , {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <ToastContainer />

      <h1>Product Management</h1>

      <hr />

      <SearchProduct
        onSearch={searchProducts}
        onShowAll={fetchProducts}
        onAdd={() => setShowCreate(true)}
      />

      <ProductList
        products={products}
        onDelete={requestDelete}
      />

      {deleteCandidate && (
        <div className="pl-delete-confirm-overlay" onClick={cancelDelete}>
          <div className="pl-delete-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pl-delete-confirm-header">Confirm delete</div>
            <div className="pl-delete-confirm-message">
              Are you sure you want to delete "{deleteCandidate.prodName || deleteCandidate.prodId}"?
            </div>
            <div className="pl-delete-confirm-actions">
              <button className="pl-delete-confirm-btn cancel" onClick={cancelDelete}>Cancel</button>
              <button className="pl-delete-confirm-btn confirm" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <CreateProduct
        refreshProducts={fetchProducts}
        open={showCreate}
        onClose={() => setShowCreate(false)}
      />

    </div>
  );
}

export default ProductPage;