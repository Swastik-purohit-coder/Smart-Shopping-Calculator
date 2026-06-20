import { useState } from "react";
import ResultCard from "./ResultCard";

const Calculator = () => {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [gst, setGst] = useState("");

  const [result, setResult] = useState(null);

  const calculate = () => {
    const originalPrice = Number(price);

    const discountAmount =
      (originalPrice * Number(discount)) / 100;

    const priceAfterDiscount =
      originalPrice - discountAmount;

    const gstAmount =
      (priceAfterDiscount * Number(gst)) / 100;

    const finalPrice =
      priceAfterDiscount + gstAmount;

    setResult({
      originalPrice,
      discountAmount,
      priceAfterDiscount,
      gstAmount,
      finalPrice,
    });
  };

  const reset = () => {
    setPrice("");
    setDiscount("");
    setGst("");
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-5">
      <div className="bg-slate-900 p-6 rounded-xl shadow-xl">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="number"
            placeholder="Original Price"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            className="p-3 rounded bg-slate-800"
          />

          <input
            type="number"
            placeholder="Discount %"
            value={discount}
            onChange={(e) =>
              setDiscount(e.target.value)
            }
            className="p-3 rounded bg-slate-800"
          />

          <input
            type="number"
            placeholder="GST %"
            value={gst}
            onChange={(e) =>
              setGst(e.target.value)
            }
            className="p-3 rounded bg-slate-800"
          />
        </div>

        <div className="flex gap-3 mt-5">
          <button
            onClick={calculate}
            className="bg-blue-600 px-5 py-3 rounded"
          >
            Calculate
          </button>

          <button
            onClick={reset}
            className="bg-red-600 px-5 py-3 rounded"
          >
            Reset
          </button>
        </div>
      </div>

      {result && (
        <ResultCard result={result} />
      )}
    </div>
  );
};

export default Calculator;