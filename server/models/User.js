const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema(
  {
    Grocery: { type: Number, default: 0 },
    Vehicle: { type: Number, default: 0 },
    Shopping: { type: Number, default: 0 },
    Travel: { type: Number, default: 0 },
    Food: { type: Number, default: 0 },
    Fun: { type: Number, default: 0 },
    Other: { type: Number, default: 0 },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    budgets: {
      type: budgetSchema,
      default: () => ({}),
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);