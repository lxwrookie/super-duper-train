Page({
  data: {
    menu: [
      { id: 1, name: '宫保鸡丁', price: 25, image: '/images/food1.jpg' },
      { id: 2, name: '鱼香肉丝', price: 20, image: '/images/food2.jpg' },
      { id: 3, name: '麻婆豆腐', price: 15, image: '/images/food3.jpg' }
    ],
    cart: [],
    totalPrice: 0
  },

  onLoad: function () {
    // 模拟加载菜单数据
  },

  addToCart: function (e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.menu.find(item => item.id === id);
    const cart = this.data.cart;
    const cartItem = cart.find(cartItem => cartItem.id === id);

    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    const totalPrice = cart.reduce((sum, cartItem) => sum + cartItem.price * cartItem.quantity, 0);

    this.setData({ cart, totalPrice });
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

    this.setData({ cart: [], totalPrice: 0 });
    wx.navigateTo({ url: '/pages/order/order' });
  }
});