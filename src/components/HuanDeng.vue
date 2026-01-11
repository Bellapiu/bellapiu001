<template>
  <div class="carousel-container" ref="carouselWrapper">
    <el-carousel 
      ref="carousel"
      indicator-position="outside" 
      :height="mobileHeight"
      trigger="click"
      :interval="4000"
      :autoplay="true"
    >
      <el-carousel-item v-for="(item, index) in HuanDengImg" :key="index">
        <div class="image-wrapper">
          <img :src="item.img" :alt="item.alt" class="carousel-img">
        </div>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script>
import img1 from '@/assets/img/鸣潮幻灯.png'
import img2 from '@/assets/img/唐顿庄园.png'
import img3 from '@/assets/img/诺奖.png'

export default {
  name: 'HuanDeng',
  data() {
    // HuanDeng组件的数据对象，定义幻灯片相关的状态
    return {
      // 移动端幻灯片高度，默认为220px
      mobileHeight: '220px',
      // 幻灯片图片数组，包含图片路径和替代文本
      HuanDengImg: [
        { img: img1, alt: "鸣潮幻灯" },
        { img: img2, alt: "唐顿庄园" },
        { img: img3, alt: "诺奖" },
      ],
      // 触摸事件起始X坐标，用于计算滑动手势
      touchStartX: 0,
      // 触摸事件结束X坐标，用于计算滑动手势
      touchEndX: 0,
    }
  },
  mounted() {
    this.adjustHeight();
    window.addEventListener('resize', this.adjustHeight);

    const wrapper = this.$refs.carouselWrapper;
    if (wrapper) {
      // 触摸事件（移动端）
      wrapper.addEventListener('touchstart', this.handleTouchStart, { passive: true });
      wrapper.addEventListener('touchend', this.handleTouchEnd, { passive: true });

      // 鼠标事件（桌面端拖拽）
      wrapper.addEventListener('mousedown', this.handleMouseDown);
    }

    // 全局监听 mouseup，避免鼠标移出区域后无法释放
    document.addEventListener('mouseup', this.handleMouseUp);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.adjustHeight);

    const wrapper = this.$refs.carouselWrapper;
    if (wrapper) {
      wrapper.removeEventListener('touchstart', this.handleTouchStart);
      wrapper.removeEventListener('touchend', this.handleTouchEnd);
      wrapper.removeEventListener('mousedown', this.handleMouseDown);
    }

    document.removeEventListener('mouseup', this.handleMouseUp);
  },
  methods: {
    adjustHeight() {
      const width = window.innerWidth;
      if (width < 480) {
        this.mobileHeight = '220px';
      } else if (width < 768) {
        this.mobileHeight = '220px';
      } else if (width < 1024) {
        this.mobileHeight = '280px';
      } else {
        this.mobileHeight = '320px';
      }
    },
    handleTouchStart(e) {
      this.touchStartX = e.changedTouches[0].clientX;
    },
    handleTouchEnd(e) {
      this.touchEndX = e.changedTouches[0].clientX;
      this.handleSwipe();
    },
    handleMouseDown(e) {
      this.touchStartX = e.clientX;
      // 监听全局 mousemove，确保拖拽不中断
      document.addEventListener('mousemove', this.handleMouseMove);
    },
    handleMouseMove(e) {
      this.touchEndX = e.clientX;
    },
    handleMouseUp() {
      // 移除 mousemove 监听
      document.removeEventListener('mousemove', this.handleMouseMove);
      this.handleSwipe();
    },
    handleSwipe() {
      const minSwipeDistance = 50;
      const diff = this.touchStartX - this.touchEndX;

      if (Math.abs(diff) < minSwipeDistance) return;

      const carousel = this.$refs.carousel;
      if (!carousel) return;

      const current = carousel.activeIndex;
      const total = this.HuanDengImg.length;

      if (diff > 0) {
        // 左滑 → 下一张
        carousel.setActiveItem((current + 1) % total);
      } else {
        // 右滑 → 上一张
        carousel.setActiveItem((current - 1 + total) % total);
      }
    }
  }
}
</script>

<style scoped>
/* 基础容器 */
.carousel-container {
  width: 100%;
  margin: 0;
  padding: 8px 0;
  background-color: transparent;
}

/* 图片容器 */
.image-wrapper {
  width: 100%;
  height: 100%;
  padding: 8px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 图片样式 */
.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background-color: #f5f5f5;
  min-height: 100px;
  animation: fadeIn 0.5s ease-out;
}

/* 轮播图容器 */
:deep(.el-carousel) {
  width: 100%;
  position: relative;
}

:deep(.el-carousel__container) {
  height: 100%;
}

/* 指示器 - Element UI 风格横条 */
:deep(.el-carousel__indicators) {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 2;
}

:deep(.el-carousel__indicator) {
  display: inline-block;
  margin: 0 4px;
  padding: 0;
}

:deep(.el-carousel__button) {
  width: 20px;
  height: 2px;
  background-color: #d3d3d3;
  border: none;
  outline: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

:deep(.el-carousel__indicator.is-active .el-carousel__button) {
  background-color: #fb7299;
}

/* 隐藏箭头（保持简洁，尤其在移动端） */
:deep(.el-carousel__arrow) {
  display: none !important;
}

/* 触摸优化 */
.image-wrapper {
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

/* 加载淡入动画 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>