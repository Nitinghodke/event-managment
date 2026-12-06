
const crypto = require('crypto');

const {
    addEvent,
    getEventById,
    getAllEvents,
    updateEvent,
    deleteEvent
} = require('../data/eventData');

// Create Event
const createEvent = (req, res) => {
    const { title, description, date, time } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof description !== 'string' || !description.trim() ||
        !date || !time
    ) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    const event = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        date,
        time,
        organizerId: req.user.id
    };

    addEvent(event);

    return res.status(201).json({
        message: 'Event created successfully',
        event
    });
};

// Get All Events
const getAllEventsController = (req, res) => {
    const events = getAllEvents();
    return res.status(200).json({ events });
};

// Get Event By ID
const getEvent = (req, res) => {
    const { id } = req.params;
    const event = getEventById(id);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    return res.status(200).json({ event });
};

// Update Event
const editEvent = (req, res) => {
    const { id } = req.params;
    const existingEvent = getEventById(id);

    if (!existingEvent) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    if (existingEvent.organizerId !== req.user.id) {
        return res.status(403).json({
            message: 'You cannot update this event'
        });
    }

    const { title, description, date, time } = req.body;

    const updatedEvent = updateEvent(id, {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(date !== undefined && { date }),
        ...(time !== undefined && { time })
    });

    return res.status(200).json({
        message: 'Event updated successfully',
        event: updatedEvent
    });
};

// Delete Event
const removeEvent = (req, res) => {
    const { id } = req.params;
    const existingEvent = getEventById(id);

    if (!existingEvent) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    if (existingEvent.organizerId !== req.user.id) {
        return res.status(403).json({
            message: 'You cannot delete this event'
        });
    }

    deleteEvent(id);

    return res.status(200).json({
        message: 'Event deleted successfully'
    });
};

module.exports = {
    createEvent,
    getAllEventsController,
    getEvent,
    editEvent,
    removeEvent
};

