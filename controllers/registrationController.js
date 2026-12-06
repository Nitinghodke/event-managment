
const crypto = require('crypto');

const {
    addRegistration,
    getRegistrationByUserAndEvent,
    getRegistrationsByUser
} = require('../data/registrationData');

const { getEventById } = require('../data/eventData');
const { getUserById } = require('../data/userData');

const { sendRegistrationEmail } = require('../services/emailService');

// Register for an event
const registerForEvent = async (req, res) => {
    try {
        const { id: eventId } = req.params;
        const userId = req.user.id;

        // Check whether event exists
        const event = getEventById(eventId);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        // Check whether user exists
        const user = getUserById(userId);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        // Check duplicate registration
        const existingRegistration = getRegistrationByUserAndEvent(
            userId,
            eventId
        );

        if (existingRegistration) {
            return res.status(409).json({
                message: 'You are already registered for this event'
            });
        }

        // Create registration
        const registration = {
            id: crypto.randomUUID(),
            eventId,
            userId,
            registeredAt: new Date()
        };

        // Save registration first
        addRegistration(registration);

        // Send confirmation email
        try {
            await sendRegistrationEmail(user, event);

            return res.status(201).json({
                message: 'Registration successful. Confirmation email sent.',
                registration,
                emailStatus: 'sent'
            });

        } catch (emailError) {
            console.error('Email sending failed:', emailError.message);

            return res.status(201).json({
                message: 'Registration successful, but confirmation email could not be sent.',
                registration,
                emailStatus: 'failed'
            });
        }

    } catch (error) {
        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Something went wrong during registration'
        });
    }
};

// Get registrations of logged-in attendee
const getMyRegistrations = (req, res) => {
    const userId = req.user.id;

    const registrations = getRegistrationsByUser(userId);

    return res.status(200).json({
        registrations
    });
};

module.exports = {
    registerForEvent,
    getMyRegistrations
};
