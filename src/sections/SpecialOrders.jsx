import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";
import Button from "../components/Button";
import Container from "../components/Container";

const SpecialOrders = () => (
  <section>
    <Container className="flex flex-wrap max-xl:flex-col-reverse gap-10 items-center">
      <div className="flex-1">
        <img src={offer} alt="offers" className="w-full object-contain " />
      </div>
      <div className="flex-1 flex justify-start items-start flex-col">
        <h2 className="font-palanquin text-4xl font-bold ">
          <span className="text-coral-red">Special</span> Offer
        </h2>
        <p className="mt-5 text-slate-gray text-xl leading-[35px] font-palanquin lg:max-w-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
          sequi magnam magni assumenda eum. Error unde totam ex soluta nesciunt
          non architecto fugiat nemo eligendi sapiente? Sit praesentium eligendi
          veniam!
        </p>
        <p className="mt-3 text-slate-gray font-palanquin text-xl leading-[35px] lg:max-w-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
          sequi magnam magni assumenda eum. Error unde totam ex soluta nesciunt
        </p>
        <div className="flex items-center gap-5 mt-10">
          <Button label={"Shop Now"} iconUrl={arrowRight} />
          <button className="flex border-slate-gray items-center justify-center gap-2 px-7 py-4 border rounded-full text-lg text-slate-gray leading-none cursor-pointer font-montserrat">
            Learn More
          </button>
        </div>
      </div>
    </Container>
  </section>
);
export default SpecialOrders;
