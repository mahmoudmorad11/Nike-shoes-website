const Button = ({ label, iconUrl, style }) => {
  return (
    <button
      className={`bg-coral-red flex items-center justify-center gap-2 px-7 py-4 border rounded-full text-lg text-white leading-none cursor-pointer font-montserrat ${style} `}
    >
      {label}
      {iconUrl && (
        <img
          src={iconUrl}
          alt="arrow Icon"
          className="ml-2 rounded-full w-5 h-5"
        />
      )}
    </button>
  );
};
export default Button;
