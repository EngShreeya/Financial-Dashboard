import { useEffect, useState } from "react";
// import { getDashboardData } from "../api/dashboard.api";
import { getTransactions } from "../api/transactions.api";
import { Link } from "react-router-dom";
function DashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

 const fetchDashboardData = async () => {
  try {
    const transactions = await getTransactions();

    const records = Array.isArray(transactions)
      ? transactions
      : transactions.records || transactions.data || [];

    const totalIncome = records
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpense = records
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    setDashboardData({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      recentTransactions: records.slice(0, 5),
    });
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-black to-gray-900 text-white p-8 hidden md:flex flex-col justify-between shadow-2xl">

        <div>
          <h1 className="text-3xl font-extrabold mb-12 tracking-wide">
            FinanceFlow
          </h1>

          <nav>
            <ul className="space-y-5">

           <Link to="/dashboard">
  <li className="bg-white text-black px-5 py-3 rounded-xl font-semibold cursor-pointer shadow-md">
    Dashboard
  </li>
</Link>

              {/* <li className="hover:bg-white hover:text-black px-5 py-3 rounded-xl transition-all duration-300 cursor-pointer">
                Transactions
              </li> */}
<Link to="/transactions">
  <li className="hover:bg-white hover:text-black px-5 py-3 rounded-xl transition-all duration-300 cursor-pointer">
    Transactions
  </li>
</Link>
            

            </ul>
          </nav>
        </div>
<button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/";
  }}
  className="bg-red-500 hover:bg-red-600 transition-all duration-300 py-3 rounded-xl font-semibold"
>
  Logout
</button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <div>
            <h1 className="text-4xl font-bold text-gray-800">
              Welcome Back 👋
            </h1>

            <p className="text-gray-500 mt-2">
              Track your finances and manage expenses easily.
            </p>
          </div>

          <button className="bg-black text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300">
            + Add Transaction
          </button>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Income */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">

            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-500 font-medium">
                Total Income
              </h2>

              <div className="bg-green-100 text-green-600 p-3 rounded-full">
                💰
              </div>
            </div>

            <h1 className="text-5xl font-bold text-green-600 mt-6">
              ₹{dashboardData?.totalIncome || 0}
            </h1>

          </div>

          {/* Expense */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">

            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-500 font-medium">
                Total Expense
              </h2>

              <div className="bg-red-100 text-red-500 p-3 rounded-full">
                💸
              </div>
            </div>

            <h1 className="text-5xl font-bold text-red-500 mt-6">
              ₹{dashboardData?.totalExpense || 0}
            </h1>

          </div>

          {/* Balance */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">

            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-500 font-medium">
                Net Balance
              </h2>

              <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                📊
              </div>
            </div>

            <h1 className="text-5xl font-bold text-blue-600 mt-6">
              ₹{dashboardData?.netBalance || 0}
            </h1>

          </div>

        </div>

        {/* Transactions */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Recent Transactions
            </h2>
          </div>

          <div className="space-y-5">

            {dashboardData?.recentTransactions?.map((transaction) => (
              <div
                key={transaction._id}
                className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl"
              >

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {transaction.category}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`font-bold text-lg ${
                    transaction.type === "income"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"} ₹
                  {transaction.amount}
                </span>

              </div>
            ))}

          </div>

        </div>

      </main>

    </div>
  );
}

export default DashboardPage;