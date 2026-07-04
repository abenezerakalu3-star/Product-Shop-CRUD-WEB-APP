import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../lib/api";
import toast from "react-hot-toast";

const UpdateForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
  });
  const onChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const updateProduct = async (e) => {
    e.preventDefault()
      try {
       await api.put(`/product/${id}`,product);
       navigate("/")
       toast.success("updated product successfully")
       
    } catch (error) {
      toast.error(error.message);
    }
  }
  const fetchProduct = async () => {
    try {
      const res = await api.get(`/product/${id}`);
      setProduct(res.data.data);
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <form className="flex flex-col items-center  min-h-screen justify-center text-sm"
    onSubmit={updateProduct}
    >
      <h1 className="text-4xl font-semibold text-slate-700 pb-4">
        Product Update Form
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px]">
        <div className="w-full">
          <label className="text-black/70" htmlFor="name">
            Your Product Name
          </label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="text"
            name="title"
            value={product.title}
            onChange={onChange}
            required
          />
        </div>
        <div className="w-full">
          <label className="text-black/70" htmlFor="name">
            Your Product Price
          </label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="price"
            name="price"
            onChange={onChange}
            value={product.price}
            required
          />
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-8 w-[350px] md:w-[700px] mt-4">
        <div className="w-full">
          <label className="text-black/70" htmlFor="name">
            Your Product Image URL
          </label>
          <input
            className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
            type="url"
            name="image"
            onChange={onChange}
            value={product.image}
            required
          />
        </div>
      </div>

      <div className="mt-6 w-[350px] md:w-[700px]">
        <label className="text-black/70" htmlFor="name">
          Description
        </label>
        <textarea
          className="w-full mt-2 p-2 h-40 border border-gray-500/30 rounded resize-none outline-none focus:border-indigo-300"
          name="description"
          onChange={onChange}
          value={product.description}
          required
        ></textarea>
      </div>

      <button
        type="submit"
        className="mt-5 bg-indigo-600 text-white h-12 w-56 px-4 rounded active:scale-95 transition"
      >
        Update
      </button>
    </form>
  );
};

export default UpdateForm;
