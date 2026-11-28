import React from 'react';
import Navbar from './components/Navbar.jsx';
import ProductForm from './components/ProductForm.jsx';
import ProductTable from './components/ProductTable.jsx';

function App() {
  const [products, setProducts] = React.useState([]);
  const [editingProduct, setEditingProduct] = React.useState(null);

  function addOrUpdateProduct(productDetails) {
    if (editingProduct) {
      setProducts(products.map((product) =>
        product.id === editingProduct.id
          ? { ...product, ...productDetails }
          : product
      ));

      setEditingProduct(null);
    } else {
      const newProduct = { id: Date.now(), ...productDetails };
      setProducts([...products, newProduct]);
    }
  }

  function deleteProduct(productId) {
    setProducts(products.filter((product) => product.id !== productId));

    if (editingProduct && editingProduct.id === productId) {
      setEditingProduct(null);
    }
  }

  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <ProductForm
          onAddProduct={addOrUpdateProduct}
          editingProduct={editingProduct}
          onCancelEdit={() => setEditingProduct(null)}
        />

        <ProductTable
          products={products}
          onEditProduct={setEditingProduct}
          onDeleteProduct={deleteProduct}
        />
      </main>
    </div>
  );
}

export default App;