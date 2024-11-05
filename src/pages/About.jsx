import BestAgents from "../components/BestAgents";
import Separator from "../components/Separator";
import SponsorSlider from "../components/SponsorSlider";
import PropertyService from "./PropertyService";

const About = () => {
  return (
    <div>
      <div className="w-full h-72 relative">
        <img src='images/about/about-page-background.jpg' className="h-full w-full object-cover" />
        <div className="bg-black/50 h-full w-full absolute top-0 left-0 flex items-center justify-between px-[370px]">
          <h1 className="text-white text-4xl font-extrabold">ABOUT US</h1>
          <p className="text-primaryColor">HOME &nbsp;<span className="text-white">/ ABOUT US</span></p>
        </div>
      </div>
      <div className="my-24 mb-44 relative">
        <img src="images/about/about_bg_7.jpg" className="mx-auto" />
        <section className="absolute left-0 top-0 flex justify-between gap-11 px-[370px] text-justify">
          <div className="flex flex-col items-start">
            <p className="home-section-title">About PLACEit</p>
            <h1 className="home-section-heading">Who We Are</h1>
            <Separator />
            <div className="flex flex-col gap-9 leading-[1.7rem]">
              <p className="text-base font-bold text-black">PLACEit is a premium WordPress theme for real estate agents where modern aesthetics are combined with tasteful simplicity and where the ease of use is achieved without compromise in your ability to customize the design.</p>
              <p>Whether you are a real estate agent looking to build a website for your company or a web developer seeking a perfect WordPress theme for your next project, you are certain to appreciate the numerous features and benefits that our theme provides.</p>
              <p>This is not a theme that only takes care of the front of a real estate business. This is also a WordPress-based property management system which allows you to own and maintain a real estate marketplace, coordinate your agents, accept submissions and offer membership packages.</p>
            </div>
          </div>
          <img src="images/about/about-section.jpg" />
        </section>
      </div>
      <PropertyService />
      <BestAgents />
      <SponsorSlider />
    </div >
  );
};

export default About;