import express, { Request, Response } from 'express';

const router = express.Router();

// 模拟用户数据
const mockUsers = [
  {
    id: 1,
    name: '张三',
    email: 'zhangsan@example.com',
    role: '管理员',
    team: '营销团队',
    status: 'active',
    avatar: '/avatars/user1.png',
    createdAt: '2024-01-15',
    lastLogin: '2024-08-24'
  },
  {
    id: 2,
    name: '李四',
    email: 'lisi@example.com',
    role: '项目经理',
    team: '运营团队',
    status: 'active',
    avatar: '/avatars/user2.png',
    createdAt: '2024-02-20',
    lastLogin: '2024-08-23'
  },
  {
    id: 3,
    name: '王五',
    email: 'wangwu@example.com',
    role: '普通用户',
    team: '内容团队',
    status: 'inactive',
    avatar: '/avatars/user3.png',
    createdAt: '2024-03-10',
    lastLogin: '2024-08-20'
  }
];

// 获取用户列表
router.get('/', (req: Request, res: Response) => {
  const { page = 1, limit = 10, search = '', role = '', team = '', status = '' } = req.query;
  
  let filteredUsers = mockUsers;
  
  // 搜索过滤
  if (search) {
    filteredUsers = filteredUsers.filter(user => 
      user.name.includes(search as string) || 
      user.email.includes(search as string)
    );
  }
  
  // 角色过滤
  if (role) {
    filteredUsers = filteredUsers.filter(user => user.role === role);
  }
  
  // 团队过滤
  if (team) {
    filteredUsers = filteredUsers.filter(user => user.team === team);
  }
  
  // 状态过滤
  if (status) {
    filteredUsers = filteredUsers.filter(user => user.status === status);
  }
  
  // 分页
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: {
      users: paginatedUsers,
      total: filteredUsers.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filteredUsers.length / limitNum)
    }
  });
});

// 获取单个用户
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const user = mockUsers.find(u => u.id === parseInt(id));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      error: '用户不存在'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

// 创建用户
router.post('/', (req: Request, res: Response) => {
  const { name, email, role, team } = req.body;
  
  if (!name || !email || !role || !team) {
    return res.status(400).json({
      success: false,
      error: '缺少必要字段'
    });
  }
  
  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    role,
    team,
    status: 'active',
    avatar: '/avatars/default.png',
    createdAt: new Date().toISOString().split('T')[0],
    lastLogin: '-'
  };
  
  mockUsers.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: '用户创建成功'
  });
});

// 更新用户
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, role, team, status } = req.body;
  
  const userIndex = mockUsers.findIndex(u => u.id === parseInt(id));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '用户不存在'
    });
  }
  
  mockUsers[userIndex] = {
    ...mockUsers[userIndex],
    name: name || mockUsers[userIndex].name,
    email: email || mockUsers[userIndex].email,
    role: role || mockUsers[userIndex].role,
    team: team || mockUsers[userIndex].team,
    status: status || mockUsers[userIndex].status
  };
  
  res.json({
    success: true,
    data: mockUsers[userIndex],
    message: '用户更新成功'
  });
});

// 删除用户
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const userIndex = mockUsers.findIndex(u => u.id === parseInt(id));
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '用户不存在'
    });
  }
  
  mockUsers.splice(userIndex, 1);
  
  res.json({
    success: true,
    message: '用户删除成功'
  });
});

// 获取用户统计
router.get('/stats/overview', (req: Request, res: Response) => {
  const totalUsers = mockUsers.length;
  const activeUsers = mockUsers.filter(u => u.status === 'active').length;
  const inactiveUsers = mockUsers.filter(u => u.status === 'inactive').length;
  
  const roleStats = mockUsers.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const teamStats = mockUsers.reduce((acc, user) => {
    acc[user.team] = (acc[user.team] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  res.json({
    success: true,
    data: {
      totalUsers,
      activeUsers,
      inactiveUsers,
      roleStats,
      teamStats
    }
  });
});

export default router;