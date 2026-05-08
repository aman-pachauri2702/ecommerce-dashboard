import { toast } from "react-toastify";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import {
  fetchAllOrders,
  updateOrderStatus,
  deleteOrder,
} from "../store/slices/orderSlice";

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);

  const statusOptions = ["Processing", "Shipped", "Delivered", "Cancelled"];

  const [selectedStatus, setSelectedStatus] = useState({});
  const [filterByStatus, setFilterByStatus] = useState("All");
  const [previewImage, setPreviewImage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({
    open: false,
    id: null,
  });

  // ✅ Fetch orders
  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  // ✅ CLEAN STATUS UPDATE (NO DUPLICATE TOAST)
  const handleStatusChange = async (orderId, newStatus) => {
    setSelectedStatus((prev) => ({
      ...prev,
      [orderId]: newStatus,
    }));

    try {
      await dispatch(
        updateOrderStatus({ orderId, status: newStatus })
      );

      // refresh list
      dispatch(fetchAllOrders());
    } catch (error) {
      console.log(error);
    }
  };

  // ✅ FILTER
  const filteredOrders =
    filterByStatus === "All"
      ? orders
      : orders?.filter(
          (order) =>
            order.order_status?.toLowerCase() ===
            filterByStatus.toLowerCase()
        );

  // ✅ DELETE
  const confirmDelete = () => {
    dispatch(deleteOrder(deleteConfirm.id));
    setDeleteConfirm({ open: false, id: null });
  };

  if (loading) return <p className="p-10">Loading Orders...</p>;

  return (
    <main className="p-[10px] md:pl-[17rem] w-full">
      {/* HEADER */}
      <div className="md:p-6">
        <Header />
        <h1 className="text-2xl font-bold">All Orders</h1>
        <p className="text-sm text-gray-600 mb-6">
          Manage all your orders.
        </p>
      </div>

      {/* FILTER */}
      <div className="flex justify-between items-center p-6">
        <select
          className="p-2 border rounded shadow-sm"
          value={filterByStatus}
          onChange={(e) => setFilterByStatus(e.target.value)}
        >
          <option value="All">All</option>
          {statusOptions.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>

      {/* ORDERS */}
      {filteredOrders.length === 0 ? (
        <h3 className="text-2xl p-6 font-bold">No orders found.</h3>
      ) : (
        filteredOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow-lg rounded-lg p-6 mb-6"
          >
            {/* TOP INFO */}
            <div className="flex justify-between flex-wrap gap-4">
              <div>
                <p><strong>Order Id:</strong> {order.id}</p>
                <p><strong>Status:</strong> {order.order_status}</p>
                <p>
                  <strong>Placed At:</strong>{" "}
                  {new Date(order.created_at).toLocaleString()}
                </p>
                <p>
                  <strong>Total Amount:</strong> ₹{order.total_price}
                </p>
              </div>

              {/* STATUS + DELETE */}
              <div>
                <select
                  value={selectedStatus[order.id] || order.order_status}
                  onChange={(e) =>
                    handleStatusChange(order.id, e.target.value)
                  }
                  className="border p-2 rounded mb-2"
                >
                  {statusOptions.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>

                <button
                  onClick={() =>
                    setDeleteConfirm({ open: true, id: order.id })
                  }
                  className="ml-3 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* SHIPPING */}
            <div className="mt-4">
              <h4 className="font-semibold text-lg mb-1">Shipping Info</h4>
              <p><strong>Name:</strong> {order.shipping_info?.full_name || "N/A"}</p>
              <p><strong>Phone:</strong> {order.shipping_info?.phone || "N/A"}</p>
              <p>
                <strong>Address:</strong>{" "}
                {order.shipping_info
                  ? `${order.shipping_info.address || ""}, ${order.shipping_info.city || ""}, ${order.shipping_info.state || ""}, ${order.shipping_info.pincode || ""}`
                  : "N/A"}
              </p>
            </div>

            {/* ITEMS */}
            <div className="mt-4">
              <h4 className="font-semibold text-lg mb-2">Ordered Items</h4>

              {Array.isArray(order.order_items) &&
              order.order_items.length > 0 ? (
                order.order_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 mb-2 border-b pb-2"
                  >
                    {/* IMAGE */}
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-cover cursor-pointer rounded"
                        onClick={() => setPreviewImage(item.image)}
                        onError={(e) => {
                          e.target.src = "/default.png";
                        }}
                      />
                    )}

                    {/* TEXT */}
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p>
                        <strong>Qty:</strong> {item.quantity} |{" "}
                        <strong>Price:</strong> ₹{item.price} |{" "}
                        <strong>Total:</strong> ₹
                        {item.quantity * item.price}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p>No items found</p>
              )}
            </div>
          </div>
        ))
      )}

      {/* IMAGE PREVIEW */}
      {previewImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
          onClick={() => setPreviewImage(null)}
        >
          <img
            src={previewImage}
            alt="preview"
            className="max-w-[90%] max-h-[90%] rounded shadow-xl"
          />
        </div>
      )}

      {/* DELETE MODAL */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4">
              Are you sure you want to delete this order?
            </h3>

            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Yes, Delete
              </button>
              <button
                onClick={() =>
                  setDeleteConfirm({ open: false, id: null })
                }
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Orders;