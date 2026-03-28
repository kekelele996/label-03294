<template>
  <div class="page-shell about-page">
    <el-card shadow="never" class="about-card panel-glass">
      <p class="about-kicker">ABOUT / ARCHITECTURE SNAPSHOT</p>
      <h2>项目配置与工程能力说明</h2>
      <p class="about-intro">
        该项目采用 Vue 3 + Vite 作为基础框架，围绕路由组织、组件库集成和代码质量治理完成了标准化落地。
        当前结构可直接作为业务项目骨架扩展。
      </p>

      <div class="about-grid">
        <el-card shadow="never" class="mini-card">
          <h3>运行命令</h3>
          <p>
            <code>npm run serve</code> / <code>npm run build</code> /
            <code>npm run lint</code>
          </p>
        </el-card>
        <el-card shadow="never" class="mini-card">
          <h3>路由策略</h3>
          <p>采用 <code>createWebHistory</code>，并设置兜底重定向到首页。</p>
        </el-card>
        <el-card shadow="never" class="mini-card">
          <h3>UI 集成</h3>
          <p>Element Plus 全局注册，可直接在页面组件中使用。</p>
        </el-card>
      </div>

      <el-alert
        title="下一步可继续接入状态管理、接口层和权限模块。"
        type="success"
        :closable="false"
        show-icon
      />
    </el-card>
  </div>
</template>

<style scoped>
.about-page {
  animation: about-in 720ms ease both;
}

.about-card {
  padding: 8px;
}

h2 {
  margin: 6px 0 0;
  font-family: 'Noto Serif SC', serif;
  color: #f8fafc;
  font-size: clamp(1.5rem, 2.4vw, 2.1rem);
}

.about-kicker {
  margin: 0;
  letter-spacing: 0.2em;
  font-size: 0.72rem;
  color: #93c5fd;
}

.about-intro {
  margin: 14px 0 0;
  color: #d9e6f7;
  line-height: 1.9;
}

.about-grid {
  margin: 20px 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.mini-card {
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(148, 163, 184, 0.11);
}

.mini-card h3 {
  margin: 0;
  color: #f8fafc;
  font-size: 1rem;
}

.mini-card p {
  margin: 10px 0 0;
  color: #d9e6f7;
  line-height: 1.7;
}

.mini-card code {
  padding: 2px 6px;
  border-radius: 8px;
  background: rgba(2, 6, 23, 0.46);
  border: 1px solid rgba(186, 230, 253, 0.24);
  color: #fde68a;
}

@media (max-width: 980px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}

@keyframes about-in {
  from {
    transform: translateY(14px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
