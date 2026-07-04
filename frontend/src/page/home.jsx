import { useEffect, useState } from "react";
import Card from "../components/card";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import api from "../lib/api";

const Home = () => {
  const [product, setProduct] = useState([]);

  const fetchProduct = async () => {
    try {
      const res = await api.get("/product");
      console.log(res);
      
      setProduct(res.data.data);
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchProduct();
  }, []);


  const deleteProduct = async(id) => {
    try {
      await api.delete(`/product/${id}`)
      toast.success("Product deleted successfully");
      setProduct((prev) => prev.filter((p) => p._id !== id))
    } catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <div>
      <Navbar />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7  mx-8 mt-10">
        {product.map((item) => (
          <Card
          key={item._id}
            image={item.image}
            price={item.price}
            id={item._id}
            description={item.description}
            title={item.title}
            onDelete={deleteProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
