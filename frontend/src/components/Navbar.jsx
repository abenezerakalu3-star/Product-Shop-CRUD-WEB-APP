import { BaggageClaim } from "lucide-react"
import { Link } from "react-router"

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <a href="/" className="flex items-center gap-4 text-4xl font-bold">
            <BaggageClaim size={30}/>
                ProductShop
            </a>

           
               <Link to={"/create-product"}>
                <button className="cursor-pointer px-8 py-3 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
                 Add
                </button>
               </Link>
            

        </nav>
    )
}

export default Navbar