const sesssionIdToUserMap = new Map();

function setUser(id, user) {
    sesssionIdToUserMap.set(id, user);
}

function getUser(id, user) {
    return sesssionIdToUserMap.get(id);
}

module.exports = {
    setUser,
    getUser,
}