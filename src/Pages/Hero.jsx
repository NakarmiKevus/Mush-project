import { Link } from "react-router-dom";
import Recognition from "../Components/Recognition";
import First from "../assets/Images/first.webp";
import Transition from "../Components/Transition";

function Hero() {
  return (
    <>
      <div className="heroMain p-[1%]">
        <div className="heroContainer p-[1%] ">
          <div className="img mb-15 flex justify-center flex-col">
            {" "}
            <img src={First} alt="img" className="rounded-[45px]" />
          </div>
          <h1 className="text-[28px] text-justify">
            Welcome to a new dimension of home decor —{" "}
            <span className="text-[#9A8F80]">
              Mush Studios blends intricate design, considered function and
              luxury materials to transform your home and awaken your senses.
            </span>
          </h1>

          <h1 className="text-[40px] m-10 text-center font-medium">Products</h1>

          <div className="product-container flex flex-col items-center gap-5 justify-center  xl:flex-row">
            <Link to="/shop">
              <div className="bathmat bg-[#F7F3EB] text-center rounded-[45px] group">
                <video
                  className="w-200 h-auto rounded-[45px] cursor-pointer"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source
                    src="https://mushstudios.co/cdn/shop/videos/c/vp/e016057f4a594423940b70049a433a28/e016057f4a594423940b70049a433a28.HD-1080p-7.2Mbps-39606965.mp4?v=0"
                    type="video/mp4"
                  />
                </video>
                <h1 className="text-[28px] text-[#9A8F80] group-hover:-translate-y-2.5 transition-transform duration-300">
                  4 Products
                </h1>
                <h1 className="font-medium text-[36px] group-hover:-translate-y-2.5 transition-transform duration-300 mb-6">
                  Bathmats
                </h1>
              </div>
            </Link>
            <Link to="/shop">
              <div className="rug bg-[#F7F3EB] text-center rounded-[45px] group">
                <video
                  className="w-200 h-auto rounded-[45px] cursor-pointer"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source
                    src="https://mushstudios.co/cdn/shop/videos/c/vp/35f527c35dab4773b40dfdc23afc7cc2/35f527c35dab4773b40dfdc23afc7cc2.HD-1080p-4.8Mbps-39092652.mp4?v=0"
                    type="video/mp4"
                  />
                </video>
                <h1 className="text-[28px] text-[#9A8F80] group-hover:-translate-y-2.5 transition-transform duration-300">
                  12 Products
                </h1>
                <h1 className="font-medium text-[36px] group-hover:-translate-y-2.5 transition-transform duration-300 mb-6">
                  Rugs
                </h1>
              </div>
            </Link>
            <Link to="/shop">
              <div className="pillow bg-[#F7F3EB] text-center rounded-[45px] group">
                <video
                  className="w-200 h-auto rounded-[45px] cursor-pointer"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source
                    src="https://mushstudios.co/cdn/shop/videos/c/vp/1d6585dc6c364c92ad1b942cafe86e71/1d6585dc6c364c92ad1b942cafe86e71.HD-1080p-4.8Mbps-39092654.mp4?v=0"
                    type="video/mp4"
                  />
                </video>
                <h1 className="text-[28px] text-[#9A8F80] group-hover:-translate-y-2.5 transition-transform duration-300">
                  5 Products
                </h1>
                <h1 className="font-medium text-[36px] group-hover:-translate-y-2.5 transition-transform duration-300 mb-6">
                  Pillows
                </h1>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <Recognition />
      <Transition />
    </>
  );
}
export default Hero;
