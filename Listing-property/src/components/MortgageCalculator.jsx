import { useState } from "react";

export default function MortgageCalculator({ price }) {
  const [interest, setInterest] = useState(7.5);
  const [years, setYears] = useState(20);
  const monthlyRate = interest / 100 / 12;
  const months = years * 12;

  const emi =
    (price * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return (
    <div className="p-4 bg-white rounded-2xl shadow mt-6">
      <h3 className="text-lg font-semibold mb-2">Mortgage Calculator</h3>
      <p className="text-sm text-gray-600">Estimate your monthly payments</p>

      <div className="mt-3 space-y-2">
        <label className="block text-sm">Interest Rate (%)</label>
        <input
          type="number"
          value={interest}
          onChange={(e) => setInterest(+e.target.value)}
          className="w-full border rounded p-2"
        />

        <label className="block text-sm">Loan Tenure (Years)</label>
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(+e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>

      <p className="mt-3 font-medium">
        Estimated EMI: ₹{emi ? emi.toFixed(0) : 0} / month
      </p>
    </div>
  );
}
