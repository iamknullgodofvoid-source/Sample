import User from '../models/User.js';

/**
 * User Repository
 * Handles all database operations for User model
 */
class UserRepository {
  /**
   * Create a new user
   */
  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  /**
   * Find all users
   */
  async findAll() {
    return await User.find();
  }

  /**
   * Find user by ID
   */
  async findById(id) {
    return await User.findById(id);
  }

  /**
   * Update user by ID
   */
  async updateById(id, updateData) {
    return await User.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
  }

  /**
   * Delete user by ID
   */
  async deleteById(id) {
    return await User.findByIdAndDelete(id);
  }

  /**
   * Find user by email
   */
  async findByEmail(email) {
    return await User.findOne({ email });
  }

  /**
   * Count all users
   */
  async count() {
    return await User.countDocuments();
  }
}

export default new UserRepository();
