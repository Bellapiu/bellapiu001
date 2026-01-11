<template>
  <div id="app">
    <!-- 开屏广告 -->
    <div v-if="showSplashAd" class="splash-ad">
      <div class="ad-content">
        <!-- 优化后的广告图片 -->
        <div class="ad-image-container">
         <img src="../assets/img/芙莉莲.png" alt="Bilibili欢迎您" class="ad-image">
        </div>
        
        <div class="ad-logo">
          <svg t="1758701203289" class="icon" viewBox="0 0 1024 1024" version="1.1"
            xmlns="http://www.w3.org/2000/svg" p-id="9938" width="80" height="80">
            <path
              d="M512 64C264.8 64 64 264.8 64 512s200.8 448 448 448 448-200.8 448-448S759.2 64 512 64zM384.8 376c4-64 56-115.2 120-119.2 74.4-4 135.2 55.2 135.2 128 0 70.4-57.6 128-128 128-73.6 0-132-62.4-127.2-136.8zM768 746.4c0 12-9.6 21.6-21.6 21.6H278.4c-12 0-21.6-9.6-21.6-21.6v-64c0-84.8 170.4-128 255.2-128 84.8 0 255.2 42.4 255.2 128l0.8 64z"
              p-id="9939" fill="#FB7299"></path>
          </svg>
        </div>
        
        <div class="ad-text">
          <h2>欢迎来到Bilibili</h2>
          <p>精彩内容即将呈现...</p>
        </div>
        
        <!-- 倒计时和跳过按钮 -->
        <div class="ad-controls">
          <div class="countdown">
            {{ countdown }}秒
          </div>
          <button class="skip-btn" @click="skipAd">
            跳过广告
          </button>
        </div>
      </div>
    </div>
  
    <!-- 在开发过程中建议大家多加注释 -->
    <div class="head_style">
      <!-- 在 VUE 开发中 可以忘记 HTML的标签 只记住 div img 就可以了 -->
      <!-- 手机也好 电脑也好 在近些年开发 是 使用 自适应 -->
      <!-- 宽度 百分比  高度 可以是px  或者 vh -->
      <div style="float: left;width:15% ;height: 88px;">
        <svg style="margin-top: 4px;" t="1758701203289" class="icon" viewBox="0 0 1024 1024" version="1.1"
          xmlns="http://www.w3.org/2000/svg" p-id="9938" width="38" height="38">
          <path
            d="M512 64C264.8 64 64 264.8 64 512s200.8 448 448 448 448-200.8 448-448S759.2 64 512 64zM384.8 376c4-64 56-115.2 120-119.2 74.4-4 135.2 55.2 135.2 128 0 70.4-57.6 128-128 128-73.6 0-132-62.4-127.2-136.8zM768 746.4c0 12-9.6 21.6-21.6 21.6H278.4c-12 0-21.6-9.6-21.6-21.6v-64c0-84.8 170.4-128 255.2-128 84.8 0 255.2 42.4 255.2 128l0.8 64z"
            p-id="9939" fill="#ffffff"></path>
        </svg>
      </div>
      <div style="float:left;width: 55%;height: 88px;">

        <div style="
        color: #ffffff;
        margin-top: 8px;
        height: 26px;
        border-radius: 20px;
        border: 2px white solid;
        background-color: #fff;
        ">
          <!-- ---- -->
          <div style="
         height: 18px;
         width: 18px;
         margin-top: 5px;
         margin-left: 10px;
         float: left;
         ">
            <svg t="1761536646138" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8392" width="19" height="19"><path d="M788.736 734.784l162.422 162.891c14.453 14.469 14.453 38.563 0 53.016-14.469 14.703-38.563 14.703-53.016 0.234l-162.89-162.641c-31.563 26.016-66.984 47.703-105.547 63.609-48.438 20-101.438 31.094-157.344 31.094-55.188 0-107.953-11.094-156.391-31.094-50.594-21.438-95.656-51.328-133.484-89.156-38.078-37.828-68.438-83.125-89.156-133.25l-0.969-1.688C73.08 579.362 62.002 527.081 62.002 472.862c0-55.906 11.078-108.672 31.328-157.359 20.719-50.359 51.313-95.891 89.156-133.484 74.203-73.734 176.859-119.766 289.875-119.766 55.906 0 108.906 10.609 157.344 30.359 50.359 21.453 95.906 51.328 133.25 89.406l2.172 2.172c36.875 36.859 66.516 81.688 86.75 131.313l0.969 1.688c19.75 48.203 30.359 100.484 30.359 155.672 0 54.703-11.094 108.438-31.328 156.625-15.656 38.312-37.109 73.734-63.141 105.296zM601.033 162.503c-39.281-16.391-82.656-25.547-128.672-25.547-92.297 0-176.141 37.828-236.875 98.547-30.844 30.375-55.906 67.719-72.766 108.438-16.391 39.516-25.297 82.406-25.297 128.922 0 44.328 8.906 86.984 24.578 125.781l0.719 1.922c16.859 40.969 41.922 78.078 72.766 109.156 30.844 30.359 68.203 55.422 108.922 72.531 39.516 16.141 82.891 25.313 127.953 25.313 45.781 0 88.906-9.172 128.672-25.313 40.719-16.859 77.344-41.438 107.953-72.047l0.484-0.484h0.234c30.844-31.078 55.906-68.188 73.016-109.156 16.141-39.516 25.297-82.172 25.297-127.703 0-44.828-8.906-87.953-24.578-126.984l-0.719-1.453c-16.625-40.484-41.203-76.859-71.078-107.469l-2.172-1.453c-31.093-31.564-67.234-56.142-108.437-73.001z" fill="#62666C" p-id="8393"></path></svg>

      </div>
          <div style="
         height: 18px;
         width: 18px;
         margin-top: -16px;        
         margin-right: 20vh;
         
         ">
          </div>
          <p style="
         text-align: left;
         margin-top: 1px;
         margin-left: 40px;
         font-size: 15px;
         color: #cdcdcd;
         ">云深不知梦</p>

        </div>
      </div>
      <div style="float:left;
      width:15% ;
      height: 88px;
      margin-top: 12px;
      ">
        <svg t="1758787443078" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
          p-id="18809" width="25" height="25">
          <path
            d="M957.952 506.496c-30.592-108.2368-72.6016-208.768-87.2448-236.16-18.4832-34.56-43.8784-61.056-75.5712-78.6432-32.768-18.2784-73.3696-27.6224-120.576-27.6224H349.184c-47.1808 0-87.7568 9.216-120.5504 27.6224-31.5648 17.5872-56.9856 44.1088-75.5712 78.6432-14.72 27.392-56.6528 127.9232-87.2192 236.16-40.8064 144.5376-46.336 247.296-16.1792 305.4848 16.7168 32.2304 44.4416 51.712 80.4096 56.192 14.848 1.8688 28.5952 2.7648 41.472 2.7648 96.3584 0 140.4672-48.64 179.8656-92.1856 23.296-25.7536 45.4144-50.176 77.9776-63.6928h182.9376c32.3328 13.5424 51.1488 37.1712 72.704 64.3584 19.7888 24.96 40.3712 50.688 72.4992 68.864 36.0704 20.3264 80.64 26.9312 136.2688 19.8912 35.9936-4.5056 63.6928-23.9616 80.4096-56.192 30.0544-58.1888 24.5504-160.9472-16.256-305.4848z m-32.6912 280.2944c-8.448 16.2816-20.224 24.6272-38.4 26.8288-12.544 1.536-23.9616 2.304-34.4064 2.304-68.096 0-93.5168-31.8976-124.416-70.8352-24.192-30.3616-51.584-64.896-100.864-83.3792a26.4704 26.4704 0 0 0-9.6768-1.7664h-193.3824c-3.328 0-6.6048 0.5632-9.6768 1.7664-47.5392 17.8176-77.44 50.944-103.8592 80.0768-42.5472 46.976-76.1088 84.0448-173.7984 71.8336-18.1504-2.304-29.9008-10.5472-38.4-26.8288-22.7584-44.1088-15.616-138.2912 20.2496-265.216 30.0288-106.368 70.8608-202.8544 82.8416-225.1776 28.16-52.6848 75.136-77.1072 147.6096-77.1072h325.376c72.4992 0 119.4752 24.5248 147.6352 77.1072 11.9808 22.3232 52.7872 118.784 82.816 225.1776 35.9936 126.9248 43.136 221.1072 20.352 265.216zM443.8016 438.1952h-77.312v-77.568a22.0672 22.0672 0 0 0-22.016-21.9904 22.0672 22.0672 0 0 0-22.016 22.016v77.5424H245.8112a22.0672 22.0672 0 0 0-22.016 22.016c0 12.0832 9.9072 21.9904 22.016 21.9904h76.6464v76.4416c0 12.1088 9.9072 22.016 22.016 22.016s22.016-9.9072 22.016-22.016v-76.4416h77.312c12.1088 0 22.016-9.9072 22.016-22.016a22.0672 22.0672 0 0 0-22.016-22.016z m163.456-19.712a46.08 46.08 0 1 0 92.16 0 46.08 46.08 0 0 0-92.16 0z m108.4672 108.4672a46.08 46.08 0 1 0 92.16 0 46.08 46.08 0 0 0-92.16 0z"
            fill="#ffffff" p-id="18810"></path>
        </svg>
      </div>
      <div style="float:left;
      width:15% ;
      height: 88px;
      margin-top: 12px;
      ">
        <svg t="1758788101776" class="icon" viewBox="0 0 1365 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
          p-id="21214" width="25" height="25">
          <path
            d="M1094.50027466 90.125h-843.75C173.40625 90.125 110.125 153.40625 110.125 230.75027466v562.49945068C110.125 870.59375 173.40625 933.875 250.75027466 933.875h843.75c77.34320068 0 140.62445068-63.28125 140.62445068-140.62527466V230.75027466C1235.12472534 153.40625 1171.84347534 90.125 1094.50027466 90.125z m-843.75 70.31222534h843.75c14.06195068 0 21.09375 0 28.12472534 7.03179932 0 0 0 7.03097534-7.03097534 7.03097534L721.84375 568.25027466c-28.12472534 28.12472534-70.31222534 28.12472534-98.43777466 0L222.62472534 174.5s0-7.03097534-7.03097534-7.03097534c14.06277466-7.03179932 21.09375-7.03179932 35.15652466-7.03179932z m-70.31304932 632.8125V230.75027466L468.71875 519.03097534 180.43722534 800.28152466v-7.03179932z m984.37527466 0V807.3125L876.53097534 519.03097534 827.3125 568.25027466l295.3125 295.3125H250.75027466c-7.03179932 0-14.06277466 0-28.12554932-7.03179932L510.90625 568.25027466l56.25027466 56.24945068c56.24945068 56.25027466 140.62445068 56.25027466 196.87472534 0l105.46875-105.46875L1164.8125 230.75027466v562.49945068z"
            fill="#ffffff" p-id="21215"></path>
        </svg>
      </div>
    </div>
    <div class="list_style" >
      <div class="list_style-show">
        <!-- 幻灯片在这 -->
        <HuanDeng>

        </HuanDeng>
        <!-- 第二个广告，延迟5秒显示 -->
          <div v-if="guang_gao == 1" class="guang_gao_style">
            <div class="guang_gao_show_style">
              <img src="../assets/img/线条小狗.png" alt="" class="guang_gao_img_style">
            </div>
            <div class="close_guang_gao_show_style" @click="closeGuangGao()">
              <svg t="1761464323233" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5351" width="20" height="20"><path d="M512 929.959184c-230.4 0-417.959184-187.559184-417.959184-417.959184s187.559184-417.959184 417.959184-417.959184 417.959184 187.559184 417.959184 417.959184-187.559184 417.959184-417.959184 417.959184z m0-794.122449c-207.412245 0-376.163265 168.75102-376.163265 376.163265s168.75102 376.163265 376.163265 376.163265 376.163265-168.75102 376.163265-376.163265-168.75102-376.163265-376.163265-376.163265z" fill="#ffffff" p-id="5352"></path><path d="M355.265306 689.632653c-5.22449 0-10.44898-2.089796-14.628571-6.269388-8.359184-8.359184-8.359184-21.420408 0-29.779592l313.469387-313.469387c8.359184-8.359184 21.420408-8.359184 29.779592 0 8.359184 8.359184 8.359184 21.420408 0 29.779592l-313.469387 313.469387c-4.702041 4.179592-9.926531 6.269388-15.151021 6.269388z" fill="#ffffff" p-id="5353"></path><path d="M668.734694 689.632653c-5.22449 0-10.44898-2.089796-14.628572-6.269388l-313.469387-313.469387c-8.359184-8.359184-8.359184-21.420408 0-29.779592 8.359184-8.359184 21.420408-8.359184 29.779592 0l313.469387 313.469387c8.359184 8.359184 8.359184 21.420408 0 29.779592-4.702041 4.179592-9.926531 6.269388-15.15102 6.269388z" fill="#ffffff" p-id="5354"></path></svg>            </div>
          </div>
          <!-- 首页弹出层 -->
        <!-- <div style="font-size:88px;color:black;z-index:1020;"  @click="TanChu()" class="tanchudianji">
          点我点我
        </div> -->






<div class="content-wrapper">
  <div v-for="item in list_data" :key="item.id" class="content-card" @click="onItemClick(item)">
    <div class="card-image">
      <img :src="item.picUrl" :alt="item.title">
    </div>
    <div class="card-title">
      {{ item.title }}
    </div>
  </div>
</div>






      </div>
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
            
            <div class="bottom_button_style" @click="goList()">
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

    <!-- 优化后的弹出层开始 -->
    <div v-if="tan_chu == 1">
      <!-- 遮罩层 -->
      <div :class="close_tan_chu_value" @click="CloseTanChu()"></div>
      
      <!-- 弹出内容 -->
      <div :class="tan_chu_value">
        <div class="popup-header">
          <h3 class="popup-title">详细信息</h3>
          <button class="popup-close-btn" @click="CloseTanChu()">
            <svg t="1761464323233" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5351" width="20" height="20">
              <path d="M512 929.959184c-230.4 0-417.959184-187.559184-417.959184-417.959184s187.559184-417.959184 417.959184-417.959184 417.959184 187.559184 417.959184 417.959184-187.559184 417.959184-417.959184 417.959184z m0-794.122449c-207.412245 0-376.163265 168.75102-376.163265 376.163265s168.75102 376.163265 376.163265 376.163265 376.163265-168.75102 376.163265-376.163265-168.75102-376.163265-376.163265-376.163265z" fill="#666666" p-id="5352"></path>
              <path d="M355.265306 689.632653c-5.22449 0-10.44898-2.089796-14.628571-6.269388-8.359184-8.359184-8.359184-21.420408 0-29.779592l313.469387-313.469387c8.359184-8.359184 21.420408-8.359184 29.779592 0 8.359184 8.359184 8.359184 21.420408 0 29.779592l-313.469387 313.469387c-4.702041 4.179592-9.926531 6.269388-15.151021 6.269388z" fill="#666666" p-id="5353"></path>
              <path d="M668.734694 689.632653c-5.22449 0-10.44898-2.089796-14.628572-6.269388l-313.469387-313.469387c-8.359184-8.359184-8.359184-21.420408 0-29.779592 8.359184-8.359184 21.420408-8.359184 29.779592 0l313.469387 313.469387c8.359184 8.359184 8.359184 21.420408 0 29.779592-4.702041 4.179592-9.926531 6.269388-15.15102 6.269388z" fill="#666666" p-id="5354"></path>
            </svg>
          </button>
        </div>
        <div class="popup-content">
          <div class="content-section">
            <!-- 可以在这里加html元素，丰富列表 -->
            <h4>欢迎使用Bilibili自制版</h4>
            <p>正版网站在这里--<a href="http://www.bilibili.com">哔哩哔哩 (゜-゜)つロ 干杯~-bilibili</a></p>
          </div>
          <div class="content-section">
            <h4>功能特性</h4>
            <ul class="feature-list">
              <li>• 我是奶龙</li>
              <li>• 我是贝利亚</li>
              <li>• 我才是奶龙</li>
              <li>• 我才是贝利亚</li>
            </ul>
          </div>
        </div>
        <div class="popup-footer">
          <button class="popup-action-btn primary" @click="CloseTanChu()">
            确认
          </button>
          <button class="popup-action-btn secondary" @click="CloseTanChu()">
            取消
          </button>
        </div>
      </div>
    </div>
    <!-- 优化后的弹出层结束 -->
  </div>
</template>

<script>
import HuanDeng from '../components/HuanDeng.vue';
import axios from 'axios';

export default {
  name: 'HomePage',
  components:{
    HuanDeng
  },
  data() {
    return {
      showSplashAd: true,
      countdown: 5,
      countdownTimer: null,
      guang_gao: 0,
      secondAdTimer: null,
      tan_chu: 0,
      tan_chu_value: "",
      close_tan_chu_value: "",
      list_data: [], // 存储列表数据
      data_nums: 10, // 每次请求的数据量
      loading: false, // 是否正在加载数据，防止重复请求
      listContainer: null // 用于存储滚动容器的引用
    };
  },
  methods: {
    goList() {
      console.log("跳转到 List");
      this.$router.push("/list");
    },
    goVip() {
      console.log("跳转到 Vip");
      this.$router.push("/vip");
    },
    goMy() {
      console.log("跳转到 My");
      this.$router.push("/my");
    },
    // --- 数据获取逻辑 ---
    // 获取更多数据（增加数量并调用getData）
    getMoveData() {
      // 如果已经在加载，则不再触发
      if (this.loading) {
        console.log("已在加载中，忽略本次请求");
        return;
      }

      console.log("准备获取更多数据...");
      this.data_nums += 6; // 每次增加6条
      this.getData(); // 调用核心获取数据方法
    },
    // 核心数据获取方法
    getData() {
      // 开始加载，设置状态
      this.loading = true;
      console.log(`开始获取数据，请求 ${this.data_nums} 条...`);
      
      // *** 注意：请将下面的 key 替换为你自己的 TianAPI Key ***
      const key = "3dbcba81c37a99e937d8aabf002c51dc"; 
      const url = `https://apis.tianapi.com/esports/index?key=${key}&num=${this.data_nums}`;

      axios.get(url)
        .then((res) => {
          console.log('数据获取成功:', res.data);
          if (res.data.code === 200 && res.data.result && res.data.result.newslist) {
             // 成功获取数据，更新列表 (注意：这里是覆盖更新，如果你想追加，需要调整逻辑)
             // 根据接口返回，如果返回的是全部最新的N条数据，则直接赋值即可
             // 如果接口支持分页追加，则此处逻辑需调整
             this.list_data = res.data.result.newslist; 
          } else {
             console.error("API 返回格式不符合预期或出错:", res.data.msg || res.data);
             // 可在此处添加用户提示
          }
        })
        .catch((error) => {
          console.error("数据获取失败:", error);
           // 可在此处添加用户提示
        })
        .finally(() => {
          console.log("数据获取流程结束");
          // 使用 $nextTick 确保 DOM 更新后再设置 loading 状态
          this.$nextTick(() => {
             // 设置一个短暂的延迟再允许下次加载，模拟缓冲
             setTimeout(() => {
               this.loading = false;
               console.log("加载状态重置，可以接受下一次加载请求");
             }, 1000); // 1秒后允许再次加载，可根据需要调整
          });
        });
    },
    // --- 弹窗逻辑 ---
    TanChu() {
      console.log("点击弹出层");
      this.close_tan_chu_value = "close_tan_chu_style";
      this.tan_chu_value = "tan_chu_style";
      this.tan_chu = 1;
    },
    CloseTanChu() {
      this.tan_chu_value = "hui_tan_chu_style";
      this.close_tan_chu_value = "hui_close_tan_chu_style";
      setTimeout(() => {
        this.tan_chu = 0;
      }, 300);
    },
    // --- 广告逻辑 ---
    closeGuangGao() {
      this.guang_gao = 0;
    },
    skipAd() {
      this.showSplashAd = false;
      clearInterval(this.countdownTimer);
      this.secondAdTimer = setTimeout(() => {
        this.guang_gao = 1;
      }, 5000);
    },
    startCountdown() {
      this.countdownTimer = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          this.skipAd();
        }
      }, 1000);
    },
    // --- 滚动监听逻辑 ---
    // 处理滚动事件
    handleScroll(event) {
      // console.log("滚动事件被触发"); // 可用于调试，但生产环境建议移除或使用更高效的日志方式
      const container = event.target;
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;

      // 计算距离底部的距离
      const distanceToBottom = scrollHeight - scrollTop - clientHeight;
      // console.log("距离底部:", distanceToBottom); // 调试用

      // 当距离底部小于某个阈值（例如100px）且未在加载中时，触发加载更多
      if (distanceToBottom < 100 && !this.loading) { // 阈值设为100px
         console.log("接近底部，尝试加载更多数据...");
         this.getMoveData(); // 触发加载更多
      }
    }
  },
  mounted() {
    console.log("组件已挂载");
    // 1. 开始开屏广告倒计时
    this.startCountdown();

    // 2. 初始化加载数据
    this.getData();

    // 3. 获取滚动容器的引用并添加滚动监听器
    this.listContainer = this.$el.querySelector('.list_style'); // 精确选择内容区域
    if (this.listContainer) {
      console.log("找到滚动容器，添加滚动监听");
      this.listContainer.addEventListener('scroll', this.handleScroll);
    } else {
      console.error("未找到滚动容器 .list_style");
    }
  },
  beforeUnmount() { // Vue 3 写法，如果是 Vue 2 应该是 beforeDestroy
    console.log("组件即将销毁");
    // 清除定时器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
    }
    if (this.secondAdTimer) {
      clearTimeout(this.secondAdTimer);
    }
    // 移除滚动监听器，防止内存泄漏
    if (this.listContainer) {
      console.log("移除滚动监听器");
      this.listContainer.removeEventListener('scroll', this.handleScroll);
    }
  }
}
</script>

<style>
  /* 优化现有布局 */
.content-wrapper {
  display: flex;
  flex-wrap: wrap;
  padding: 8px;
  background: #f5f5f5;
}

.content-card {
  width: 50%;
  padding: 4px;
  box-sizing: border-box;
}

.card-image {
  width: 100%;
  aspect-ratio: 16/9;
  border-radius: 8px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-title {
  font-size: 13px;
  line-height: 1.4;
  margin-top: 6px;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 36px;
}
/* 开屏广告样式优化 */
.splash-ad {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #FB7299 0%, #ff85a2 50%, #ffffff 100%);
  z-index: 990;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeIn 0.5s ease-out;
}

.ad-content {
  text-align: center;
  color: #333;
  width: 90%;
  max-width: 400px;
}

.ad-image-container {
  margin: 0 auto 30px;
  width: 200px;
  height: 200px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(251, 114, 153, 0.3);
  animation: imageFloat 3s ease-in-out infinite;
  background: white;
  padding: 10px;
}

.ad-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 15px;
  transition: transform 0.3s ease;
}

.ad-image:hover {
  transform: scale(1.05);
}

.ad-logo {
  margin-bottom: 20px;
  animation: bounce 2s infinite;
}

.ad-text {
  margin-bottom: 30px;
}

.ad-content h2 {
  font-size: 28px;
  margin-bottom: 15px;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
}

.ad-content p {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 0;
}

.ad-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
}

.countdown {
  font-size: 16px;
  color: white;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.tanchudianji{
  background-color: #FB7299;
  z-index: -1;
}
.Texas{
  display: flex;
  margin-left: -50px;
}
.skip-btn {
  padding: 10px 24px;
  background: rgba(255, 255, 255, 0.9);
  color: #FB7299;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(251, 114, 153, 0.3);
}

.skip-btn:hover {
  background: white;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(251, 114, 153, 0.4);
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes imageFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .ad-image-container {
    width: 150px;
    height: 150px;
  }
  
  .ad-content h2 {
    font-size: 24px;
  }
  
  .ad-controls {
    flex-direction: column;
    gap: 10px;
  }
}

* {
  margin: 0;
  padding: 0;
}

.guang_gao_style {
  position: fixed;
  top: 0px;
  width: 100%;
  height: 100vh;
  background-color: rgba(26, 26, 26, 0.6);
  z-index: 100;
}

.guang_gao_img_style{
  animation: guanggaoAnimation 1s ease-in-out forwards;
}

@keyframes guanggaoAnimation {
  0% {
    transform: scale(0) rotate(-90deg);
  }  
  100% {
    transform: scale(1) rotate(360deg);
  }
}

.guang_gao_show_style{
  position: fixed;
  top: 25vh;
  width: 80%;
  height: 388px;
  left: 8%;
  z-index: 100;
}

.close_guang_gao_show_style{
  position: fixed;
  top: 16vh;
  right: 38px;
  width: 60px;
  height: 60px;
}

.dbwz {
  margin-top: -2px;
  font-size: 12px;
}

.head_style {
  color: rgb(216, 210, 210);
  width: 100%;
  height: 5vh;
  background-color: #FB7299;
  position: absolute;
  top: 0px;
  overflow: hidden;
}

/* 优化后的弹出层样式 */
.tan_chu_style {
  width: 90%;
  max-width: 400px;
  height: auto;
  max-height: 70vh;
  background-color: #ffffff;
  position: fixed;
  z-index: 1000;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: popupShow 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.hui_tan_chu_style {
  width: 90%;
  max-width: 400px;
  height: auto;
  max-height: 70vh;
  background-color: #ffffff;
  position: fixed;
  z-index: 1000;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: popupHide 0.3s ease-in forwards;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 弹出层头部 */
.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
  background: linear-gradient(135deg, #FB7299 0%, #ff85a2 100%);
}

.popup-title {
  font-size: 18px;
  font-weight: 600;
  color: white;
  margin: 0;
}

.popup-close-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.popup-close-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}

/* 弹出层内容 */
.popup-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background: #fafafa;
}

.content-section {
  margin-bottom: 24px;
}

.content-section:last-child {
  margin-bottom: 0;
}

.content-section h4 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.content-section p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-list li {
  font-size: 14px;
  color: #666;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.feature-list li:last-child {
  border-bottom: none;
}

/* 弹出层底部 */
.popup-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid #f0f0f0;
  background: white;
}

.popup-action-btn {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.popup-action-btn.primary {
  background: linear-gradient(135deg, #FB7299 0%, #ff85a2 100%);
  color: white;
}

.popup-action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(251, 114, 153, 0.4);
}

.popup-action-btn.secondary {
  background: #f5f5f5;
  color: #666;
  border: 1px solid #e0e0e0;
}

.popup-action-btn.secondary:hover {
  background: #e8e8e8;
  transform: translateY(-1px);
}

/* 遮罩层样式 */
.close_tan_chu_style {
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  position: fixed;
  z-index: 999;
  top: 0px;
  left: 0px;
  animation: maskShow 0.4s ease-out;
  backdrop-filter: blur(4px);
}

.hui_close_tan_chu_style {
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  position: fixed;
  z-index: 999;
  top: 0px;
  left: 0px;
  animation: maskHide 0.3s ease-in forwards;
  backdrop-filter: blur(4px);
}

/* 动画定义 */
@keyframes popupShow {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes popupHide {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.8);
  }
}

@keyframes maskShow {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes maskHide {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .tan_chu_style,
  .hui_tan_chu_style {
    width: 95%;
    max-height: 80vh;
    border-radius: 12px;
  }
  
  .popup-header {
    padding: 16px 20px;
  }
  
  .popup-content {
    padding: 20px;
  }
  
  .popup-footer {
    padding: 16px 20px;
    flex-direction: column;
  }
  
  .popup-action-btn {
    padding: 14px 20px;
  }
}

.list_style {
  color: rgb(255, 255, 255);
  width: 100%;
  overflow-x: hidden;
  overflow-y: scroll;
  background-color: rgb(255, 255, 255);
  height: 90vh;
  position: absolute;
  top: 5vh
}

.list_style-show {
  height: 88px;
  width: 100%;
}
.class_bottom_style{
  height: 288px;
  font-size: 20px;
  width: 100%;
  text-align: center;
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


</style>