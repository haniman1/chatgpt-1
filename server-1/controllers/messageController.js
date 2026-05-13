import chat from "../models/chat.js";
import User from "../models/user.js";
import axios from "axios";
import imagekit from "../configs/imagekit.js";
import openai from "../configs/openai.js";

// text-based ai chat message controller

export const textMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // check credits
    if (req.user.credits < 1) {
      return res.json({
        success: false,
        message: "you dont have enough credits to use this feature",
      });
    }

    const { chatId, prompt } = req.body;

    const chats = await chat.findOne({
      userId,
      _id: chatId,
    });

    chats.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    const { choices } = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const reply = {
      role: "assistant",
      content: choices[0].message.content,
      timestamp: Date.now(),
      isImage: false,
    };

    chats.messages.push(reply);

    await chats.save();

    await User.updateOne({ _id: userId }, { $inc: { credits: -1 } });

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// image generation message controller

export const imageMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // check credits
    if (req.user.credits < 2) {
      return res.json({
        success: false,
        message: "you dont have enough credits to use this feature",
      });
    }

    const { prompt, chatId, isPublished } = req.body;

    // find chat
    const chats = await chat.findOne({
      userId,
      _id: chatId,
    });

    // push user message
    chats.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    // temporary placeholder image
    const reply = {
      role: "assistant",
      content: "https://placehold.co/600x400/png",
      timestamp: Date.now(),
      isImage: true,
      isPublished,
    };

    chats.messages.push(reply);

    await chats.save();

    await User.updateOne({ _id: userId }, { $inc: { credits: -2 } });

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const getPublisshedImages = async (req, res) => {
  try {
    const publishedImageMessages = await chat.aggregate([
      { $unwind: "$messages" },
      { $match: { "messages.isPublished": true, "messages.isImage": true } },
      {
        $project: {
          _id: 0,
          imageUrl: "$messages.content",
          userName: "$userName",
        },
      },
    ]);
    res.json({
      success: true,
      messages: publishedImageMessages.reverse(),
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
