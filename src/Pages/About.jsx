function About() {
  return (
    <>
      <div className="abt-main p-[1%]">
        <div className="abt-container p-[1%]">
          <div className="about mt-10 flex flex-col lg:flex-row">
            <div className="abt-header mb-7 flex flex-col lg:justify-center pr-4 ">
              <h4 className="text-[14px] font-medium mb-2">
                About Mush Studios
              </h4>
              <p className="text-[26px]">
                Mush Studios is a Brooklyn-based brand that introduces a new
                dimension of home decor by marrying an immersive, elevated
                visual spectacle with comfort you can feel.
              </p>
            </div>
            <div className="abt-img ">
              <img
                src="https://mushstudios.co/cdn/shop/files/copy_2571FC1A-BDF1-4E7B-9903-D95E33B31897.gif?v=1732548886"
                alt=""
                className="rounded-[25px]"
              />
            </div>
          </div>
          <div className="about mt-10 flex flex-col lg:flex-row">
            <div className="abt-header mb-7 flex flex-col lg:justify-center pr-4">
              <h4 className="text-[14px] font-medium mb-2">The Founders</h4>
              <p className="text-[26px]">
                Jacob and Franki started rug tufting as a therapeutic hobby
                during quarantine and began tufting and designing full time. The
                two fell in love with the design aspect of rug making and really
                focused on taking their rugs to a new level and officially
                started Mush Studios in November of 2020.
              </p>
            </div>
            <div className="abt-img ">
              <img
                src="https://mushstudios.co/cdn/shop/files/jacob_franki_RD.png?v=1737602307"
                alt=""
                className="rounded-[25px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default About;
