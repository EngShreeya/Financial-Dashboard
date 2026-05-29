import { useState } from "react";
import { createTransaction } from "../api/transactions.api";

function TransactionForm({ fetchTransactions }) {
  const [formData, setFormData] = useState({
    amount: "",
    type: "expense",
    category: "",
    notes: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await createTransaction(formData);

      alert("Transaction Added Successfully 🚀");

      setFormData({
        amount: "",
        type: "expense",
        category: "",
        notes: "",
        date: "",
      });

      fetchTransactions();

    } catch (error) {
      console.log(error);

      alert("Failed to add transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mb-10">

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Add Transaction
        </h2>

        <p className="text-gray-500 mt-2">
          Record your income and expenses
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >

        {/* Amount */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Amount
          </label>

          <input
            type="number"
            name="amount"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Type
          </label>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Category
          </label>

          <input
            type="text"
            name="category"
            placeholder="Food, Salary, Shopping..."
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Notes */}
        <div className="md:col-span-2">
          <label className="block mb-2 font-medium text-gray-700">
            Notes
          </label>

          <textarea
            name="notes"
            placeholder="Optional notes..."
            value={formData.notes}
            onChange={handleChange}
            rows="4"
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black resize-none"
          />
        </div>

        {/* Submit */}
        <div className="md:col-span-2">

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg hover:scale-[1.01]"
          >
            {loading ? "Adding..." : "Add Transaction"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default TransactionForm;