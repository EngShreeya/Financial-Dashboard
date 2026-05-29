import { useEffect, useState } from "react";
import { getTransactions } from "../api/transactions.api";
import TransactionForm from "../components/TransactionForm";
import { deleteTransaction } from "../api/transactions.api";
import { Link } from "react-router-dom";
function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const data = await getTransactions();

      setTransactions(data.records || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
        Loading...
      </div>
    );
  }
  const handleDelete = async (id) => {
  try {
    await deleteTransaction(id);

    fetchTransactions();

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Transactions
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your financial records
          </p>
        </div>

      <Link to="/transactions">
  <button className="bg-black text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300">
    + Add Transaction
  </button>
</Link>

      </div>
<TransactionForm fetchTransactions={fetchTransactions} />
      {/* Transactions List */}
      <div className="space-y-5">

        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <div
              key={transaction._id}
              className="bg-white rounded-3xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
            >

              {/* Left */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {transaction.category}
                </h2>

                <p className="text-gray-500 mt-2">
                  {transaction.notes || "No notes"}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  {new Date(transaction.date).toLocaleDateString()}
                </p>
              </div>

              {/* Right */}
              <div className="flex items-center gap-5">

                <h1
                  className={`text-2xl font-bold ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"} ₹
                  {transaction.amount}
                </h1>

            <button
  onClick={() => handleDelete(transaction._id)}
  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition-all"
>
  Delete
</button>
              </div>

            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center text-gray-500 text-xl">
            No transactions found
          </div>
        )}

      </div>

    </div>
  );
}

export default TransactionsPage;