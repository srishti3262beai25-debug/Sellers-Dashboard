import React, { useState, useEffect } from "react";

function ProductForm({ onAddProduct, editingProduct, onCancelEdit }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  // When editing, show existing product details
  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setDescription(editingProduct.description);
      setPrice(editingProduct.price);
      setCategory(editingProduct.category);
    }
  }, [editingProduct]);

  function handleSubmit(e) {
    e.preventDefault();

    const product = {
      name,
      description,
      price,
      category
    };

    onAddProduct(product);

    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
  }

  function cancelEdit() {
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    onCancelEdit();
  }

  return (
    <form onSubmit={handleSubmit}>

      <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />

      <button type="submit">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>

      {editingProduct && (
        <button type="button" onClick={cancelEdit}>
          Cancel
        </button>
      )}

    </form>
  );
}

export default ProductForm;