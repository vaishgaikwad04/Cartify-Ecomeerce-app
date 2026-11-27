import {
  FiUser,
  FiLock,
  FiBell,
  FiMoon,
} from "react-icons/fi";

import Button from "../../../components/ui/Button";
import SettingsItem from "../../../components/ui/SettingItem";
import ToggleSwitch from "../../../components/ui/ToggleSwitch";
import { useSettings } from "../../../hooks/user/useSettings";

const Settings = () => {
  const {
    settings,
    setSettings,
    theme,
    setTheme,
    isDark,
    activeTab,
    setActiveTab,
    handleChange,
    saveSettings,
    setAllowNotification,
  } = useSettings();

  const pageBg = isDark ? "bg-[#171715]" : "bg-gray-50";
  const cardBg = isDark
    ? "bg-[#22221F] border-white/10"
    : "bg-white border-gray-200";

  const textClass = isDark ? "text-gray-100" : "text-gray-900";
  const mutedText = isDark ? "text-gray-400" : "text-gray-500";

  const inputClass = `
    w-full rounded-lg border px-3 py-2.5
    text-sm outline-none transition
    focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10
    ${
      isDark
        ? "bg-[#171715] border-gray-700 text-white placeholder-gray-500"
        : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400"
    }
  `;

  const handleNotificationChange = () => {
    const value = !settings.notification;

    setSettings((prev) => ({
      ...prev,
      notification: value,
    }));

    setAllowNotification(value);
  };

  const handleThemeChange = (item) => {
    setTheme(item);

    setSettings((prev) => ({
      ...prev,
      theme: item,
    }));
  };

  return (
    <main className={`min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8 ${pageBg}`}>
      <div className="mx-auto w-full max-w-[1700px] space-y-5">
        {/* Header */}
        <header className={`rounded-xl border p-5 sm:p-6 ${cardBg}`}>
          <h1 className={`text-xl font-semibold sm:text-2xl ${textClass}`}>
            Settings
          </h1>
          <p className={`mt-1 text-sm ${mutedText}`}>
            Manage your account preferences and application settings.
          </p>
        </header>

        {/* Settings */}
        <section className={`rounded-xl border p-3 sm:p-5 ${cardBg}`}>
          <div className="space-y-2">
            {/* Profile */}
            <SettingsItem
              icon={<FiUser />}
              title="Profile"
              tabName="profile"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isDark={isDark}
            >
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="settings-name"
                    className={`mb-1.5 block text-sm font-medium ${mutedText}`}
                  >
                    Full Name
                  </label>
                  <input
                    id="settings-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={settings.name ?? ""}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="settings-email"
                    className={`mb-1.5 block text-sm font-medium ${mutedText}`}
                  >
                    Email Address
                  </label>
                  <input
                    id="settings-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={settings.email ?? ""}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Button
                  label="Save Changes"
                  onClick={saveSettings}
                  variant="secondary"
                />
              </div>
            </SettingsItem>

            {/* Password */}
            <SettingsItem
              icon={<FiLock />}
              title="Password"
              tabName="password"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isDark={isDark}
            >
              <div className="space-y-4 pt-4">
                <div>
                  <label
                    htmlFor="current-password"
                    className={`mb-1.5 block text-sm font-medium ${mutedText}`}
                  >
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    name="currentPassword"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter current password"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-password"
                    className={`mb-1.5 block text-sm font-medium ${mutedText}`}
                  >
                    New Password
                  </label>
                  <input
                    id="new-password"
                    name="newPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Enter new password"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className={`mb-1.5 block text-sm font-medium ${mutedText}`}
                  >
                    Confirm Password
                  </label>
                  <input
                    id="confirm-password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Confirm new password"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Button label="Update Password" variant="secondary" />
              </div>
            </SettingsItem>

            {/* Notifications */}
            <SettingsItem
              icon={<FiBell />}
              title="Notifications"
              tabName="notification"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isDark={isDark}
            >
              <div className="pt-4">
                <div
                  className={`flex items-center justify-between gap-4 rounded-lg p-4 ${
                    isDark ? "bg-white/5" : "bg-gray-50"
                  }`}
                >
                  <div>
                    <h3 className={`text-sm font-medium ${textClass}`}>
                      Allow Notifications
                    </h3>
                    <p className={`mt-1 text-xs leading-relaxed ${mutedText}`}>
                      Receive updates about your account and orders.
                    </p>
                  </div>

                  <ToggleSwitch
                    checked={Boolean(settings.notification)}
                    onChange={handleNotificationChange}
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Button
                  label="Save Preferences"
                  onClick={saveSettings}
                  variant="secondary"
                />
              </div>
            </SettingsItem>

            {/* Appearance */}
            <SettingsItem
              icon={<FiMoon />}
              title="Appearance"
              tabName="appearance"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isDark={isDark}
            >
              <div className="pt-4">
                <h3 className={`mb-3 text-sm font-semibold ${textClass}`}>
                  Choose Theme
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {["Light Mode", "Dark Mode", "System Default"].map((item) => (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${
                        theme === item
                          ? "border-blue-500 ring-2 ring-blue-500/10"
                          : isDark
                            ? "border-white/10 hover:border-gray-500"
                            : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="theme"
                        value={item}
                        checked={theme === item}
                        onChange={() => handleThemeChange(item)}
                        className="h-4 w-4 accent-blue-600"
                      />
                      <span className={`text-sm ${textClass}`}>{item}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex justify-end">
                  <Button
                    label="Save Appearance"
                    onClick={saveSettings}
                    variant="secondary"
                  />
                </div>
              </div>
            </SettingsItem>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Settings;