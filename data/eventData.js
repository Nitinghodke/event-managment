
let eventData = [];

const addEvent = (event) => {
    eventData.push(event);
};

const getEventById = (id) => {
    return eventData.find(event => event.id === id);
};

const getAllEvents = () => {
    return eventData;
};

const getEventsByOrganizer = (organizerId) => {
    return eventData.filter(event => event.organizerId === organizerId);
};

const updateEvent = (id, event) => {
    const index = eventData.findIndex(event => event.id === id);

    if (index !== -1) {
        eventData[index] = { ...eventData[index], ...event };
        return eventData[index];
    }

    return null;
};

const deleteEvent = (id) => {
    const index = eventData.findIndex(event => event.id === id);

    if (index !== -1) {
        return eventData.splice(index, 1)[0];
    }

    return null;
};

module.exports = {
    eventData,
    addEvent,
    getEventById,
    getAllEvents,
    getEventsByOrganizer,
    updateEvent,
    deleteEvent
};
