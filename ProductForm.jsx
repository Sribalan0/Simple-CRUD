import React, { useState, useEffect } from "react";

const categories = [
  "Vegetables",
  "Fruits & Nuts",
  "Dairy & Creams",
  "Packaged Food",
  "Staples"
];

function ProductForm({ initialData, onSubmit }) {
  const [formData, setFormData] = useState({
    productName: "",
    price: "",
    oldPrice: "",
    categoryType: "",
    isActive: false,
    description: ""
  });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      productName: "",
      price: "",
      oldPrice: "",
      categoryType: "",
      isActive: false,
      description: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="productName" placeholder="Product Name" value={formData.productName} onChange={handleChange} required />
      <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
      <input type="number" name="oldPrice" placeholder="Old Price" value={formData.oldPrice} onChange={handleChange} />
      <select name="categoryType" value={formData.categoryType} onChange={handleChange} required>
        <option value="">Select Category</option>
        {categories.map((c, i) => <option key={i} value={c}>{c}</option>)}
      </select>
      <label>
        Active:
        <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
      </label>
      <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
      <button type="submit">Save</button>
    </form>
  );
}

export default ProductForm;
