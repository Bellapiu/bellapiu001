<template>
    <div class="home">
        <div class="fish-page">
            <!-- 顶部栏 -->
            <header class="top-bar">
                <span class="time"></span>
                <div class="nav-tabs">
                    <span class="tab active">关注</span>
                </div>
                <span class="more">更多></span>
            </header>

            <!-- 标签栏 -->
            <div class="category-tabs">
                <div class="tab-scroll">
                    <span class="cat-tab active">全部</span>
                    <span class="cat-tab">视频</span>
                    <span class="cat-tab">直播</span>
                    <span class="cat-tab">番剧</span>
                    <span class="cat-tab">电影</span>
                    <span class="cat-tab">知识</span>
                    <span class="cat-tab">游戏</span>
                    <span class="cat-tab">美食</span>
                    <span class="cat-tab">音乐</span>
                    <span class="cat-tab">舞蹈</span>
                </div>
            </div>

            <!-- UP主头像栏 -->
            <section class="up-list">
                <div class="section-title">推荐关注</div>
                <div class="up-scroll">
                    <div class="up-item" v-for="up in upList" :key="up.id">
                        <div class="up-avatar">
                            <img :src="up.avatar" :alt="up.name">
                            <div class="live-dot" v-if="up.live"></div>
                        </div>
                        <div class="up-name">{{ up.name }}</div>
                    </div>
                </div>
            </section>

            <!-- 直播列表 -->
            <main class="live-list">
                <div class="section-header">
                    <h3 class="section-title">热门视频</h3>
                    <span class="more-btn" @click="goLiveList">查看更多 ></span>
                </div>

                <!-- 卡片循环 -->
                <div
                    v-for="(card, idx) in liveCards"
                    :key="idx"
                    class="live-card"
                >
                    <div class="cover-box">
                        <img :src="card.cover" class="cover" />
                        <span class="badge" :style="{ background: card.status === '热门' ? '#ff6b6b' : '#fb7299' }">
                            {{ card.status }}
                        </span>
                        <div class="live-tag" v-if="card.liveTag">{{ card.liveTag }}</div>
                    </div>
                    <div class="info">
                        <p class="title">{{ card.title }}</p>
                        <div class="author-row">
                            <span class="author">{{ card.author }}</span>
                            <span class="category" v-if="card.category">{{ card.category }}</span>
                        </div>
                        <div class="stats-row">
                            <span class="count">{{ card.count }}</span>
                            <span class="rank" v-if="card.rank">🔥{{ card.rank }}</span>
                        </div>
                    </div>
                </div>
            </main>

            <!-- 为你推荐 -->
            <section class="recommend-section" v-if="recommendCards.length > 0">
                <div class="section-header">
                    <h3 class="section-title">为你推荐</h3>
                    <span class="refresh-btn" @click="refreshRecommend">换一批</span>
                </div>
                <div class="recommend-grid">
                    <div
                        v-for="(card, idx) in recommendCards"
                        :key="'rec-' + idx"
                        class="recommend-card"
                    >
                        <div class="rec-cover-box">
                            <img :src="card.cover" class="rec-cover" />
                            <span class="rec-badge">{{ card.type }}</span>
                            <div class="duration" v-if="card.duration">{{ card.duration }}</div>
                        </div>
                        <div class="rec-info">
                            <p class="rec-title">{{ card.title }}</p>
                            <div class="rec-meta">
                                <span class="rec-author">{{ card.author }}</span>
                                <div class="rec-stats">
                                    <span class="rec-play">{{ card.playCount }}</span>
                                    <span class="rec-like">❤️{{ card.likes }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 热门分区 -->
            <section class="hot-section">
                <div class="section-header">
                    <h3 class="section-title">热门分区</h3>
                </div>
                <div class="hot-category-grid">
                    <div
                        v-for="(category, idx) in hotCategories"
                        :key="'cat-' + idx"
                        class="category-item"
                        :style="{ background: category.color }"
                    >
                        <div class="category-icon">{{ category.icon }}</div>
                        <span class="category-name">{{ category.name }}</span>
                    </div>
                </div>
            </section>
        </div>

        <!-- 底部导航栏保持不变 -->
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
    name: 'ListView',
    data() {
        return {
            upList: [
                {
                    id: 1,
                    name: '老番茄',
                    avatar: require('@/assets/img/老番茄.png'),
                    live: true
                },
                {
                    id: 2,
                    name: '中国BOY超级大猩猩',
                    avatar: require('@/assets/img/boy.png'),
                    live: false
                },
                {
                    id: 3,
                    name: '某幻君',
                    avatar: require('@/assets/img/mouhuan.png'),
                    live: true
                },
                {
                    id: 4,
                    name: '花少北',
                    avatar: require('@/assets/img/花少北.png'),
                    live: false
                },
                {
                    id: 5,
                    name: 'LexBurner',
                    avatar: require('@/assets/img/LexBurner.png'),
                    live: false
                },
                {
                    id: 6,
                    name: '敖厂长',
                    avatar: require('@/assets/img/ao.png'),
                    live: true
                },
                {
                    id: 7,
                    name: '凉风Kaze',
                    avatar: require('@/assets/img/凉风.png'),
                    live: false
                },
                {
                    id: 8,
                    name: '木鱼水心',
                    avatar: require('@/assets/img/muyu.png'),
                    live: false
                },
                {
                    id: 9,
                    name: '罗翔说刑法',
                    avatar: require('@/assets/img/luoxiang.png'),
                    live: false
                },
                {
                    id: 10,
                    name: '李子柒',
                    avatar: require('@/assets/img/liziqi.png'),
                    live: false
                },
                {
                    id: 11,
                    name: '华农兄弟',
                    avatar: require('@/assets/img/huanong.png'),
                    live: true
                },
                {
                    id: 12,
                    name: '敬汉卿',
                    avatar: require('@/assets/img/jinghanqing.png'),
                    live: false
                }
            ],
            liveCards: [
                {
                    cover: require('@/assets/img/zhongmodi.png'),
                    title: "1月22日全球公测开启|《明日方舟：终末地》游戏定档PV",
                    author: "明日方舟：终末地",
                    count: "7.5万人正在看",
                    status: "热门",
                    category: "游戏",
                    rank: "人气飙升"
                },
                {
                    cover: require('@/assets/img/amiya.png'),
                    title: "「星语共愿」特别纪念PV",
                    author: "明日方舟",
                    count: "4.3万人正在看",
                    status: "热门",
                    category: "游戏",
                    rank: "百万播放",
                },
                {
                    cover: require('@/assets/img/科比.png'),
                    title: "平行世界里的科比",
                    author: "月半猫宇宙 等联合创作",
                    count: "1.8万人正在看",
                    status: "热门",
                    category: "生活",
                    liveTag: "高能主播"
                },
                {
                    cover: require('@/assets/img/鸣佐.png'),
                    title: "火影忍者手游 • 新忍爆料",
                    author: "火影忍者手游情报君",
                    count: "3.2万人正在看",
                    status: "直播中",
                    category: "游戏",
                    rank: "10万点赞"
                },
                {
                    cover: require('@/assets/img/neo.png'),
                    title: "一碗手擀面的救赎",
                    author: "魔鬼厨房Neo",
                    count: "5.6万人正在看",
                    status: "热门",
                    category: "美食",
                    rank: "人气飙升",
                    liveTag: "深夜食堂"
                },
                {
                    cover: require('@/assets/img/qie.png'),
                    title: "企鹅带带北极熊 • 原神抽卡",
                    author: "企鹅带带北极熊",
                    count: "2.4万人正在看",
                    status: "直播中",
                    category: "游戏"
                },
                {
                    cover: require('@/assets/img/nishuihan.png'),
                    title: "【逆水寒×唐诗逸】第一视角与唐诗逸共舞，鸿音双人飞天神级舞台！",
                    author: "网易逆水寒",
                    count: "8.9万人正在看",
                    status: "热门",
                    category: "游戏",
                    rank: "TOP 4",
                    liveTag: "绝美"
                },
                {
                    cover: require('@/assets/img/xiaochao.png'),
                    title: "羊村第五季（1）",
                    author: "小潮院长",
                    count: "26.7万人正在看",
                    status: "直播中",
                    category: "综艺"
                },
                
                {
                    cover: require('@/assets/img/guichu.png'),
                    title: "⚡六 年 前 B 站 全 是 这 种 视 频！【兔子舞】⚡",
                    author: "Crazy-face",
                    count: "2.1万人正在看",
                    status: "直播中",
                    category: "鬼畜"
                },
                
                {
                    cover: require('@/assets/img/techu.png'),
                    title: "特厨探店|重庆本地人认证还难找？！巷子里的平平898",
                    author: "特厨隋坡",
                    count: "1.3万人正在看",
                    status: "热门",
                    category: "美食"
                }
            ],
            recommendCards: [
                {
                    cover:require('@/assets/img/liuying.png'),
                    title: "“对不起，因为我是活在医疗舱的女孩”",
                    author: "巴老师的小号",
                    playCount: "56.2万播放",
                    likes: "8.9万",
                    type: "游戏",
                    duration: "24:30"
                },
                {
                    cover: require('@/assets/img/maohelaoshu.png'),
                    title: "猫和老鼠 | 圣诞节",
                    author: "生活记录官",
                    playCount: "89.3万播放",
                    likes: "5.2万",
                    type: "动画",
                    duration: "18:45"
                },
                {
                    cover: require('@/assets/img/gala.png'),
                    title: "⚡旮旯给木里不是这样的⚡",
                    author: "哦呼w",
                    playCount: "24.1万播放",
                    likes: "12.5万",
                    type: "搞笑",
                    duration: "32:15"
                },
                {
                    cover: require('@/assets/img/wei.png'),
                    title: "【Minecraft×新月纪元】阿尔法女仆装像素小人制作过程",
                    author: "不会滑滑蛋的唯",
                    playCount: "617万播放",
                    likes: "30.8万",
                    type: "鬼畜",
                    duration: "28:50"
                }
            ],
            hotCategories: [
                { name: "游戏", icon: "🎮", color: "#4CAF50" },
                { name: "音乐", icon: "🎵", color: "#2196F3" },
                { name: "舞蹈", icon: "💃", color: "#E91E63" },
                { name: "知识", icon: "📚", color: "#FF9800" },
                { name: "美食", icon: "🍔", color: "#795548" },
                { name: "动物", icon: "🐱", color: "#8BC34A" },
                { name: "科技", icon: "🤖", color: "#9C27B0" },
                { name: "生活", icon: "🏠", color: "#00BCD4" }
            ]
        };
    },
    methods: {
        goIndex() {
            this.$router.push('/');
        },
        goList() {
            this.$router.push('/list');
        },
        goVip() {
            this.$router.push("/vip");
        },
        goMy() {
            this.$router.push("/my");
        },
        refreshRecommend() {
            // 模拟刷新推荐内容
            this.recommendCards = [...this.recommendCards].reverse();
        },
        goLiveList() {
            console.log('跳转到更多直播');
            // 这里可以添加跳转到直播列表页的逻辑
        }
    }
};
</script>

<style scoped>
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

.fish-page {
    background: #f5f5f5;
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica,
        "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimSun, sans-serif;
    padding-bottom: 80px;
}

/* 顶部栏 */
.top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: #FB7299;
    border-bottom: 1px solid #eee;
    font-size: 14px;
    position: sticky;
    top: 0;
    z-index: 10;
}

.time {
    color: #999;
    font-size: 12px;
}

.nav-tabs {
    display: flex;
    gap: 16px;
}

.tab {
    color: #ffffff;
    cursor: pointer;
    font-size: 16px;
    padding: 4px 0;
    transition: all 0.3s;
    font-weight: 500;
}

.tab.active {
    color: #ffffff;
    font-weight: 600;
    border-bottom: 2px solid #ffffff;
}

.more {
    color: #ffffff;
    font-size: 12px;
    cursor: pointer;
    opacity: 0.8;
}

/* 标签栏 */
.category-tabs {
    background: #fff;
    padding: 12px 0;
    border-bottom: 1px solid #eee;
}

.tab-scroll {
    display: flex;
    overflow-x: auto;
    padding: 0 12px;
    gap: 16px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
}

.tab-scroll::-webkit-scrollbar {
    display: none;
}

.cat-tab {
    flex-shrink: 0;
    padding: 6px 14px;
    font-size: 14px;
    color: #666;
    background: #f5f5f5;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.3s;
}

.cat-tab.active {
    background: #FB7299;
    color: #fff;
    font-weight: 500;
}

/* UP主头像栏 */
.up-list {
    background: #fff;
    padding: 16px 12px;
    border-bottom: 1px solid #eee;
}

.up-list .section-title {
    font-size: 15px;
    color: #212121;
    margin-bottom: 12px;
    font-weight: 600;
}

.up-scroll {
    display: flex;
    overflow-x: auto;
    gap: 16px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 4px;
}

.up-scroll::-webkit-scrollbar {
    display: none;
}

.up-item {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: 60px;
}

.up-avatar {
    position: relative;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
}

.up-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.live-dot {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 10px;
    height: 10px;
    background: #ff6b6b;
    border-radius: 50%;
    border: 2px solid #fff;
}

.up-name {
    font-size: 11px;
    color: #666;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
}

/* 直播列表 */
.live-list {
    background: #fff;
    margin-bottom: 8px;
    padding: 16px 12px;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.section-title {
    font-size: 15px;
    color: #212121;
    font-weight: 600;
}

.more-btn {
    font-size: 12px;
    color: #666;
    cursor: pointer;
}

/* 直播卡片 */
.live-card {
    display: flex;
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    margin-bottom: 10px;
    padding: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    text-align: left !important;
}

.live-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.cover-box {
    position: relative;
    flex-shrink: 0;
    width: 112px;
    height: 74px;
    border-radius: 8px;
    overflow: hidden;
}

.cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.badge {
    position: absolute;
    left: 6px;
    top: 6px;
    background: #fb7299;
    color: #fff;
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 12px;
    font-weight: 500;
}

.live-tag {
    position: absolute;
    right: 6px;
    top: 6px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
}

.info {
    flex: 1;
    margin-left: 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.title {
    font-size: 15px;
    color: #212121;
    font-weight: 500;
    line-height: 1.4;
    margin-bottom: 4px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: left !important;
}

.author-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.author {
    font-size: 12px;
    color: #666;
}

.category {
    font-size: 11px;
    color: #999;
    background: #f5f5f5;
    padding: 1px 6px;
    border-radius: 10px;
}

.stats-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.count {
    font-size: 12px;
    color: #999;
}

.rank {
    font-size: 11px;
    color: #ff6b6b;
    background: #fff0f0;
    padding: 2px 6px;
    border-radius: 10px;
}

/* 为你推荐 */
.recommend-section {
    background: #fff;
    padding: 16px 12px;
    margin-bottom: 8px;
}

.refresh-btn {
    font-size: 12px;
    color: #fb7299;
    cursor: pointer;
    padding: 4px 8px;
    border: 1px solid #fb7299;
    border-radius: 15px;
    transition: all 0.3s;
}

.refresh-btn:hover {
    background: #fb7299;
    color: #fff;
}

.recommend-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
}

.recommend-card {
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    transition: transform 0.3s ease;
}

.recommend-card:hover {
    transform: translateY(-4px);
}

.rec-cover-box {
    position: relative;
    width: 100%;
    height: 90px;
    border-radius: 6px;
    overflow: hidden;
}

.rec-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.rec-badge {
    position: absolute;
    left: 6px;
    top: 6px;
    background: rgba(251, 114, 153, 0.9);
    color: #fff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
}

.duration {
    position: absolute;
    right: 6px;
    bottom: 6px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
}

.rec-info {
    padding: 8px;
    text-align: left !important;
}

.rec-title {
    font-size: 13px;
    color: #212121;
    font-weight: 500;
    line-height: 1.4;
    margin-bottom: 6px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    height: 36px;
    text-align: left !important;
}

.rec-meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: left !important;
}

.rec-author {
    font-size: 11px;
    color: #666;
}

.rec-stats {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.rec-play {
    font-size: 11px;
    color: #999;
}

.rec-like {
    font-size: 11px;
    color: #ff6b6b;
}

/* 热门分区 */
.hot-section {
    background: #fff;
    padding: 16px 12px;
    margin-bottom: 8px;
}

.hot-category-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

.category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px 8px;
    border-radius: 10px;
    color: #fff;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.category-item:hover {
    transform: translateY(-2px);
}

.category-icon {
    font-size: 24px;
    margin-bottom: 6px;
}

.category-name {
    font-size: 12px;
    font-weight: 500;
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
/* 响应式设计 */
@media (max-width: 375px) {
    .nav-tabs {
        gap: 12px;
    }
    
    .tab {
        font-size: 14px;
    }
    
    .cat-tab {
        padding: 5px 12px;
        font-size: 13px;
    }
    
    .up-item {
        width: 50px;
    }
    
    .up-avatar {
        width: 40px;
        height: 40px;
    }
    
    .up-name {
        font-size: 10px;
    }
    
    .hot-category-grid {
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
    }
    
    .category-item {
        padding: 10px 6px;
    }
    
    .category-icon {
        font-size: 20px;
    }
    
    .category-name {
        font-size: 11px;
    }
}

@media (min-width: 768px) {
    .fish-page {
        max-width: 768px;
        margin: 0 auto;
    }
    
    .recommend-grid {
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 16px;
    }
    
    .hot-category-grid {
        grid-template-columns: repeat(8, 1fr);
    }
}
</style>