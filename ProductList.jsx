import React, { useEffect, useState } from "react";
import { getAllProducts, addProduct, updateProduct, deleteProduct } from "../services/api"
import ProductForm from "../components/ProductForm";


function ProductList() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const loadProducts = async () => {
    const res = await getAllProducts();
    setProducts(res.data);
  };

  useEffect(() => { loadProducts(); }, []);

  const handleAdd = async (product) => {
    await addProduct(product);
    loadProducts();
  };

  const handleUpdate = async (product) => {
    await updateProduct(editingProduct.id, product);
    setEditingProduct(null);
    loadProducts();
  };

  const handleDelete = async (id) => {
    alert("do you want to delete");
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div>
      <h2>Product Management</h2>

      {editingProduct ? (
        <>
          <h3>Edit Product</h3>
          <ProductForm initialData={editingProduct} onSubmit={handleUpdate} />
          <button onClick={() => setEditingProduct(null)}>Cancel</button>
        </>
      ) : (
        <>
          <h3>Add Product</h3>
          <ProductForm onSubmit={handleAdd} />
        </>
      )}

      <h3>Products List</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Old Price</th>
            <th>Category</th><th>Active</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.productName}</td><td>{p.price}</td>
              <td>{p.oldPrice}</td><td>{p.categoryType}</td>
              <td>{p.isActive ? "Yes" : "No"}</td><td>{p.description}</td>
              <td>
                <button onClick={() => setEditingProduct(p)}>Edit</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
