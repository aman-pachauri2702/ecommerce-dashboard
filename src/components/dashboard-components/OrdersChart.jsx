import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const OrdersChart = () => {
  const { orderStatusCounts } = useSelector((state) => state.admin);

  const statusColors = {
    Processing: "#3b82f6", // blue
    Shipped: "#22c55e", // green
    Delivered: "#facc15", // yellow
    Cancelled: "#ef4444", // red
  };

  const orderStatusData = Object.keys(orderStatusCounts).map((status) => ({
    status,
    count: parseInt(orderStatusCounts[status]) || 0,
  }));

  return (
    <div>
      <h3 className="font-semibold mb-4 text-gray-800">
        Order Status
      </h3>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={orderStatusData}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="45%"
            outerRadius={80}
            innerRadius={40} // ✅ donut style (better UI)
            paddingAngle={3}
          >
            {orderStatusData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={statusColors[entry.status] || "#ccc"}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* ✅ Legend (important UI fix) */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        {Object.keys(statusColors).map((status) => (
          <div key={status} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: statusColors[status] }}
            />
            {status}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersChart;