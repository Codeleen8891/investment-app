import React from "react";
import QuickActions from "../../components/QuickActions";
const DashboardPage = () => {
  return (
    <div>
      <section className="rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-teal-600 to-emerald-500 p-6 text-white rounded-lg">
          <h2 className="text-xl">
            An Investment That Takes You To Greater Heights
          </h2>
          <p className="mt-2 text-sm opacity-90">Welcome Back, Oscar</p>
        </div>
      </section>
      <QuickActions />
      <section className="m-8">
        <h3 className="font-medium mb-4"> Latest Transactions</h3>
        <div className="bg-white rounded-lg shadow p-4">
          {/* Transaction list */}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
