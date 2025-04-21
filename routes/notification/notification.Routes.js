const express = require('express');
const router = express.Router();
const controller = require('../../controllers/notification/notification.controller');

// Routes
router.post('/', controller.createNotification);
router.get('/', controller.getAllNotifications);
router.get('/:id', controller.getNotificationById);
router.delete('/:id', controller.deleteNotification);

module.exports = router;
