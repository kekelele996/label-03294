<script setup>
import { useProducts } from '../composables/useProducts'
import { useRouter } from 'vue-router'
import { Search, ShoppingBag } from '@element-plus/icons-vue'

const router = useRouter()
const {
  categories,
  selectedCategory,
  searchKeyword,
  sortOrder,
  currentPage,
  paginatedProducts,
  totalPages,
  setCategory,
  setSearchKeyword,
  setSortOrder,
  setCurrentPage
} = useProducts()

const goBack = () => {
  router.push('/')
}
</script>

<template>
  <div class="page-shell products-page">
    <div class="page-header">
      <el-button @click="goBack" icon="ArrowLeft">返回首页</el-button>
      <h1 class="page-title">商品展示</h1>
    </div>

    <el-card class="filter-panel panel-glass" shadow="never">
      <div class="filter-row">
        <div class="filter-item">
          <span class="filter-label">分类：</span>
          <el-select v-model="selectedCategory" @change="setCategory" placeholder="选择分类">
            <el-option v-for="cat in categories" :key="cat" :label="cat" :value="cat" />
          </el-select>
        </div>

        <div class="filter-item">
          <span class="filter-label">搜索：</span>
          <el-input
            v-model="searchKeyword"
            placeholder="输入商品名称"
            clearable
            @input="setSearchKeyword"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>

        <div class="filter-item">
          <span class="filter-label">排序：</span>
          <el-radio-group v-model="sortOrder" @change="setSortOrder">
            <el-radio-button value="asc">价格升序</el-radio-button>
            <el-radio-button value="desc">价格降序</el-radio-button>
          </el-radio-group>
        </div>
      </div>
    </el-card>

    <div class="products-grid">
      <el-card
        v-for="product in paginatedProducts"
        :key="product.id"
        class="product-card panel-glass"
        :class="{ 'sold-out': product.status === '售罄' }"
        shadow="never"
      >
        <div class="product-image">
          <el-icon :size="48"><ShoppingBag /></el-icon>
        </div>
        <div class="product-info">
          <h3 class="product-name">{{ product.name }}</h3>
          <p class="product-category">
            <el-tag size="small" type="info">{{ product.category }}</el-tag>
            <el-tag
              size="small"
              :type="product.status === '在售' ? 'success' : 'danger'"
            >
              {{ product.status }}
            </el-tag>
          </p>
          <p class="product-price">¥{{ product.price.toLocaleString() }}</p>
          <el-button
            type="primary"
            :disabled="product.status === '售罄'"
            block
          >
            查看详情
          </el-button>
        </div>
      </el-card>
    </div>

    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="6"
        :total="totalPages * 6"
        layout="prev, pager, next"
        @current-change="setCurrentPage"
      />
    </div>
  </div>
</template>

<style scoped>
.products-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: rise-in 700ms ease both;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  margin: 0;
  color: #f8fafc;
  font-family: 'Noto Serif SC', serif;
}

.filter-panel {
  padding: 20px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: center;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  color: #e2e8f0;
  white-space: nowrap;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.product-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
}

.product-card:hover:not(.sold-out) {
  transform: translateY(-4px);
}

.product-card.sold-out {
  opacity: 0.5;
  filter: grayscale(100%);
}

.product-image {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.4);
  border-radius: 16px;
  margin-bottom: 16px;
  color: #7dd3fc;
}

.product-info {
  width: 100%;
}

.product-name {
  margin: 0 0 12px;
  color: #f8fafc;
  font-size: 1.1rem;
}

.product-category {
  margin: 0 0 12px;
  display: flex;
  gap: 8px;
  justify-content: center;
}

.product-price {
  margin: 0 0 16px;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fde68a;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.pagination-wrapper :deep(.el-pagination) {
  --el-pagination-text-color: #e2e8f0;
}

@media (max-width: 980px) {
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (max-width: 640px) {
  .products-grid {
    grid-template-columns: 1fr;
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
