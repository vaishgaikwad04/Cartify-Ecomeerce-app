
import React, { useContext, useState } from "react";
import { ThemeContext } from "../../../context/ThemeContext";

import Button from "../../../components/ui/Button";

import {
  FiMapPin,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiCheck,
  FiHome,
  FiArrowRight,
  FiX,
} from "react-icons/fi";

import { useAddress } from "../../../hooks/user/useAddress";
import CreateAddress from "./CreateAddress";

const Address = () => {
  // THEME
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "Dark Mode";

  // STATE
  const [showForm, setShowForm] = useState(false);

  // ADDRESS HOOK
  const {
    addresses = [],
    loading,
    formData,
    editingId,
    handleChange,
    handleSubmit,
    handleEdit,
    handleDelete,
    handleSetDefault,
    resetForm,
  } = useAddress();

  // ADD ADDRESS
  const handleAddAddress = () => {
    resetForm();
    setShowForm(true);
  };

  // EDIT ADDRESS
  const handleEditAddress = (address) => {
    handleEdit(address);
    setShowForm(true);
  };

  // CANCEL FORM
  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  // SAVE ADDRESS
  const handleSave = async (e) => {
    await handleSubmit(e);
    setShowForm(false);
  };

  // THEME CLASSES
  const pageBg = isDark
    ? "bg-[#101010] text-white"
    : "bg-[#f8f8f7] text-gray-900";

  const cardBg = isDark
    ? "border-white/[0.08] bg-[#191919]"
    : "border-gray-200 bg-white";

  const headingText = isDark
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

  return (
    <main
      className={`min-h-screen w-full transition-colors duration-300 ${pageBg}`}
    >
      <div className="mx-auto w-full max-w-[1700px] py-6 sm:py-9 lg:py-12">

        {/* PAGE HEADER */}
        <header
          className={`mb-8 border-b pb-6 sm:mb-10 sm:pb-8 ${border}`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600">
                  Your account
                </span>
              </div>

              <h1
                className={`text-2xl font-semibold tracking-tight sm:text-3xl ${headingText}`}
              >
                My addresses
              </h1>

              <p className={`mt-2 text-sm ${bodyText}`}>
                Manage your saved delivery addresses.
              </p>
            </div>

            {!showForm && (
              <div className="w-full sm:w-auto">
                <Button
                  label="Add new address"
                  icon={<FiPlus />}
                  onClick={handleAddAddress}
                  variant={isDark ? "secondary" : "primary"}
                  className="w-full sm:w-auto"
                />
              </div>
            )}
          </div>
        </header>

        {/* ADDRESS CONTENT */}
        {!showForm && (
          <>

            {/* SECTION HEADER */}
            <div className="mb-5 flex items-center justify-between gap-3">

              <div>
                <h2
                  className={`text-base font-semibold ${headingText}`}
                >
                  Saved addresses
                </h2>

                <p className={`mt-1 text-xs ${bodyText}`}>
                  Choose a preferred address for your orders.
                </p>
              </div>

              {!loading && addresses.length > 0 && (
                <span
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${mutedBg} ${secondaryText}`}
                >
                  {addresses.length}{" "}
                  {addresses.length === 1 ? "address" : "addresses"}
                </span>
              )}
            </div>

            {/* LOADING */}
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className={`h-64 animate-pulse rounded-2xl border ${cardBg}`}
                  >
                    <div className="p-5">
                      <div className={`h-10 w-10 rounded-xl ${mutedBg}`} />

                      <div className={`mt-5 h-4 w-32 rounded ${mutedBg}`} />

                      <div className={`mt-3 h-3 w-24 rounded ${mutedBg}`} />

                      <div className={`mt-6 h-3 w-full rounded ${mutedBg}`} />

                      <div className={`mt-3 h-3 w-3/4 rounded ${mutedBg}`} />

                      <div className={`mt-8 h-px w-full ${mutedBg}`} />
                    </div>
                  </div>
                ))}
              </div>
            ) : addresses.length === 0 ? (

              /* EMPTY STATE */
              <div
                className={`rounded-2xl border px-5 py-14 text-center sm:py-20 ${cardBg}`}
              >
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${mutedBg}`}
                >
                  <FiMapPin
                    size={26}
                    className={bodyText}
                  />
                </div>

                <h2
                  className={`mt-5 text-lg font-semibold ${headingText}`}
                >
                  No addresses saved yet
                </h2>

                <p
                  className={`mx-auto mt-2 max-w-sm text-sm leading-6 ${bodyText}`}
                >
                  Add your delivery address to make your next checkout quicker and easier.
                </p>

                <div className="mt-6">
                  <Button
                    label="Add your first address"
                    icon={<FiPlus />}
                    onClick={handleAddAddress}
                    variant={isDark ? "secondary" : "primary"}
                  />
                </div>
              </div>
            ) : (

              /* ADDRESS GRID */
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {addresses.map((address) => (
                  <article
                    key={address._id}
                    className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
                      isDark
                        ? "border-white/[0.08] bg-[#191919] hover:border-white/[0.16]"
                        : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                    }`}
                  >

                    {/* CARD HEADER */}
                    <div
                      className={`flex items-center justify-between border-b px-5 py-4 ${border}`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ${mutedBg}`}
                        >
                          <FiHome
                            size={18}
                            className={secondaryText}
                          />
                        </div>

                        <div>
                          <p
                            className={`text-xs font-semibold ${headingText}`}
                          >
                            Delivery address
                          </p>

                          <p className={`mt-1 text-[10px] ${bodyText}`}>
                            Saved location
                          </p>
                        </div>
                      </div>

                      {address.isDefault && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                          <FiCheck size={12} />
                          Default
                        </span>
                      )}
                    </div>

                    {/* ADDRESS DETAILS */}
                    <div className="flex flex-1 flex-col px-5 py-5">
                      <h3
                        className={`text-base font-semibold ${headingText}`}
                      >
                        {address.fullName}
                      </h3>

                      <p className={`mt-1.5 text-xs ${secondaryText}`}>
                        {address.phone}
                      </p>

                      <div
                        className={`mt-5 flex items-start gap-3 ${bodyText}`}
                      >
                        <FiMapPin
                          size={15}
                          className="mt-0.5 shrink-0"
                        />

                        <p className="break-words text-xs leading-6">
                          {address.addressLine}
                          <br />
                          {address.city}, {address.state}
                          <br />
                          {address.postalCode}, {address.country}
                        </p>
                      </div>
                    </div>

                    {/* CARD ACTIONS */}
                    <div
                      className={`mt-auto border-t px-4 py-3 ${border}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">

                        <div className="flex items-center gap-2">

                          {/* EDIT */}
                          <button
                            type="button"
                            onClick={() => handleEditAddress(address)}
                            aria-label={`Edit address for ${address.fullName}`}
                            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                              isDark
                                ? "text-gray-300 hover:bg-white/[0.06] hover:text-white"
                                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                            }`}
                          >
                            <FiEdit2 size={13} />
                            Edit
                          </button>

                          {/* DELETE */}
                          <button
                            type="button"
                            onClick={() => handleDelete(address._id)}
                            aria-label={`Delete address for ${address.fullName}`}
                            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                              isDark
                                ? "text-red-400 hover:bg-red-500/10"
                                : "text-red-500 hover:bg-red-50"
                            }`}
                          >
                            <FiTrash2 size={13} />
                            Delete
                          </button>
                        </div>

                        {/* SET DEFAULT */}
                        {!address.isDefault && (
                          <button
                            type="button"
                            onClick={() => handleSetDefault(address._id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                              isDark
                                ? "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                                : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                            }`}
                          >
                            Set default
                            <FiArrowRight size={13} />
                          </button>
                        )}
                      </div>
                    </div>

                  </article>
                ))}
              </div>
            )}
          </>
        )}

      </div>

      {/* CREATE / EDIT ADDRESS MODAL */}
      {showForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[3px] sm:p-6"
          onClick={handleCancel}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="address-modal-title"
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              isDark
                ? "border-white/[0.08] bg-[#191919] text-white"
                : "border-gray-200 bg-white text-gray-900"
            }`}
          >

            {/* MODAL HEADER */}
            <div
              className={`flex shrink-0 items-center justify-between border-b px-5 py-4 sm:px-7 sm:py-5 ${
                isDark ? "border-white/[0.08]" : "border-gray-200"
              }`}
            >
              <div>
                <h2
                  id="address-modal-title"
                  className="text-lg font-semibold tracking-tight sm:text-xl"
                >
                  {editingId ? "Edit address" : "Add new address"}
                </h2>

                <p
                  className={`mt-1 text-xs ${
                    isDark ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {editingId
                    ? "Update your delivery details."
                    : "Enter your address for a smooth delivery experience."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                aria-label="Close address form"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isDark
                    ? "text-gray-400 hover:bg-white/[0.08] hover:text-white"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <FiX size={20} />
              </button>
            </div>

            {/* MODAL FORM */}
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              <CreateAddress
                formData={formData}
                editingId={editingId}
                handleChange={handleChange}
                handleSubmit={handleSave}
                onCancel={handleCancel}
                isDark={isDark}
              />
            </div>

          </div>
        </div>
      )}
    </main>
  );
};

export default Address;
