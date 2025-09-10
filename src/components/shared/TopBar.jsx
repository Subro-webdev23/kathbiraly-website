import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="bg-gray-800 text-white py-2 hidden md:block fixed top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-3 flex justify-between">
        <ul className="flex gap-5">
          <li>
            <Link to="/contact-us">Help & Support</Link>
          </li>
          <li>
            <Link to="/contact-us">Seller Center</Link>
          </li>
        </ul>
        <ul className="flex gap-5 items-center justify-center">
          <li>
            <a
              href="https://web.facebook.com/kathbiralyofficialpage"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/company/kathbiraly/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/kathbiraly.official/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/@KathBiraly.Official"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube />
            </a>
          </li>
          <li>
            <a
              href="https://www.tiktok.com/@kathbiraly.official"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTiktok />
            </a>
          </li>
          <li>
            <a
              href="https://x.com/kathbiraly"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TopBar;
