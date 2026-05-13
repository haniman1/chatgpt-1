import { assets } from "../assets/assets";
import moment from "moment";
import { useEffect } from "react";
import Markdown from "react-markdown";
import Prism from "prismjs";

const Message = ({ message }) => {
  useEffect(() => {
    Prism.highlightAll();
  }, [message.content]);
  // prevent crash if message is undefined
  if (!message) return null;

  return (
    <div>
      {message.role === "user" ? (
        // USER MESSAGE
        <div className="flex items-start justify-end my-4 gap-2">
          <div
            className="flex flex-col gap-2 p-3 px-4 bg-slate-50 dark:bg-[#57317C]/30
            border border-[#80609F]/30 rounded-xl max-w-2xl"
          >
            <p className="text-sm text-gray-800 dark:text-white">
              {message.content}
            </p>

            <span className="text-xs text-gray-500">
              {moment(message.timestamp).fromNow()}
            </span>
          </div>

          <img
            src={assets.user_icon}
            className="w-8 h-8 rounded-full"
            alt="user"
          />
        </div>
      ) : (
        // AI MESSAGE
        <div className="flex items-start gap-2 my-4">
          <img src={assets.logo} className="w-8 h-8 rounded-full" alt="ai" />

          <div
            className="inline-flex flex-col gap-2 p-3 px-4 max-w-2xl
            bg-primary/20 dark:bg-[#57317C]/30
            border border-[#80609F]/30 rounded-xl"
          >
            {message.isImage ? (
              <img
                src={message.content}
                alt="generated"
                className="w-full max-w-md rounded-lg"
              />
            ) : (
              <div className="text-sm text-gray-800 dark:text-white break-words reset-tw">
                <Markdown>{message.content}</Markdown>
              </div>
            )}

            <span className="text-xs text-gray-500">
              {moment(message.timestamp).fromNow()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;
