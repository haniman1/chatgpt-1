import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      default: "New Chat",
    },

    userName: {
      type: String,
      required: true,
    },

    messages: [
      {
        isImage: {
          type: Boolean,
          required: true,
        },

        isPublished: {
          type: Boolean,
          default: false,
        },

        role: {
          type: String,
          required: true,
        },

        content: {
          type: String,
          required: true,
        },

        timestamp: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true },
);

const chat = mongoose.models.Chat || mongoose.model("Chat", ChatSchema);

export default chat;
