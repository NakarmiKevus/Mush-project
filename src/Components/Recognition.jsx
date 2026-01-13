import { useState } from "react";

import previous from "../assets/Images/previous.svg";
import next from "../assets/Images/next.svg";
import Tmag from "../assets/Images/t-mag.webp";

function Recognition() {
  const pages = [
    { type: "text", content: "“Playful, vibrant, and bizarrely compelling.”" },
    {
      type: "text",
      content:
        "“As tastes shift from pared-back minimalist aesthetics, Mush Studios offers dynamic, quirky rugs for bold interiors.”",
    },
    {
      type: "text",
      content:
        "“The Brooklyn-based designers serve up the kinds of textiles that stop tracks in home tours and Instagram posts.”",
    },
    {
      type: "text",
      content: "“Vision re-define the limits of modern home decor.”",
    },
  ];
  const [pageNumber, setPageNumber] = useState(0);

  const nextPage = () => {
    const newPage = (pageNumber + 1) % pages.length;
    setPageNumber(newPage);
  };

  const previousPage = () => {
    const newPage = (pageNumber - 1 + pages.length) % pages.length;
    setPageNumber(newPage);
  };

  return (
    <>
      <div className="pr-[5%] pl-[5%]">
        <h1 className="text-[18px] font-medium text-center mt-7">
          RECOGNITION
        </h1>

        <div className="next p-[1%] flex justify-between items-center">
          <button
            onClick={previousPage}
            className=" shrink-0 cursor-pointer hover:scale-[1.5]"
          >
            <img src={previous} alt="prev" className="w-10" />
          </button>
          <div className="text-center w-350 ">
            {pages[pageNumber].type === "image" ? (
              <img src={pages[pageNumber].content} alt="page content" />
            ) : (
              <h1 className="text-[38px] text-center">
                {pages[pageNumber].content}
              </h1>
            )}
          </div>
          <button
            onClick={nextPage}
            className=" shrink-0 cursor-pointer hover:scale-[1.5]"
          >
            <img src={next} alt="next" className="w-10" />
          </button>
        </div>

        <div className="flex justify-center">
          <img src={Tmag} alt="img" className="w-50" />
        </div>
      </div>
    </>
  );
}
export default Recognition;
