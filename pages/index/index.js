Page({
  onLoad(query) {
    // 页面加载
    console.info(`Page onLoad with query: ${JSON.stringify(query)}`);
    // 尝试从本地存储获取用户信息
    const userInfo = dd.getStorageSync({ key: 'userInfo' });
    if (userInfo) {
      this.setData({ userInfo: userInfo.data });
    }
  },
  onReady() {
    // 页面加载完成
  },
  onShow() {
    // 页面显示
  },
  onHide() {
    // 页面隐藏
  },
  onUnload() {
    // 页面被关闭
  },
  onTitleClick() {
    // 标题被点击
  },
  onPullDownRefresh() {
    // 页面被下拉
  },
  onReachBottom() {
    // 页面被拉到底部
  },
  onShareAppMessage() {
    // 返回自定义分享信息
    return {
      title: 'My App',
      desc: 'My App description',
      path: 'pages/index/index',
    };
  },
  data: {
    userInfo: null,
    loading: false
  },
  handleButtonTap() {
    // 调用钉钉免登方法
    dd.getAuthCode({
      success: (res) => {
        // 调用服务端API获取用户信息
        const { authCode } = res;
        this.getUserInfo(authCode);
      },
      fail: (err) => {
        dd.showToast({
          type: 'fail',
          content: '获取失败，请重试',
          duration: 2000
        });
        console.error('获取失败：', err);
      },
      complete: () => {
        // 完成回调
      }
    });
  },
  getUserInfo(code) {
    this.setData({ loading: true });
    dd.showLoading({
      content: '获取用户信息中...'
    });
    // url: `http://127.0.0.1:8080/api/getUserInfo?code=${code}&corpId=${dd.corpId}`,
    dd.httpRequest({
      url: `http://218.244.159.112:8080/api/getUserInfo?code=${code}&corpId=${dd.corpId}`,
      method: 'GET',
      success: (res) => {
        dd.hideLoading();
        this.setData({ loading: false });
        
        if (res.data && res.data.errcode === 0) {
          const userInfo = res.data.result;
          // 存储用户信息到页面数据中
          this.setData({
            userInfo: userInfo
          });
          
          // 存储到本地
          dd.setStorageSync({
            key: 'userInfo',
            data: userInfo
          });
          
          // 跳转到用户信息页面
          dd.navigateTo({
            url: '/pages/user/index'
          });
          
          console.log('用户信息：', userInfo);
          console.log('corpId', dd.corpId);
        } else {
          dd.showToast({
            type: 'fail',
            content: res.data.errmsg || '获取信息失败',
            duration: 2000
          });
        }
      },
      fail: (err) => {
        this.setData({ loading: false });
        dd.hideLoading();
        console.error('请求失败详情：', {
          error: err,
          url: `http://218.244.159.112:8080/api/getUserInfo?code=${code}&corpId=${dd.corpId}`,
          timestamp: new Date().toISOString()
        });
        dd.showToast({
          type: 'fail',
          content: `网络请求失败: ${err.error || '未知错误'}`,
          duration: 2000
        });
      }
    });
  }
});