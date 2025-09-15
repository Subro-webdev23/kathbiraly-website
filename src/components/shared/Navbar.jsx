import { LogIn, Search, ShoppingCart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../api/categoryApi";
import { useDispatch, useSelector } from "react-redux";
import { cartAddProduct, decreamentQtyFromCart } from "../../redux";
import SearchBar from "./SearchBar";

import { toggleSidebar } from "../../redux/sidebarSlice/sidebarSlice";

const Navbar = () => {
  const [categories, setCategories] = useState([]);
  const cartProducts = useSelector((state) => state.cart.cartProducts);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data.data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  // console.log("catagory", categories);

  return (
    <div className="bg-white shadow-sm py-1 fixed top-0 md:top-10 z-50 w-full">
      <div className="navbar max-w-7xl mx-auto flex items-center justify-between px-4">
        {/* Left Side */}
        <div className="flex items-center gap-2">
          {/* Logo */}
          <Link to={"/"} className="flex items-center text-xl max-w">
            <img src="/logo2.jpg" alt="Logo" className="h-14" />
            <span className="hidden md:inline font-bold text-lg ">
              kathbiraly
            </span>
          </Link>

          {/* Sidebar Toggle (Desktop Only - বাম পাশে থাকবে) */}
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="btn btn-ghost hidden md:block"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Middle Buttons (Desktop only) */}
        <div className="flex items-center gap-4">
          <button className="px-2 py-2 border rounded-lg hover:bg-gray-300 transition whitespace-nowrap">
            All Products
          </button>
          <button className="px-6 py-2 border rounded-lg hover:bg-gray-300 transition">
            Combo
          </button>
        </div>

        {/* SearchBar (Desktop only) */}
        <div className="hidden md:flex flex-1 ">
          <SearchBar />
        </div>

        {/* Right Side (Desktop only) */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-3 bg-white border-gray-100 border rounded-xl">
            <Link className="flex items-center gap-1">
              <LogIn />
              Login
            </Link>
          </button>
          <button className="p-3 bg-gray-800 text-white border rounded-xl">
            <Link to={"/cart"} className="flex gap-1 items-center">
              <ShoppingCart />
              <div className="badge font-bold badge-xs">
                {Object.entries(cartProducts).length}
              </div>
            </Link>
          </button>
        </div>

        {/* Mobile Menu Button (Right side) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 bg-yellow-400 rounded-md"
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
        <div className="flex items-center justify-between p-4 border-b">
          <Link to={"/"} className="text-xl items-center max-w-28">
            <img src="/logo.png" alt="Logo" />
          </Link>

          <button onClick={() => setIsMobileOpen(false)}>
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* login and ShoppingCart for mobile */}
        <div className="flex items-center justify-between mt-2 px-4">
          <button className="p-3 bg-white border-gray-100 border rounded-xl">
            <Link className="flex items-center gap-1">
              <LogIn />
              Login
            </Link>
          </button>
          <button className="p-3 bg-gray-800 text-white border rounded-xl">
            <Link to={"/cart"} className="flex gap-1 items-center">
              <ShoppingCart />
              <div className="badge font-bold badge-xs">
                {Object.entries(cartProducts).length}
              </div>
            </Link>
          </button>
        </div>

        {/* Menu Items */}
        <ul className="p-4 space-y-4">
          {categories.map((cat, index) => (
            <li key={index}>
              <Link
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="flex items-center gap-3 text-gray-700 hover:text-amber-600"
                onClick={() => setIsMobileOpen(false)}
              >
                <img
                  src={cat.icon}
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
