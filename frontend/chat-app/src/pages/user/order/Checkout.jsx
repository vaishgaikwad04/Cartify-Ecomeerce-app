
import {
  FiMapPin,
  FiCheck,
  FiPlus,
  FiArrowLeft,
  FiLock,
  FiShield,
  FiShoppingBag,
  FiCreditCard,
} from "react-icons/fi";

import { useAddress } from "../../../hooks/user/useAddress";
import { useCheckout } from "../../../hooks/user/useCheckout";
import { useCart } from "../../../context/CartContext";

import Button from "../../../components/ui/Button";

const Checkout = () => {
  const {
    addresses = [],
    loading: addressLoading,
  } = useAddress();

  const {
    cartData = [],
    totalPrice = 0,
  } = useCart();

  const {
    isDark,
    navigate,
    selectedAddressId,
    handleSelectAddress,
    paymentLoading,
    handlePayment,
  } = useCheckout();

  const pageBg = isDark
    ? "bg-black text-white"
    : "bg-[#f8f8f7] text-gray-900";

  const cardBg = isDark
    ? "border-white/[0.08] bg-[#1b1b1b]"
    : "border-gray-200/80 bg-white";

  const heading = isDark
    ? "text-white"
    : "text-gray-900";

  const bodyText = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const secondaryText = isDark
    ? "text-gray-300"
    : "text-gray-700";

  const border = isDark
    ? "border-white/[0.08]"
    : "border-gray-200";

  const mutedBg = isDark
    ? "bg-white/[0.04]"
    : "bg-gray-50";

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const itemCount = cartData.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const selectedAddress = addresses.find(
    (address) => address._id === selectedAddressId
  );

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${pageBg}`}
    >
      <div className="mx-auto w-full max-w-[1700px] px-12  py-6 sm:py-10  lg:py-12">

        {/* HEADER */}
        <header className="mb-8 border-b pb-6 sm:mb-10 sm:pb-8 border-gray-200/70 dark:border-white/[0.08]">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`mb-6 inline-flex items-center gap-2 text-sm transition-colors ${
              isDark
                ? "text-gray-400 hover:text-white"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            <FiArrowLeft size={16} />
            Back to cart
          </button>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-600">
                  Secure checkout
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Checkout
              </h1>

              <p className={`mt-2 text-sm ${bodyText}`}>
                Review your order and choose where it should be delivered.
              </p>
            </div>

            {/* CHECKOUT PROGRESS */}
            <div className="flex items-center gap-3 self-start sm:self-auto">

              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-white">
                  <FiCheck size={14} />
                </span>

                <span className="text-xs font-medium text-green-600">
                  Cart
                </span>
              </div>

              <div className={`h-px w-6 sm:w-10 ${isDark ? "bg-white/20" : "bg-gray-300"}`} />

              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900">
                  2
                </span>

                <span className={`text-xs font-semibold ${heading}`}>
                  Checkout
                </span>
              </div>

              <div className={`h-px w-6 sm:w-10 ${isDark ? "bg-white/20" : "bg-gray-300"}`} />

              <div className="flex items-center gap-2">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs ${
                  isDark
                    ? "border-white/20 text-gray-500"
                    : "border-gray-300 text-gray-400"
                }`}>
                  3
                </span>

                <span className={`hidden text-xs sm:inline ${bodyText}`}>
                  Payment
                </span>
              </div>

            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">

          {/* LEFT: DELIVERY ADDRESS */}
          <section className="space-y-5 lg:col-span-2">

            <div className={`overflow-hidden rounded-2xl border ${cardBg}`}>

              {/* SECTION HEADER */}
              <div className={`flex items-center justify-between gap-4 border-b px-5 py-5 sm:px-7 ${border}`}>

                <div className="flex items-center gap-4">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${mutedBg}`}>
                    <FiMapPin size={19} />
                  </div>

                  <div>
                    <h2 className={`text-base font-semibold sm:text-lg ${heading}`}>
                      Delivery address
                    </h2>

                    <p className={`mt-1 text-xs ${bodyText}`}>
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                {addresses.length > 0 && (
                  <span className={`hidden rounded-full px-3 py-1 text-xs sm:inline-block ${mutedBg} ${bodyText}`}>
                    {addresses.length} saved
                  </span>
                )}
              </div>

              {/* ADDRESS CONTENT */}
              <div className="p-4 sm:p-6">

                {addressLoading ? (

                  <div className="space-y-3">
                    {[1, 2].map((item) => (
                      <div
                        key={item}
                        className={`h-32 animate-pulse rounded-xl ${mutedBg}`}
                      />
                    ))}
                  </div>

                ) : addresses.length === 0 ? (

                  <div className={`flex flex-col items-center rounded-xl border border-dashed px-5 py-12 text-center ${border}`}>

                    <div className={`flex h-14 w-14 items-center justify-center rounded-full ${mutedBg}`}>
                      <FiMapPin size={24} className={bodyText} />
                    </div>

                    <h3 className={`mt-4 text-base font-semibold ${heading}`}>
                      No delivery address yet
                    </h3>

                    <p className={`mt-2 max-w-sm text-sm leading-6 ${bodyText}`}>
                      Add your delivery details to continue with your order.
                    </p>

                    <Button
                      className="mt-5"
                      label="Add delivery address"
                      icon={<FiPlus />}
                      onClick={() => navigate("/addresses")}
                      variant={isDark ? "secondary" : "primary"}
                    />
                  </div>

                ) : (

                  <div className="space-y-3">

                    {addresses.map((address) => {
                      const selected =
                        selectedAddressId === address._id;

                      return (
                        <button
                          key={address._id}
                          type="button"
                          onClick={() => handleSelectAddress(address._id)}
                          aria-pressed={selected}
                          className={`group w-full rounded-xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                            selected
                              ? isDark
                                ? "border-white/30 bg-white/[0.06] ring-1 ring-white/10"
                                : "border-gray-900 bg-gray-50 ring-1 ring-gray-900/5"
                              : isDark
                                ? "border-white/[0.08] hover:border-white/20 hover:bg-white/[0.02]"
                                : "border-gray-200 hover:border-gray-400 hover:bg-gray-50/70"
                          }`}
                        >
                          <div className="flex items-start gap-4">

                            {/* RADIO INDICATOR */}
                            <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              selected
                                ? "border-gray-900 bg-gray-900 dark:border-white dark:bg-white"
                                : isDark
                                  ? "border-gray-600"
                                  : "border-gray-300"
                            }`}>
                              {selected && (
                                <FiCheck
                                  size={12}
                                  className="text-white dark:text-gray-900"
                                />
                              )}
                            </div>

                            {/* ADDRESS INFORMATION */}
                            <div className="min-w-0 flex-1">

                              <div className="flex flex-wrap items-center gap-2">

                                <h3 className={`text-sm font-semibold ${heading}`}>
                                  {address.fullName}
                                </h3>

                                {address.isDefault && (
                                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                                    isDark
                                      ? "bg-green-400/10 text-green-400"
                                      : "bg-green-50 text-green-700"
                                  }`}>
                                    Default
                                  </span>
                                )}

                              </div>

                              <p className={`mt-2 text-xs ${secondaryText}`}>
                                {address.phone}
                              </p>

                              <p className={`mt-3 text-xs leading-6 ${bodyText}`}>
                                {address.addressLine}
                                <br />
                                {address.city}, {address.state}
                                <br />
                                {address.postalCode}, {address.country}
                              </p>

                            </div>

                            {/* SELECTED LABEL */}
                            {selected && (
                              <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-wider text-green-600 sm:inline">
                                Selected
                              </span>
                            )}

                          </div>
                        </button>
                      );
                    })}

                    {/* ADD ANOTHER ADDRESS */}
                    <button
                      type="button"
                      onClick={() => navigate("/addresses")}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-4 text-xs font-medium transition-colors ${
                        isDark
                          ? "border-white/15 text-gray-300 hover:border-white/30 hover:bg-white/[0.03]"
                          : "border-gray-300 text-gray-600 hover:border-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <FiPlus size={15} />
                      Add another address
                    </button>

                  </div>
                )}
              </div>
            </div>

            {/* DELIVERY NOTE */}
            <div className={`flex items-start gap-3 rounded-xl border p-4 ${cardBg}`}>
              <FiShield className="mt-0.5 shrink-0 text-green-600" size={17} />

              <div>
                <p className={`text-xs font-medium ${heading}`}>
                  Your delivery details are protected
                </p>

                <p className={`mt-1 text-xs leading-5 ${bodyText}`}>
                  Your address is used only to process and deliver your order.
                </p>
              </div>
            </div>

          </section>

          {/* RIGHT: ORDER SUMMARY */}
          <aside className="lg:sticky lg:top-6">

            <div className={`overflow-hidden rounded-2xl border ${cardBg}`}>

              {/* SUMMARY HEADER */}
              <div className={`flex items-center justify-between border-b px-5 py-5 sm:px-6 ${border}`}>

                <div>
                  <h2 className={`text-base font-semibold ${heading}`}>
                    Order summary
                  </h2>

                  <p className={`mt-1 text-xs ${bodyText}`}>
                    {itemCount} {itemCount === 1 ? "item" : "items"} in your bag
                  </p>
                </div>

                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${mutedBg}`}>
                  <FiShoppingBag size={18} />
                </div>

              </div>

              {/* CART ITEMS */}
              <div className="space-y-4 px-5 py-5 sm:px-6">

                {cartData.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex items-center gap-3"
                  >

                    {/* PRODUCT IMAGE */}
                    <div className={`relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl ${mutedBg}`}>

                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName || "Product"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <FiShoppingBag size={21} className={bodyText} />
                        </div>
                      )}

                      <span className={`absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-medium ${
                        isDark
                          ? "bg-white text-gray-900"
                          : "bg-gray-900 text-white"
                      }`}>
                        {item.quantity}
                      </span>

                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="min-w-0 flex-1">

                      <p
                        className={`line-clamp-2 text-xs font-medium leading-5 ${heading}`}
                        title={item.productName}
                      >
                        {item.productName}
                      </p>

                      <p className={`mt-1 text-[10px] ${bodyText}`}>
                        {item.size && `Size: ${item.size} · `}
                        Qty: {item.quantity}
                      </p>

                    </div>

                    {/* PRODUCT PRICE */}
                    <span className={`shrink-0 text-xs font-semibold ${heading}`}>
                      ₹{formatPrice(
                        Number(item.productPrice) *
                        Number(item.quantity)
                      )}
                    </span>

                  </div>
                ))}

                {cartData.length === 0 && (
                  <p className={`py-4 text-center text-sm ${bodyText}`}>
                    Your cart is empty.
                  </p>
                )}

              </div>

              {/* PRICE BREAKDOWN */}
              <div className={`border-t px-5 py-5 sm:px-6 ${border}`}>

                <div className="flex justify-between text-xs">
                  <span className={bodyText}>Subtotal</span>

                  <span className={secondaryText}>
                    ₹{formatPrice(totalPrice)}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-xs">
                  <span className={bodyText}>Shipping</span>

                  <span className="font-medium text-green-600">
                    Free
                  </span>
                </div>

                <div className={`my-5 border-t border-dashed ${border}`} />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className={`text-sm font-semibold ${heading}`}>
                      Total
                    </p>

                    <p className={`mt-1 text-[10px] ${bodyText}`}>
                      Inclusive of applicable taxes
                    </p>
                  </div>

                  <span className={`text-xl font-semibold tracking-tight ${heading}`}>
                    ₹{formatPrice(totalPrice)}
                  </span>
                </div>

              </div>

              {/* PAYMENT BUTTON */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">

                <Button
                  className="w-full"
                  variant={isDark ? "secondary" : "primary"}
                  label={
                    paymentLoading
                      ? "Processing payment..."
                      : "Continue to payment"
                  }
                  icon={<FiCreditCard />}
                  onClick={handlePayment}
                  disabled={
                    paymentLoading ||
                    !selectedAddressId ||
                    addressLoading ||
                    cartData.length === 0
                  }
                />

                {!selectedAddressId && addresses.length > 0 && (
                  <p className={`mt-3 text-center text-xs ${bodyText}`}>
                    Please select a delivery address to continue.
                  </p>
                )}

                {/* SECURE PAYMENT FOOTER */}
                <div className={`mt-4 flex items-center justify-center gap-2 text-[10px] ${bodyText}`}>
                  <FiLock size={12} />
                  Secure and encrypted payment
                </div>

              </div>

            </div>

            {/* SELECTED ADDRESS PREVIEW */}
            {selectedAddress && (
              <div className={`mt-4 rounded-xl border p-4 ${cardBg}`}>

                <div className="flex items-center gap-2">
                  <FiMapPin size={14} className="text-green-600" />

                  <p className={`text-xs font-semibold ${heading}`}>
                    Delivering to
                  </p>
                </div>

                <p className={`mt-2 text-xs font-medium ${secondaryText}`}>
                  {selectedAddress.fullName}
                </p>

                <p className={`mt-1 text-xs leading-5 ${bodyText}`}>
                  {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.postalCode}
                </p>

              </div>
            )}

          </aside>

        </div>
      </div>
    </main>
  );
};

export default Checkout;
