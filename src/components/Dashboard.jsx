import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getDashboardStats } from "../store/slices/adminSlice";

import Header from "./Header";
import MiniSummary from "./dashboard-components/MiniSummary";
import TopSellingProducts from "./dashboard-components/TopSellingProducts";
import Stats from "./dashboard-components/Stats";
import MonthlySalesChart from "./dashboard-components/MonthlySalesChart";
import OrdersChart from "./dashboard-components/OrdersChart";
import TopProductsChart from "./dashboard-components/TopProductsChart";

const Dashboard = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getDashboardStats());
  }, [dispatch]);

  return (
    <main className="bg-[#f5f6fa] min-h-screen w-full md:pl-[17rem]">
      
      <div className="p-4 md:p-6">

        <Header />

        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Check the sales and value.
          </p>
        </div>

        {/* Stats Section */}
        <div className="mb-8">
          <Stats />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300">
            <MonthlySalesChart />
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300">
            <OrdersChart />
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300">
            <TopProductsChart />
          </div>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
          
          <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300 xl:col-span-2">
            <TopSellingProducts />
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300">
            <MiniSummary />
          </div>

        </div>

      </div>

    </main>
  );
};

export default Dashboard;