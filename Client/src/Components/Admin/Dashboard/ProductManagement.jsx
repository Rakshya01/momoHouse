import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductManagement() {
  const [productList, setProductList] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [cuisine, setCuisine] = useState("");  // <-- Added cuisine state
  const navigate = useNavigate();

  const getProduct = async () => {
    try {
      let response = await fetch(
        "http://localhost:9000/api/product/getAllProduct"
      );
      const data = await response.json();
      console.log(data);
      setProductList(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const createProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("image", image);
    formData.append("cuisine", cuisine);  // <-- Append cuisine to form data

    try {
      let response = await fetch(
        "http://localhost:9000/api/product/createProduct",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        alert("Something went wrong while creating the product.");
        return;
      }

      await response.json();
      getProduct();
      setName("");
      setDescription("");
      setPrice("");
      setImage(null);
      setCuisine(""); // <-- Reset cuisine field after submit
      alert("Product created successfully!");
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      let response = await fetch(
        `http://localhost:9000/api/product/deleteProduct/${id}`,
        {
          method: "DELETE",
        }
      );
      await response.json();
      alert("Product has been deleted");
      getProduct();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Product Management
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md mb-10">
        <form onSubmit={createProduct} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter Product Name"
              className="mt-1 w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              type="text"
              placeholder="Enter product description"
              className="mt-1 w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Price
            </label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              placeholder="Enter Product Price"
              className="mt-1 w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Cuisine Type
            </label>
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="mt-1 w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Cuisine</option>
              <option value="chicken">Chicken</option>
              <option value="buff">Buff</option>
              <option value="veg">Veg</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Image
            </label>
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              className="mt-1 w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md"
          >
            Submit
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productList.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center hover:shadow-xl transition"
          >
            <img
              src={`http://localhost:9000/image/${item.image}`}
              alt={item.name}
              className="w-full h-48 object-cover rounded-md"
            />
            <h2 className="text-lg font-semibold mt-3 capitalize">{item.name}</h2>
            <p className="text-gray-600 text-sm text-center mt-1">{item.description}</p>
            <p className="text-sm mt-1 text-gray-500">Cuisine: {item.cuisine}</p> {/* Show cuisine */}
            <p className="text-green-600 font-bold mt-2">Rs. {item.price}</p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  navigate("/admin/edit", {
                    state: { item },
                  })
                }
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded-md"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(item._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductManagement;
