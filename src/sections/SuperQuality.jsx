import { arrowRight } from "../assets/icons";
import { shoe8 } from "../assets/images";
import Button from "../components/Button";
import Container from "../components/Container";

const SuperQuality = () => (
  <section id="about-us">
    <Container className="flex justify-between items-center max-lg:flex-col gap-10 w-full">
      <div className="flex flex-1 flex-col">
        <h2 className="text-4xl font-bold font-palaquine">
          When You Provide{" "}
          <span className="text-coral-red">
            Super <br className="sm:block hidden" /> Quality
          </span>{" "}
          Shoes
        </h2>
        <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 lg:max-w-lg">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error
          delectus, praesentium ullam sed laboriosam et laudantium nobis aut
          impedit ipsum totam minima molestias obcaecati odio quae repudiandae
          magnam natus fugit!
        </p>
        <div>
          <Button label="View Details" iconUrl={arrowRight} />
        </div>
      </div>
      <div className="flex flex-1 justify-end items-center">
        <img
          src={shoe8}
          alt="shoe8"
          className="object-contain w-[570px] h-[522px]"
        />
      </div>
    </Container>
  </section>
);
export default SuperQuality;
