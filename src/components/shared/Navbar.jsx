import { LogIn, Search, ShoppingCart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { getCategories } from "../../api/categoryApi";
import { useDispatch, useSelector } from "react-redux";
import { cartAddProduct, decreamentQtyFromCart } from "../../redux";
import SearchBar from "./SearchBar";
import logo from "/NavbarLogo.png"

import { toggleSidebar } from "../../redux/sidebarSlice/sidebarSlice";
import domain from "../../api/domain";

const Navbar = () => {
  const categories = useSelector((state) => state.category.categories);
  const cartProducts = useSelector((state) => state.cart.cartProducts);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const dispatch = useDispatch();

  // useEffect(() => {
  //   getCategories()
  //     .then((data) => setCategories(data.data))
  //     .catch((error) => console.error("Error fetching users:", error));
  // }, []);

  // console.log("catagory", categories);

  return (
    <div className="bg-white shadow-xl py-1 fixed top-0 z-50 w-full">
      <div className="navbar max-w-7xl mx-auto flex items-center justify-between ">
        {/* Left Side */}
        <div className="flex items-center gap-2">
          {/* Logo */}
          <Link to={"/"} className="flex items-center text-xl max-w">
            <img src={logo} alt="Logo" className="h-14" />
            {/* <span className="hidden md:inline font-bold text-lg ">
              kathbiraly
            </span> */}
          </Link>

          {/* Sidebar Toggle (Desktop Only) */}
          <div className="relative group">
            <button
              // onClick={() => dispatch(toggleSidebar())}
              className="btn btn-ghost hidden md:block mr-4 space-x-2 px-2 py-2 rounded-lg  text-orange-600 hover:bg-orange-50 transition-all duration-300 focus:outline-none font-medium"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="absolute left-0 mt-2 w-60 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-300">
              <ul className="py-2 text-sm text-gray-700">
                {categories?.map((cat, i) => (
                  <li
                    key={i}
                    className="px-4 py-2 hover:bg-orange-50 hover:text-orange-500 cursor-pointer"
                  >
                    <Link to={`/products?category=${encodeURIComponent(cat.name)}`} className=" flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={`${domain}/${cat.icon}`}
                          alt={cat.category}
                          className="w-6 h-6 object-cover"
                        />
                        <p>{cat.name}</p>
                      </div>
                      <div>{">"}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Buttons (Desktop only) */}
        <div className="flex items-center gap-4">
          <NavLink to={'/products'} className={({ isActive }) =>
            `flex items-center cursor-pointer space-x-2 px-4 py-2 rounded-lg border 
            ${isActive ? "bg-orange-100 text-orange-700 border-orange-500" : "border-orange-300 text-orange-600"} 
             hover:bg-orange-50 transition-all duration-300 focus:outline-none font-medium`
          }>
            All Products
          </NavLink>
          <NavLink to={`/combo-products`} className={({ isActive }) =>
            `flex items-center cursor-pointer space-x-2 px-4 py-2 rounded-lg border 
            ${isActive ? "bg-orange-100 text-orange-700 border-orange-500" : "border-orange-300 text-orange-600"} 
           hover:bg-orange-50 transition-all duration-300 focus:outline-none font-medium`
          }>
            Combo
          </NavLink>
        </div>

        {/* SearchBar (Desktop only) */}
        <div className="hidden md:flex flex-1 mx-5">
          <SearchBar />
        </div>

        {/* Right Side (Desktop only) */}
        <div className="hidden md:flex items-center gap-4">
          <button className="bg-white border-gray-100 border rounded-xl">
            <NavLink
              className={({ isActive }) =>
                `flex items-center cursor-pointer space-x-2 px-4 py-2 rounded-lg border 
            ${!isActive ? "bg-orange-100 text-orange-700 border-orange-500" : "border-orange-300 text-orange-600"} 
           hover:bg-orange-50 transition-all duration-300 focus:outline-none font-medium`
              }
            >
              {/* <LogIn /> */}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              Login
            </NavLink>
          </button>
          <button className="relative hover:bg-orange-100  transition-all cursor-pointer duration-400 rounded-lg border border-orange-300 outline-none focus:outline-none">
            <Link to={"/cart"} className="flex text-orange-600 px-3 py-2 gap-1 items-center">
              <ShoppingCart />
              <div className=" absolute top-0 right-0 text-orange-600 bg-transparent badge font-bold badge-xs">
                {Object.entries(cartProducts).length}
              </div>
            </Link>
          </button>
        </div>

        {/* Mobile Menu Button (Right side) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="rounded-lg  text-orange-600 hover:bg-orange-50 transition-all duration-300 focus:outline-none font-medium"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar (Left Drawer) */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-[100]
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-4 border-b">
          <Link to={"/"} className="text-xl items-center max-w-28">
            <img src={logo} alt="Kathbiraly" />
          </Link>

          <button onClick={() => setIsMobileOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* login and ShoppingCart for mobile */}
        <div className="flex items-center justify-between my-2 px-4">
          <button className="px-4 py-1.5 bg-orange-100 border-gray-100 border rounded-xl">
            <Link className="flex items-center gap-1 text-orange-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              Login
            </Link>
          </button>
          <button className="relative bg-orange-100 px-4 py-2 transition-all duration-400 rounded-lg outline-none focus:outline-none">
            <Link to={"/cart"} className="flex text-orange-600 gap-1 items-center">
              <ShoppingCart size={18} />
              <div className=" absolute top-0 right-0 text-orange-600 bg-transparent badge font-bold badge-xs">
                {Object.entries(cartProducts).length}
              </div>
            </Link>
          </button>
        </div>

        {/* Menu Items (Mobile) */}
        <ul className="p-4 space-y-4 overflow-y-auto h-[calc(100vh-160px)]">
          {categories.map((cat, index) => (
            <li key={index}>
              <Link
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="flex items-center gap-3 text-gray-700 hover:text-amber-600"
                onClick={() => setIsMobileOpen(false)}
              >
                <img
                  src={`${domain}/${cat.icon}`}
                  alt={cat.category}
                  className="w-10 h-5 top-0 object-cover"
                />
                <span>{cat.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0  bg-opacity-30 backdrop-blur-sm z-[90]"
        />
      )}
    </div>
  );
};
export default Navbar;

// import { LogIn, Search, ShoppingCart, Menu, X } from "lucide-react";
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { getCategories } from "../../api/categoryApi";
// import { useDispatch, useSelector } from "react-redux";
// import { cartAddProduct, decreamentQtyFromCart } from "../../redux";
// import SearchBar from "./SearchBar";

// const Navbar = () => {
//   const [categories, setCategories] = useState([]);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const cartProducts = useSelector((state) => state.cart.cartProducts);

//   useEffect(() => {
//     getCategories()
//       .then((data) => {
//         setCategories(data.data);
//         // console.log("Category", data.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching users:", error);
//       });
//   }, []);

//   return (
//     <div className="bg-white shadow-sm py-1 fixed top-0 md:top-10 z-50 w-full">
//       <div className="navbar max-w-7xl mx-auto">
//         {/* Left Side */}
//         <div className="navbar-start flex items-center gap-2">
//           {/* Sidebar Toggle Button */}
//           <button
//             onClick={() => setIsSidebarOpen(true)}
//             className="btn btn-ghost lg:hidden"
//           >
//             <Menu className="h-6 w-6" />
//           </button>

//           {/* Logo */}
//           <Link to={"/"} className=" text-xl items-center max-w-28">
//             <img src="/logo.png" alt="Logo" />
//           </Link>
//         </div>

//         {/* Center */}
//         {/* <div className="navbar-center hidden lg:flex">

//                     <div className="flex justify-center items-center px-4">
//                         <div className="flex w-xl">
//                             <input
//                                 type="text"
//                                 placeholder="Search Products..."
//                                 className="input input-bordered w-full h-12 text-lg border-2 focus:border-amber-600 focus:outline-none rounded-l-md"
//                             />
//                             <button className="btn h-12 px-6 bg-amber-500 -ml-2 hover:bg-amber-600 text-white rounded-r-md rounded-l-none text-lg">
//                                 <Search size={22} />
//                             </button>
//                         </div>
//                     </div>
//                 </div> */}

//         <SearchBar />

//         {/* Right Side */}
//         <div className="navbar-end gap-4">
//           <button className="p-3 bg-white border-gray-100 border rounded-xl">
//             <Link className="flex items-center gap-1">
//               <LogIn />
//               Login
//             </Link>
//           </button>
//           <button className="p-3 bg-gray-800 text-white border rounded-xl">
//             <Link to={"/cart"} className="flex gap-1 items-center">
//               <ShoppingCart />
//               <div className="badge font-bold badge-xs">
//                 {Object.entries(cartProducts).length}
//               </div>
//             </Link>
//           </button>
//         </div>
//       </div>

//       {/* Sidebar */}
//       <div
//         className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-[100]
//                 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         {/* Sidebar Header */}
//         <div className="flex items-center justify-between p-4 border-b">
//           <h2 className="text-lg font-bold">Categories</h2>

//           <button onClick={() => setIsSidebarOpen(false)}>
//             <X className="h-6 w-6" />
//           </button>
//         </div>

//         {/* Sidebar Links */}
//         <ul className="p-4 space-y-3">
//           {categories.map((cat, index) => (
//             <li key={index}>
//               <Link
//                 to={`/category/${cat.category}`}
//                 className="flex items-center gap-3 text-gray-700 hover:text-amber-600"
//                 onClick={() => setIsSidebarOpen(false)}
//               >
//                 <img
//                   src={cat.icon}
//                   alt={cat.category}
//                   className="w-10 h-5 top-0 object-cover"
//                 />
//                 <span>{cat.name}</span>
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Overlay */}
//       {isSidebarOpen && (
//         <div
//           onClick={() => setIsSidebarOpen(false)}
//           className="fixed inset-0 bg-[#00000080] bg-opacity-40 z-[90]"
//         />
//       )}
//     </div>

//     // {/* Center */}
//     // <div className="navbar-center hidden lg:flex">
//     //   <div className="flex justify-center items-center px-4">
//     //     <div className="flex w-xl">
//     //       <input
//     //         type="text"
//     //         placeholder="Search Products..."
//     //         className="input input-bordered w-full h-12 text-lg border-2 focus:border-amber-600 focus:outline-none rounded-l-md"
//     //       />
//     //       <button className="btn h-12 px-6 bg-amber-500 -ml-2 hover:bg-amber-600 text-white rounded-r-md rounded-l-none text-lg">
//     //         <Search size={22} />
//     //       </button>
//     //     </div>
//     //   </div>
//     // </div>

//     //   {/* Right Side */}
//     //   <div className="navbar-end gap-4">
//     //     <button className="p-3 bg-white border-gray-100 border rounded-xl">
//     //       <Link className="flex items-center gap-1">
//     //         <LogIn />
//     //         Login
//     //       </Link>
//     //     </button>
//     //     <button className="p-3 bg-gray-800 text-white border rounded-xl">
//     //       <Link to={"/cart"} className="flex gap-1 items-center">
//     //         <ShoppingCart />
//     //         <div className="badge font-bold badge-xs">
//     //           {Object.entries(cartProducts).length}
//     //         </div>
//     //       </Link>
//     //     </button>
//     //   </div>
//     // </div>

//     // {/* Sidebar */}
//     // <div
//     //   className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-[100]
//     //           ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
//     // >
//     //   {/* Sidebar Header */}
//     //   <div className="flex items-center justify-between p-4 border-b">
//     //     <h2 className="text-lg font-bold">Categories</h2>
//     //     <button onClick={() => setIsSidebarOpen(false)}>
//     //       <X className="h-6 w-6" />
//     //     </button>
//     //   </div>

//     //   {/* Sidebar Links */}
//     //   <ul className="p-4 space-y-3">
//     //     {categories.map((cat, index) => (
//     //       <li key={index}>
//     //         <Link
//     //           to={`/category/${cat.category}`}
//     //           className="flex items-center gap-3 text-gray-700 hover:text-amber-600"
//     //           onClick={() => setIsSidebarOpen(false)}
//     //         >
//     //           <img
//     //             src={cat.icon}
//     //             alt={cat.category}
//     //             className="w-10 h-5 top-0 object-cover"
//     //           />
//     //           <span>{cat.name}</span>
//     //         </Link>
//     //       </li>
//     //     ))}
//     //   </ul>
//     // </div>

//     // {/* Overlay */}
//     // {isSidebarOpen && (
//     //   <div
//     //     onClick={() => setIsSidebarOpen(false)}
//     //     className="fixed inset-0 bg-[#00000080] bg-opacity-40 z-[90]"
//     //   />
//     // )}
//   );
// };

// export default Navbar;

//===============================================
//===============================================
