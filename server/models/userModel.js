import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  googleId: { type: String, required: true },
  name: String,
  email: { type: String, unique: true },
  picture: String,
  isPremium: { type: Boolean, default: false },

});

const User = mongoose.model("User", userSchema);

export default User;