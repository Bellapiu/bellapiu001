<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>哔哩哔哩个人中心 - Vue2</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.jsdelivr.net/npm/vue@2.7.14/dist/vue.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #f5f5f5;
      color: #212121;
    }
    .header {
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,.08);
      padding: 0 24px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .logo {
      font-size: 20px;
      font-weight: bold;
      color: #00a1d6;
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #e3e5e7;
    }
    .container {
      max-width: 1200px;
      margin: 24px auto;
      display: flex;
      gap: 24px;
      padding: 0 24px;
    }
    .sidebar {
      width: 200px;
      background: #fff;
      border-radius: 8px;
      padding: 16px 0;
      box-shadow: 0 2px 4px rgba(0,0,0,.08);
      position: sticky;
      top: 88px;
      height: fit-content;
    }
    .menu-item {
      padding: 12px 24px;
      cursor: pointer;
      transition: all .2s;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .menu-item:hover {
      background: #f1f2f3;
      color: #00a1d6;
    }
    .menu-item.active {
      background: #e3f2fd;
      color: #00a1d6;
      font-weight: 500;
    }
    .main-content {
      flex: 1;
      background: #fff;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 4px rgba(0,0,0,.08);
    }
    .profile-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      padding: 24px;
      color: #fff;
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .profile-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: rgba(255,255,255,.2);
      border: 3px solid rgba(255,255,255,.3);
    }
    .profile-info h2 {
      font-size: 24px;
      margin-bottom: 8px;
    }
    .profile-stats {
      display: flex;
      gap: 24px;
      margin-top: 12px;
    }
    .stat-item {
      text-align: center;
    }
    .stat-value {
      font-size: 20px;
      font-weight: bold;
    }
    .stat-label {
      font-size: 12px;
      opacity: .8;
    }
    .section {
      margin-bottom: 32px;
    }
    .section-title {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e3e5e7;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
    }
    .card {
      background: #f6f7f8;
      border-radius: 8px;
      padding: 16px;
      cursor: pointer;
      transition: all .2s;
      text-align: center;
    }
    .card:hover {
      background: #e3e5e7;
      transform: translateY(-2px);
    }
    .card-icon {
      font-size: 32px;
      margin-bottom: 8px;
    }
    .card-title {
      font-size: 14px;
      color: #212121;
    }
    .btn-primary {
      background: #00a1d6;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all .2s;
    }
    .btn-primary:hover {
      background: #0080b8;
    }
    .tag {
      display: inline-block;
      background: #e3f2fd;
      color: #1976d2;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      margin: 4px;
    }
  </style>
</head>
<body>
  <div id="app">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="logo">哔哩哔哩</div>
      <div class="user-info">
        <span>{{ userInfo.nickname }}</span>
        <div class="avatar"></div>
      </div>
    </header>

    <div class="container">
      <!-- 侧边栏 -->
      <aside class="sidebar">
        <div 
          v-for="item in menuItems" 
          :key="item.id"
          class="menu-item"
          :class="{ active: activeMenu === item.id }"
          @click="activeMenu = item.id"
        >
          <span>{{ item.icon }}</span>
          <span>{{ item.name }}</span>
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="main-content">
        <!-- 个人资料卡片 -->
        <div class="profile-card">
          <div class="profile-avatar"></div>
          <div class="profile-info">
            <h2>{{ userInfo.nickname }}</h2>
            <p>{{ userInfo.signature }}</p>
            <div class="profile-stats">
              <div class="stat-item">
                <div class="stat-value">{{ userInfo.followers }}</div>
                <div class="stat-label">粉丝</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ userInfo.following }}</div>
                <div class="stat-label">关注</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">Lv.{{ userInfo.level }}</div>
                <div class="stat-label">等级</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 我的服务 -->
        <div class="section">
          <h3 class="section-title">我的服务</h3>
          <div class="grid">
            <div class="card" v-for="service in services" :key="service.id">
              <div class="card-icon">{{ service.icon }}</div>
              <div class="card-title">{{ service.name }}</div>
            </div>
          </div>
        </div>

        <!-- 推荐服务 -->
        <div class="section">
          <h3 class="section-title">推荐服务</h3>
          <div class="grid">
            <div class="card" v-for="rec in recommendations" :key="rec.id">
              <div class="card-icon">{{ rec.icon }}</div>
              <div class="card-title">{{ rec.name }}</div>
            </div>
          </div>
        </div>

        <!-- 年度报告 -->
        <div class="section">
          <h3 class="section-title">年度报告</h3>
          <button class="btn-primary">查看2025年度报告</button>
          <div style="margin-top: 16px;">
            <span class="tag">#2025年度弹幕</span>
            <span class="tag">#年度追番</span>
            <span class="tag">#年度听歌</span>
          </div>
        </div>
      </main>
    </div>
  </div>

  <script>
    // Vue 2 根实例
    new Vue({
      el: '#app',
      data: {
        activeMenu: 'home',
        userInfo: {
          nickname: '啊山山-Bellapiu',
          signature: '正式会员 · Lv.5',
          followers: 549,
          following: 10,
          level: 5
        },
        menuItems: [
          { id: 'home', name: '首页', icon: '🏠' },
          { id: 'dynamic', name: '动态', icon: '📢' },
          { id: 'follow', name: '关注', icon: '👥' },
          { id: 'fans', name: '粉丝', icon: '❤️' },
          { id: 'video', name: '视频', icon: '📹' },
          { id: 'collect', name: '收藏', icon: '⭐' },
          { id: 'history', name: '历史', icon: '📚' },
          { id: 'create', name: '创作中心', icon: '✍️' }
        ],
        services: [
          { id: 1, name: '会员购订单', icon: '🛍️' },
          { id: 2, name: '我的直播', icon: '📺' },
          { id: 3, name: '漫画', icon: '📖' },
          { id: 4, name: '我的课程', icon: '🎓' },
          { id: 5, name: '游戏中心', icon: '🎮' },
          { id: 6, name: '社区中心', icon: '🏘️' }
        ],
        recommendations: [
          { id: 1, name: '个性装扮', icon: '🎨' },
          { id: 2, name: '能量加油站', icon: '⚡' },
          { id: 3, name: '哔哩哔哩公益', icon: '🎁' },
          { id: 4, name: '联系客服', icon: '📞' },
          { id: 5, name: '未成年人守护', icon: '🛡️' },
          { id: 6, name: '设置', icon: '⚙️' }
        ]
      }
    });
  </script>
</body>
</html>