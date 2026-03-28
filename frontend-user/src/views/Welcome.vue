<script setup>
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const checklist = [
  { label: 'Vue Router 默认首页', value: '已启用' },
  { label: 'Element Plus 全局注册', value: '已启用' },
  { label: '开发环境热重载', value: '已启用' },
]

const featureCards = [
  {
    code: '01',
    title: '结构化入口',
    desc: '入口文件统一接入路由、组件库与全局视觉变量，便于业务持续扩展。',
  },
  {
    code: '02',
    title: '组件化页面',
    desc: '欢迎页与说明页分离，路由清晰，支持后续模块独立演进。',
  },
  {
    code: '03',
    title: '工程可验证',
    desc: '已配置 lint 与构建命令，保证页面升级后仍可稳定交付。',
  },
]

const showGreeting = () => {
  ElMessage.success('交互成功，当前页面视觉与组件状态均正常')
}

const goToAbout = () => {
  router.push('/about')
}

const goToProducts = () => {
  router.push('/products')
}
</script>

<template>
  <div class="page-shell welcome-page">
    <section class="hero-grid">
      <article class="hero panel-glass">
        <p class="eyebrow">WELCOME / EXPERIENCE LAYER</p>
        <h1 class="title">欢迎来到更具表现力的 Vue 3 单页应用</h1>
        <p class="intro">
          这个版本以“科技编辑风”为核心，强化了色彩氛围、信息层级和动效节奏。
          在保留原有技术栈的同时，让首页更适合展示项目能力与交互质感。
        </p>

        <div class="actions">
          <el-button type="primary" size="large" round @click="showGreeting">
            开始交互测试
          </el-button>
          <el-button class="ghost-btn" size="large" round @click="goToProducts">
            查看商品列表
          </el-button>
          <el-button class="ghost-btn" size="large" round @click="goToAbout">
            查看项目说明
          </el-button>
        </div>

        <div class="tags">
          <el-tag effect="plain">Vue 3</el-tag>
          <el-tag effect="plain">Element Plus</el-tag>
          <el-tag effect="plain">Vite HMR</el-tag>
        </div>
      </article>

      <el-card class="status panel-glass" shadow="never">
        <template #header>
          <div class="status-head">
            <span class="status-title">系统状态</span>
            <span class="status-mark">ONLINE</span>
          </div>
        </template>

        <div class="status-row">
          <span>UI 渲染稳定度</span>
          <strong>98%</strong>
        </div>
        <el-progress
          :percentage="98"
          :show-text="false"
          color="#38bdf8"
        />

        <ul class="checklist">
          <li v-for="item in checklist" :key="item.label">
            <span>{{ item.label }}</span>
            <b>{{ item.value }}</b>
          </li>
        </ul>
      </el-card>
    </section>

    <section class="feature-grid">
      <el-card
        v-for="card in featureCards"
        :key="card.code"
        class="feature-card panel-glass"
        shadow="never"
      >
        <p class="feature-code">{{ card.code }}</p>
        <h3>{{ card.title }}</h3>
        <p>{{ card.desc }}</p>
      </el-card>
    </section>
  </div>
</template>

<style scoped>
.welcome-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: rise-in 700ms ease both;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 20px;
}

.hero {
  padding: 28px;
  position: relative;
  overflow: hidden;
}

.hero::after {
  content: '';
  position: absolute;
  right: -80px;
  bottom: -80px;
  width: 220px;
  height: 220px;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(248, 250, 252, 0.42), transparent 65%);
  pointer-events: none;
}

.eyebrow {
  margin: 0 0 10px;
  letter-spacing: 0.22em;
  font-size: 0.72rem;
  color: #bae6fd;
  font-weight: 600;
}

.title {
  margin: 0;
  font-family: 'Noto Serif SC', serif;
  font-size: clamp(1.8rem, 3vw, 2.7rem);
  line-height: 1.25;
  color: #f8fafc;
}

.intro {
  margin: 18px 0 0;
  line-height: 1.9;
  color: #d7e2f1;
  max-width: 58ch;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 26px;
}

.ghost-btn {
  border-color: rgba(125, 211, 252, 0.45);
  color: #e2e8f0;
  background: rgba(15, 23, 42, 0.4);
}

.actions :deep(.ghost-btn.el-button:hover) {
  border-color: rgba(125, 211, 252, 0.65);
  transform: translateY(-1px);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.tags :deep(.el-tag) {
  color: #e2e8f0;
  border-color: rgba(255, 255, 255, 0.26);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(6px);
}

.status {
  padding: 8px;
}

.status-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.status-title {
  font-size: 1rem;
  font-weight: 600;
  color: #f8fafc;
}

.status-mark {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  color: #0f172a;
  background: linear-gradient(120deg, #22d3ee, #facc15);
  padding: 4px 10px;
  border-radius: 999px;
}

.status-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
  color: #dce8f8;
}

.status-row strong {
  font-size: 1.2rem;
  color: #fef3c7;
}

.checklist {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.checklist li {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(148, 163, 184, 0.12);
  color: #e2e8f0;
}

.checklist b {
  color: #fde68a;
  font-weight: 600;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.feature-card {
  padding: 6px;
}

.feature-code {
  margin: 0 0 10px;
  letter-spacing: 0.18em;
  font-size: 0.72rem;
  color: #7dd3fc;
}

h3 {
  margin: 0;
  color: #f8fafc;
}

.feature-card p {
  color: #d7e2f1;
  line-height: 1.75;
}

@media (max-width: 980px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    padding: 22px;
  }
}

@keyframes rise-in {
  from {
    transform: translateY(18px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
