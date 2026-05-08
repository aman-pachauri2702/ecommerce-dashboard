import { useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";

const TopProductsChart = () => {
  const { topSellingProducts } = useSelector((state) => state.admin);

  // ✅ FIX 1: Ensure array + convert to number + safe fallback
  const topProducts = (topSellingProducts || [])
    .slice(0, 3)
    .map((item) => ({
      name: item.name || "Unknown",
      total_sold: Number(item.total_sold) || 0, // 🔥 IMPORTANT FIX
    }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length > 0) {
      const product = payload[0].payload;
      return (
        <div className="bg-white p-2 rounded shadow border text-sm">
          <p className="font-semibold">{product.name}</p>
          <p>Sold: {product.total_sold}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <h3 className="font-semibold mb-4 text-gray-800">
        Top Selling Products
      </h3>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          layout="vertical"
          data={topProducts} // ✅ FIXED DATA
          margin={{ top: 10, right: 20, bottom: 10, left: 40 }}
          barSize={18}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" />

          <XAxis type="number" stroke="#888" />

          <YAxis
            dataKey="name"
            type="category"
            width={120}
            tick={{ fontSize: 12 }}
          />

          <Tooltip content={<CustomTooltip />} />

          <Bar dataKey="total_sold" radius={[6, 6, 6, 6]}>
            {topProducts.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  index === 0
                    ? "#3b82f6"
                    : index === 1
                    ? "#10b981"
                    : "#f59e0b"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopProductsChart;