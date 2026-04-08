const mongoose = require('mongoose');

// This schema should match the structure of your existing MongoDB collection
const restaurantSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  totalMealsServed: Number,
  contactPerson: String,
  phone: String,
  address: String,
  currentSurplus: String // e.g., "20 boxes of rice and dal"
});

// We check if the model already exists in Mongoose to prevent overwrite errors
module.exports = mongoose.models.Restaurant || mongoose.model('Restaurant', restaurantSchema);