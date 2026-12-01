const mongoose = require('mongoose');
const crypto = require('crypto');

// Cross-portal bridge onto the Execution Portal's own "ep_notifications" collection, so the
// Design CRM can alert exactly the Execution team member assigned to a project when their design
// request's status changes. Lenient (strict:false) to match the Execution notification shape.
const ExecNotificationSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => crypto.randomUUID() },
    userId: { type: String, index: true },
    type: String,
    title: String,
    message: String,
    link: String,
    read: { type: Boolean, default: false },
  },
  { collection: 'ep_notifications', timestamps: true, strict: false }
);

module.exports = mongoose.models.ExecNotification || mongoose.model('ExecNotification', ExecNotificationSchema);
