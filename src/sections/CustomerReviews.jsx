import Container from "../components/Container";
import ReviewCard from "../components/ReviewCard";
import { reviews } from "../constants";

const CustomerReviews = () => (
  <section className="py-20 bg-primary my-30">
    <Container className="flex justify-center items-center flex-col ">
      <div className="flex-1 flex flex-col text-center">
        <h2 className="font-palanquin text-4xl font-bold">
          What Our <span className="text-coral-red">Customers</span> say?
        </h2>
        <p className="mt-4 text-slate-gray max-w-lg leading-6 font-palanquin">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odio
          nesciunt recusandae quod dolores voluptate ut fuga molestias ullam
          veniam voluptates.
        </p>
      </div>
      <div className="flex flex-1 lg:flex-row flex-col mt-15 gap-15">
        {reviews.map((review) => (
          <ReviewCard key={review.customerName} {...review} />
        ))}
      </div>
    </Container>
  </section>
);
export default CustomerReviews;
