import { Edit, Trash } from "lucide-react";
import { useNavigate } from "react-router";

const Card = ({ image, title, description, price,onDelete,id }) => {
  const navigate = useNavigate()
  return (
    <div className="p-4 bg-white border border-gray-200 hover:-translate-y-1 transition duration-300 rounded-lg shadow shadow-black/10 max-w-80">
      <img
        className="rounded-md max-h-40 w-full object-cover"
        src={image}
        alt={title}
      />
      <p className="text-gray-900 text-xl font-semibold ml-2 mt-4">
        {title} <span className="badge badge-primary">{price}$</span>
      </p>
      <p className="text-zinc-400 text-sm/6 mt-2 ml-2 mb-2">{description}</p>
      <div className="flex gap-4 justify-end">
        <Trash className="text-red-500" onClick={() => onDelete(id)}/>
        <Edit className="text-blue-500" onClick={() => navigate(`/update-product/${id}`)}/>
      </div>
    </div>
  );
};

export default Card;
