Page({
  data: {
    userInfo: null,
    sysLevelMap: {
      0: '普通员工',
      1: '主管理员',
      2: '子管理员',
      100: '老板'
    }
  },
  onLoad() {
    // 从本地存储获取用户信息
    const userInfo = dd.getStorageSync({ key: 'userInfo' });
    if (userInfo) {
      this.setData({
        userInfo: userInfo.data
      });
    } else {
      dd.showToast({
        type: 'fail',
        content: '未获取到用户信息',
        duration: 2000
      });
      // 如果没有用户信息，返回上一页
      dd.navigateBack();
    }
  }
}); 