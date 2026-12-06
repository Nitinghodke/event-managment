
let registrationData = [];

const addRegistration = (registration) => {
    registrationData.push(registration);
};

const getRegistrationById = (id) => {
    return registrationData.find(
        registration => registration.id === id
    );
};

const getRegistrationsByUser = (userId) => {
    return registrationData.filter(
        registration => registration.userId === userId
    );
};

const getRegistrationByUserAndEvent = (userId, eventId) => {
    return registrationData.find(
        registration =>
            registration.userId === userId &&
            registration.eventId === eventId
    );
};

module.exports = {
    registrationData,
    addRegistration,
    getRegistrationById,
    getRegistrationsByUser,
    getRegistrationByUserAndEvent
};
