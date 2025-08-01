Page({
  data: {
    orders: []
  },

  onLoad: function () {
    const orders = wx.getStorageSync('orders') || [];
    this.setData({ orders });
  }
});