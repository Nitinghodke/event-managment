
const express = require('express');
const router = express.Router();

const {
    createEvent,
    getAllEventsController,
    getEvent,
    editEvent,
    removeEvent
} = require('../controllers/eventController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// POST /events - Create Event (Organizer only)
router.post(
    '/',
    authMiddleware,
    roleMiddleware('organizer'),
    createEvent
);

// GET /events - Get All Events (Authenticated users)
router.get(
    '/',
    authMiddleware,
    getAllEventsController
);

// GET /events/:id - Get Event By ID (Authenticated users)
router.get(
    '/:id',
    authMiddleware,
    getEvent
);

// PUT /events/:id - Update Event (Organizer only)
router.put(
    '/:id',
    authMiddleware,
    roleMiddleware('organizer'),
    editEvent
);

// DELETE /events/:id - Delete Event (Organizer only)
router.delete(
    '/:id',
    authMiddleware,
    roleMiddleware('organizer'),
    removeEvent
);

module.exports = router;
