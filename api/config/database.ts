import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 数据库文件路径
const DB_PATH = path.join(__dirname, '../../data/inly.db');

let db: Database.Database | null = null;

// 初始化数据库连接
export async function initDatabase(): Promise<Database.Database> {
  if (db) {
    return db;
  }

  try {
    // 确保数据目录存在
    const dataDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    db = new Database(DB_PATH);

    // 启用外键约束
    db.exec('PRAGMA foreign_keys = ON');
    
    console.log('数据库连接成功');
    return db;
  } catch (error) {
    console.error('数据库连接失败:', error);
    throw error;
  }
}

// 获取数据库实例
export async function getDatabase(): Promise<Database.Database> {
  if (!db) {
    return await initDatabase();
  }
  return db;
}

// 关闭数据库连接
export async function closeDatabase(): Promise<void> {
  if (db) {
    db.close();
    db = null;
    console.log('数据库连接已关闭');
  }
}

// 创建数据表
export async function createTables(): Promise<void> {
  const database = await getDatabase();

  // 用户表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      team TEXT,
      status TEXT NOT NULL DEFAULT 'active',
      avatar TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      last_login DATETIME
    )
  `);

  // 达人表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS influencers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      platform TEXT NOT NULL,
      category TEXT NOT NULL,
      followers INTEGER NOT NULL DEFAULT 0,
      engagement REAL NOT NULL DEFAULT 0,
      avg_views INTEGER NOT NULL DEFAULT 0,
      price INTEGER NOT NULL DEFAULT 0,
      location TEXT,
      tags TEXT, -- JSON array
      avatar TEXT,
      verified BOOLEAN NOT NULL DEFAULT 0,
      rating REAL NOT NULL DEFAULT 0,
      cooperation_count INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'available',
      bio TEXT,
      contact_info TEXT, -- JSON object
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      last_active DATETIME
    )
  `);

  // 项目表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      client TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'planning',
      priority TEXT NOT NULL DEFAULT 'medium',
      budget INTEGER NOT NULL DEFAULT 0,
      spent INTEGER NOT NULL DEFAULT 0,
      start_date DATE,
      end_date DATE,
      progress INTEGER NOT NULL DEFAULT 0,
      manager_id INTEGER,
      team_members TEXT, -- JSON array
      platforms TEXT, -- JSON array
      metrics TEXT, -- JSON object
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (manager_id) REFERENCES users(id)
    )
  `);

  // 项目-达人关联表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS project_influencers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      influencer_id INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      price INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (influencer_id) REFERENCES influencers(id) ON DELETE CASCADE,
      UNIQUE(project_id, influencer_id)
    )
  `);

  // 任务表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      assignee_id INTEGER,
      due_date DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (assignee_id) REFERENCES users(id)
    )
  `);

  // 文件表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER,
      influencer_id INTEGER,
      name TEXT NOT NULL,
      path TEXT NOT NULL,
      size INTEGER,
      type TEXT,
      uploaded_by INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      FOREIGN KEY (influencer_id) REFERENCES influencers(id) ON DELETE CASCADE,
      FOREIGN KEY (uploaded_by) REFERENCES users(id)
    )
  `);

  // 活动日志表
  await database.exec(`
    CREATE TABLE IF NOT EXISTS activity_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      action TEXT NOT NULL,
      resource_type TEXT,
      resource_id INTEGER,
      details TEXT, -- JSON object
      ip_address TEXT,
      user_agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  console.log('数据表创建完成');
}

// 插入初始数据
export async function seedDatabase(): Promise<void> {
  const database = await getDatabase();

  // 检查是否已有数据
  const userCount = database.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
  if (userCount.count > 0) {
    console.log('数据库已有数据，跳过初始化');
    return;
  }

  // 插入管理员用户
  const insertUsers = database.prepare(`
    INSERT INTO users (name, email, password_hash, role, team, avatar)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const users = [
    ['管理员', 'admin@inly.com', '$2b$10$hash', 'admin', '管理团队', '/avatars/admin.png'],
    ['张三', 'zhangsan@inly.com', '$2b$10$hash', 'manager', '营销团队', '/avatars/user1.png'],
    ['李四', 'lisi@inly.com', '$2b$10$hash', 'manager', '运营团队', '/avatars/user2.png'],
    ['王五', 'wangwu@inly.com', '$2b$10$hash', 'user', '内容团队', '/avatars/user3.png']
  ];

  for (const user of users) {
    insertUsers.run(...user);
  }

  console.log('初始数据插入完成');
}

export default {
  initDatabase,
  getDatabase,
  closeDatabase,
  createTables,
  seedDatabase
};