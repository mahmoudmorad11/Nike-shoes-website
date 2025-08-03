import { headerLogo } from "../assets/images";
import { hamburger } from "../assets/icons";
import { navLinks } from "../constants";
import Container from "../components/Container";
import { useState } from "react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-8 relative z-10 w-full overflow-hidden">
      <Container>
        <nav className={`flex justify-between items-center gap-16 `}>
          <a href="/">
            <img src={headerLogo} alt="logo" width={130} height={29} />
          </a>
          <ul className="flex justify-between items-center gap-16 list-none max-lg:hidden">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-montserrat leading-normal text-slate-gray text-lg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            className="lg:hidden cursor-pointer"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <img src={hamburger} alt="Menu Icon" width={25} height={25} />
          </div>
        </nav>
      </Container>
    </header>
  );
};
export default Nav;
