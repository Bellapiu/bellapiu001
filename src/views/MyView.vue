<template>
  <div class="home">
    <!-- 主内容区（已移除顶部导航和横向菜单） -->
    <div class="container">
      <main class="main-content">
        <!-- 个人资料卡片 -->
        <div class="profile-card">
          <div class="profile-avatar">
            <img src="../assets/img/芙莉莲.png" alt="头像" />
          </div>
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
              <div class="card-icon" v-html="service.icon"></div>
              <div class="card-title">{{ service.name }}</div>
            </div>
          </div>
        </div>

        <!-- 推荐服务 -->
        <div class="section">
          <h3 class="section-title">推荐服务</h3>
          <div class="grid">
            <div class="card" v-for="rec in recommendations" :key="rec.id">
              <div class="card-icon" v-html="rec.icon"></div>
              <div class="card-title">{{ rec.name }}</div>
            </div>
          </div>
        </div>
      </main>
    </div>


    <div class="bottom_style">
            <div class="bottom_button_style" @click="goIndex()">
                <div>
                    <svg t="1760512242240" class="icon" viewBox="0 0 1140 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1569" width="20" height="21">
                        <path d="M1067.290531 388.421818a54.365091 54.365091 0 0 1-27.182546-6.772363L580.587985 115.246545a44.381091 44.381091 0 0 0-43.915636 0L77.082531 381.300364a53.480727 53.480727 0 0 1-70.283636-14.941091c-14.103273-21.341091-5.352727-49.198545 17.826909-62.673455L531.575622 10.333091a54.970182 54.970182 0 0 1 54.365091 0l507.112727 293.492364c22.946909 13.591273 31.650909 40.773818 17.780364 62.184727a51.572364 51.572364 0 0 1-43.543273 22.434909z" fill="#FB7299" p-id="1570"></path>
                        <path d="M843.104349 1020.858182H274.225804a129.117091 129.117091 0 0 1-129.117091-129.117091V438.132364a47.569455 47.569455 0 1 1 95.138909 0v453.329454a33.978182 33.978182 0 0 0 33.978182 33.978182h568.878545a33.978182 33.978182 0 0 0 33.978182-33.978182v-453.352727a47.592727 47.592727 0 0 1 95.138909 0v453.352727a129.117091 129.117091 0 0 1-129.117091 129.396364z" fill="#FB7299" p-id="1571"></path>
                        <path d="M558.618531 825.483636c-79.220364 0-141.265455-51.106909-141.265455-116.200727a40.820364 40.820364 0 0 1 69.585455-28.858182 40.773818 40.773818 0 0 1 11.962182 28.858182c0 16.290909 25.553455 34.676364 59.717818 34.676364 34.210909 0 59.810909-18.385455 59.810909-34.676364a40.773818 40.773818 0 1 1 81.547636 0c0 65.233455-62.045091 116.200727-141.358545 116.200727z" fill="#FB7299" p-id="1572"></path>
                    </svg>
                </div>
                <div class="dbwz">首页</div>
            </div>
            
            <div class="bottom_button_style">
                <div>
                    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg" class="right-entry-icon">
                        <g clip-path="url(#clip0)">
                            <path d="M10 10.743C7.69883 10.743 5.83333 8.87747 5.83333 6.5763C5.83333 4.27512 7.69883 2.40964 10 2.40964V10.743Z" stroke="#FB7299" stroke-width="1.6" stroke-linejoin="round"></path>
                            <path d="M10 10.743C10 13.0441 8.1345 14.9096 5.83333 14.9096C3.53217 14.9096 1.66667 13.0441 1.66667 10.743H10Z" stroke="#FB7299" stroke-width="1.6" stroke-linejoin="round"></path>
                            <path d="M10 10.743C10 8.44182 11.8655 6.57632 14.1667 6.57632C16.4679 6.57632 18.3333 8.44182 18.3333 10.743H10Z" stroke="#FB7299" stroke-width="1.6" stroke-linejoin="round"></path>
                            <path d="M9.99999 10.743C12.3012 10.743 14.1667 12.6085 14.1667 14.9096C14.1667 17.2108 12.3012 19.0763 9.99999 19.0763V10.743Z" stroke="#FB7299" stroke-width="1.6" stroke-linejoin="round"></path>
                        </g>
                    </svg>
                </div>
                <div class="dbwz">关注</div>
            </div>
            
            <div class="bottom_button_style" @click="TanChu()">
                <div>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="9" fill="#FB7299"/>
                        <path d="M16 11C15.4477 11 15 11.4477 15 12V15H12C11.4477 15 11 15.4477 11 16C11 16.5523 11.4477 17 12 17H15V20C15 20.5523 15.4477 21 16 21C16.5523 21 17 20.5523 17 20V17H20C20.5523 17 21 16.5523 21 16C21 15.4477 20.5523 15 20 15H17V12C17 11.4477 16.5523 11 16 11Z" fill="white"/>
                    </svg>
                </div>
            </div>
            
            <div class="bottom_button_style" @click="goVip()">
                <div>
                    <svg t="1760513215942" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7902" width="20" height="20">
                        <path d="M295.424 183.854545C315.438545 85.643636 399.36 11.636364 500.363636 11.636364c101.003636 0 184.925091 74.007273 204.939637 172.218181h73.262545a49.896727 49.896727 0 0 1 1.256727 0c78.894545 0 144.896 59.857455 151.877819 137.681455l47.336727 479.185455c9.169455 102.353455-66.932364 192.558545-169.751273 201.588363-5.492364 0.465455-11.031273 0.744727-16.523636 0.744727H231.237818C128.046545 1003.054545 44.218182 919.924364 44.218182 817.198545c0-5.492364 0.232727-10.984727 0.791273-16.942545L92.253091 322.001455A152.157091 152.157091 0 0 1 244.177455 183.854545h51.246545z m71.959273 0h265.960727c-18.106182-59.578182-71.028364-102.4-132.980364-102.4-61.952 0-114.874182 42.821818-132.980363 102.4zM290.909091 281.6H244.177455c-28.485818 0-52.084364 21.410909-54.597819 49.570909L142.289455 809.425455a86.946909 86.946909 0 0 0-0.325819 7.77309c0 48.546909 39.889455 88.110545 89.274182 88.110546h561.524364c2.653091 0 5.306182-0.139636 7.912727-0.372364 49.198545-4.328727 85.317818-47.150545 81.035636-95.045818L834.373818 330.752a54.411636 54.411636 0 0 0-55.808-49.152H709.818182v20.945455a34.909091 34.909091 0 1 1-69.818182 0v-20.945455h-279.272727v20.945455a34.909091 34.909091 0 0 1-69.818182 0v-20.945455zM512 379.904L560.919273 372.363636v53.899637L721.454545 388.189091V791.272727h-47.383272l-13.172364-351.138909-125.44 60.229818H512V379.904z m55.668364 155.368727h64.325818l-19.176727 83.968H651.636364L598.341818 721.454545v-76.567272H558.545455l9.122909-109.614546zM294.027636 407.598545L477.137455 372.363636l11.589818 256H438.551273V445.346909l-109.707637 24.389818v118.784H279.272727l14.754909-180.922182z m67.956364 127.674182h33.605818L410.530909 651.636364 512 700.229818l-16.802909 67.770182-99.607273-67.770182V768H349.090909l12.893091-232.727273z" fill="#FB7299" p-id="7903"></path>
                    </svg>
                </div>
                <div class="dbwz">会员购</div>
            </div>
            
            <div class="bottom_button_style" @click="goMy()">
                <div>
                    <svg t="1760513337688" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8931" width="20" height="20">
                        <path d="M943.158 927.043c0-0.823 1.347-2.33 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.353s-1.347 2.329-2.994 3.347c-1.647 1.018-2.994 1.177-2.994 0.353zM64.09 912.468c-5.704-6.737-5.704-6.737 1.033-1.033 6.33 5.36 8.099 7.77 5.704 7.77-0.57 0-3.6-3.03-6.737-6.737z m906.015-12.372c0-0.823 1.348-2.33 2.994-3.347 1.647-1.018 2.995-1.177 2.995-0.354s-1.348 2.33-2.995 3.348c-1.646 1.018-2.994 1.176-2.994 0.353zM369.03 830.129c80.282-0.443 211.65-0.443 291.93 0 80.282 0.443 14.597 0.808-145.965 0.808s-226.247-0.365-145.965-0.808z m634.485-30.69c0-4.117 0.68-5.803 1.51-3.743 0.831 2.06 0.831 5.428 0 7.485-0.83 2.60-1.51 0.375-1.51-3.742z m0.946-221.568c0-116.098 0.371-163.594 0.827-105.544 0.452 58.048 0.452 153.038 0 211.088-0.456 58.048-0.827 10.555-0.827-105.544zM151.11 594.34c0-95.513 0.38-134.153 0.844-85.87 0.461 48.288 0.461 126.435 0 173.662-0.464 47.23-0.844 7.722-0.844-87.792z m182.239 68.366a2.832 2.832 0 0 1 3.994 0c1.096 1.099 0.198 1.997-1.997 1.997-2.195 0-3.093-0.898-1.997-1.997z m-56.389-18.962c-1.018-1.647-1.177-2.994-0.353-2.994s2.33 1.347 3.347 2.994c1.018 1.646 1.177 2.994 0.354 2.994s-2.33-1.348-3.348-2.994z m601.022-227.556c0-5.764 0.617-8.12 1.369-5.24 0.754 2.884 0.754 7.6 0 10.48-0.752 2.883-1.369 0.524-1.369-5.24z m-859.78-19.213c-0.128-3.156 0.578-4.923 1.572-3.929 0.994 0.994 1.102 3.578 0.24 5.74-0.958 2.386-1.668 1.677-1.812-1.811z m149.472-33.185c2.05-2.47 4.4-4.49 5.224-4.49 0.824 0-0.18 2.02-2.23 4.49s-4.402 4.492-5.225 4.492c-0.824 0 0.18-2.021 2.23-4.492zM18.2 352.061c-0.128-3.155 0.578-4.922 1.572-3.928 0.994 0.994 1.102 3.578 0.24 5.74-0.958 2.386-1.668 1.677-1.812-1.812z m950.407-70.61c-1.018-1.647-1.177-2.995-0.353-2.995s2.33 1.348 3.347 2.994c1.018 1.647 1.177 2.994 0.354 2.994s-2.33-1.347-3.348-2.994z m-22.84-23.205c-3.72-4.75-3.616-4.854 1.133-1.132 4.988 3.913 6.572 6.371 4.108 6.371-0.62 0-2.98-2.356-5.24-5.24z m-85.45-35.682a2.832 2.832 0 0 1 3.995 0c1.096 1.1 0.198 1.997-1.997 1.997-2.195 0-3.093-0.898-1.997-1.997z m-688.154-3.009c35.89-2.168 79.357-2.296 79.35-0.233-0.002 1.233-21.228 1.997-47.163 1.691-25.938-0.305-40.421-0.958-32.187-1.458z m390.737 0.868c0-0.823 1.347-2.329 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.353s-1.347 2.33-2.994 3.347c-1.647 1.018-2.994 1.177-2.994 0.353z m-120.15-13.078c-3.721-4.749-3.617-4.853 1.132-1.132 4.988 3.914 6.572 6.372 4.108 6.372-0.62 0-2.98-2.357-5.24-5.24z m-213.698-6.737c-1.018-1.647-1.177-2.994-0.354-2.994s2.33 1.347 3.348 2.994c1.018 1.647 1.176 2.994 0.353 2.994s-2.33-1.347-3.347-2.994z m558.409 1.85c0-0.823 1.347-2.329 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.353s-1.347 2.33-2.994 3.347c-1.647 1.018-2.994 1.177-2.994 0.354z m-200.608-2.994c0-0.823 1.347-2.329 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.353s-1.347 2.33-2.994 3.347c-1.647 1.018-2.994 1.177-2.994 0.353z m-169.17-13.827c-1.018-1.646-1.176-2.994-0.353-2.994s2.33 1.348 3.347 2.994c1.018 1.647 1.177 2.995 0.354 2.995s-2.33-1.348-3.348-2.995z m193.123-7.132c0-0.823 1.347-2.33 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.353s-1.347 2.329-2.994 3.347c-1.647 1.018-2.994 1.177-2.994 0.353z m-217.076-13.827c-1.018-1.646-1.177-2.994-0.353-2.994s2.33 1.348 3.347 2.994c1.018 1.647 1.177 2.995 0.353 2.995s-2.329-1.348-3.347-2.995z m244.023-10.126c0-0.823 1.348-2.33 2.995-3.347 1.646-1.018 2.994-1.177 2.994-0.354s-1.348 2.33-2.994 3.348c-1.647 1.018-2.995 1.176-2.995 0.353zM369.778 143.72c-1.018-1.646-1.177-2.994-0.354-2.994s2.33 1.348 3.348 2.994c1.018 1.647 1.177 2.994 0.353 2.994s-2.33-1.347-3.347-2.994z m-181.146-2.994c0-2.195 0.898-3.093 1.997-1.997a2.832 2.832 0 0 1 0 3.994c-1.1 1.096-1.997 0.198-1.997-1.997z m473.076-7.132c0-0.823 1.347-2.33 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.354s-1.347 2.33-2.994 3.348c-1.647 1.018-2.994 1.176-2.994 0.353zM345.825 122.76c-1.018-1.647-1.177-2.994-0.354-2.994s2.33 1.347 3.348 2.994c1.018 1.647 1.176 2.994 0.353 2.994s-2.33-1.347-3.347-2.994z m339.836-10.126c0-0.823 1.347-2.33 2.994-3.347 1.647-1.018 2.994-1.177 2.994-0.354s-1.347 2.33-2.994 3.348c-1.647 1.018-2.994 1.176-2.994 0.353z m-363.79-10.833c-1.018-1.647-1.176-2.994-0.353-2.994s2.33 1.347 3.347 2.994c1.019 1.647 1.177 2.994 0.354 2.994s-2.33-1.347-3.348-2.994z m390.737-13.474c2.051-2.47 4.402-4.49 5.225-4.49 0.823 0-0.18 2.02-2.23 4.49s-4.402 4.492-5.225 4.492c-0.824 0 0.18-2.021 2.23-4.492z" fill="#FB7299" p-id="8932"></path>
                        <path d="M151.205 956.036C93.837 948.41 40.912 899.967 25.307 840.809c-3.156-11.959-4.12-66.458-4.572-258.066l-0.572-242.907 8.323-20.959c15.675-39.45 49.227-73.53 87.316-88.678 15.731-6.257 23.228-7.042 76.572-8.009 32.523-0.59 59.021-1.982 58.883-3.093-0.137-1.11-10.937-11.207-23.995-22.432-28.71-24.68-36.33-37.966-36.573-63.76-0.348-36.832 23.025-63.938 57.26-66.41 29.78-2.157 39.067 3.81 130.105 83.593l81.548 71.464 51.736 0.006 51.733 0.01 80.01-70.411c44.002-38.727 85.483-73.087 92.18-76.351 36.05-17.59 83.487 5.48 94.37 45.9 7.055 26.187-3.509 48.173-37.274 77.59l-24.986 21.774 54.21 1.79c29.818 0.983 60.275 3.465 67.685 5.513 21.768 6.018 46.116 20.486 65.312 38.807 22.037 21.037 34.9 40.867 42.546 65.608 5.582 18.067 5.842 29.441 5.893 257.497 0.057 259.012 0.45 252.248-16.75 287.4-10.43 21.327-39.483 50.29-62.847 62.655-36.798 19.477-20.3 18.744-409.92 18.295-194.32-0.222-357.352-0.94-362.292-1.6z m681.388-130.024c18.025-8.198 31.956-22.699 38.43-39.996 5.76-15.396 6.024-23.744 6.422-203.42l0.413-187.362-7.77-13.258c-9.694-16.543-18.743-23.744-39.68-31.58-16.25-6.077-20.047-6.14-326.863-5.359l-310.422 0.788-13.998 9.719c-9.671 6.715-16.408 14.656-21.812 25.698l-7.818 15.98 0.853 189.88c0.85 188.871 0.893 189.946 7.417 202.142 11.596 21.665 29.87 34.678 56.317 40.091 6.587 1.348 146.04 2.246 309.895 1.997 267.988-0.41 298.993-0.943 308.616-5.32zM670.786 663.777c-14.98-4.773-37.72-27.945-41.7-42.49-5.266-19.253-4.281-110.146 1.342-123.605 9.356-22.4 31.738-38.496 57.823-41.583 27.851-3.3 60.476 18.753 68.787 46.493 2.057 6.863 3.45 32.247 3.41 62.153-0.056 43.466-0.877 52.338-5.847 63.29-14.222 31.337-49.897 46.547-83.815 35.742z m-356.4-1.89c-25.55-5.135-44.94-23.486-52.577-49.763-3.779-12.994-4.611-26.923-3.824-63.859 0.994-46.568 1.138-47.445 10.07-61.886 12.88-20.815 32.564-32.457 53.936-31.894 32.13 0.848 57.913 18.25 68.638 46.329 4.273 11.192 4.946 21.737 4.081 63.94-0.928 45.391-1.713 51.82-7.716 63.093-13.462 25.285-44.277 39.732-72.608 34.04z" fill="#FB7299" p-id="8933"></path>
                    </svg>
                </div>
                <div class="dbwz">我的</div>
            </div>
        </div>
  </div>
</template>

<script>
export default {
  name: 'VipView',
  data() {
  return {
    activeMenu: 'home',
    userInfo: {
      nickname: '啊山山-Bellapiu',
      signature: '正式会员 · Lv.5',
      followers: 549,
      following: 10,
      level: 5
    },
    menuItems: [
      { id: 'home', name: '首页', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/></svg>` },
      { id: 'dynamic', name: '动态', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm-8-8H5v-2h2v2z"/></svg>` },
      { id: 'follow', name: '关注', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="17" r="3"/><path d="M9 12v.01"/><path d="M15 8h.01"/><path d="M12 12v.01"/><path d="M11 17h2"/><path d="M6 17h.01"/><path d="M5 17h.01"/></svg>` },
      { id: 'fans', name: '粉丝', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>` },
      { id: 'video', name: '视频', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>` },
      { id: 'collect', name: '收藏', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path></svg>` },
      { id: 'history', name: '历史', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v4"></path><path d="M8 21v-4a4 4 0 0 1 8 0v4"></path><path d="M2 9h20"></path><path d="M18 9v1a6 6 0 0 1-6 6 6 6 0 0 1-6-6V9"></path><path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>` },
      { id: 'create', name: '创作中心', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>` }
    ],
    services: [
      { id: 1, name: '会员购订单', icon: `<svg t="1766923084005" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="9450" width="32" height="32"><path d="M821.333333 256a32 32 0 0 1 64 0v565.333333c0 64.8-52.533333 117.333333-117.333333 117.333334H256c-64.8 0-117.333333-52.533333-117.333333-117.333334V202.666667c0-64.8 52.533333-117.333333 117.333333-117.333334h597.333333a32 32 0 0 1 0 64H256a53.333333 53.333333 0 0 0-53.333333 53.333334v618.666666a53.333333 53.333333 0 0 0 53.333333 53.333334h512a53.333333 53.333333 0 0 0 53.333333-53.333334V256zM341.333333 437.333333a32 32 0 0 1 0-64h341.333334a32 32 0 0 1 0 64H341.333333z m0 170.666667a32 32 0 0 1 0-64h213.333334a32 32 0 0 1 0 64H341.333333z" fill="#fb7299" p-id="9451"></path></svg>` },
      { id: 2, name: '我的直播', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><polygon points="31 9 21 16 31 23 31 9"/><rect x="1" y="5" width="20" height="22" rx="3" ry="3"/></svg>` },
      { id: 3, name: '漫画', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M5 4v24h22V4H5zm0 6h22"/></svg>` },
      { id: 4, name: '我的课程', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M4 4h8v24H4V4zm12 0h8v24h-8V4z"/><path d="M20 12h4"/><path d="M20 18h4"/><path d="M4 12h4"/><path d="M4 18h4"/></svg>` },
      { id: 5, name: '游戏中心', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><rect x="5" y="5" width="22" height="22" rx="3" ry="3"/><path d="M13 13h1v4h-1z"/><path d="M18 13h1v4h-1z"/><path d="M10 18h1v1h-1z"/><path d="M21 18h1v1h-1z"/></svg>` },
      { id: 6, name: '社区中心', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><circle cx="16" cy="11" r="4"/><path d="M28 28s-3-8-8-8H12s-8 0-8 8"/><circle cx="24" cy="11" r="4"/><circle cx="8" cy="11" r="4"/></svg>` }
    ],
    recommendations: [
      { id: 1, name: '个性装扮', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M23 4a3 3 0 1 1 4 4L10.5 24.5 4 26l1.5-6.5z"/></svg>` },
      { id: 2, name: '能量加油站', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M16 22v5"/><path d="M10 27v-5a6 6 0 0 1 12 0v5"/><path d="M4 12h24"/><path d="M24 12v1a8 8 0 0 1-8 8 8 8 0 0 1-8-8v-1"/><path d="M6 12V8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v4"/></svg>` },
      { id: 3, name: '哔哩哔哩公益', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M30 6s-.03 1-.5 2C27.5 11 25 12 21 12c-2 0-4-1-5 2-1-3-3-2-5-2-4 0-6.5-1-8.5-4-.47-1-.5-2-.5-2"/><circle cx="16" cy="15" r="3"/><path d="M6.3 16a4 4 0 1 0 6.4 3M25.7 16a4 4 0 1 1-6.4 3"/></svg>` },
      { id: 4, name: '联系客服', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M30 22v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h2v6"/></svg>` },
      { id: 5, name: '未成年人守护', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><path d="M22 28v-3a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v3"/><circle cx="12" cy="9" r="5"/><path d="M30 28v-3a5 5 0 0 0-4-4.9"/><path d="M22 4.2a5 5 0 0 1 0 10.2"/></svg>` },
      { id: 6, name: '设置', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="#FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="32" height="32"><circle cx="16" cy="16" r="4"/><path d="M25.8 15.5L24 16l-1.8.5"/><path d="M25.8 16.5L24 16l-1.8-.5"/><path d="M6.2 15.5L8 16l1.8.5"/><path d="M6.2 16.5L8 16l1.8-.5"/><path d="M16 25.8V24h-1.5"/><path d="M16 6.2V8h1.5"/><path d="M7.6 7.6l1.4 1.4 1.1-1.1"/><path d="M24.4 24.4l-1.4-1.4-1.1 1.1"/><path d="M7.6 24.4l1.4-1.4-1.1-1.1"/><path d="M24.4 7.6l-1.4 1.4 1.1 1.1"/></svg>` }
    ]
  };
},
methods: {
  // 辅助函数：生成带颜色的 SVG 字符串
  createSVG(pathD) {
    return `<svg viewBox="0 0 24 24" fill="#FB7299" width="20" height="20"><path d="${pathD}"/></svg>`;
  },
    goIndex() {
      this.$router.push('/');
    },
    goList() {
      console.log('跳转');
      this.$router.push('/list');
    },
    goVip() {
      this.$router.push('/vip');
    },
    goMy() {
      this.$router.push('/my');
    },
    TanChu() {
      // 发布逻辑
    }
  }
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  padding-bottom: 70px; /* 为底部栏留出空间 */
}

/* 顶部导航 */
.header {
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  padding: 0 16px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo {
  font-size: 18px;
  font-weight: bold;
  color: #00a1d6;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar img{
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover; /* 确保图片覆盖整个区域，不拉伸 */
  background-color: #e3e5e7; /* 默认背景色，如果图片加载失败时显示 */
}

/* 容器 */
.container {
  padding:  0 16px 16px;
  flex: 1;
}

/* 移动端侧边栏：横向滚动 */
.sidebar-mobile {
  display: flex;
  overflow-x: auto;
  padding: 8px 0;
  gap: 12px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Firefox */
}
.sidebar-mobile::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}

.menu-item-mobile {
  white-space: nowrap;
  padding: 8px 16px;
  cursor: pointer;
  border-radius: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f0f0f0;
}

.menu-item-mobile.active {
  background: #e3f2fd;
  color: #00a1d6;
  font-weight: 500;
}

/* 主内容区 */
.main-content {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-top: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.profile-card {
  background: linear-gradient(135deg, #eda9bc 0%, #fb7299 100%);
  border-radius: 12px;
  padding: 16px;
  color: #fff;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.profile-avatar img{
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover; /* 确保图片覆盖整个区域，不拉伸 */
  background-color: #e3e5e7; /* 默认背景色，如果图片加载失败时显示 */
}

.profile-info h2 {
  font-size: 18px;
  margin-bottom: 6px;
}

.profile-info p {
  font-size: 14px;
  opacity: 0.9;
}

.profile-stats {
  display: flex;
  gap: 16px;
  margin-top: 12px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: 16px;
  font-weight: bold;
}

.stat-label {
  font-size: 12px;
  opacity: 0.8;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.card {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 12px 8px;
  cursor: pointer;
  text-align: center;
  font-size: 12px;
}

.card-icon {
  font-size: 24px;
  margin-bottom: 6px;
}

.btn-primary {
  background: #00a1d6;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  width: 100%;
  max-width: 200px;
}

.tags {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.bottom_style {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: white;
    color: green;
    width: 100%;
    height: 60px;
    display: flex;
    align-items: center;
    border-top: 1px solid #eee;
    z-index: 100;
}

.bottom_button_style {
    color: black;
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
}
.dbwz{
    margin-top: -2px;

}
</style>