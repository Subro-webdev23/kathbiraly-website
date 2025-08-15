import { LogIn, Search, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch("/goods.json")
            .then((res) => res.json())
            .then((data) => {
                // Extract unique category names
                const uniqueCategories = [...new Set(data.map(item => item.category))];
                setCategories(uniqueCategories);
            });
    }, []);
    return (
        <div className="bg-white shadow-sm py-1 fixed top-0 md:top-10 z-50 w-full">
            <div className="navbar max-w-7xl mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <label tabIndex={0} className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />

                            </svg>

                        </label>
                        <ul tabIndex={0} className="dropdown-content mt-2 z-[1] p-2 shadow bg-white rounded-box w-52">
                            {categories.map((category, index) => (
                                <li key={index}>
                                    <Link to={`/category/${category}`} className="text-gray-700 hover:text-amber-600">
                                        {category}
                                    </Link>
                                </li>
                            ))}

                        </ul>
                    </div>


                    <Link to={'/'} className=" text-xl max-w-28">
                        <img src="/logo.png" alt="" />
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <div className="flex justify-center items-center  px-4">
                        <div className="flex w-xl">
                            <input
                                type="text"
                                placeholder="Search Products..."
                                className="input input-bordered w-full h-12 text-lg border-2  focus:border-amber-600 focus:outline-none rounded-l-md"
                            />
                            <button className="btn h-12 px-6 bg-amber-500 hover:bg-amber-600 text-white rounded-r-md rounded-l-none text-lg">
                                <Search size={22} />
                            </button>
                        </div>
                    </div>

                </div>
                <div className="navbar-end gap-4">
                    <button className="p-3 bg-white border-gray-100 border rounded-xl">
                        <Link className="flex items-center gap-1">
                            <LogIn />
                            Login
                        </Link>
                    </button>
                    <button className="p-3 bg-gray-800 text-white border rounded-xl">
                        <Link to={'/cart'} className="flex gap-1 items-center">
                            <ShoppingCart />
                            <div className="badge font-bold badge-xs">2</div>
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;