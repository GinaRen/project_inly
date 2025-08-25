import express, { Request, Response } from 'express';

const router = express.Router();

// 模拟项目数据
const mockProjects = [
  {
    id: 1,
    name: '春季美妆新品推广',
    description: '针对春季新品化妆品的全平台推广活动',
    client: '美妆品牌A',
    status: 'active',
    priority: 'high',
    budget: 150000,
    spent: 85000,
    startDate: '2024-03-01',
    endDate: '2024-04-30',
    progress: 65,
    manager: '张三',
    team: ['李四', '王五', '赵六'],
    platforms: ['小红书', '抖音', '微博'],
    influencers: [
      { id: 1, name: '小红书达人-美妆博主', status: 'confirmed' },
      { id: 4, name: '微博博主-时尚穿搭', status: 'pending' }
    ],
    metrics: {
      reach: 2500000,
      engagement: 125000,
      clicks: 45000,
      conversions: 2800
    },
    createdAt: '2024-02-15',
    updatedAt: '2024-08-24'
  },
  {
    id: 2,
    name: '夏日生活方式营销',
    description: '夏季生活方式产品的内容营销活动',
    client: '生活品牌B',
    status: 'planning',
    priority: 'medium',
    budget: 200000,
    spent: 25000,
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    progress: 25,
    manager: '李四',
    team: ['王五', '赵六'],
    platforms: ['抖音', 'B站'],
    influencers: [
      { id: 2, name: '抖音达人-生活方式', status: 'negotiating' }
    ],
    metrics: {
      reach: 800000,
      engagement: 32000,
      clicks: 12000,
      conversions: 650
    },
    createdAt: '2024-05-10',
    updatedAt: '2024-08-23'
  },
  {
    id: 3,
    name: '科技产品评测系列',
    description: '新款科技产品的专业评测内容制作',
    client: '科技公司C',
    status: 'completed',
    priority: 'low',
    budget: 80000,
    spent: 78000,
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    progress: 100,
    manager: '王五',
    team: ['赵六'],
    platforms: ['B站', '微博'],
    influencers: [
      { id: 3, name: 'B站UP主-科技数码', status: 'completed' }
    ],
    metrics: {
      reach: 1200000,
      engagement: 95000,
      clicks: 28000,
      conversions: 1850
    },
    createdAt: '2024-01-01',
    updatedAt: '2024-03-20'
  },
  {
    id: 4,
    name: '秋季时尚穿搭指南',
    description: '秋季时尚穿搭的内容创作和推广',
    client: '时尚品牌D',
    status: 'paused',
    priority: 'medium',
    budget: 120000,
    spent: 45000,
    startDate: '2024-09-01',
    endDate: '2024-11-30',
    progress: 15,
    manager: '赵六',
    team: ['张三', '李四'],
    platforms: ['小红书', '微博', '抖音'],
    influencers: [],
    metrics: {
      reach: 0,
      engagement: 0,
      clicks: 0,
      conversions: 0
    },
    createdAt: '2024-08-15',
    updatedAt: '2024-08-20'
  }
];

// 获取项目列表
router.get('/', (req: Request, res: Response) => {
  const { 
    page = 1, 
    limit = 10, 
    search = '', 
    status = '', 
    priority = '',
    manager = '',
    client = '',
    platform = '',
    sortBy = 'updatedAt',
    sortOrder = 'desc'
  } = req.query;
  
  let filteredProjects = mockProjects;
  
  // 搜索过滤
  if (search) {
    filteredProjects = filteredProjects.filter(project => 
      project.name.includes(search as string) || 
      project.description.includes(search as string) ||
      project.client.includes(search as string)
    );
  }
  
  // 状态过滤
  if (status) {
    filteredProjects = filteredProjects.filter(project => project.status === status);
  }
  
  // 优先级过滤
  if (priority) {
    filteredProjects = filteredProjects.filter(project => project.priority === priority);
  }
  
  // 项目经理过滤
  if (manager) {
    filteredProjects = filteredProjects.filter(project => project.manager === manager);
  }
  
  // 客户过滤
  if (client) {
    filteredProjects = filteredProjects.filter(project => project.client === client);
  }
  
  // 平台过滤
  if (platform) {
    filteredProjects = filteredProjects.filter(project => 
      project.platforms.includes(platform as string)
    );
  }
  
  // 排序
  filteredProjects.sort((a, b) => {
    const aValue = a[sortBy as keyof typeof a];
    const bValue = b[sortBy as keyof typeof b];
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
  
  // 分页
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedProjects = filteredProjects.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: {
      projects: paginatedProjects,
      total: filteredProjects.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filteredProjects.length / limitNum)
    }
  });
});

// 获取单个项目详情
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const project = mockProjects.find(p => p.id === parseInt(id));
  
  if (!project) {
    return res.status(404).json({
      success: false,
      error: '项目不存在'
    });
  }
  
  // 返回详细信息
  const detailedProject = {
    ...project,
    timeline: [
      { date: '2024-02-15', event: '项目创建', type: 'info' },
      { date: '2024-03-01', event: '项目启动', type: 'success' },
      { date: '2024-03-15', event: '达人确认', type: 'success' },
      { date: '2024-04-01', event: '内容发布', type: 'info' },
      { date: '2024-08-24', event: '数据更新', type: 'info' }
    ],
    tasks: [
      { id: 1, title: '达人筛选', status: 'completed', assignee: '张三', dueDate: '2024-03-10' },
      { id: 2, title: '内容策划', status: 'completed', assignee: '李四', dueDate: '2024-03-20' },
      { id: 3, title: '内容制作', status: 'in-progress', assignee: '王五', dueDate: '2024-04-15' },
      { id: 4, title: '效果监测', status: 'pending', assignee: '赵六', dueDate: '2024-04-30' }
    ],
    files: [
      { name: '项目方案.pdf', size: '2.5MB', uploadDate: '2024-02-20' },
      { name: '达人名单.xlsx', size: '1.2MB', uploadDate: '2024-03-05' },
      { name: '内容素材.zip', size: '15.8MB', uploadDate: '2024-03-25' }
    ]
  };
  
  res.json({
    success: true,
    data: detailedProject
  });
});

// 创建项目
router.post('/', (req: Request, res: Response) => {
  const { 
    name, 
    description, 
    client, 
    budget, 
    startDate, 
    endDate, 
    manager, 
    team, 
    platforms,
    priority = 'medium'
  } = req.body;
  
  if (!name || !description || !client || !budget || !startDate || !endDate || !manager) {
    return res.status(400).json({
      success: false,
      error: '缺少必要字段'
    });
  }
  
  const newProject = {
    id: mockProjects.length + 1,
    name,
    description,
    client,
    status: 'planning',
    priority,
    budget: parseInt(budget),
    spent: 0,
    startDate,
    endDate,
    progress: 0,
    manager,
    team: team || [],
    platforms: platforms || [],
    influencers: [],
    metrics: {
      reach: 0,
      engagement: 0,
      clicks: 0,
      conversions: 0
    },
    createdAt: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString().split('T')[0]
  };
  
  mockProjects.push(newProject);
  
  res.status(201).json({
    success: true,
    data: newProject,
    message: '项目创建成功'
  });
});

// 更新项目
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;
  
  const projectIndex = mockProjects.findIndex(p => p.id === parseInt(id));
  
  if (projectIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '项目不存在'
    });
  }
  
  mockProjects[projectIndex] = {
    ...mockProjects[projectIndex],
    ...updateData,
    updatedAt: new Date().toISOString().split('T')[0]
  };
  
  res.json({
    success: true,
    data: mockProjects[projectIndex],
    message: '项目更新成功'
  });
});

// 删除项目
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const projectIndex = mockProjects.findIndex(p => p.id === parseInt(id));
  
  if (projectIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '项目不存在'
    });
  }
  
  mockProjects.splice(projectIndex, 1);
  
  res.json({
    success: true,
    message: '项目删除成功'
  });
});

// 获取项目统计数据
router.get('/stats/overview', (req: Request, res: Response) => {
  const totalProjects = mockProjects.length;
  const activeProjects = mockProjects.filter(p => p.status === 'active').length;
  const completedProjects = mockProjects.filter(p => p.status === 'completed').length;
  const planningProjects = mockProjects.filter(p => p.status === 'planning').length;
  const pausedProjects = mockProjects.filter(p => p.status === 'paused').length;
  
  const totalBudget = mockProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = mockProjects.reduce((sum, p) => sum + p.spent, 0);
  
  const statusStats = {
    active: activeProjects,
    completed: completedProjects,
    planning: planningProjects,
    paused: pausedProjects
  };
  
  const priorityStats = mockProjects.reduce((acc, project) => {
    acc[project.priority] = (acc[project.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const clientStats = mockProjects.reduce((acc, project) => {
    acc[project.client] = (acc[project.client] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const avgProgress = Math.round(
    mockProjects.reduce((sum, p) => sum + p.progress, 0) / totalProjects
  );
  
  res.json({
    success: true,
    data: {
      totalProjects,
      activeProjects,
      completedProjects,
      planningProjects,
      pausedProjects,
      totalBudget,
      totalSpent,
      budgetUtilization: Math.round((totalSpent / totalBudget) * 100),
      avgProgress,
      statusStats,
      priorityStats,
      clientStats
    }
  });
});

// 获取筛选选项
router.get('/filters/options', (req: Request, res: Response) => {
  const statuses = [...new Set(mockProjects.map(p => p.status))];
  const priorities = [...new Set(mockProjects.map(p => p.priority))];
  const managers = [...new Set(mockProjects.map(p => p.manager))];
  const clients = [...new Set(mockProjects.map(p => p.client))];
  const platforms = [...new Set(mockProjects.flatMap(p => p.platforms))];
  
  res.json({
    success: true,
    data: {
      statuses,
      priorities,
      managers,
      clients,
      platforms
    }
  });
});

export default router;