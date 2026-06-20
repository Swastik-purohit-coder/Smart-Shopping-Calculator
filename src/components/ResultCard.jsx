const ResultCard = ({ result }) => {
  return (
    <div className="bg-slate-900 mt-6 p-6 rounded-xl">

      <h2 className="text-2xl font-bold mb-4">
        Results
      </h2>

      <div className="space-y-3">

        <p>
          Original Price:
          ₹{result.originalPrice.toFixed(2)}
        </p>

        <p>
          Discount Amount:
          ₹{result.discountAmount.toFixed(2)}
        </p>

        <p>
          Price After Discount:
          ₹{result.priceAfterDiscount.toFixed(2)}
        </p>

        <p>
          GST Amount:
          ₹{result.gstAmount.toFixed(2)}
        </p>

        <p className="text-green-400 text-xl font-bold">
          Final Price:
          ₹{result.finalPrice.toFixed(2)}
        </p>

      </div>
    </div>
  );
};

export default ResultCard;