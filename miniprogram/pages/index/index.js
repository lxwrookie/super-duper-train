Page({
  data: {
    categories: [
      { id: 1, name: '菜' },
      { id: 2, name: '汤' },
      { id: 3, name: '饮料' },
      { id: 4, name: '主食' }
    ],
    categoryItems: [
      { id: 1, foods: [
        { id: 1, name: '宫保鸡丁', price: 25, image: '/images/food1.jpg' },
        { id: 2, name: '鱼香肉丝', price: 20, image: '/images/food2.jpg' }
      ]},
      { id: 2, foods: [
        { id: 3, name: '番茄汤', price: 10, image: '/images/food3.jpg' },
        { id: 4, name: '鸡汤', price: 15, image: '/images/food4.jpg' }
      ]},
      { id: 3, foods: [
        { id: 5, name: '可乐', price: 5, image: '/images/food5.jpg' },
        { id: 6, name: '果汁', price: 8, image: '/images/food6.jpg' }
      ]},
      { id: 4, foods: [
        { id: 7, name: '炒饭', price: 12, image: '/images/food7.jpg' },
        { id: 8, name: '面条', price: 10, image: '/images/food8.jpg' }
      ]}
    ],
    currentCategory: 0,
    currentFoods: [],
    cart: [],
    totalPrice: 0,
    showCartModal: false,
    // NEW: 更新为勾选列表相关数据
    selectedCategories: [], // 选中的种类名称
    randomFoods: [] ,// 随机选择的多个菜品
  },

  onLoad: function () {
    this.setData({
      currentFoods: this.data.categoryItems[0].foods,
      selectedCategories: []
    });
  },

  switchCategory: function (e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ currentCategory: index });
    if (index < this.data.categories.length) {
      this.setData({ currentFoods: this.data.categoryItems[index].foods, randomFoods: [] });
    } else {
      this.setData({ currentFoods: [], randomFoods: [] });
    }
  },

  updateSelectedCategories: function (e) {
    // NEW: 修正勾选事件，支持动态更新
    const { value } = e.detail;
    this.setData({ selectedCategories: value });
  },

  // randomSelect: function () {
  //   // NEW: 从每个勾选种类中随机生成一道菜品
  //   const { selectedCategories, categoryItems, categories } = this.data;
  //   if (selectedCategories.length === 0) {
  //     wx.showToast({ title: '请先选择种类', icon: 'none' });
  //     return;
  //   }
  //   const randomFoods = [];
  //   selectedCategories.forEach(category => {
  //     const categoryIndex = categories.findIndex(cat => cat.name === category);
  //     if (categoryIndex !== -1) {
  //       const foods = categoryItems[categoryIndex].foods;
  //       const randomFood = foods[Math.floor(Math.random() * foods.length)];
  //       randomFoods.push({ ...randomFood, category });
  //     }
  //   });
  //   this.setData({ randomFoods });
  // },
  
  randomSelect: function () {
    // NEW: 触发转盘动画并生成随机结果
    const { selectedCategories } = this.data;
    if (selectedCategories.length === 0) {
      wx.showToast({ title: '请先选择种类', icon: 'none' });
      return;
    }
    this.startSpinnerAnimation();
  },

  startSpinnerAnimation: function () {
      const randomFoods = [];
      this.data.selectedCategories.forEach(category => {
        const categoryIndex = this.data.categories.findIndex(cat => cat.name === category);
        if (categoryIndex !== -1) {
          const foods = this.data.categoryItems[categoryIndex].foods;
          const randomFood = foods[Math.floor(Math.random() * foods.length)];
          randomFoods.push({ ...randomFood, category });
        }
      });
      this.setData({ randomFoods });
  },
  addToCart: function (e) {
    const id = e.currentTarget.dataset.id;
    let item = this.data.currentFoods.find(food => food.id === id);
    if (!item) {
      item = this.data.randomFoods.find(food => food.id === id);
    }
    if (item) {
      const cart = this.data.cart;
      const cartItem = cart.find(cartItem => cartItem.id === id);

      if (cartItem) {
        cartItem.quantity += 1;
      } else {
        cart.push({ ...item, quantity: 1 });
      }

      const totalPrice = cart.reduce((sum, cartItem) => sum + cartItem.price * cartItem.quantity, 0);
      this.setData({ cart, totalPrice });
    }
  },

  submitOrder: function () {
    const order = {
      id: Date.now(),
      items: this.data.cart,
      totalPrice: this.data.totalPrice,
      time: new Date().toLocaleString()
    };

    let orders = wx.getStorageSync('orders') || [];
    orders.push(order);
    wx.setStorageSync('orders', orders);

    wx.showToast({
      title: '订单提交成功',
      icon: 'success',
      duration: 2000
    });

    this.setData({ cart: [], totalPrice: 0, showCartModal: false });
  },

  showCartDetail: function () {
    this.setData({ showCartModal: true });
  },

  hideCartDetail: function () {
    this.setData({ showCartModal: false });
  },

  removeFromCart: function (e) {
    const id = e.currentTarget.dataset.id;
    const cart = this.data.cart;
    const cartItemIndex = cart.findIndex(item => item.id === id);

    if (cartItemIndex !== -1) {
      if (cart[cartItemIndex].quantity > 1) {
        cart[cartItemIndex].quantity -= 1;
      } else {
        cart.splice(cartItemIndex, 1);
      }
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      this.setData({ cart, totalPrice });
      if (cart.length === 0) {
        this.setData({ showCartModal: false });
      }
    }
  }
});