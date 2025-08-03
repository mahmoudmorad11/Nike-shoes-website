import Container from "../components/Container";
import PopularProductCard from "../components/PopularProductCard";
import { products } from "../constants";

const PopularProducts = () => {
  return (
    <section className="py-20 max-sm:mt-12" id="products">
      <Container>
        <div className="flex flex-col gap-5">
          <h2 className="font-palanquin  font-bold text-4xl">
            Our <span className="text-coral-red">Popular</span> Products
          </h2>
          <p className="font-montserrat text-lg  text-slate-gray lg:max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
            architecto veritatis placeat sed blanditiis molestiae harum earum
            enim. Amet, atque.
          </p>
        </div>
        <div className="grid mt-16 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-16 ">
          {products.map((product) => (
            <PopularProductCard key={product.name} {...product} />
          ))}
        </div>
      </Container>
    </section>
  );
};
export default PopularProducts;
