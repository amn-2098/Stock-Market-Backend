const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  hostName: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Host',
    required: true,
  },
  template: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template',
    required: true,
  },
  operator: {
    type: String,
    required: true,
  },
  package: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: true,
  },
  packageLabel: {
    type: String,
    required: true,
  },
  subscriberCount: {
    type: String, // Or change to Number if numeric
    required: true,
  },
  content: {
    type: String,
    required: true,
  },

  // ✅ NEW FIELDS with correct placement and comma!
  scheduledTime: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "active", "completed"],
    default: "pending",
  },
  notificationType: {
    type: String,
    enum: ["sms", "email", "push", "whatsapp", "app"],
    default: "sms",
  },
  recipients: {
    type: [String], // array of user IDs or names
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
