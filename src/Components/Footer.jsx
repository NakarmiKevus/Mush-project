import footer from "../assets/Images/footer.webp";

function Footer() {
  return (
    <>
      <div className="footer-main p-[1%] mb-7 ">
        <div className="footer-container p-[1%] flex flex-col">
          <div className="footerUP flex flex-col gap-7 lg:flex-row justify-between">
            <div className="firstCol">
              <h1 className="font-medium text-[#9A8F80] mb-3">MUSH STUDIOS</h1>
              <p className="text-[18px]">
                We dream up products that brings otherwordly comfort to the home
              </p>
            </div>

            <div className="secondCol">
              <h1 className="mb-3 font-medium">ABOUT</h1>
              <p>ABOUT US</p>
              <p>INSTAGRAM</p>
              <p>STOCKISTS</p>
            </div>

            <div className="thirdCol">
              <h1 className="mb-3 font-medium">SUPPORT</h1>
              <p>CONTACT</p>
              <p>CUSTOM</p>
              <p>SAMPLES</p>
              <p>FAQ</p>
            </div>

            <div className="fourthCol">
              <h1 className=" text-[#9A8F80] mb-3 font-medium">
                SIGN UP FOR OUR NEWSLETTER
              </h1>
              <h1 className="text-[18px]">
                Receive 10% off your first order, exclusive updates, inspiration
                and more
              </h1>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="mt-4 w-full max-w-125 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>
          </div>

          <div className="footerDown mt-7">
            <div className="downUp flex justify-between">
              <div className="leftDown hover: cursor-pointer">
                NPR &#128899;
              </div>
              <div className="rightDown">
                © 2025 Mush Studios, All rights reserved
              </div>
            </div>
            <div className="downdown mt-14 flex justify-center">
              <img src={footer} alt="footer_img" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Footer;
