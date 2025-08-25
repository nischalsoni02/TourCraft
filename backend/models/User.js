import { usersDB } from '../config/db.js';

export class User {
  static async findByEmail(email) {
    return await usersDB.findOne(user => user.email === email);
  }

  static async findById(id) {
    return await usersDB.findOne(user => user.id === id);
  }

  static async create(userData) {
    return await usersDB.create(userData);
  }

  static async findAll() {
    return await usersDB.findMany();
  }
}