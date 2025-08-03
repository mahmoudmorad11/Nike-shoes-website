import { footerLogo } from "../assets/images";
import Container from "../components/Container";
import { socialMedia } from "../constants";

const Footer = () => (
  <section className="bg-black py-20">
    <Container className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-20">
      <div className="flex flex-col items-start">
        <a href="/">
          <img src={footerLogo} alt="" width={150} />
        </a>
        <p className="text-white-400 font-montserrat mt-6 sm:max-w-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime beatae
          odit, nostrum libero rerum animi facere at repellendus inventore
          adipisci corporis eum natus
        </p>
      </div>
      <div className="mt-8 flex items-center gap-5">
        {socialMedia.map((icon) => (
          <div className="flex justify-center items-center w-12 h-12 bg-white rounded-full">
            <img src={icon.src} alt={icon.alt} width={24} />
          </div>
        ))}
      </div>
    </Container>
  </section>
);
export default Footer;
