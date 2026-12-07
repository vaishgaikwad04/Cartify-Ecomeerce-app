import {
  FiPackage,
  FiHeart,
  FiMapPin,
  FiSettings,
  FiLogOut,
  FiChevronRight,
  FiMail,
  FiPhone,
  FiEdit2,
} from "react-icons/fi";
import { CircleHelp } from "lucide-react";
import { useProfile } from "../../../hooks/user/useProfile";

const Profile = () => {
  const { profileData, loading, handleLogout, isDark, navigate } = useProfile();

  const accountItems = [
    {
      title: "My Orders",
      description: "View your orders and track purchases",
      icon: <FiPackage />,
      path: "/orders",
    },
    {
      title: "Wishlist",
      description: "View products you saved for later",
      icon: <FiHeart />,
      path: "/wishListedItems",
    },
    {
      title: "Addresses",
      description: "Manage your delivery addresses",
      icon: <FiMapPin />,
      path: "/addresses",
    },
    {
      title: "Help & Support",
      description: "Get help with your orders and account",
      icon: <CircleHelp size={18} />,
      path: "/help",
    },
    {
      title: "Settings",
      description: "Manage your account preferences",
      icon: <FiSettings />,
      path: "/settings",
    },
  ];

  const pageBg = isDark
    ? "bg-[#171715] text-white"
    : "bg-gray-50 text-gray-900";

  const cardBg = isDark
    ? "bg-[#22221F] border-white/10"
    : "bg-white border-gray-200";

  const mutedText = isDark ? "text-gray-400" : "text-gray-500";

  const border = isDark
    ? "border-white/10"
    : "border-gray-100";

  const iconBg = isDark
    ? "bg-white/[0.05] text-gray-300"
    : "bg-gray-100 text-gray-700";

  if (loading) {
    return (
      <div className={`flex min-h-screen items-center justify-center ${pageBg}`}>
        <div className="text-center">
          <div
            className={`mx-auto h-8 w-8 animate-spin rounded-full border-2 ${
              isDark
                ? "border-white/10 border-t-gray-300"
                : "border-gray-200 border-t-gray-700"
            }`}
          />
          <p className={`mt-3 text-sm ${mutedText}`}>
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  const userName = profileData?.name || "User";
  const initials = userName.trim().charAt(0).toUpperCase() || "U";

  return (
    <main className={`min-h-screen w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 ${pageBg}`}>
      <div className="mx-auto w-full max-w-[1600px] space-y-6">

        {/* PAGE HEADER */}
        <header className="flex flex-col gap-2">
          <p className={`text-xs font-medium uppercase tracking-[0.16em] ${mutedText}`}>
            Account
          </p>

          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            My Profile
          </h1>

          <p className={`max-w-xl text-sm leading-6 ${mutedText}`}>
            Manage your account, orders, and preferences.
          </p>
        </header>

        {/* PROFILE CARD */}
        <section className={`overflow-hidden rounded-2xl border shadow-sm ${cardBg}`}>
          <div className={`flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between`}>
            <div className="flex min-w-0 items-center gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-semibold text-white shadow-sm sm:h-[72px] sm:w-[72px] ${
                  isDark
                    ? "bg-black"
                    : "bg-gray-900"
                }`}
              >
                {initials}
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold sm:text-xl">
                  {userName}
                </h2>

                <p className={`mt-1 text-sm ${mutedText}`}>
                  Your shopping account
                </p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {profileData?.email && (
                    <p className={`flex min-w-0 items-center gap-2 text-xs sm:text-sm ${mutedText}`}>
                      <FiMail className="shrink-0" />
                      <span className="break-all">{profileData.email}</span>
                    </p>
                  )}

                  {profileData?.phone && (
                    <p className={`flex items-center gap-2 text-xs sm:text-sm ${mutedText}`}>
                      <FiPhone className="shrink-0" />
                      <span>{profileData.phone}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/settings")}
              className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors sm:w-auto ${
                isDark
                  ? "border-white/10 text-gray-200 hover:bg-white/[0.05]"
                  : "border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FiEdit2 size={14} />
              Edit profile
            </button>
          </div>
        </section>

        {/* ACCOUNT MENU */}
        <section className={`overflow-hidden rounded-2xl border shadow-sm ${cardBg}`}>
          <div className={`border-b px-5 py-4 sm:px-6 ${border}`}>
            <h2 className="text-base font-semibold">Account</h2>
            <p className={`mt-1 text-sm ${mutedText}`}>
              Manage your shopping account.
            </p>
          </div>

          <div className="p-2 sm:p-3">
            {accountItems.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.path)}
                className={`group flex w-full items-center gap-3 rounded-xl p-3.5 text-left transition-colors sm:gap-4 sm:px-4 ${
                  isDark ? "hover:bg-white/[0.04]" : "hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${iconBg}`}
                >
                  {item.icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {item.title}
                  </span>

                  <span className={`mt-1 block text-xs leading-5 ${mutedText}`}>
                    {item.description}
                  </span>
                </span>

                <FiChevronRight
                  className={`shrink-0 transition-transform group-hover:translate-x-1 ${mutedText}`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* LOGOUT */}
        <section className={`overflow-hidden rounded-2xl border p-2 shadow-sm ${cardBg}`}>
          <button
            type="button"
            onClick={handleLogout}
            className={`flex w-full items-center gap-3 rounded-xl p-3.5 text-left transition-colors sm:px-4 ${
              isDark
                ? "text-red-400 hover:bg-red-500/10"
                : "text-red-600 hover:bg-red-50"
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                isDark ? "bg-red-500/10" : "bg-red-50"
              }`}
            >
              <FiLogOut size={18} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">Logout</span>
              <span className={`mt-1 block text-xs ${mutedText}`}>
                Sign out of your account
              </span>
            </span>

            <FiChevronRight className="shrink-0 opacity-60" />
          </button>
        </section>

      </div>
    </main>
  );
};

export default Profile;