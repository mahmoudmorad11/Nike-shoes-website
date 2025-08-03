import { star } from "../assets/icons";

const ReviewCard = ({ imgURL, customerName, rating, feedback }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div>
        <img
          src={imgURL}
          alt="customer image"
          width={120}
          className="rounded-full object-cover"
        />
      </div>
      <p className="text-slate-gray font-montserrat mt-5 max-w-xs">
        {feedback}
      </p>
      <div className="flex items-center gap-2 mt-3">
        <img src={star} alt="star" />
        <p className="text-slate-gray">[{rating}]</p>
      </div>
      <h2 className="font-palanquin font-bold text-xl mt-2">{customerName}</h2>
    </div>
  );
};
export default ReviewCard;
