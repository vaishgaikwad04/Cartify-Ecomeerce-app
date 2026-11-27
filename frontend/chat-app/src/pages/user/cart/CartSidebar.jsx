import {
  FiX,
  FiShoppingBag,
  FiPackage,
  FiMinus,
  FiPlus,
  FiArrowRight,
} from "react-icons/fi";

import Button from "../../../components/ui/Button";
import { useCartSidebar } from "../../../hooks/user/useCartSidebar";

const CartSidebar = ({ onClose }) => {
  const {
    isDark,
    navigate,
    finalAmount,
    cartData,
    handleIncrease,
    handleDecrease,
    totalPrice,
  } = useCartSidebar();

  const text = isDark ? "text-white" : "text-gray-900";
  const muted = isDark ? "text-gray-400" : "text-gray-500";
  const border = isDark ? "border-gray-800" : "border-gray-200";
  const pageBg = isDark ? "bg-[#171715]" : "bg-white";
  const itemBg = isDark ? "bg-[#24231F]" : "bg-gray-50";

  return (
    <div className={`flex h-full min-w-0 flex-col ${pageBg} ${text}`}>
      <header className={`flex items-center justify-between border-b px-4 py-4 ${border}`}>
        <div className="flex items-center gap-3">
          <FiShoppingBag size={20} />
          <div>
            <h2 className="font-semibold">Shopping Cart</h2>
            <p className={`text-xs ${muted}`}>
              {cartData.length} {cartData.length === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        <button type="button" onClick={onClose} aria-label="Close cart">
          <FiX size={20} />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4">
        {cartData.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <FiShoppingBag size={32} className={muted} />
            <h3 className="mt-4 font-semibold">Your cart is empty</h3>
            <p className={`mt-2 text-sm ${muted}`}>
              Add some products to your cart.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 flex items-center gap-2 text-sm underline"
            >
              Continue shopping <FiArrowRight size={14} />
            </button>
          </div>
        ) : (
          cartData.map((item) => (
            <div
              key={`${item.productId}-${item.size}`}
              className={`-mx-4 flex gap-3 border-b px-4 py-4 ${border} ${itemBg}`}
            >
              {item.productImage ? (
                <img
                  src={item.productImage}
                  alt={item.productName || "Product"}
                  className="h-20 w-20 shrink-0 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center">
                  <FiPackage size={24} className={muted} />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-medium">
                  {item.productName}
                </h3>

                <p className={`mt-1 text-sm ${muted}`}>
                  ₹{Number(item.productPrice || 0).toLocaleString("en-IN")}
                  {item.size && ` · Size: ${item.size}`}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleDecrease(item.productId, item.size)
                      }
                      aria-label="Decrease quantity"
                    >
                      <FiMinus size={14} />
                    </button>

                    <span className="text-sm">{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        handleIncrease(item.productId, item.size)
                      }
                      aria-label="Increase quantity"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>

                  <span className="shrink-0 text-sm font-semibold">
                    ₹
                    {(
                      Number(item.productPrice || 0) *
                      Number(item.quantity || 0)
                    ).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <footer className={`border-t px-4 py-4 ${border}`}>
        <div className="flex justify-between text-sm">
          <span className={muted}>Subtotal</span>
          <span>₹{Number(totalPrice || 0).toLocaleString("en-IN")}</span>
        </div>

        <div className="mt-2 flex justify-between text-sm">
          <span className={muted}>Shipping</span>
          <span className="text-green-600">Calculated at checkout</span>
        </div>

        <div className={`my-4 border-b ${border}`} />

        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>₹{Number(finalAmount || 0).toLocaleString("en-IN")}</span>
        </div>

        <Button
          onClick={() => navigate("/cart")}
          label="View Cart"
          variant={isDark ? "secondary" : "primary"}
          className="mt-4 w-full"
        />
      </footer>
    </div>
  );
};

export default CartSidebar;