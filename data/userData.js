
let userData = [];

const addUser = (user) => {
    userData.push(user);
};

const getUserByEmail = (email) => {
    return userData.find(user => user.email === email);
};

const getUserById = (id) => {
    return userData.find(user => user.id === id);
};

module.exports = {
    userData,
    addUser,
    getUserByEmail,
    getUserById
};
