import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const TopBar = () => {
    return (
        <div className="bg-gray-800 text-white py-2 hidden md:block fixed top-0 z-50 w-full">
            <div className="max-w-7xl mx-auto flex justify-between">
                <ul className="flex gap-5">

                    <li>
                        <Link >Help & Support</Link>
                    </li>
                    <li>
                        <Link >Seller Center</Link>
                    </li>
                </ul>
                <ul className="flex gap-5 items-center justify-center">

                    <li>
                        <Facebook />
                    </li>
                    <li>
                        <Instagram />
                    </li>
                    <li>
                        <Youtube />
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default TopBar;