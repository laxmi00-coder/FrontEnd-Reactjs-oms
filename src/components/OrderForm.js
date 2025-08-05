import React, { useState } from "react";
import axios from "axios";

function OrderForm({ onOrderCreated }) {
  const [formData, setFormData] = useState({
    customerName: "",
    product: "",
    quantity: "",
    price: "",
    invoiceFile: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("customerName", formData.customerName);
    data.append("product", formData.product);
    data.append("quantity", formData.quantity);
    data.append("price", formData.price);
    data.append("invoiceFile", formData.invoiceFile);

     console.log("📤 FormData to be sent:");
    for (let [key, val] of data.entries()) {
      console.log(`${key}: ${val}`);
    }

    try {
      const response = await axios.post("http://localhost:8080/orders", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      onOrderCreated(response.data); // update list
    } catch (error) {
      console.error("Error creating order", error);
      alert("Order creation failed.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="customerName"
        placeholder="Customer Name"
        value={formData.customerName}
        onChange={handleChange}
        required
      /><br />
      <input
        type="text"
        name="product"
        placeholder="Product"
        value={formData.product}
        onChange={handleChange}
        required
      /><br />
      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        required
      /><br />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        step="0.01"
        required
      /><br />
      <input
        type="file"
        name="invoiceFile"
        onChange={handleChange}
        accept="application/pdf"
        required
      /><br />
      <button type="submit">Create Order</button>
    </form>
  );
}

export default OrderForm;
