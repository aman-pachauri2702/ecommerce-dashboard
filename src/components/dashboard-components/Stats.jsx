import React, { useEffect, useState } from "react";
import { formatNumber } from "../../lib/helper";
import { useSelector } from "react-redux";

const Stats = () => {
  const [revenueChange, setRevenueChange] = useState("");

  const {
    totalUsersCount,
    todayRevenue,
    yesterdayRevenue,
    totalRevenueAllTime,
  } = useSelector((state) => state.admin);

  const stats = [
    {
      title: "Today's Revenue",
      value: formatNumber(todayRevenue || 0),
      change: revenueChange,
    },
    {
      title: "Total Users",
      value: totalUsersCount || 0,
      change: null,
    },
    {
      title: "All Time Revenue",
      value: formatNumber(totalRevenueAllTime || 0),
      change: null,
    },
  ];

  useEffect(() => {
    if (yesterdayRevenue !== undefined) {
      let change =
        yesterdayRevenue === 0
          ? 100
          : ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100;

      const revenueChangeText = `${change >= 0 ? "+" : ""}${change.toFixed(
        2
      )}% from yesterday`;

      setRevenueChange(revenueChangeText);
    }
  }, [yesterdayRevenue, todayRevenue]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        return (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all duration-300"
          >
            <div className="text-sm text-gray-500">{stat.title}</div>
<div className="text-2xl font-semibold text-gray-900 mt-2">
  {stat.title.includes("Revenue") ? `₹ ${stat.value}` : stat.value}
</div>

            {stat.change && (
              <div
                className={`text-sm mt-2 ${
                  stat.change.startsWith("+")
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {stat.change}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stats;