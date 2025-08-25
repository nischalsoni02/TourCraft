import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TOURS_FILE = path.join(DATA_DIR, 'tours.json');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// Initialize files if they don't exist
async function initializeFiles() {
  await ensureDataDir();
  
  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.writeFile(USERS_FILE, JSON.stringify([], null, 2));
  }
  
  try {
    await fs.access(TOURS_FILE);
  } catch {
    await fs.writeFile(TOURS_FILE, JSON.stringify([], null, 2));
  }
}

// Generic database operations
export class JsonDB {
  constructor(filename) {
    this.filename = filename;
  }

  async read() {
    await initializeFiles();
    try {
      const data = await fs.readFile(this.filename, 'utf8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async write(data) {
    await ensureDataDir();
    await fs.writeFile(this.filename, JSON.stringify(data, null, 2));
  }

  async findOne(predicate) {
    const data = await this.read();
    return data.find(predicate);
  }

  async findMany(predicate) {
    const data = await this.read();
    return predicate ? data.filter(predicate) : data;
  }

  async create(item) {
    const data = await this.read();
    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...item,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    data.push(newItem);
    await this.write(data);
    return newItem;
  }

  async update(id, updates) {
    const data = await this.read();
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return null;
    
    data[index] = {
      ...data[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await this.write(data);
    return data[index];
  }

  async delete(id) {
    const data = await this.read();
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return false;
    
    data.splice(index, 1);
    await this.write(data);
    return true;
  }
}

export const usersDB = new JsonDB(USERS_FILE);
export const toursDB = new JsonDB(TOURS_FILE);