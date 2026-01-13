import { Link } from "react-router-dom";
import F1 from "../assets/Images/1.webp";
import F2 from "../assets/Images/2.png";
import F3 from "../assets/Images/3.avif";
import F4 from "../assets/Images/4.avif";
import F5 from "../assets/Images/5.avif";

function Follow() {
  return (
    <>
      <div className="follow-main p-[1%]">
        <div className="follow-container p-[1%] flex flex-col text-center">
          <h1 className="text-[36px] font-medium m-1">Seeing is believing</h1>
          <p className="m-2">
            Follow us on Instagram to stay up to date on promotions and limited
            edition releases
          </p>
          <p className="text-start mt-7">Follow us @mushstudios</p>
          <div className="follow flex flex-col items-center justify-between gap-7 mt-7 lg:flex-row flex-wrap xl:flex-nowrap">
            <Link to="/shop">
              <div
                className="w-[300px] h-[300px] bg-cover bg-no-repeat rounded-2xl hover:scale-[1.05] transition-transform duration-1000 cursor-pointer"
                style={{ backgroundImage: `url(${F1})` }}
              ></div>
            </Link>
            <Link to="/shop">
              <div
                className="w-[300px] h-[300px] bg-cover bg-no-repeat rounded-2xl hover:scale-[1.05] transition-transform duration-1000 cursor-pointer"
                style={{ backgroundImage: `url(${F2})` }}
              ></div>
            </Link>
            <Link to="/shop">
              <div
                className="w-[300px] h-[300px] bg-cover bg-no-repeat rounded-2xl hover:scale-[1.05] transition-transform duration-1000 cursor-pointer"
                style={{ backgroundImage: `url(${F3})` }}
              ></div>
            </Link>
            <Link to="/shop">
              <div
                className="w-[300px] h-[300px] bg-cover bg-no-repeat rounded-2xl hover:scale-[1.05] transition-transform duration-1000 cursor-pointer"
                style={{ backgroundImage: `url(${F4})` }}
              ></div>
            </Link>
            <Link to="/shop">
              <div
                className="w-[300px] h-[300px] bg-cover bg-no-repeat rounded-2xl hover:scale-[1.05] transition-transform duration-1000 cursor-pointer"
                style={{ backgroundImage: `url(${F5})` }}
              ></div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Follow;
