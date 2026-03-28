import { ref, computed } from 'vue'

const mockProducts = [
  { id: 1, name: 'MacBook Pro', price: 12999, category: '电子', status: '在售' },
  { id: 2, name: 'iPhone 15', price: 6999, category: '电子', status: '在售' },
  { id: 3, name: 'AirPods Pro', price: 1999, category: '电子', status: '售罄' },
  { id: 4, name: '运动T恤', price: 129, category: '服饰', status: '在售' },
  { id: 5, name: '牛仔裤', price: 299, category: '服饰', status: '在售' },
  { id: 6, name: '运动鞋', price: 599, category: '服饰', status: '售罄' },
  { id: 7, name: '有机牛奶', price: 12, category: '食品', status: '在售' },
  { id: 8, name: '进口巧克力', price: 58, category: '食品', status: '在售' },
  { id: 9, name: '咖啡豆', price: 88, category: '食品', status: '在售' },
  { id: 10, name: 'iPad Air', price: 4799, category: '电子', status: '在售' },
  { id: 11, name: '休闲外套', price: 459, category: '服饰', status: '在售' },
  { id: 12, name: '坚果礼盒', price: 168, category: '食品', status: '售罄' },
  { id: 13, name: 'Apple Watch', price: 2999, category: '电子', status: '在售' },
  { id: 14, name: '运动袜', price: 39, category: '服饰', status: '在售' },
  { id: 15, name: '红酒', price: 288, category: '食品', status: '在售' }
]

export function useProducts() {
  const products = ref([...mockProducts])
  const selectedCategory = ref('全部')
  const searchKeyword = ref('')
  const sortOrder = ref('asc')
  const currentPage = ref(1)
  const pageSize = ref(6)

  const categories = ['全部', '电子', '服饰', '食品']

  const filteredProducts = computed(() => {
    let result = [...products.value]

    if (selectedCategory.value !== '全部') {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    if (searchKeyword.value) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchKeyword.value.toLowerCase())
      )
    }

    result.sort((a, b) => {
      return sortOrder.value === 'asc' ? a.price - b.price : b.price - a.price
    })

    return result
  })

  const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return filteredProducts.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredProducts.value.length / pageSize.value)
  })

  const setCategory = (category) => {
    selectedCategory.value = category
    currentPage.value = 1
  }

  const setSearchKeyword = (keyword) => {
    searchKeyword.value = keyword
    currentPage.value = 1
  }

  const setSortOrder = (order) => {
    sortOrder.value = order
  }

  const setCurrentPage = (page) => {
    currentPage.value = page
  }

  return {
    products,
    selectedCategory,
    searchKeyword,
    sortOrder,
    currentPage,
    pageSize,
    categories,
    filteredProducts,
    paginatedProducts,
    totalPages,
    setCategory,
    setSearchKeyword,
    setSortOrder,
    setCurrentPage
  }
}
