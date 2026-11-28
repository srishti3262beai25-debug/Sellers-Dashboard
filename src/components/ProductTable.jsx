import React from "react";
function ProductTable({ products, onEditProduct, onDeleteProduct }) {

  return (
    <div>

      <h2>Product List</h2>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {products.map((product) => (

            <tr key={product.id}>

              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>

              <td>

                <button
                  type="button"
                  onClick={() => onEditProduct(product)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteProduct(product.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ProductTable;