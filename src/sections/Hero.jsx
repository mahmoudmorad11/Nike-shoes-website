import Button from "../components/Button";
import { arrowRight } from "../assets/icons";
import { shoes, statistics } from "../constants";
import { bigShoe1 } from "../assets/images";
import ShoeCard from "../components/ShoeCard";
import { useState } from "react";

const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);
  return (
    <section
      className="w-full flex xl:flex-row flex-col justify-center min-h-screen gap-10 max-w-[1400px] mx-auto"
      id="home"
    >
      <div className="relative xl:w-2/5 w-full flex flex-col items-start max-xl:padding-x pt-28 md:pl-20 pl-4">
        <p className="text-xl font-montserrat text-coral-red">
          Our Summer Collection
        </p>
        <h1 className="mt-10 text-7xl xl:leading-[90px] max-md:text-[62px] max-md:leading-[65px] font-palanquin font-bold">
          <span className="xl:bg-white xl:whitespace-nowrap relative z-10 xl:pr-10 py-0">
            The New Arrival{" "}
          </span>
          <br className="md:block hidden" />
          <span className="mt-3 text-coral-red">Nike</span> Shoes
        </h1>
        <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugiat sequi
          rem nobise
        </p>
        <Button label="Shop Now" iconUrl={arrowRight} />
        <div className="flex justify-start items-start flex-wrap gap-16 w-full mt-20">
          {statistics.map((stat) => (
            <div key={stat.label}>
              <p className="font-palanquin text-4xl font-bold">{stat.value}</p>
              <p
                className="font-montserrat text-slate-gray
                mt-2"
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-primary bg-hero bg-cover bg-center">
        <img src={bigShoeImg} alt="" className="object-contain relative z-10" />
        <div className="flex absolute -bottom-[5%] sm:left-[10%] max-sm:px-6 gap-6 max-sm:gap-4">
          {shoes.map((shoe) => (
            <div key={shoe}>
              <ShoeCard
                imgUrl={shoe}
                changeBigShoeImg={(shoe) => {
                  setBigShoeImg(shoe);
                }}
                bigShoeImg={bigShoeImg}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;
