import { initDatabase, createTables, seedDatabase, closeDatabase } from '../config/database.js';

async function initializeDatabase() {
  try {
    console.log('开始初始化数据库...');
    
    // 初始化数据库连接
    await initDatabase();
    
    // 创建数据表
    await createTables();
    
    // 插入初始数据
    await seedDatabase();
    
    console.log('数据库初始化完成！');
  } catch (error) {
    console.error('数据库初始化失败:', error);
    process.exit(1);
  } finally {
    // 关闭数据库连接
    await closeDatabase();
  }
}

// 直接执行初始化
initializeDatabase();

export default initializeDatabase;