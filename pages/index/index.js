// 语录库
const quotes = [
  "今天的你，能量满满！",
  "宇宙在悄悄爱你",
  "保持热爱，奔赴山海",
  "你值得一切美好",
  "今日宜：对自己好一点",
  "心怀期待，一切皆有可能",
  "你是自己人生的作者",
  "此刻即是最好的时刻",
  "允许自己慢下来",
  "每一步都算数",
  "今天会有小惊喜",
  "相信直觉，它很准",
  "你比想象中更强大",
  "好事即将发生",
  "今日宜：勇敢表达",
  "你的笑容价值连城",
  "今天适合开启新篇章",
  "所有的等待都会有意义",
  "你正在被宇宙眷顾",
  "今天会发生美好的事"
];

// 幸运色板
const luckyColors = [
  { name: "星光银", value: "#C0C0C0" },
  { name: "梦幻紫", value: "#9B59B6" },
  { name: "海洋蓝", value: "#3498DB" },
  { name: "森林绿", value: "#27AE60" },
  { name: "珊瑚红", value: "#E74C3C" },
  { name: "柠檬黄", value: "#F1C40F" },
  { name: "樱花粉", value: "#FFB6C1" },
  { name: "夜空黑", value: "#2C3E50" },
  { name: "牛奶白", value: "#ECF0F1" },
  { name: "琥珀橙", value: "#E67E22" }
];

// 运势等级
function getEnergyLevel(energy) {
  if (energy >= 80) return { level: 'excellent', text: '超级棒' };
  if (energy >= 60) return { level: 'good', text: '很不错' };
  if (energy >= 40) return { level: 'normal', text: '一般般' };
  return { level: 'poor', text: '要加油' };
}

// 生成随机结果
function generateResult() {
  const today = new Date().toDateString();
  const seed = today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const energy = Math.floor((seed * 9301 + 49297) % 233280) % 100;
  const colorIndex = Math.floor((seed * 9301 + 49297) % 233280) % luckyColors.length;
  const quoteIndex = Math.floor((seed * 9301 + 49297) % 233280) % quotes.length;
  
  const levelInfo = getEnergyLevel(energy);
  
  return {
    date: today,
    energy: energy,
    level: levelInfo.level,
    levelText: levelInfo.text,
    luckyColor: luckyColors[colorIndex],
    quote: quotes[quoteIndex]
  };
}

Page({
  data: {
    dateStr: '',
    stars: [],
    result: null,
    energyLevel: 'excellent',
    canTest: true
  },

  onLoad() {
    // 设置日期
    const date = new Date();
    const dateStr = `${date.getMonth() + 1}月${date.getDate()}日 ${['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()]}`;
    this.setData({ dateStr });

    // 生成星星背景
    this.generateStars();

    // 检查本地存储的今日运势
    this.checkTodayResult();
  },

  onShow() {
    // 每次显示页面检查是否需要刷新
    this.checkTodayResult();
  },

  generateStars() {
    const stars = [];
    for (let i = 0; i < 50; i++) {
      stars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.3,
        delay: Math.random() * 3
      });
    }
    this.setData({ stars });
  },

  checkTodayResult() {
    const today = new Date().toDateString();
    const stored = wx.getStorageSync('energyBallResult');
    
    if (stored && stored.date === today) {
      this.setData({
        result: stored,
        energyLevel: stored.level,
        canTest: false
      });
    }
  },

  shakeEnergy() {
    if (this.data.result) {
      wx.showToast({
        title: '今日已测试',
        icon: 'none'
      });
      return;
    }

    // 显示加载中
    wx.showLoading({
      title: '能量聚集中...',
      mask: true
    });

    // 模拟计算时间
    setTimeout(() => {
      wx.hideLoading();
      
      const result = generateResult();
      
      this.setData({
        result: result,
        energyLevel: result.level
      });

      // 保存到本地存储
      wx.setStorageSync('energyBallResult', result);
    }, 1500);
  },

  resetTest() {
    wx.showToast({
      title: '明日再来吧~',
      icon: 'none'
    });
  }
});
