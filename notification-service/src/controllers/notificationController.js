const Notification = require('../models/Notification');

exports.sendNotification = async (req, res) => {
  const { userId, message, type } = req.body;

  try {
    const notification = new Notification({
      userId,
      message,
      type
    });

    await notification.save();
    console.log(`Notification sent to User ${userId}: ${message}`);
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: 'Error sending notification', error: error.message });
  }
};

exports.getNotifications = async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    const filter = userId ? { userId } : {};
    const notifications = await Notification.find(filter);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
