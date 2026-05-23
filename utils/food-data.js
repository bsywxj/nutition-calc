/**
 * 食物营养数据库（每100g含量）
 * 数据来源：中国食物成分表（标准版）
 * 单位：克(g)
 */
const foodDatabase = [
  // ========== 主食类 ==========
  { name: '白米饭', category: '主食', carb: 25.9, fat: 0.3, protein: 2.6, calories: 116 },
  { name: '馒头', category: '主食', carb: 47.0, fat: 1.1, protein: 7.0, calories: 221 },
  { name: '面条(煮)', category: '主食', carb: 24.3, fat: 0.4, protein: 2.7, calories: 110 },
  { name: '面条(干)', category: '主食', carb: 73.0, fat: 1.5, protein: 11.0, calories: 350 },
  { name: '包子', category: '主食', carb: 25.0, fat: 3.5, protein: 6.5, calories: 158 },
  { name: '饺子', category: '主食', carb: 22.0, fat: 5.0, protein: 7.5, calories: 164 },
  { name: '油条', category: '主食', carb: 51.0, fat: 17.6, protein: 6.9, calories: 386 },
  { name: '粥(白粥)', category: '主食', carb: 9.8, fat: 0.1, protein: 1.1, calories: 46 },
  { name: '红薯', category: '主食', carb: 23.1, fat: 0.2, protein: 1.1, calories: 99 },
  { name: '土豆', category: '主食', carb: 16.5, fat: 0.2, protein: 2.0, calories: 76 },
  { name: '玉米', category: '主食', carb: 22.8, fat: 1.2, protein: 4.0, calories: 112 },
  { name: '燕麦片', category: '主食', carb: 66.3, fat: 6.7, protein: 13.5, calories: 377 },
  { name: '全麦面包', category: '主食', carb: 50.0, fat: 3.5, protein: 9.2, calories: 246 },
  { name: '白面包', category: '主食', carb: 50.5, fat: 5.1, protein: 8.3, calories: 283 },
  { name: '杂粮饭', category: '主食', carb: 25.0, fat: 0.8, protein: 3.5, calories: 123 },
  { name: '年糕', category: '主食', carb: 34.7, fat: 0.6, protein: 3.3, calories: 154 },

  // ========== 肉类 ==========
  { name: '鸡胸肉', category: '肉类', carb: 0.6, fat: 1.9, protein: 24.6, calories: 118 },
  { name: '鸡腿肉', category: '肉类', carb: 0, fat: 7.2, protein: 20.2, calories: 146 },
  { name: '鸡翅', category: '肉类', carb: 0.1, fat: 11.5, protein: 17.4, calories: 173 },
  { name: '猪瘦肉', category: '肉类', carb: 0.7, fat: 6.2, protein: 20.3, calories: 143 },
  { name: '猪五花肉', category: '肉类', carb: 0, fat: 37.0, protein: 9.3, calories: 368 },
  { name: '猪里脊肉', category: '肉类', carb: 0.7, fat: 7.9, protein: 21.3, calories: 155 },
  { name: '牛瘦肉', category: '肉类', carb: 0, fat: 2.3, protein: 20.2, calories: 106 },
  { name: '牛腩', category: '肉类', carb: 0, fat: 18.0, protein: 17.1, calories: 233 },
  { name: '牛排', category: '肉类', carb: 0, fat: 10.0, protein: 22.0, calories: 178 },
  { name: '羊瘦肉', category: '肉类', carb: 0, fat: 4.0, protein: 19.0, calories: 113 },
  { name: '鸭肉', category: '肉类', carb: 0.1, fat: 9.5, protein: 16.5, calories: 149 },

  // ========== 海鲜水产 ==========
  { name: '三文鱼', category: '海鲜', carb: 0, fat: 7.8, protein: 19.8, calories: 149 },
  { name: '虾仁', category: '海鲜', carb: 0, fat: 0.6, protein: 20.3, calories: 87 },
  { name: '鲈鱼', category: '海鲜', carb: 0, fat: 3.4, protein: 18.6, calories: 105 },
  { name: '带鱼', category: '海鲜', carb: 0.1, fat: 4.9, protein: 17.7, calories: 115 },
  { name: '草鱼', category: '海鲜', carb: 0, fat: 3.6, protein: 16.1, calories: 97 },
  { name: '鲫鱼', category: '海鲜', carb: 0, fat: 2.7, protein: 17.1, calories: 91 },
  { name: '鳕鱼', category: '海鲜', carb: 0, fat: 0.6, protein: 17.6, calories: 77 },
  { name: '生蚝', category: '海鲜', carb: 4.2, fat: 1.0, protein: 7.5, calories: 56 },
  { name: '蛤蜊', category: '海鲜', carb: 0.8, fat: 0.6, protein: 7.5, calories: 39 },
  { name: '螃蟹', category: '海鲜', carb: 0.8, fat: 2.3, protein: 13.8, calories: 80 },
  { name: '鱿鱼', category: '海鲜', carb: 0, fat: 0.8, protein: 17.0, calories: 75 },

  // ========== 蛋奶类 ==========
  { name: '鸡蛋(全蛋)', category: '蛋奶', carb: 1.5, fat: 9.0, protein: 12.7, calories: 138 },
  { name: '鸡蛋清', category: '蛋奶', carb: 1.5, fat: 0.1, protein: 11.6, calories: 54 },
  { name: '鸡蛋黄', category: '蛋奶', carb: 0.7, fat: 28.2, protein: 14.3, calories: 310 },
  { name: '牛奶', category: '蛋奶', carb: 3.4, fat: 3.2, protein: 3.0, calories: 54 },
  { name: '脱脂牛奶', category: '蛋奶', carb: 5.0, fat: 0.3, protein: 3.4, calories: 35 },
  { name: '酸奶(原味)', category: '蛋奶', carb: 7.0, fat: 2.7, protein: 3.1, calories: 65 },
  { name: '酸奶(脱脂)', category: '蛋奶', carb: 7.5, fat: 0.4, protein: 4.0, calories: 47 },
  { name: '奶酪', category: '蛋奶', carb: 3.5, fat: 23.5, protein: 25.7, calories: 328 },

  // ========== 豆制品 ==========
  { name: '豆腐', category: '豆制品', carb: 2.8, fat: 3.7, protein: 6.6, calories: 69 },
  { name: '豆腐干', category: '豆制品', carb: 10.7, fat: 7.2, protein: 15.8, calories: 140 },
  { name: '豆腐皮', category: '豆制品', carb: 15.0, fat: 17.4, protein: 30.5, calories: 336 },
  { name: '豆浆', category: '豆制品', carb: 1.1, fat: 0.7, protein: 1.8, calories: 15 },
  { name: '黄豆', category: '豆制品', carb: 34.2, fat: 16.0, protein: 35.0, calories: 359 },
  { name: '绿豆', category: '豆制品', carb: 62.0, fat: 0.8, protein: 21.6, calories: 316 },
  { name: '毛豆', category: '豆制品', carb: 6.5, fat: 5.0, protein: 13.1, calories: 123 },

  // ========== 蔬菜类 ==========
  { name: '西兰花', category: '蔬菜', carb: 4.3, fat: 0.2, protein: 3.2, calories: 33 },
  { name: '菠菜', category: '蔬菜', carb: 3.6, fat: 0.3, protein: 2.6, calories: 28 },
  { name: '西红柿', category: '蔬菜', carb: 3.5, fat: 0.2, protein: 0.9, calories: 19 },
  { name: '黄瓜', category: '蔬菜', carb: 2.9, fat: 0.2, protein: 0.8, calories: 15 },
  { name: '胡萝卜', category: '蔬菜', carb: 8.1, fat: 0.2, protein: 1.0, calories: 37 },
  { name: '生菜', category: '蔬菜', carb: 2.0, fat: 0.3, protein: 1.3, calories: 13 },
  { name: '白菜', category: '蔬菜', carb: 2.8, fat: 0.1, protein: 1.5, calories: 18 },
  { name: '茄子', category: '蔬菜', carb: 4.9, fat: 0.2, protein: 1.1, calories: 21 },
  { name: '青椒', category: '蔬菜', carb: 5.4, fat: 0.2, protein: 1.0, calories: 23 },
  { name: '洋葱', category: '蔬菜', carb: 9.0, fat: 0.2, protein: 1.1, calories: 39 },
  { name: '芹菜', category: '蔬菜', carb: 3.9, fat: 0.1, protein: 0.8, calories: 14 },
  { name: '豆角', category: '蔬菜', carb: 7.4, fat: 0.2, protein: 2.5, calories: 34 },
  { name: '南瓜', category: '蔬菜', carb: 5.3, fat: 0.1, protein: 0.7, calories: 22 },
  { name: '蘑菇', category: '蔬菜', carb: 2.4, fat: 0.1, protein: 2.7, calories: 20 },
  { name: '香菇', category: '蔬菜', carb: 6.0, fat: 0.3, protein: 2.2, calories: 26 },

  // ========== 水果类 ==========
  { name: '苹果', category: '水果', carb: 13.5, fat: 0.1, protein: 0.2, calories: 53 },
  { name: '香蕉', category: '水果', carb: 22.0, fat: 0.2, protein: 1.4, calories: 93 },
  { name: '橙子', category: '水果', carb: 11.1, fat: 0.2, protein: 0.8, calories: 48 },
  { name: '葡萄', category: '水果', carb: 10.3, fat: 0.2, protein: 0.5, calories: 44 },
  { name: '西瓜', category: '水果', carb: 5.8, fat: 0.1, protein: 0.5, calories: 25 },
  { name: '草莓', category: '水果', carb: 7.1, fat: 0.2, protein: 1.0, calories: 30 },
  { name: '桃子', category: '水果', carb: 10.9, fat: 0.1, protein: 0.9, calories: 48 },
  { name: '梨', category: '水果', carb: 13.3, fat: 0.1, protein: 0.4, calories: 44 },
  { name: '猕猴桃', category: '水果', carb: 14.5, fat: 0.6, protein: 0.8, calories: 56 },
  { name: '芒果', category: '水果', carb: 15.0, fat: 0.2, protein: 0.6, calories: 60 },
  { name: '柚子', category: '水果', carb: 9.5, fat: 0.2, protein: 0.8, calories: 42 },
  { name: '蓝莓', category: '水果', carb: 14.5, fat: 0.3, protein: 0.7, calories: 57 },
  { name: '樱桃', category: '水果', carb: 10.2, fat: 0.2, protein: 1.1, calories: 46 },

  // ========== 坚果类 ==========
  { name: '核桃', category: '坚果', carb: 9.6, fat: 58.8, protein: 14.9, calories: 627 },
  { name: '杏仁', category: '坚果', carb: 9.6, fat: 45.4, protein: 22.0, calories: 529 },
  { name: '花生', category: '坚果', carb: 13.3, fat: 44.4, protein: 24.8, calories: 563 },
  { name: '腰果', category: '坚果', carb: 30.2, fat: 36.7, protein: 17.3, calories: 552 },
  { name: '瓜子', category: '坚果', carb: 16.7, fat: 53.4, protein: 23.9, calories: 606 },
  { name: '芝麻', category: '坚果', carb: 21.6, fat: 46.1, protein: 19.1, calories: 559 },

  // ========== 健身常见 ==========
  { name: '鸡蛋白(干)', category: '健身', carb: 5.0, fat: 0.5, protein: 82.0, calories: 350 },
  { name: '乳清蛋白粉', category: '健身', carb: 3.5, fat: 1.5, protein: 80.0, calories: 380 },
  { name: '全麦意大利面(干)', category: '健身', carb: 71.0, fat: 1.5, protein: 13.0, calories: 350 },
  { name: '红薯粉', category: '健身', carb: 78.0, fat: 0.5, protein: 2.0, calories: 337 },
  { name: '牛油果', category: '健身', carb: 5.3, fat: 15.3, protein: 2.0, calories: 161 },

  // ========== 饮品与调味 ==========
  { name: '可乐', category: '饮品', carb: 10.6, fat: 0, protein: 0, calories: 43 },
  { name: '橙汁', category: '饮品', carb: 11.0, fat: 0.2, protein: 0.7, calories: 45 },
  { name: '美式咖啡', category: '饮品', carb: 0, fat: 0, protein: 0.1, calories: 2 },
  { name: '拿铁(全脂)', category: '饮品', carb: 4.5, fat: 2.5, protein: 3.0, calories: 55 },
  { name: '蜂蜜', category: '调味', carb: 82.0, fat: 0, protein: 0.4, calories: 321 },
  { name: '酱油', category: '调味', carb: 10.1, fat: 0, protein: 5.6, calories: 63 },
  { name: '花生酱', category: '调味', carb: 13.5, fat: 50.0, protein: 22.0, calories: 594 },
];

/**
 * 搜索食物（模糊匹配）
 * @param {string} keyword 搜索关键词
 * @param {string} category 分类筛选（可选）
 * @returns {Array} 匹配的食物列表
 */
function searchFood(keyword, category) {
  let results = foodDatabase;
  if (category && category !== '全部') {
    results = results.filter(item => item.category === category);
  }
  if (keyword) {
    const kw = keyword.toLowerCase();
    results = results.filter(item =>
      item.name.toLowerCase().includes(kw) ||
      item.category.toLowerCase().includes(kw)
    );
  }
  return results;
}

/**
 * 根据食物名称和克数计算营养
 * @param {string} name 食物名称
 * @param {number} grams 克数
 * @returns {object|null} 营养数据
 */
function calculateNutrition(name, grams) {
  const food = foodDatabase.find(item => item.name === name);
  if (!food) return null;
  const ratio = grams / 100;
  return {
    name: food.name,
    category: food.category,
    grams: grams,
    carb: +(food.carb * ratio).toFixed(1),
    fat: +(food.fat * ratio).toFixed(1),
    protein: +(food.protein * ratio).toFixed(1),
    calories: +(food.calories * ratio).toFixed(0),
  };
}

/**
 * 获取所有分类
 * @returns {Array} 分类列表
 */
function getCategories() {
  const cats = [...new Set(foodDatabase.map(item => item.category))];
  return ['全部', ...cats];
}

/**
 * 获取热门推荐食物
 * @returns {Array} 热门食物列表
 */
function getHotFoods() {
  const hotNames = ['白米饭', '鸡胸肉', '鸡蛋(全蛋)', '牛奶', '西兰花', '香蕉', '燕麦片', '三文鱼', '红薯', '酸奶(原味)'];
  return foodDatabase.filter(item => hotNames.includes(item.name));
}

module.exports = {
  foodDatabase,
  searchFood,
  calculateNutrition,
  getCategories,
  getHotFoods
};
