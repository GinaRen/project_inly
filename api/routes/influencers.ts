import express, { Request, Response } from 'express';

const router = express.Router();

// 模拟达人数据
const mockInfluencers = [
  {
    id: 1,
    name: '小红书达人-美妆博主',
    platform: '小红书',
    category: '美妆',
    followers: 150000,
    engagement: 8.5,
    avgViews: 25000,
    price: 5000,
    location: '上海',
    tags: ['美妆', '护肤', '时尚'],
    avatar: '/avatars/influencer1.jpg',
    verified: true,
    rating: 4.8,
    cooperationCount: 25,
    status: 'available',
    lastActive: '2024-08-24'
  },
  {
    id: 2,
    name: '抖音达人-生活方式',
    platform: '抖音',
    category: '生活方式',
    followers: 320000,
    engagement: 12.3,
    avgViews: 80000,
    price: 8000,
    location: '北京',
    tags: ['生活', '美食', '旅行'],
    avatar: '/avatars/influencer2.jpg',
    verified: true,
    rating: 4.9,
    cooperationCount: 42,
    status: 'busy',
    lastActive: '2024-08-23'
  },
  {
    id: 3,
    name: 'B站UP主-科技数码',
    platform: 'B站',
    category: '科技数码',
    followers: 85000,
    engagement: 15.2,
    avgViews: 45000,
    price: 3500,
    location: '深圳',
    tags: ['科技', '数码', '评测'],
    avatar: '/avatars/influencer3.jpg',
    verified: false,
    rating: 4.6,
    cooperationCount: 18,
    status: 'available',
    lastActive: '2024-08-24'
  },
  {
    id: 4,
    name: '微博博主-时尚穿搭',
    platform: '微博',
    category: '时尚',
    followers: 280000,
    engagement: 6.8,
    avgViews: 35000,
    price: 6500,
    location: '广州',
    tags: ['时尚', '穿搭', '潮流'],
    avatar: '/avatars/influencer4.jpg',
    verified: true,
    rating: 4.7,
    cooperationCount: 33,
    status: 'available',
    lastActive: '2024-08-22'
  }
];

// 获取达人列表
router.get('/', (req: Request, res: Response) => {
  const { 
    page = 1, 
    limit = 10, 
    search = '', 
    platform = '', 
    category = '', 
    minFollowers = 0,
    maxFollowers = 10000000,
    minPrice = 0,
    maxPrice = 100000,
    location = '',
    status = '',
    verified = ''
  } = req.query;
  
  let filteredInfluencers = mockInfluencers;
  
  // 搜索过滤
  if (search) {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.name.includes(search as string) || 
      influencer.tags.some(tag => tag.includes(search as string))
    );
  }
  
  // 平台过滤
  if (platform) {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.platform === platform
    );
  }
  
  // 分类过滤
  if (category) {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.category === category
    );
  }
  
  // 粉丝数过滤
  filteredInfluencers = filteredInfluencers.filter(influencer => 
    influencer.followers >= parseInt(minFollowers as string) && 
    influencer.followers <= parseInt(maxFollowers as string)
  );
  
  // 价格过滤
  filteredInfluencers = filteredInfluencers.filter(influencer => 
    influencer.price >= parseInt(minPrice as string) && 
    influencer.price <= parseInt(maxPrice as string)
  );
  
  // 地区过滤
  if (location) {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.location === location
    );
  }
  
  // 状态过滤
  if (status) {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.status === status
    );
  }
  
  // 认证过滤
  if (verified !== '') {
    filteredInfluencers = filteredInfluencers.filter(influencer => 
      influencer.verified === (verified === 'true')
    );
  }
  
  // 分页
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedInfluencers = filteredInfluencers.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: {
      influencers: paginatedInfluencers,
      total: filteredInfluencers.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filteredInfluencers.length / limitNum)
    }
  });
});

// 获取单个达人详情
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const influencer = mockInfluencers.find(i => i.id === parseInt(id));
  
  if (!influencer) {
    return res.status(404).json({
      success: false,
      error: '达人不存在'
    });
  }
  
  // 返回详细信息
  const detailedInfo = {
    ...influencer,
    bio: '专业的内容创作者，擅长与粉丝互动，内容质量高，合作态度好。',
    contactInfo: {
      email: `${influencer.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone: '138****8888',
      wechat: 'influencer_' + influencer.id
    },
    recentWorks: [
      { title: '最新作品1', views: 50000, likes: 2500, date: '2024-08-20' },
      { title: '最新作品2', views: 35000, likes: 1800, date: '2024-08-18' },
      { title: '最新作品3', views: 42000, likes: 2100, date: '2024-08-15' }
    ],
    cooperationHistory: [
      { brand: '品牌A', project: '产品推广', date: '2024-07-15', result: '优秀' },
      { brand: '品牌B', project: '活动宣传', date: '2024-06-20', result: '良好' }
    ]
  };
  
  res.json({
    success: true,
    data: detailedInfo
  });
});

// 创建达人档案
router.post('/', (req: Request, res: Response) => {
  const { 
    name, 
    platform, 
    category, 
    followers, 
    engagement, 
    avgViews, 
    price, 
    location, 
    tags 
  } = req.body;
  
  if (!name || !platform || !category || !followers || !price) {
    return res.status(400).json({
      success: false,
      error: '缺少必要字段'
    });
  }
  
  const newInfluencer = {
    id: mockInfluencers.length + 1,
    name,
    platform,
    category,
    followers: parseInt(followers),
    engagement: parseFloat(engagement) || 0,
    avgViews: parseInt(avgViews) || 0,
    price: parseInt(price),
    location: location || '',
    tags: tags || [],
    avatar: '/avatars/default.jpg',
    verified: false,
    rating: 0,
    cooperationCount: 0,
    status: 'available',
    lastActive: new Date().toISOString().split('T')[0]
  };
  
  mockInfluencers.push(newInfluencer);
  
  res.status(201).json({
    success: true,
    data: newInfluencer,
    message: '达人档案创建成功'
  });
});

// 更新达人信息
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;
  
  const influencerIndex = mockInfluencers.findIndex(i => i.id === parseInt(id));
  
  if (influencerIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '达人不存在'
    });
  }
  
  mockInfluencers[influencerIndex] = {
    ...mockInfluencers[influencerIndex],
    ...updateData
  };
  
  res.json({
    success: true,
    data: mockInfluencers[influencerIndex],
    message: '达人信息更新成功'
  });
});

// 删除达人档案
router.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const influencerIndex = mockInfluencers.findIndex(i => i.id === parseInt(id));
  
  if (influencerIndex === -1) {
    return res.status(404).json({
      success: false,
      error: '达人不存在'
    });
  }
  
  mockInfluencers.splice(influencerIndex, 1);
  
  res.json({
    success: true,
    message: '达人档案删除成功'
  });
});

// 获取达人统计数据
router.get('/stats/overview', (req: Request, res: Response) => {
  const totalInfluencers = mockInfluencers.length;
  const availableInfluencers = mockInfluencers.filter(i => i.status === 'available').length;
  const busyInfluencers = mockInfluencers.filter(i => i.status === 'busy').length;
  const verifiedInfluencers = mockInfluencers.filter(i => i.verified).length;
  
  const platformStats = mockInfluencers.reduce((acc, influencer) => {
    acc[influencer.platform] = (acc[influencer.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const categoryStats = mockInfluencers.reduce((acc, influencer) => {
    acc[influencer.category] = (acc[influencer.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const avgFollowers = Math.round(
    mockInfluencers.reduce((sum, i) => sum + i.followers, 0) / totalInfluencers
  );
  
  const avgEngagement = parseFloat(
    (mockInfluencers.reduce((sum, i) => sum + i.engagement, 0) / totalInfluencers).toFixed(1)
  );
  
  res.json({
    success: true,
    data: {
      totalInfluencers,
      availableInfluencers,
      busyInfluencers,
      verifiedInfluencers,
      platformStats,
      categoryStats,
      avgFollowers,
      avgEngagement
    }
  });
});

// 获取筛选选项
router.get('/filters/options', (req: Request, res: Response) => {
  const platforms = [...new Set(mockInfluencers.map(i => i.platform))];
  const categories = [...new Set(mockInfluencers.map(i => i.category))];
  const locations = [...new Set(mockInfluencers.map(i => i.location))];
  const tags = [...new Set(mockInfluencers.flatMap(i => i.tags))];
  
  res.json({
    success: true,
    data: {
      platforms,
      categories,
      locations,
      tags
    }
  });
});

export default router;