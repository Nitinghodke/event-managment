
const express = require('express');
const router = express.Router();

const {
    registerForEvent,
    getMyRegistrations
} = require('../controllers/registrationController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Register for an event (Attendee only)
router.post(
    '/events/:id/register',
    authMiddleware,
    roleMiddleware('attendee'),
    registerForEvent
);

// Get my registrations (Attendee only)
router.get(
    '/registrations/my',
    authMiddleware,
    roleMiddleware('attendee'),
    getMyRegistrations
);

module.exports = router;
