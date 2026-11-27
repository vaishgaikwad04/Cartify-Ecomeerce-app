import { RxCross2 } from "react-icons/rx";
import Button from "../../../components/ui/Button";
import { useCartPrev } from "../../../hooks/user/useCartPrev";

const CartPrev = () => {
  const {
    cartData,
    handleIncrease,
    handleDecrease,
    handleRemove,
    totalPrice,
    isDark,
    navigate,
    coupons,
    selectedCoupon,
    finalAmount,
    discountAmount,
    handleSelectCoupon,
    handleCheckout,
  } = useCartPrev();

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isDark
          ? "bg-black text-gray-100"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <div className="mx-auto w-full max-w-[1800px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        {/* Page header */}
        <div
          className={`sticky top-0 z-10 -mx-4  px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 sm:py-5 lg:mx-0 lg:px-6 ${
            isDark
              ? "border-[#303030] bg-black"
              : "border-slate-200 bg-white/95"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold sm:text-xl lg:text-2xl">
                Shopping Cart
              </h2>

              <span
                className={`mt-1 block text-xs sm:text-sm ${
                  isDark ? "text-gray-400" : "text-slate-500"
                }`}
              >
                {cartData.length} {cartData.length === 1 ? "item" : "items"}
              </span>
            </div>
          </div>
        </div>

        {cartData.length === 0 ? (
          /* Empty cart */
          <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
            <div
              className={`mb-5 flex h-20 w-20 items-center justify-center rounded-full text-4xl sm:h-24 sm:w-24 sm:text-5xl ${
                isDark ? "bg-[#242424]" : "bg-slate-100"
              }`}
            >
              🛒
            </div>

            <h3 className="text-lg font-semibold sm:text-xl">
              Your cart is empty
            </h3>

            <p
              className={`mt-2 max-w-sm text-sm sm:text-base ${
                isDark ? "text-gray-400" : "text-slate-500"
              }`}
            >
              Looks like you haven't added any products yet.
            </p>

            <Button
              label="Continue Shopping"
              onClick={() => navigate("/")}
              variant={isDark ? "secondary" : "primary"}
              className="mt-6 px-6"
            />
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
              {cartData.map((item) => (
                <div
                  key={item.productId}
                  className={`w-full min-w-0 rounded-xl border shadow-sm transition-colors sm:rounded-2xl ${
                    isDark
                      ? "border-[#303030] bg-[#1E1E1E]"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex gap-3 p-3 sm:gap-4 sm:p-4 lg:p-5">
                    {/* Product image */}
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className={`h-20 w-20 shrink-0 rounded-lg object-cover sm:h-24 sm:w-24 sm:rounded-xl lg:h-28 lg:w-28 ${
                        isDark ? "bg-[#292929]" : "bg-slate-100"
                      }`}
                    />

                    {/* Product details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 min-w-0 flex-1 text-sm font-medium leading-5 sm:text-base sm:leading-6 lg:text-lg">
                          {item.productName}
                        </h3>

                        <button
                          type="button"
                          onClick={() =>
                            handleRemove(item.productId, item.size)
                          }
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isDark
                              ? "text-gray-400 hover:bg-[#303030] hover:text-red-400"
                              : "text-slate-500 hover:bg-slate-100 hover:text-red-500"
                          }`}
                          aria-label="Remove product"
                        >
                          <RxCross2 />
                        </button>
                      </div>

                      <p
                        className={`mt-2 text-sm font-semibold sm:text-base lg:text-lg ${
                          isDark ? "text-gray-100" : "text-slate-800"
                        }`}
                      >
                        ₹{item.productPrice}
                      </p>

                      {/* Quantity and item total */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                        <div
                          className={`flex items-center overflow-hidden rounded-lg border ${
                            isDark ? "border-[#404040]" : "border-slate-300"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              handleDecrease(item.productId, item.size)
                            }
                            className={`flex h-8 w-8 items-center justify-center text-sm transition-colors sm:h-9 sm:w-9 sm:text-base ${
                              isDark
                                ? "hover:bg-[#303030]"
                                : "hover:bg-slate-100"
                            }`}
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>

                          <span className="w-8 text-center text-sm sm:w-10 sm:text-base">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              handleIncrease(item.productId, item.size)
                            }
                            className={`flex h-8 w-8 items-center justify-center text-sm transition-colors sm:h-9 sm:w-9 sm:text-base ${
                              isDark
                                ? "hover:bg-[#303030]"
                                : "hover:bg-slate-100"
                            }`}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <span className="whitespace-nowrap text-sm font-semibold sm:text-base">
                          ₹{item.productPrice * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Available offers */}
            <div
              className={`mt-5 w-full rounded-xl border p-4 sm:mt-6 sm:rounded-2xl sm:p-5 ${
                isDark
                  ? "border-[#303030] bg-[#1E1E1E]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <h3 className="text-sm font-semibold sm:text-base">
                Available Offers
              </h3>

              {coupons.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {coupons.map((coupon) => (
                    <div
                      key={coupon._id}
                      className={`flex min-w-0 items-center justify-between gap-3 rounded-lg border px-3 py-3 ${
                        isDark
                          ? "border-[#353535] bg-[#181818]"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                          {coupon.code}
                        </span>

                        <p
                          className={`mt-0.5 text-xs ${
                            isDark ? "text-gray-400" : "text-slate-500"
                          }`}
                        >
                          {coupon.discount}% OFF
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectCoupon(coupon.code)}
                        className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                          isDark
                            ? "bg-amber-400 text-gray-950 hover:bg-amber-300"
                            : "bg-slate-900 text-white hover:bg-slate-700"
                        }`}
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  className={`mt-3 text-sm ${
                    isDark ? "text-gray-400" : "text-slate-500"
                  }`}
                >
                  No offers available right now.
                </p>
              )}
            </div>

            {/* Order summary */}
            <div
              className={`mb-6 mt-5 w-full rounded-xl border p-4 sm:mt-6 sm:rounded-2xl sm:p-5 ${
                isDark
                  ? "border-[#303030] bg-[#1E1E1E]"
                  : "border-slate-200 bg-white"
              }`}
            >
              {/* Subtotal */}
              <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
                <span className={isDark ? "text-gray-400" : "text-slate-500"}>
                  Subtotal
                </span>

                <span className="whitespace-nowrap">₹{totalPrice}</span>
              </div>

              {/* Coupon discount */}
              {discountAmount > 0 && (
                <div className="mt-3 flex items-center justify-between gap-4 text-sm text-emerald-500">
                  <span>Coupon Discount</span>
                  <span className="whitespace-nowrap">
                    -₹{discountAmount}
                  </span>
                </div>
              )}

              <hr
                className={`my-4 ${
                  isDark ? "border-[#353535]" : "border-slate-200"
                }`}
              />

              {/* Final total */}
              <div className="flex items-center justify-between gap-4 text-base font-semibold sm:text-lg">
                <span>Total</span>
                <span className="whitespace-nowrap">₹{finalAmount}</span>
              </div>

              {/* Applied coupon message */}
              {selectedCoupon && (
                <p className="mt-3 break-words text-xs text-emerald-500 sm:text-sm">
                  Coupon "{selectedCoupon}" applied successfully
                </p>
              )}

              <Button
                className="mt-5 h-11 w-full text-sm sm:h-12 sm:text-base"
                label="Proceed to Checkout"
                onClick={handleCheckout}
                variant={isDark ? "secondary" : "primary"}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPrev;