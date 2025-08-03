import Container from "../components/Container";
import ServiceCard from "../components/ServiceCard";
import { services } from "../constants";

const Services = () => (
  <section>
    <Container className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 py-20">
      {services.map((service) => (
        <ServiceCard key={service.label} {...service} />
      ))}
    </Container>
  </section>
);
export default Services;
