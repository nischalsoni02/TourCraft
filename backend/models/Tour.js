import { toursDB } from '../config/db.js';

export class Tour {
  static async findByUserId(userId) {
    return await toursDB.findMany(tour => tour.userId === userId);
  }

  static async findById(id) {
    return await toursDB.findOne(tour => tour.id === id);
  }

  static async create(tourData) {
    return await toursDB.create(tourData);
  }

  static async update(id, updates) {
    return await toursDB.update(id, updates);
  }

  static async delete(id) {
    return await toursDB.delete(id);
  }

  static async findAll() {
    return await toursDB.findMany();
  }
}