import { star } from "../assets/icons";

const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    <div className="flex flex-1 flex-col w-full max-sm:items-center ">
      <img src={imgURL} alt={name} className="w-[100%] h-auto " />
      <div className="mt-8 flex gap-2.5">
        <img src={star} width={24} height={24} alt="star" />
        <p className="font-montserrat text-xl text-slate-gray">[4.5]</p>
      </div>
      <h3 className="mt-2 text-2xl font-semibold">{name}</h3>
      <p className="font-montserrat font-semibold text-coral-red text-xl mt-2">
        {price}
      </p>
    </div>
  );
};
export default PopularProductCard;
