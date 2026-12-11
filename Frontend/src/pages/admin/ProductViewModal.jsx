function ProductViewModal({ product, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 max-h-[90vh] overflow-y-auto">
        {/* Heading */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold text-slate-800">Product Details</h2>

          <button onClick={onClose} className="text-2xl text-gray-500">
            &times;
          </button>
        </div>

        {/* Product Image */}
        <img
          src={`https://mycommerce-backend.vercel.app/uploads/${product.image}`}
          alt={product.name}
          className="w-full h-56 object-cover rounded-lg mb-5"
        />

        {/* Product Information */}
        <div className="space-y-3">
          <p>
            <strong>Name:</strong> {product.name}
          </p>

          <p>
            <strong>Price:</strong> Rs. {product.price}
          </p>

          <p>
            <strong>Old Price:</strong> Rs. {product.oldPrice}
          </p>

          <p>
            <strong>Discount:</strong> {product.discount}% OFF
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <p>
            <strong>Sub Category:</strong> {product.subCategory}
          </p>

          <p>
            <strong>Brand:</strong> {product.brand}
          </p>

          <p>
            <strong>Color:</strong> {product.color}
          </p>

          <p>
            <strong>Review:</strong> {product.review} / 5
          </p>

          <p>
            <strong>Flash Sale:</strong> {product.isFlashSale ? "Yes" : "No"}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default ProductViewModal;
