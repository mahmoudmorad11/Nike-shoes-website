const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="w-full flex flex-col justify-start items-start shadow-3xl rounded-[20px] px-10 py-16">
      <div className="flex justify-center items-center bg-coral-red rounded-full w-[60px] h-[60px]">
        <img src={imgURL} alt="logo" width={35} />
      </div>
      <h3 className="mt-5 font-bold text-3xl font-palanquin">{label}</h3>
      <p className="text-xl mt-3 font-normal font-palanquin text-slate-gray break-words ">
        {subtext}
      </p>
    </div>
  );
};
export default ServiceCard;
