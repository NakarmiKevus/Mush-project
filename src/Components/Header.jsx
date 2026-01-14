import logo from "../assets/Images/mush-logo.svg";
import search from "../assets/Images/search.svg";
import cart from "../assets/Images/cart.svg";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 bg-white z-50 p-4 w-full">
        <div className="flex justify-between items-center">
          <nav>
            <ul className="flex gap-3">
              <li className="lg:hidden">
                <Link
                  to="/"
                  className="bg-[#DCDCDC] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#CACACA] transition-colors"
                >
                  Menu
                </Link>
              </li>

              <li className="hidden lg:block">
                <Link
                  to="/shop"
                  className="bg-[#DCDCDC] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#CACACA] transition-colors"
                >
                  SHOP
                </Link>
              </li>
              <li className="hidden lg:block">
                <Link
                  to="/about"
                  className="bg-[#DCDCDC] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#CACACA] transition-colors"
                >
                  ABOUT
                </Link>
              </li>
            </ul>
          </nav>

          <div className="transition-all duration-300">
            <Link to="/">
              <img
                src={logo}
                alt="Mush logo"
                className={`h-10 cursor-pointer transition-all duration-300 hover:scale-[1.2] ${
                  isScrolled
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-50 pointer-events-none"
                }`}
              />
            </Link>
          </div>

          <nav>
            <ul className="flex gap-3 items-center">
              <li className="hidden lg:block">
                <Link
                  to="/signup"
                  className="bg-[#DCDCDC] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#CACACA] transition-colors whitespace-nowrap"
                >
                  Sign Up - 10% Off
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="flex items-center justify-center w-10 h-10 bg-[#DCDCDC] rounded-full hover:bg-[#CACACA] transition-colors"
                >
                  <img src={search} alt="search" className="w-5 h-5" />
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="flex items-center justify-center w-10 h-10 bg-[#DCDCDC] rounded-full hover:bg-[#CACACA] transition-colors"
                >
                  <img src={cart} alt="cart" className="w-5 h-5" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <Link to="/">
        <div
          className={`mt-20 flex justify-center py-4 cursor-pointer transition-all duration-300 hover:scale-[1.2] ${
            isScrolled
              ? "opacity-0 -translate-y-4 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <img src={logo} alt="Mush logo" />
        </div>
      </Link>
    </>
  );
}

export default Header;
