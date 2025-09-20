import React from "react";
import Title from "./Title";
import { assets } from "../assets/frontend_assets/assets";
import NewsletterBox from "./NewsletterBox";

const About = () => {
  return (
    <div>
      <div className="text-4xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          className="w-full md:max-w-[450px]"
          src={assets.about_img}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit,
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta eos
            ex corporis veritatis dignissimos, officia quis sed tenetur. Eius,
            temporibus. voluptatem.
          </p>
          <p>
            Lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum
            ut libero similique vitae architecto aut quod dignissimos. Cum,
            dolorem rerum.ipsum, dolor sit amet consectetur adipisicing elit.
            Repellat reiciendis fugiat voluptates suscipit fuga, dicta
            reprehenderit magnam sequi autem porro.
          </p>
          <b className="text-gray-60O">Our Mission</b>
          <p>
            Our mission at forever is to empower customers with coice,
            convenince, Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quo ullam necessitatibus, illo voluptates aut enim? Consequuntur,
            officiis adipisci. Quibusdam, maiores.
          </p>
        </div>
      </div>

      <div className="text-2xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Quality Assurance:</b>
            <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Optio 
                porro deleniti accusantium fugit provident totam voluptatibus quisquam dignissimos hic libero?</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Convenience:</b>
            <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Optio 
                porro deleniti accusantium fugit provident totam voluptatibus quisquam dignissimos hic libero?</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
            <b>Exceptional Customer service:</b>
            <p className="text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Optio 
                porro deleniti accusantium fugit provident totam voluptatibus quisquam dignissimos hic libero?</p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
