import React, {
  useContext,
  useEffect,
  useState,
} from "react";

import {
  FiPackage,
  FiCheckCircle,
  FiClock,
  FiTruck,
  FiXCircle,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

import { ThemeContext } from "../../../context/ThemeContext";
import { getOrdersByUserId } from "../../../api/user/OrderApi";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const { theme } = useContext(ThemeContext);
  const darkMode = theme === "Dark Mode";

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await getOrdersByUserId();
      setOrders(res.data.fetchedOrder || []);
    } catch (error) {
      console.error(
        "Order error:",
        error.response?.data || error.message
      );

      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= THEME =================

  const pageBg = darkMode
    ? "bg-[#11110F]"
    : "bg-[#F8F8F6]";

  const cardBg = darkMode
    ? "bg-[#1D1D1A] border-white/[0.08]"
    : "bg-white border-gray-200/80";

  const heading = darkMode
    ? "text-gray-100"
    : "text-gray-900";

  const bodyText = darkMode
    ? "text-gray-400"
    : "text-gray-500";

  const secondaryText = darkMode
    ? "text-gray-300"
    : "text-gray-700";

  const mutedText = darkMode
    ? "text-gray-500"
    : "text-gray-400";

  const border = darkMode
    ? "border-white/[0.08]"
    : "border-gray-200";

  const softBg = darkMode
    ? "bg-white/[0.025]"
    : "bg-gray-50";

  const skeletonBg = darkMode
    ? "bg-white/[0.07]"
    : "bg-gray-200";

  // ================= STATUS =================

  const getStatusConfig = (status) => {
    const statuses = {
      paid: {
        label: "Confirmed",
        icon: FiCheckCircle,
        className: darkMode
          ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
          : "border-emerald-200 bg-emerald-50 text-emerald-700",
      },

      shipped: {
        label: "Shipped",
        icon: FiTruck,
        className: darkMode
          ? "border-blue-400/20 bg-blue-400/10 text-blue-400"
          : "border-blue-200 bg-blue-50 text-blue-700",
      },

      delivered: {
        label: "Delivered",
        icon: FiCheckCircle,
        className: darkMode
          ? "border-green-400/20 bg-green-400/10 text-green-400"
          : "border-green-200 bg-green-50 text-green-700",
      },

      cancelled: {
        label: "Cancelled",
        icon: FiXCircle,
        className: darkMode
          ? "border-red-400/20 bg-red-400/10 text-red-400"
          : "border-red-200 bg-red-50 text-red-700",
      },
    };

    return (
      statuses[status] || {
        label: "Processing",
        icon: FiClock,
        className: darkMode
          ? "border-amber-400/20 bg-amber-400/10 text-amber-400"
          : "border-amber-200 bg-amber-50 text-amber-700",
      }
    );
  };

  // ================= FORMATTERS =================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-IN");
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <main
        className={`min-h-screen px-4 py-8 sm:px-6 lg:px-10 ${pageBg}`}
      >
        <div className="mx-auto max-w-[1700px] animate-pulse">
          <div className="mb-8 flex items-center gap-4">
            <div
              className={`h-12 w-12 rounded-2xl ${skeletonBg}`}
            />

            <div className="space-y-2">
              <div
                className={`h-5 w-36 rounded ${skeletonBg}`}
              />

              <div
                className={`h-3 w-56 max-w-full rounded ${skeletonBg}`}
              />
            </div>
          </div>

          <div className="space-y-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`h-56 rounded-2xl border ${cardBg}`}
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  // ================= MAIN UI =================

  return (
    <main
      className={`
        min-h-screen
        px-4
        py-8
        sm:px-6
        sm:py-10
        lg:px-10
        ${pageBg}
        transition-colors
        duration-300
      `}
    >
      <div className="mx-auto max-w-[1700px]">

        {/* PAGE HEADER */}

        <header className="mb-8 sm:mb-10">
          <div className="flex items-center gap-4">

            <div
              className={`
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-2xl
                border
                ${cardBg}
              `}
            >
              <FiPackage
                size={23}
                className={heading}
              />
            </div>

            <div className="min-w-0">
              <h1
                className={`
                  text-xl
                  font-semibold
                  tracking-tight
                  sm:text-2xl
                  ${heading}
                `}
              >
                My Orders
              </h1>

              <p
                className={`mt-1 text-xs sm:text-sm ${bodyText}`}
              >
                Your purchases, all in one place.
              </p>
            </div>
          </div>

          {orders.length > 0 && (
            <div
              className={`
                mt-6 inline-flex items-center gap-2
                rounded-full border
                px-3 py-1.5
                text-xs
                ${cardBg}
              `}
            >
              <FiPackage
                size={14}
                className={mutedText}
              />

              <span className={secondaryText}>
                {orders.length}{" "}
                {orders.length === 1 ? "order" : "orders"}
              </span>
            </div>
          )}
        </header>

        {/* EMPTY STATE */}

        {orders.length === 0 ? (
          <div
            className={`
              flex min-h-[360px]
              flex-col items-center justify-center
              rounded-2xl border
              px-5 py-12
              text-center
              ${cardBg}
            `}
          >
            <div
              className={`
                flex h-20 w-20
                items-center justify-center
                rounded-full
                ${darkMode ? "bg-white/[0.05]" : "bg-gray-50"}
              `}
            >
              <FiPackage
                size={34}
                className={mutedText}
              />
            </div>

            <h2
              className={`mt-6 text-lg font-semibold ${heading}`}
            >
              No orders yet
            </h2>

            <p
              className={`
                mt-2 max-w-sm
                text-sm leading-relaxed
                ${bodyText}
              `}
            >
              Your order history will appear here once
              you make your first purchase.
            </p>
          </div>
        ) : (
          <div className="space-y-5">

            {orders.map((order) => {
              const status = getStatusConfig(order.status);
              const StatusIcon = status.icon;

              const isExpanded =
                expandedOrder === order._id;

              const items = order.items || [];

              const visibleItems = isExpanded
                ? items
                : items.slice(0, 2);

              const isPaid =
                order.paymentStatus === "paid";

              return (
                <article
                  key={order._id}
                  className={`
                    overflow-hidden
                    rounded-2xl
                    border
                    shadow-sm
                    transition-all
                    duration-300
                    hover:shadow-md
                    ${cardBg}
                    ${
                      darkMode
                        ? "hover:border-white/[0.14]"
                        : "hover:border-gray-300"
                    }
                  `}
                >

                  {/* ORDER HEADER */}

                  <div
                    className={`
                      border-b
                      px-4 py-4
                      sm:px-6 sm:py-5
                      ${border}
                    `}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">

                        <div>
                          <p
                            className={`
                              text-[10px]
                              font-medium
                              uppercase
                              tracking-widest
                              ${mutedText}
                            `}
                          >
                            Order ID
                          </p>

                          <p
                            className={`
                              mt-1.5
                              font-mono
                              text-xs
                              font-medium
                              ${heading}
                            `}
                          >
                            #{order._id?.slice(-8) || "—"}
                          </p>
                        </div>

                        <div>
                          <p
                            className={`
                              text-[10px]
                              font-medium
                              uppercase
                              tracking-widest
                              ${mutedText}
                            `}
                          >
                            Order date
                          </p>

                          <p
                            className={`
                              mt-1.5
                              text-xs
                              font-medium
                              ${secondaryText}
                            `}
                          >
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>

                      {/* STATUS BADGES */}

                      <div className="flex flex-wrap items-center gap-2">

                        <span
                          className={`
                            inline-flex items-center gap-1.5
                            rounded-full border
                            px-3 py-1.5
                            text-[10px]
                            font-medium
                            ${status.className}
                          `}
                        >
                          <StatusIcon size={13} />

                          {status.label}
                        </span>

                        <span
                          className={`
                            inline-flex items-center gap-1.5
                            rounded-full border
                            px-3 py-1.5
                            text-[10px]
                            font-medium
                            ${
                              isPaid
                                ? darkMode
                                  ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : darkMode
                                  ? "border-amber-400/20 bg-amber-400/10 text-amber-400"
                                  : "border-amber-200 bg-amber-50 text-amber-700"
                            }
                          `}
                        >
                          {isPaid ? (
                            <FiCheckCircle size={13} />
                          ) : (
                            <FiClock size={13} />
                          )}

                          {isPaid ? "Paid" : "Payment pending"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* PRODUCT ITEMS */}

                  <div
                    className={`
                      divide-y
                      ${
                        darkMode
                          ? "divide-white/[0.06]"
                          : "divide-gray-100"
                      }
                    `}
                  >
                    {visibleItems.map((item, index) => (
                      <div
                        key={
                          item._id ||
                          item.productId ||
                          `${order._id}-${index}`
                        }
                        className={`
                          grid
                          grid-cols-[auto_minmax(0,1fr)_auto]
                          items-center
                          gap-3
                          px-4 py-4
                          sm:gap-4
                          sm:px-6
                        `}
                      >
                        {/* PRODUCT IMAGE */}

                        <div
                          className={`
                            h-14 w-14
                            shrink-0
                            overflow-hidden
                            rounded-xl
                            border
                            sm:h-16 sm:w-16
                            ${border}
                            ${softBg}
                          `}
                        >
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.productName || "Product"}
                              loading="lazy"
                              className="
                                h-full w-full
                                object-cover
                                transition-transform
                                duration-300
                                hover:scale-105
                              "
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <FiPackage
                                size={22}
                                className={mutedText}
                              />
                            </div>
                          )}
                        </div>

                        {/* PRODUCT DETAILS */}

                        <div className="min-w-0">
                          <h3
                            className={`
                              truncate
                              text-sm
                              font-medium
                              ${heading}
                            `}
                          >
                            {item.productName || "Product"}
                          </h3>

                          <p
                            className={`
                              mt-1.5
                              text-xs
                              ${bodyText}
                            `}
                          >
                            ₹{formatPrice(item.productPrice)}
                            {" "}×{" "}
                            {item.quantity}
                          </p>
                        </div>

                        {/* ITEM TOTAL */}

                        <p
                          className={`
                            shrink-0
                            text-sm
                            font-semibold
                            ${heading}
                          `}
                        >
                          ₹
                          {formatPrice(
                            Number(item.productPrice || 0) *
                              Number(item.quantity || 0)
                          )}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* SHOW MORE / LESS */}

                  {items.length > 2 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOrder(
                          isExpanded ? null : order._id
                        )
                      }
                      className={`
                        flex w-full
                        items-center justify-center
                        gap-2
                        border-t
                        py-3
                        text-xs
                        font-medium
                        transition-colors
                        ${border}
                        ${
                          darkMode
                            ? "text-gray-400 hover:bg-white/[0.03] hover:text-white"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        }
                      `}
                    >
                      {isExpanded ? (
                        <>
                          Show less
                          <FiChevronUp size={15} />
                        </>
                      ) : (
                        <>
                          View {items.length - 2} more{" "}
                          {items.length - 2 === 1
                            ? "item"
                            : "items"}

                          <FiChevronDown size={15} />
                        </>
                      )}
                    </button>
                  )}

                  {/* ORDER FOOTER */}

                  <div
                    className={`
                      grid
                      grid-cols-2
                      items-center
                      gap-4
                      border-t
                      px-4 py-4
                      sm:px-6 sm:py-5
                      ${border}
                      ${softBg}
                    `}
                  >
                    <div>
                      <p
                        className={`
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-widest
                          ${mutedText}
                        `}
                      >
                        Payment method
                      </p>

                      <p
                        className={`
                          mt-2
                          text-xs
                          font-medium
                          ${secondaryText}
                        `}
                      >
                        {isPaid
                          ? "Paid securely online"
                          : "Payment pending"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`
                          text-[10px]
                          font-medium
                          uppercase
                          tracking-widest
                          ${mutedText}
                        `}
                      >
                        Order total
                      </p>

                      <p
                        className={`
                          mt-1.5
                          text-lg
                          font-semibold
                          tracking-tight
                          sm:text-xl
                          ${heading}
                        `}
                      >
                        ₹{formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default Order;