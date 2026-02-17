import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Edit() {
  const location = useLocation();
  console.log(location)
  const navigate = useNavigate();
  const { description, image, name, price, _id } = location.state?.item || {};

  const [editName, setName] = useState(name);
  const [editDescription, setDescription] = useState(description);
  const [editPrice, setPrice] = useState(price);
  const [editImage, setImage] = useState(null);
  const [preview, setPreview] = useState(`http://localhost:9000/image/${image}`);

  const updateProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", editName);
    formData.append("description", editDescription);
    formData.append("price", editPrice);
    if (editImage) formData.append("image", editImage);

    let response = await fetch(`http://localhost:9000/api/product/updateProduct/${_id}`, {
      method: "PUT",
      body: formData,
    });

    if (!response.ok) {
      alert("Something went wrong!");
      return;
    }

    alert("Product updated successfully!");
    navigate("/admin/ProductManagement");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file)); // live preview
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Edit Product</h2>
        <form onSubmit={updateProduct} className="space-y-4">
          <div className="flex justify-center">
            <img
              src={preview}
              alt="Current Preview"
              className="w-32 h-32 object-cover rounded-md shadow"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              value={editName}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter Product Name"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              value={editDescription}
              onChange={(e) => setDescription(e.target.value)}
              type="text"
              placeholder="Enter product description"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              value={editPrice}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              placeholder="Enter Product Price"
              className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Image</label>
            <input
              onChange={handleImageChange}
              type="file"
              className="w-full mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-md transition"
          >
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default Edit;
