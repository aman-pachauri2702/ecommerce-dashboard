import { useSelector } from "react-redux";
import {
  XAxis,
  YAxis,
  LineChart,
  Line,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { getLastNMonths } from "../../lib/helper";

const MonthlySalesChart = () => {
  const { monthlySales } = useSelector((state) => state.admin);

  const months = getLastNMonths(4).map((m) => m.month);

  const filled = months.map((m) => {
    const found = monthlySales?.find((item) => item.month === m);

    return {
      month: m,
      totalSales: found?.totalsales || 0, // ✅ FIX HERE
    };
  });

  return (
    <div>
      <h3 className="font-semibold mb-4 text-gray-800">
        Monthly Sales
      </h3>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={filled}>
          
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" />

          <XAxis dataKey="month" stroke="#888" />
          <YAxis stroke="#888" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="totalSales"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlySalesChart;