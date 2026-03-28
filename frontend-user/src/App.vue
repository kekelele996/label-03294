<template>
  <el-container class="app-shell">
    <el-header class="app-header">
      <div class="brand-wrap">
        <p class="brand-kicker">FRONTEND DESIGN</p>
        <div class="brand-line">
          <span class="brand">Aurora SPA Studio</span>
          <el-tag class="brand-tag" size="small" effect="dark">
            Vue 3 + Element Plus
          </el-tag>
        </div>
      </div>
      <el-menu
        class="top-menu"
        mode="horizontal"
        router
        :ellipsis="false"
        :default-active="$route.path"
      >
        <el-menu-item index="/">欢迎页</el-menu-item>
        <el-menu-item index="/products">商品展示</el-menu-item>
        <el-menu-item index="/about">关于项目</el-menu-item>
      </el-menu>
    </el-header>
    <el-main class="app-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}

.app-header {
  position: sticky;
  top: 14px;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: min(1100px, calc(100vw - 32px));
  margin: 0 auto;
  padding: 12px 20px;
  height: auto;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.34);
  background: rgba(10, 23, 39, 0.64);
  backdrop-filter: blur(18px);
  box-shadow: 0 18px 40px rgba(10, 23, 39, 0.2);
  animation: header-in 600ms ease both;
}

.brand-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.brand-kicker {
  margin: 0;
  letter-spacing: 0.26em;
  font-size: 0.64rem;
  font-weight: 600;
  color: rgba(247, 250, 252, 0.7);
}

.brand-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.brand {
  font-family: 'Noto Serif SC', serif;
  font-size: 1.32rem;
  font-weight: 700;
  color: #f8fafc;
  white-space: nowrap;
}

.brand-tag {
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: linear-gradient(120deg, #f97316, #facc15);
  color: #172554;
}

.top-menu {
  display: inline-flex;
  flex: 0 0 auto;
  width: fit-content;
  max-width: 100%;
  min-width: 0;
  background: transparent;
  --el-menu-bg-color: transparent;
  --el-menu-border-color: transparent;
  --el-menu-hover-bg-color: rgba(255, 255, 255, 0.12);
}

.top-menu :deep(.el-menu) {
  width: auto;
  min-width: 0;
  background: transparent;
}

.top-menu :deep(.el-menu--horizontal) {
  display: flex;
  border-bottom: none;
  background: transparent;
}

.top-menu :deep(.el-menu-item) {
  height: 36px;
  line-height: 36px;
  margin: 0 4px;
  border-radius: 999px;
  color: rgba(241, 245, 249, 0.86);
  transition: all 200ms ease;
}

.top-menu :deep(.el-menu-item:hover) {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

.top-menu :deep(.el-menu-item.is-active) {
  color: #111827;
  background: linear-gradient(120deg, #7dd3fc, #67e8f9);
  border-bottom: none;
}

.app-main {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 54px 24px 34px;
}

@media (max-width: 768px) {
  .app-header {
    top: 10px;
    width: calc(100vw - 20px);
    padding: 12px;
    gap: 12px;
  }

  .brand {
    font-size: 1.08rem;
  }

  .brand-tag {
    font-size: 0.68rem;
  }

  .top-menu {
    width: 100%;
    display: block;
  }

  .top-menu :deep(.el-menu--horizontal) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .top-menu :deep(.el-menu-item) {
    margin: 0;
    justify-content: center;
  }
}

@keyframes header-in {
  from {
    transform: translateY(-16px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
