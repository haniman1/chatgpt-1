import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import moment from "moment";

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  const {
    chats = [],
    setSelectedChat,
    user,
    selectedChat,
    theme,
    setTheme,
    navigate,
  } = useAppContext();

  const [search, setSearch] = useState("");

  return (
    <div
      className={`flex flex-col h-screen w-72 shrink-0
      bg-white dark:bg-[#0F0F12]
      border-r border-gray-200 dark:border-white/10
      p-4 transition-all duration-300
      max-md:fixed max-md:top-0 max-md:left-0 max-md:z-50
      ${!isMenuOpen ? "max-md:-translate-x-full" : "translate-x-0"}`}
    >
      {/* close button */}
      <button
        onClick={() => setIsMenuOpen(false)}
        className="absolute top-4 right-4 md:hidden"
      >
        <img
          src={assets.close_icon}
          className="w-5 h-5 dark:invert"
          alt="close"
        />
      </button>

      {/* logo */}
      <img
        className="w-40 mb-6 object-contain"
        src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
        alt="logo"
      />

      {/* new chat button */}
      <button
        className="flex items-center justify-center gap-2
        w-full py-3 rounded-xl text-white font-medium
        bg-gradient-to-r from-[#A456F7] to-[#3D81F6]
        hover:opacity-90 transition-all duration-200"
      >
        <span className="text-lg">+</span>
        New Chat
      </button>

      {/* search */}
      <div
        className="flex items-center gap-2 mt-5 px-3 py-2.5
        rounded-xl border border-gray-200 dark:border-white/10
        bg-gray-50 dark:bg-white/5"
      >
        <img
          src={assets.search_icon}
          className="w-4 opacity-70 dark:invert"
          alt="search"
        />

        <input
          type="text"
          placeholder="Search conversation"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm
          text-gray-700 dark:text-white
          placeholder:text-gray-400"
        />
      </div>

      {/* recent chats */}
      {chats.length > 0 && (
        <p
          className="mt-5 mb-3 text-xs font-semibold uppercase tracking-wide
          text-gray-500 dark:text-gray-400"
        >
          Recent Chats
        </p>
      )}

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {chats
          .filter((chat) =>
            chat.messages?.[0]
              ? chat.messages[0]?.content
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              : chat.name?.toLowerCase().includes(search.toLowerCase()),
          )
          .map((chat) => (
            <div
              key={chat._id}
              onClick={() => {
                navigate("/");
                setSelectedChat(chat);
                setIsMenuOpen(false);
              }}
              className={`group flex items-start justify-between gap-3
              p-3 rounded-xl cursor-pointer border
              transition-all duration-200
              ${
                selectedChat?._id === chat._id
                  ? "bg-purple-100 dark:bg-[#57317C]/20 border-purple-300 dark:border-[#80609F]/40"
                  : "bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10"
              }`}
            >
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm text-gray-700 dark:text-white">
                  {chat.messages?.length > 0
                    ? chat.messages[0]?.content?.slice(0, 32)
                    : chat.name}
                </p>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {moment(chat.updatedAt).fromNow()}
                </p>
              </div>

              <img
                src={assets.bin_icon}
                className="w-4 opacity-0 group-hover:opacity-100
                transition-opacity duration-200 dark:invert"
                alt="delete"
              />
            </div>
          ))}
      </div>

      {/* community images */}
      <div
        onClick={() => {
          navigate("/community");
          setIsMenuOpen(false);
        }}
        className="flex items-center gap-3 mt-4 p-3 rounded-xl
        border border-gray-200 dark:border-white/10
        cursor-pointer transition-all duration-200
        hover:bg-gray-50 dark:hover:bg-white/10"
      >
        <img
          src={assets.gallery_icon}
          className="w-5 dark:invert"
          alt="community"
        />

        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-white">
            Community Images
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Browse shared images
          </p>
        </div>
      </div>

      {/* credits */}
      <div
        onClick={() => {
          navigate("/credits");
          setIsMenuOpen(false);
        }}
        className="flex items-center gap-3 mt-3 p-3 rounded-xl
        border border-gray-200 dark:border-white/10
        cursor-pointer transition-all duration-200
        hover:bg-gray-50 dark:hover:bg-white/10"
      >
        <img
          src={assets.diamond_icon}
          className="w-5 dark:invert"
          alt="credits"
        />

        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-white">
            Credits: {user?.credits || 0}
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Purchase credits to use QuickGPT
          </p>
        </div>
      </div>

      {/* dark mode */}
      <div
        className="flex items-center justify-between
        mt-3 p-3 rounded-xl
        border border-gray-200 dark:border-white/10"
      >
        <div className="flex items-center gap-2">
          <img
            src={assets.theme_icon}
            className="w-4 dark:invert"
            alt="theme"
          />

          <p className="text-sm text-gray-700 dark:text-white">Dark Mode</p>
        </div>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
            theme === "dark" ? "bg-purple-600" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5
            w-5 h-5 rounded-full bg-white
            transition-all duration-300
            ${theme === "dark" ? "translate-x-6" : ""}`}
          />
        </button>
      </div>

      {/* user */}
      <div
        className="group flex items-center gap-3
        mt-4 p-3 rounded-xl
        border border-gray-200 dark:border-white/10
        hover:bg-gray-50 dark:hover:bg-white/10
        transition-all duration-200 cursor-pointer"
      >
        <div
          className="w-9 h-9 rounded-full
          flex items-center justify-center
          bg-gradient-to-r from-[#A456F7] to-[#3D81F6]"
        >
          <span className="text-white text-xs font-bold">
            {user?.name?.charAt(0) || "?"}
          </span>
        </div>

        <div className="flex-1 overflow-hidden">
          <p className="truncate text-sm font-medium text-gray-700 dark:text-white">
            {user ? user.name : "Login your account"}
          </p>
        </div>

        {user && (
          <img
            src={assets.logout_icon}
            className="w-5 opacity-0 group-hover:opacity-100
            transition-all duration-200 dark:invert"
            alt="logout"
          />
        )}
      </div>
    </div>
  );
};

export default Sidebar;
