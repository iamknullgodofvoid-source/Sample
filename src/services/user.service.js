import userRepository from '../repositories/userRepository.js';

/**
 * User Service
 * Contains business logic for user operations
 */
class UserService {
  /**
   * Create a new user
   */
  async createUser(userData) {
    const { name, email, age, phone } = userData;

    // Check if user with email already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create user
    const user = await userRepository.create({
      name,
      email,
      age,
      phone,
    });

    return user;
  }

  /**
   * Get all users
   */
  async getAllUsers() {
    const users = await userRepository.findAll();
    return users;
  }

  /**
   * Get user by ID
   */
  async getUserById(id) {
    const user = await userRepository.findById(id);
    
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  /**
   * Update user by ID
   */
  async updateUser(id, updateData) {
    const { name, email, age, phone } = updateData;

    // If email is being updated, check if it's already taken by another user
    if (email) {
      const existingUser = await userRepository.findByEmail(email);
      if (existingUser && existingUser._id.toString() !== id) {
        throw new Error('Email already in use by another user');
      }
    }

    const user = await userRepository.updateById(id, {
      name,
      email,
      age,
      phone,
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  /**
   * Delete user by ID
   */
  async deleteUser(id) {
    const user = await userRepository.deleteById(id);

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  /**
   * Get user statistics
   */
  async getUserStats() {
    const totalUsers = await userRepository.count();
    return {
      totalUsers,
    };
  }
}

export default new UserService();
