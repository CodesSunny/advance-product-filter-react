const Card = ({ product }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <img
        src={`https://dummyimage.com/500x400/000/fff&text=${product.name}`}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-400 mb-2">{product.category}</p>
        <div className="flex justify-between items-center">
          <p className="text-lg font-bold">${product.price}</p>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
