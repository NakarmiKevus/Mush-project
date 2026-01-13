import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import previous from "../assets/Images/previous.svg";
import next from "../assets/Images/next.svg";

function Transition() {
  const transition = [
    {
      type: "image",
      content:
        "https://mushstudios.co/cdn/shop/files/Mush_UGC-C_Desktop_Dune_Togo.png?v=1734026178",
      title: "Turn your living into a dreamspace ",
      buttonText: "Shop Now",
      hasOverlay: true,
      titleClass: "text-5xl font-black text-white",
      buttonClass:
        "bg-white text-black px-8 py-4 rounded-full hover:scale-110 transition-transform cursor-pointer  bg-gray-300",
    },
    {
      type: "image",
      content:
        "https://mushstudios.co/cdn/shop/files/Carousel_Selkie.png?v=1761095536",
      title: "Meet the Selkie ",
      buttonText: "Shop Now",
      hasOverlay: true,
      titleClass: "text-5xl font-black text-white",
      buttonClass:
        "bg-white text-black px-8 py-4 rounded-full hover:scale-110 transition-transform cursor-pointer  bg-gray-300",
    },
    {
      type: "image",
      content:
        "https://mushstudios.co/cdn/shop/files/Carousel_Walt_d7c56ca7-c431-40f5-b526-b84fac48cb81.png?v=1761411765",
      title: "Introducing the Walt Rug ",
      buttonText: "Shop Now",
      hasOverlay: true,
      titleClass: "text-5xl font-black text-white",
      buttonClass:
        "bg-white text-black px-8 py-4 rounded-full hover:scale-110 transition-transform cursor-pointer  bg-gray-300",
    },
    {
      type: "image",
      content:
        "https://mushstudios.co/cdn/shop/files/Carousel_Slit_2.png?v=1761412624",
      title: "Meet the Slit Runner ",
      buttonText: "Shop Now",
      hasOverlay: true,
      titleClass: "text-5xl font-black text-white",
      buttonClass:
        "bg-white text-black px-8 py-4 rounded-full hover:scale-110 transition-transform cursor-pointer  bg-gray-300",
    },
  ];

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % transition.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setSlide((slide + 1) % transition.length);
  };

  const previousSlide = () => {
    setSlide((slide - 1 + transition.length) % transition.length);
  };

  return (
    <div className="relative w-full p-[2%]">
      <img
        src={transition[slide].content}
        alt="content"
        className="w-full h-[700px] object-cover rounded-[45px]"
      />
      <div className="absolute bottom-[350px] left-[15px] translate-y-1/2 lg: top-[450px] left-[100px]">
        <h2 className={transition[slide].titleClass}>
          {transition[slide].title}
        </h2>
        <Link to="/shop">
          <button className={`mt-6 ${transition[slide].buttonClass}`}>
            {transition[slide].buttonText}
          </button>
        </Link>
      </div>

      <div className="absolute bottom-18 left-25 flex gap-3">
        <button
          onClick={previousSlide}
          className="opacity-0 bg-[#DCDCDC] p-3 rounded-full cursor-pointer  bg-gray-300 hover:bg-gray-300 transition-colors hover:scale-[1.2] lg:opacity-100"
        >
          <img src={previous} alt="prev" className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="opacity-0 bg-[#DCDCDC] p-3 rounded-full cursor-pointer  bg-gray-300 hover:bg-gray-300 transition-colors hover:scale-[1.2] lg:opacity-100"
        >
          <img src={next} alt="next" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default Transition;
