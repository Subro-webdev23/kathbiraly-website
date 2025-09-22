import { useState } from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaCcVisa } from "react-icons/fa";
import { FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { subscriptions } from "../../api/subscriptionApi";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      // console.log(email);

      const res = await subscriptions({ email });
      console.log("Subscription response:", res);
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
      }, 2000);
      setEmail("");
    } catch (error) {
      console.error("Subscription failed:", error);
    }
  };
  return (
    <footer className="bg-[#0f1f3c] text-[#f5f7fa]">
      <div className="max-w-7xl mx-auto px-2 pt-10 py-5">
        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
          {/* Left block: Logo + Info + Socials */}
          <div className="flex-1 min-w-[220px]">
            <div className="flex items-center gap-2 ">
              {/* Replace with actual logo */}
              <div className="">
                <img className="mb-4 w-36 h-18 object-fit" src="/FooterLogo.png" alt="" />
              </div>
            </div>
            <p className="text-sm mb-4">
              Kathbiraly is a fastest growing ecommerce site in Bangladesh
            </p>
            <div className="flex flex-col gap-2 text-sm mb-5">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">📍</span>
                <span>House-30-32, Road-10, Sector-15, Uttara</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400">📞</span>
                <span>+880 1328519407</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400">✉️</span>
                <span>info@kathbiraly.com</span>
              </div>
            </div>
            <div className="flex gap-4 mt-2">
              <a
                href="https://web.facebook.com/kathbiralyofficialpage"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="https://www.linkedin.com/company/kathbiraly"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaLinkedin className="text-sm" />
              </a>
              <a
                href="https://www.instagram.com/kathbiraly.official/"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaInstagram className="text-sm" />
              </a>
              <a
                href="https://www.youtube.com/@KathBiraly.Official"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaYoutube className="text-sm" />
              </a>
              <a
                href="https://www.tiktok.com/@kathbiraly.official"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaTiktok className="text-sm" />
              </a>
              <a
                href="https://x.com/kathbiraly"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center bg-[#1f2e55] rounded-full hover:bg-[#2a3d75] transition"
                target="_blank"
              >
                <FaXTwitter className="text-sm" />
              </a>
            </div>
          </div>

          {/* Middle blocks: Links */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-sm uppercase mb-3 tracking-widest">
                Support
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="/return-refund"
                    className="hover:underline hover:text-white transition"
                  >
                    Return & Refund
                  </a>
                </li>

                <li>
                  <a
                    href="/privacy-policy"
                    className="hover:underline hover:text-white transition"
                  >
                    Privacy Policy
                  </a>
                </li>

                <li>
                  <a
                    href="/terms-conditions"
                    className="hover:underline hover:text-white transition"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase mb-3 tracking-widest">
                Company Info
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="/about-us"
                    className="hover:underline hover:text-amber-500 transition"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact-us"
                    className="hover:underline hover:text-amber-500 transition"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/delivery-policy"
                    className="hover:underline hover:text-amber-500 transition"
                  >
                    Delivery policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right block: Subscribe */}
          <div className="flex-1 min-w-[250px]">
            <h3 className="font-semibold text-sm uppercase mb-3 tracking-widest">
              Don’t want to miss a single offer?
            </h3>
            <p className="text-sm text-[#9aa3b0] mb-3">
              Get the latest news and updates right at your inbox.
            </p>
            <div className="flex gap-2 flex-wrap">
              <div className="relative flex-1 min-w-[180px]">
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-[#1f2e55] placeholder:text-[#9aa3b0] rounded-md py-3 px-4 pr-32 focus:outline-none shadow-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#2e2e2e] px-5 py-2 rounded-md font-semibold text-white hover:brightness-110 transition cursor-pointer"
                  >
                    Subscribe
                  </button>

                  {isSubscribed && (
                    <div className="absolute -bottom-6 left-0 text-green-400 text-sm">
                      Thank you for subscribing!
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        {/* <div className="border-t border-[#2a3d75] mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#9aa3b0]">
            © 2025 - <span className="text-amber-500">Kathbiraly</span> -
            Designed & Developed by{" "}
            <span className="font-semibold">A Company Name</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-15 h-5 bg-gradient-to-r from-[#eb001b] to-[#f79e1b] rounded-sm flex items-center justify-center text-[8px] font-bold text-white">
                MASTERCARD
              </div>
              <div className="w-14 h-5 bg-[#1e76ff] rounded-sm flex items-center justify-center text-[8px] font-bold text-white">
                VISA
              </div>
              <div className="w-14 h-5 bg-[#ec1c75] rounded-sm flex items-center justify-center text-[8px] font-bold text-white">
                bKash
              </div>
              <div className="w-14 h-5 bg-[#ff4f00] rounded-sm flex items-center justify-center text-[8px] font-bold text-white">
                Nagad
              </div>
            </div>
          </div>
        </div> */}

        <div className="border-t border-[#2a3d75] mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#9aa3b0]">
            © 2025 - <span className="text-amber-500">Kathbiraly</span> -
            Designed &amp; Developed by{" "}
            <span className="font-semibold">A Company Name</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Mastercard (transparent SVG, no bg) */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
              className="h-5 w-auto"
              loading="lazy"
            />

            {/* Visa (transparent SVG, no bg) */}
            <img
              src="https://i.ibb.co.com/gF47jMxV/Visa-Inc-logo-svg-1.png"
              alt="Visa"
              className="h-5 w-auto"
              loading="lazy"
            />

            {/* bKash (transparent SVG, no bg) */}
            <img
              src="https://i.ibb.co.com/c98zffR/1701670512bkash-icon.png"
              alt="bKash"
              className="h-7 w-auto"
              loading="lazy"
            />

            {/* Nagad (transparent SVG, no bg) */}
            <img
              src="https://i.ibb.co.com/v4gLk9xr/Nagad-Logo-wine-removebg-preview.png"
              alt="Nagad"
              className="h-12 w-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
