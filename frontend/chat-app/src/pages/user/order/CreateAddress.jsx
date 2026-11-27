import React from "react";

import InputField from "../../../components/ui/InputField";
import CheckBox from "../../../components/ui/CheckBox";
import Button from "../../../components/ui/Button";

const CreateAddress = ({
  formData,
  editingId,
  handleChange,
  handleSubmit,
  onCancel,
  isDark,
}) => {
  const headingText = isDark ? "text-white" : "text-gray-900";
  const bodyText = isDark ? "text-gray-400" : "text-gray-500";
  const border = isDark ? "border-white/[0.08]" : "border-gray-200";

  const sectionBg = isDark
    ? "bg-white/[0.025]"
    : "bg-gray-50/70";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* CONTACT DETAILS */}
      <section>
        <div className={`mb-4 flex items-center gap-3 border-b pb-3 ${border}`}>
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              isDark
                ? "bg-gray-500/10 text-gray-400"
                : "bg-gray-50 text-gray-700"
            }`}
          >
            <span className="text-sm font-semibold">01</span>
          </div>

          <div>
            <h3 className={`text-sm font-semibold ${headingText}`}>
              Contact details
            </h3>
            <p className={`mt-0.5 text-xs ${bodyText}`}>
              Who should we contact about this delivery?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Full name"
            name="fullName"
            value={formData.fullName}
            handleChange={handleChange}
            placeholder="Enter full name"
          />

          <InputField
            label="Phone number"
            name="phone"
            value={formData.phone}
            handleChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>
      </section>

      {/* ADDRESS DETAILS */}
      <section>
        <div className={`mb-4 flex items-center gap-3 border-b pb-3 ${border}`}>
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              isDark
                ? "bg-gray-500/10 text-gray-400"
                : "bg-gray-50 text-gray-700"
            }`}
          >
            <span className="text-sm font-semibold">02</span>
          </div>

          <div>
            <h3 className={`text-sm font-semibold ${headingText}`}>
              Delivery address
            </h3>
            <p className={`mt-0.5 text-xs ${bodyText}`}>
              Add the location where your order should arrive.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <InputField
            label="House / flat, street, area"
            name="addressLine"
            value={formData.addressLine}
            handleChange={handleChange}
            placeholder="House no., street, area"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              label="City"
              name="city"
              value={formData.city}
              handleChange={handleChange}
              placeholder="Enter city"
            />

            <InputField
              label="State"
              name="state"
              value={formData.state}
              handleChange={handleChange}
              placeholder="Enter state"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              label="Postal code"
              name="postalCode"
              value={formData.postalCode}
              handleChange={handleChange}
              placeholder="Enter postal code"
            />

            <InputField
              label="Country"
              name="country"
              value={formData.country}
              handleChange={handleChange}
              placeholder="Enter country"
            />
          </div>
        </div>
      </section>

      {/* DEFAULT ADDRESS */}
      <div
        className={`rounded-xl border p-4 ${
          isDark
            ? "border-emerald-500/20 bg-emerald-500/[0.04]"
            : "border-emerald-100 bg-emerald-50/60"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              isDark
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-white text-emerald-700"
            }`}
          >
            <span className="text-sm font-semibold">✓</span>
          </div>

          <div className="min-w-0 flex-1">
            <p className={`text-sm font-semibold ${headingText}`}>
              Make this my default address
            </p>
            <p className={`mt-1 text-xs leading-5 ${bodyText}`}>
              Use this address automatically when you check out.
            </p>

            <div className="mt-3">
              <CheckBox
                name="isDefault"
                label="Set as default"
                checked={formData.isDefault}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* FORM ACTIONS */}
      <div
        className={`flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end ${border}`}
      >
        <Button
          type="button"
          label="Cancel"
          onClick={onCancel}
          variant="secondary"
          className="w-full sm:w-auto"
        />

        <Button
          type="submit"
          label={editingId ? "Update address" : "Save address"}
          variant="primary"
          className="w-full sm:w-auto"
        />
      </div>
    </form>
  );
};

export default CreateAddress;