import Button from "../components/Button";
import Container from "../components/Container";

const Subscribe = () => (
  <section>
    <Container className="flex items-center justify-between xl:flex-row flex-col gap-y-6 mb-30">
      <div className="flex-[1.5] w-full">
        <h2 className="font-palanquin text-4xl font-bold max-sm:text-[38px]">
          Sign Up For <span className="text-coral-red">Updates</span>
          <br className="max-sm:hidden" /> & Newsletter
        </h2>
      </div>
      <div className="flex justify-between items-center border w-full flex-1 border-slate-gray rounded-[30px] pl-10 pr-2 ">
        <input
          type="email"
          placeholder="email@gmail.com"
          className="outline-none w-[250px] font-bold"
        />
        <Button label="Sign Up" style="my-1" />
      </div>
    </Container>
  </section>
);
export default Subscribe;
