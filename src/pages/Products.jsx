import React, { useState } from 'react';
import { FaTrash, FaPlus } from 'react-icons/fa';

const Products = () => {
    // --- 1. Initial State (Dummy Data) ---
    const [products, setProducts] = useState([
        { id: 1, name: 'Nike Shoes', price: '$120', category: 'Footwear' },
        { id: 2, name: 'Adidas T-Shirt', price: '$45', category: 'Apparel' },
        { id: 3, name: 'Puma Cap', price: '$25', category: 'Accessories' },
    ]);

    // --- 2. State for Form Inputs ---
    const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '' });

    // --- 3. Handle Input Change ---
    const handleInputChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    // --- 4. Function: Add New Product ---
    const handleAddProduct = (e) => {
        e.preventDefault(); // Page refresh hone se rokna
        if (!newProduct.name || !newProduct.price) return; // Empty data check

        const item = {
            id: Date.now(), // Unique ID generate karna
            ...newProduct
        };

        setProducts([...products, item]); // Purane array me naya item jodna
        setNewProduct({ name: '', price: '', category: '' }); // Form clear karna
    };

    // --- 5. Function: Delete Product ---
    const handleDelete = (id) => {
        const updatedProducts = products.filter((product) => product.id !== id);
        setProducts(updatedProducts);
    };

    return (
        <div>
            <h1 style={{ color: '#333' }}>Product Management</h1>

            {/* --- ADD PRODUCT FORM --- */}
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginTop: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                <h3>Add New Product</h3>
                <form onSubmit={handleAddProduct} style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={newProduct.name}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px', flex: 1 }}
                    />
                    <input
                        type="text"
                        name="price"
                        placeholder="Price ($)"
                        value={newProduct.price}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px', width: '100px' }}
                    />
                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={newProduct.category}
                        onChange={handleInputChange}
                        style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px', flex: 1 }}
                    />
                    <button type="submit" style={{ background: '#20bf6b', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaPlus /> Add
                    </button>
                </form>
            </div>

            {/* --- PRODUCT LIST TABLE --- */}
            <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginTop: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                <h3>All Products</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
                            <th style={{ padding: '10px' }}>ID</th>
                            <th style={{ padding: '10px' }}>Name</th>
                            <th style={{ padding: '10px' }}>Category</th>
                            <th style={{ padding: '10px' }}>Price</th>
                            <th style={{ padding: '10px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? (
                            products.map((product) => (
                                <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>#{product.id}</td>
                                    <td style={{ padding: '10px' }}>{product.name}</td>
                                    <td style={{ padding: '10px' }}>{product.category}</td>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{product.price}</td>
                                    <td style={{ padding: '10px' }}>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            style={{ background: '#ff4d4d', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No products found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;