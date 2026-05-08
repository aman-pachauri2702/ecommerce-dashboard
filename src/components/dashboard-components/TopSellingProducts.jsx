import React from "react";
import { useSelector } from "react-redux";

const TopSellingProducts = () => {
  const { topSellingProducts } = useSelector((state) => state.admin);
console.log(topSellingProducts);
  // ✅ Empty state
  if (!topSellingProducts || topSellingProducts.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-md">
        <h2 className="text-lg font-semibold mb-2">Top Products</h2>
        <p className="text-sm text-gray-500">No products available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-md overflow-x-auto xl:col-span-2 max-h-[440px]">
      
      {/* Header */}
      <h2 className="text-lg font-semibold mb-2">Top Products</h2>
      <p className="text-sm text-gray-500 mb-4">
        Products having most sales
      </p>

      {/* Table */}
      <table className="min-w-[600px] w-full text-sm text-left">
        
        {/* Table Head */}
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2 w-[80px]">Image</th>
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Category</th>
            <th className="px-4 py-2">Total Sold</th>
            <th className="px-4 py-2">Rating</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {topSellingProducts.map((element, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition"
            >
              
              {/* ✅ IMAGE FIX (ALWAYS SHOW IMAGE) */}
    <td className="px-4 py-3">
  <img
    src={
      element.image && element.image.startsWith("http")
        ? element.image
        : "/default.png"
    }
    alt={element.name}
    className="w-12 h-12 object-cover rounded-md border"
    onError={(e) => {
      e.target.src = "/default.png";
    }}
  />
</td>

              {/* Title */}
              <td className="px-4 py-3 font-medium">
                {element.name}
              </td>

              {/* Category */}
              <td className="px-4 py-3 text-gray-600">
                {element.category || "-"}
              </td>

              {/* Total Sold */}
              <td className="px-4 py-3 font-semibold">
                {element.total_sold}
              </td>

              {/* Rating */}
              <td className="px-4 py-3 text-yellow-500 font-semibold">
                ⭐ {element.ratings || "4.0"}
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopSellingProducts;