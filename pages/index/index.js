const { searchFood, calculateNutrition, getCategories, getHotFoods } = require('../../utils/food-data');

Page({
  data: {
    // 搜索相关
    keyword: '',
    searchResults: [],
    showSearchPanel: false,

    // 分类筛选
    categories: [],
    activeCategory: '全部',

    // 添加食物
    selectedFood: null,
    inputGrams: 100,

    // 预览营养（WXML不支持.toFixed，需在JS中计算）
    previewCarb: '0.0',
    previewFat: '0.0',
    previewProtein: '0.0',
    previewCalories: '0',

    // 已添加食物列表
    foodList: [],

    // 汇总营养
    totalCarb: 0,
    totalFat: 0,
    totalProtein: 0,
    totalCalories: 0,

    // 热门推荐
    hotFoods: [],

    // 面板显示
    showAddPanel: false,
  },

  onLoad() {
    this.setData({
      categories: getCategories(),
      hotFoods: getHotFoods(),
    });
  },

  // ========== 搜索 ==========
  onSearchInput(e) {
    const keyword = e.detail.value;
    this.setData({ keyword });
    if (keyword.trim()) {
      const results = searchFood(keyword, this.data.activeCategory);
      this.setData({ searchResults: results, showSearchPanel: true });
    } else {
      this.setData({ searchResults: [], showSearchPanel: false });
    }
  },

  onSearchClear() {
    this.setData({ keyword: '', searchResults: [], showSearchPanel: false });
  },

  onSearchFocus() {
    if (this.data.keyword.trim()) {
      const results = searchFood(this.data.keyword, this.data.activeCategory);
      this.setData({ searchResults: results, showSearchPanel: true });
    }
  },

  onSearchBlur() {
    // 延迟关闭，允许点击搜索结果
    setTimeout(() => {
      this.setData({ showSearchPanel: false });
    }, 200);
  },

  // ========== 分类筛选 ==========
  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ activeCategory: category });
    if (this.data.keyword.trim()) {
      const results = searchFood(this.data.keyword, category);
      this.setData({ searchResults: results });
    }
  },

  // ========== 选择食物 ==========
  onFoodSelect(e) {
    const name = e.currentTarget.dataset.name;
    const food = searchFood(name, '全部')[0];
    if (food) {
      this.setData({
        selectedFood: food,
        inputGrams: 100,
        showAddPanel: true,
        showSearchPanel: false,
      });
      this.calcPreview();
    }
  },

  // 热门食物快捷添加
  onHotFoodTap(e) {
    const name = e.currentTarget.dataset.name;
    const food = searchFood(name, '全部')[0];
    if (food) {
      this.setData({
        selectedFood: food,
        inputGrams: 100,
        showAddPanel: true,
      });
      this.calcPreview();
    }
  },

  // ========== 输入克数 ==========
  onGramsInput(e) {
    this.setData({ inputGrams: e.detail.value });
    this.calcPreview();
  },

  onGramsStep(e) {
    const step = parseInt(e.currentTarget.dataset.step);
    let grams = parseInt(this.data.inputGrams) || 0;
    grams = Math.max(1, grams + step);
    this.setData({ inputGrams: grams });
    this.calcPreview();
  },

  // 快捷克数
  onQuickGrams(e) {
    this.setData({ inputGrams: e.currentTarget.dataset.grams });
    this.calcPreview();
  },

  // ========== 确认添加 ==========
  onConfirmAdd() {
    const { selectedFood, inputGrams } = this.data;
    if (!selectedFood) return;

    const grams = parseInt(inputGrams) || 0;
    if (grams <= 0) {
      wx.showToast({ title: '请输入克数', icon: 'none' });
      return;
    }

    const nutrition = calculateNutrition(selectedFood.name, grams);
    if (!nutrition) return;

    const foodList = [...this.data.foodList, { ...nutrition, id: Date.now() }];
    this.setData({
      foodList,
      showAddPanel: false,
      selectedFood: null,
      keyword: '',
      searchResults: [],
    });
    this.calcTotal();
    wx.showToast({ title: '已添加', icon: 'success', duration: 800 });
  },

  // 关闭添加面板
  onCloseAddPanel() {
    this.setData({ showAddPanel: false, selectedFood: null });
  },

  // ========== 删除食物 ==========
  onFoodDelete(e) {
    const id = e.currentTarget.dataset.id;
    const foodList = this.data.foodList.filter(item => item.id !== id);
    this.setData({ foodList });
    this.calcTotal();
  },

  // 清空所有
  onClearAll() {
    if (this.data.foodList.length === 0) return;
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有食物记录吗？',
      confirmColor: '#4CAF50',
      success: (res) => {
        if (res.confirm) {
          this.setData({ foodList: [] });
          this.calcTotal();
        }
      }
    });
  },

  // ========== 计算预览值 ==========
  calcPreview() {
    const { selectedFood, inputGrams } = this.data;
    if (!selectedFood) return;
    const grams = parseFloat(inputGrams) || 0;
    this.setData({
      previewCarb: ((selectedFood.carb * grams / 100)).toFixed(1),
      previewFat: ((selectedFood.fat * grams / 100)).toFixed(1),
      previewProtein: ((selectedFood.protein * grams / 100)).toFixed(1),
      previewCalories: ((selectedFood.calories * grams / 100)).toFixed(0),
    });
  },

  // ========== 计算汇总 ==========
  calcTotal() {
    const { foodList } = this.data;
    let totalCarb = 0, totalFat = 0, totalProtein = 0, totalCalories = 0;
    foodList.forEach(item => {
      totalCarb += item.carb;
      totalFat += item.fat;
      totalProtein += item.protein;
      totalCalories += parseInt(item.calories);
    });
    this.setData({
      totalCarb: totalCarb.toFixed(1),
      totalFat: totalFat.toFixed(1),
      totalProtein: totalProtein.toFixed(1),
      totalCalories: totalCalories,
    });
  },

  // ========== 分享 ==========
  onShareAppMessage() {
    return {
      title: '营养计算器 - 轻松计算每餐营养',
      path: '/pages/index/index'
    };
  }
});
