export const getUser = () => {
    const userData = localStorage.getItem("user-info");
    return userData ? JSON.parse(userData) : null;
};

export const clearUser = () => {
  localStorage.removeItem("user-info");
};