
const ImageWithText = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto h-full">
      <img
        src="https://t3.ftcdn.net/jpg/02/16/66/92/360_F_216669235_WtKXrdMjL8OmyhsDXvy8EoUaR30Jmmn8.jpg"
        alt="plant image"
        className="w-full min-h-full rounded-r-3xl object-cover"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="text-white text-4xl font-bold text-center p-4 bg-blue-200/25 rounded-lg">
          Small plant
        </h2>
      </div>
    </div>
  );
};

export default ImageWithText;
