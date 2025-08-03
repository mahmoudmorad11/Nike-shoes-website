const ShoeCard = ({ imgUrl, changeBigShoeImg, bigShoeImg }) => {
  const handleClick = () => {
    if (bigShoeImg !== imgUrl.bigShoe) {
      changeBigShoeImg(imgUrl.bigShoe);
    }
  };
  return (
    <div
      className={`border-2 rounded-xl ${
        imgUrl.bigShoe === bigShoeImg
          ? "border-coral-red "
          : "border-transparent"
      } cursor-pointer max-sm:flex-1  `}
      onClick={handleClick}
    >
      <div className="bg-gray-300 rounded-xl w-35 h-35 max-sm:w-27 max-sm:h-27 flex justify-center items-center bg-center bg-cover">
        <img
          src={imgUrl.thumbnail}
          alt={imgUrl.bigShoe}
          width={127}
          height={103}
          className="object-contain"
        />
      </div>
    </div>
  );
};
export default ShoeCard;
