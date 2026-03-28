<script setup>
import { useProducts } from '../composables/useProducts'
import { ElMessage } from 'element-plus'
import { Search, ShoppingBag, DocumentRemove } from '@element-plus/icons-vue'

const {
  paginatedProducts,
  totalPages,
  totalProducts,
  selectedCategory,
  searchKeyword,
  sortBy,
  currentPage,
  PRODUCT_CATEGORIES,
  SORT_OPTIONS,
  STOCK_STATUS,
  resetToFirstPage
} = useProducts()

// 处理分类变化
const handleCategoryChange = () => {
  resetToFirstPage()
}

// 处理搜索关键词变化
const handleSearchChange = () => {
  resetToFirstPage()
}

// 处理排序变化
const handleSortChange = () => {
  resetToFirstPage()
}

// 查看详情
const viewDetail = (product) => {
  ElMessage.info(`查看 ${product.name} 详情`)
}

// 获取分类标签
const getCategoryLabel = (category) => {
  const cat = PRODUCT_CATEGORIES.find(c => c.value === category)
  return cat ? cat.label : category
}
</script>

<template>
  <div class="page-shell products-page">
    <div class="page-header">
      <h1 class="page-title">商品展示</h1>
      <p class="page-subtitle">共 {{ totalProducts }} 件商品</p>
    </div>

    <!-- 筛选和搜索区域 -->
    <div class="filter-panel">
      <div class="filter-row">
        <div class="filter-item">
          <label class="filter-label">分类筛选:</label>
          <el-select 
            v-model="selectedCategory" 
            placeholder="选择分类"
            @change="handleCategoryChange"
            style="width: 150px"
          >
            <el-option
              v-for="category in PRODUCT_CATEGORIES"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
        </div>

        <div class="filter-item">
          <label class="filter-label">排序方式:</label>
          <el-select 
            v-model="sortBy" 
            placeholder="选择排序"
            @change="handleSortChange"
            style="width: 150px"
          >
            <el-option
              v-for="option in SORT_OPTIONS"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </div>

        <div class="filter-item search-item">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索商品名称..."
            @input="handleSearchChange"
            clearable
            style="width: 250px"
          >
            <template #prefix>
              <el-icon class="el-icon--left"><Search /></el-icon>
            </template>
          </el-input>
        </div>
      </div>
    </div>

    <!-- 商品列表 -->
    <div class="products-grid">
      <div 
        v-for="product in paginatedProducts" 
        :key="product.id" 
        class="product-card"
        :class="{ 'sold-out': product.stockStatus === STOCK_STATUS.SOLD_OUT }"
      >
        <el-card shadow="hover" class="product-card-inner">
          <div class="product-image">
            <el-icon size="64"><ShoppingBag /></el-icon>
          </div>
          
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <div class="product-price">¥ {{ product.price.toLocaleString() }}</div>
            <div class="product-meta">
              <el-tag size="small" class="category-tag">
                {{ getCategoryLabel(product.category) }}
              </el-tag>
              <el-tag 
                size="small" 
                :type="product.stockStatus === STOCK_STATUS.SOLD_OUT ? 'danger' : 'success'"
              >
                {{ product.stockStatus }}
              </el-tag>
            </div>
            <el-button 
              type="primary" 
              size="small" 
              class="detail-btn"
              :disabled="product.stockStatus === STOCK_STATUS.SOLD_OUT"
              @click="viewDetail(product)"
            >
              查看详情
            </el-button>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="paginatedProducts.length === 0" class="empty-state">
      <el-icon size="80" class="empty-icon"><DocumentRemove /></el-icon>
      <p>没有找到符合条件的商品</p>
    </div>

    <!-- 分页 -->
    <div v-if="totalPages > 1" class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="6"
        :total="totalProducts"
        layout="prev, pager, next, total"
        @current-change="resetToFirstPage"
      />
    </div>
  </div>
</template>

<style scoped>
.products-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.page-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 10px;
}

.page-subtitle {
  color: #666;
}

.filter-panel {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  font-weight: 500;
  color: #333;
  white-space: nowrap;
}

.search-item {
  margin-left: auto;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.product-card {
  transition: all 0.3s ease;
}

.product-card.sold-out {
  opacity: 0.6;
}

.product-card.sold-out .product-card-inner {
  background-color: #f5f5f5;
}

.product-card-inner {
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
}

.product-image {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 150px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin: -20px -20px 20px -20px;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.product-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0;
  line-height: 1.4;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #e74c3c;
}

.product-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.category-tag {
  background-color: #e3f2fd;
  color: #1976d2;
  border: none;
}

.detail-btn {
  margin-top: auto;
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-icon {
  margin-bottom: 20px;
  color: #ddd;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .search-item {
    margin-left: 0;
    width: 100%;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
