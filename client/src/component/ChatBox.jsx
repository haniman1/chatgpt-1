import { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import Message from "../component/Message";

const ChatBox = () => {
  const containerRef = useRef(null);
  const { selectedChat, theme } = useAppContext();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("text");
  const [isPublished, setIsPublished] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    setLoading(true);

    const newMessage = {
      role: "user",
      content: prompt,
      isImage: mode === "image",
      isPublished,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);

    setPrompt("");

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || []);
    }
  }, [selectedChat]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30">
      {/* chat messages */}
      <div ref={containerRef} className="flex-1 mb-5 overflow-y-auto pr-2">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-3">
            <img
              className="w-full max-w-56 sm:max-w-68"
              src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
              alt="logo"
            />

            <p
              className="mt-5 text-4xl sm:text-6xl text-center
              text-gray-400 dark:text-white font-semibold"
            >
              Ask me anything
            </p>
          </div>
        ) : (
          messages.map((message, index) => (
            <Message key={index} message={message} />
          ))
        )}

        {/* loading */}
        {loading && (
          <div className="flex items-center gap-1.5 mt-4">
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce delay-100"></div>
            <div className="w-2 h-2 rounded-full bg-gray-500 dark:bg-white animate-bounce delay-200"></div>
          </div>
        )}
      </div>

      {mode === "image" && (
        <label
          className="inline-flex items-center gap-3 mb-3 mx-auto
    px-4 py-2 rounded-full
    bg-gray-100 dark:bg-[#2A2438]
    border border-gray-200 dark:border-[#80609F]/30
    shadow-sm transition-all duration-300"
        >
          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
            Publish Generated Image to Community
          </p>

          <input
            onChange={(e) => setIsPublished(e.target.checked)}
            type="checkbox"
            checked={isPublished}
            className="w-4 h-4 accent-purple-600 cursor-pointer"
          />
        </label>
      )}
      {/* prompt input box */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl
  border border-gray-300 dark:border-[#80609F]/30
  bg-white dark:bg-[#1E1B24]
  shadow-sm dark:shadow-none
  transition-all duration-300"
      >
        {/* mode select */}
        <select
          onChange={(e) => setMode(e.target.value)}
          value={mode}
          className="text-sm px-3 py-2 rounded-lg
    bg-gray-100 dark:bg-[#2A2438]
    text-gray-700 dark:text-white
    outline-none border border-gray-200
    dark:border-[#80609F]/20"
        >
          <option
            className="bg-white text-black dark:bg-[#2A2438] dark:text-white"
            value="text"
          >
            Text
          </option>

          <option
            className="bg-white text-black dark:bg-[#2A2438] dark:text-white"
            value="image"
          >
            Image
          </option>
        </select>

        {/* input */}
        <input
          type="text"
          placeholder="Type your message..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm
    text-gray-700 dark:text-white
    placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />

        {/* send button */}
        <button
          disabled={loading}
          type="submit"
          className="p-2.5 rounded-full
    bg-gray-100 dark:bg-[#2A2438]
    hover:bg-gray-200 dark:hover:bg-[#57317C]/30
    transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src={loading ? assets.stop_icon : assets.send_icon}
            className="w-5 h-5 dark:invert"
            alt="send"
          />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
