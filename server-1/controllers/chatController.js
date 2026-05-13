import chat from "../models/chat.js";

// api controller for a new chat
export const creatChat = async (req, res) => {
  try {
    const userId = req.user._id;

    const chatData = {
      userId,
      messages: [],
      name: "New chat",
      userName: req.user.name,
    };

    await chat.create(chatData);

    res.json({ success: true, message: "chat created" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// api controller for getting all chat
export const getChat = async (req, res) => {
  try {
    const userId = req.user._id;

    const chats = await chat.find({ userId }).sort({ updatedAt: -1 });

    res.json({ success: true, chats });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// api to delete a chat
export const deleteChat = async (req, res) => {
  try {
    const userId = req.user._id;
    const { chatId } = req.body;

    await chat.deleteOne({ _id: chatId, userId });

    res.json({ success: true, message: "Chat deleted" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
