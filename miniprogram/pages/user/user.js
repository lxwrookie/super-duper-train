Page({
  logout() {
    wx.showModal({
      title: '退出确认',
      content: '确定退出登录吗？',
      success(res) {
        if (res.confirm) {
          wx.reLaunch({
            url: '/pages/index/index'
          });
        }
      }
    });
  }
});