import { ref, computed } from 'vue'

// 商品分类常量
const PRODUCT_CATEGORIES = [
  { value: 'all', label: '全部分类' },
  { value: 'electronics', label: '电子' },
  { value: 'clothing', label: '服饰' },
  { value: 'food', label: '食品' }
]

// 排序方式常量
const SORT_OPTIONS = [
  { value: 'default', label: '默认排序' },
  { value: 'priceAsc', label: '价格升序' },
  { value: 'priceDesc', label: '价格降序' }
]

// 库存状态常量
const STOCK_STATUS = {
  AVAILABLE: '在售',
  SOLD_OUT: '售罄'
}

// 本地mock商品数据
const mockProducts = [
  { id: 1, name: 'MacBook Pro 14英寸', price: 14999, category: 'electronics', stockStatus: '在售' },
  { id: 2, name: 'iPhone 15 Pro Max', price: 9999, category: 'electronics', stockStatus: '在售' },
  { id: 3, name: 'AirPods Pro 2代', price: 1899, category: 'electronics', stockStatus: '售罄' },
  { id: 4, name: '夏季新款连衣裙', price: 299, category: 'clothing', stockStatus: '在售' },
  { id: 5, name: '男士商务西装', price: 899, category: 'clothing', stockStatus: '在售' },
  { id: 6, name: '运动休闲卫衣', price: 199, category: 'clothing', stockStatus: '在售' },
  { id: 7, name: '时尚休闲裤', price: 159, category: 'clothing', stockStatus: '售罄' },
  { id: 8, name: '进口牛排套餐', price: 399, category: 'food', stockStatus: '在售' },
  { id: 9, name: '有机坚果礼盒', price: 168, category: 'food', stockStatus: '在售' },
  { id: 10, name: '新鲜水果组合', price: 128, category: 'food', stockStatus: '在售' },
  { id: 11, name: '精品咖啡套装', price: 258, category: 'food', stockStatus: '在售' },
  { id: 12, name: '智能手表 Series 9', price: 3299, category: 'electronics', stockStatus: '在售' }
]

export function useProducts() {
  // 响应式数据
  const products = ref([...mockProducts])
  const selectedCategory = ref('all')
  const searchKeyword = ref('')
  const sortBy = ref('default')
  const currentPage = ref(1)
  const pageSize = ref(6)

  // 根据分类筛选
  const filteredByCategory = computed(() => {
    if (selectedCategory.value === 'all') {
      return products.value
    }
    return products.value.filter(p => p.category === selectedCategory.value)
  })

  // 根据关键词搜索
  const filteredBySearch = computed(() => {
    if (!searchKeyword.value) {
      return filteredByCategory.value
    }
    const keyword = searchKeyword.value.toLowerCase()
    return filteredByCategory.value.filter(p => 
      p.name.toLowerCase().includes(keyword)
    )
  })

  // 根据价格排序
  const sortedProducts = computed(() => {
    const result = [...filteredBySearch.value]
    
    if (sortBy.value === 'priceAsc') {
      return result.sort((a, b) => a.price - b.price)
    } else if (sortBy.value === 'priceDesc') {
      return result.sort((a, b) => b.price - a.price)
    }
    
    return result
  })

  // 分页处理
  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return sortedProducts.value.slice(start, end)
  })

  // 总页数
  const totalPages = computed(() => {
    return Math.ceil(sortedProducts.value.length / pageSize.value)
  })

  // 总商品数
  const totalProducts = computed(() => {
    return sortedProducts.value.length
  })

  // 重置页码到第一页
  const resetToFirstPage = () => {
    currentPage.value = 1
  }

  // 监听筛选条件变化，自动重置到第一页
  const watchFilters = () => {
    // 当筛选条件变化时重置页码
    // 这里使用watchEffect会更好，但为了保持composable的简洁性，我们在使用处调用resetToFirstPage
  }

  return {
    // 数据
    products,
    paginatedProducts,
    totalPages,
    totalProducts,
    
    // 筛选状态
    selectedCategory,
    searchKeyword,
    sortBy,
    currentPage,
    pageSize,
    
    // 常量
    PRODUCT_CATEGORIES,
    SORT_OPTIONS,
    STOCK_STATUS,
    
    // 方法
    resetToFirstPage
  }
}
