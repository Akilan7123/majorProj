const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// This is the "blueprint" for a user in MongoDB
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true }  // automatically adds createdAt and updatedAt
);

// BEFORE saving a user, automatically hash their password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next(); // don't re-hash if password unchanged
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// A helper method: check if a typed password matches the stored hash
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);