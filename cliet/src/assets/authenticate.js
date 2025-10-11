import axios from "axios";

export const isAuthenticated = async () => {
  try {
   const userData = localStorage.getItem("user-info");
    if (!userData) return false;

    const parsed = JSON.parse(userData);
    const token = parsed.token; // ✅ extract token from user-info

    if (!token) return false;

    const response = await axios.get("https://multimind-ai.onrender.com/auth/protected", {
      headers: {
        Authorization: `Bearer ${token}`, // send token
      },
      withCredentials: true, // if using cookies (optional)
    });

    if (response.data.success) {
      return true; // user is logged in
    }
    return false;
  } catch (error) {
    return false; // invalid or expired token
  }
};
