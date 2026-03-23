<template>
  <div class="home">
    <header class="header">
      <h1>医疗保障信息采集系统</h1>
    </header>

    <div class="categories">
      <button
        v-for="cat in categories"
        :key="cat.name"
        :class="['category-btn', { active: selectedCategory === cat.name }]"
        @click="selectCategory(cat.name)"
      >
        {{ getCategoryName(cat.name) }} ({{ cat.count }})
      </button>
    </div>

    <div class="doc-list">
      <div v-for="doc in docs" :key="doc.id" class="doc-item" @click="goToDetail(doc.id)">
        <span class="doc-date">{{ doc.date }}</span>
        <span class="doc-title">{{ doc.title }}</span>
        <span class="doc-category">{{ getCategoryName(doc.category) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { docsApi, type CategoryInfo, type DocInfo } from "../api/docs";

const router = useRouter();
const categories = ref<CategoryInfo[]>([]);
const docs = ref<DocInfo[]>([]);
const selectedCategory = ref("");

const categoryMap: Record<string, string> = {
  guangxi: "广西医保",
  policy: "国家政策",
  drugs: "药品信息",
  materials: "耗材信息",
  services: "服务信息",
};

const getCategoryName = (name: string) => categoryMap[name] || name;

const loadCategories = async () => {
  categories.value = await docsApi.getCategories();
};

const loadDocs = async (category?: string) => {
  if (category) {
    docs.value = await docsApi.getDocsByCategory(category, 10);
  } else {
    const allDocs = await docsApi.getAllDocs();
    docs.value = allDocs.slice(0, 10);
  }
};

const selectCategory = async (category: string) => {
  selectedCategory.value = selectedCategory.value === category ? "" : category;
  await loadDocs(selectedCategory.value);
};

const goToDetail = (id: string) => {
  router.push(`/doc/${id}`);
};

onMounted(async () => {
  await loadCategories();
  await loadDocs();
});
</script>

<style scoped>
/* 定义亮色模式变量（默认） */
.home {
  --bg-primary: #ffffff;
  --bg-secondary: #f9f9f9;
  --text-primary: #1a1a2e;
  --text-secondary: #4a5568;
  --border-color: #e2e8f0;
  --border-hover: #4a90d9;
  --btn-bg: #ffffff;
  --btn-hover: #f1f5f9;
  --btn-active: #4a90d9;
  --btn-active-text: #ffffff;
  --category-text: #4a90d9;

  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

/* 检测系统黑暗模式 */
@media (prefers-color-scheme: dark) {
  .home {
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --border-color: #334155;
    --border-hover: #60a5fa;
    --btn-bg: #1e293b;
    --btn-hover: #334155;
    --btn-active: #3b82f6;
    --btn-active-text: #ffffff;
    --category-text: #60a5fa;
  }
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.categories {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.category-btn {
  padding: 10px 20px;
  border: 1px solid var(--border-color);
  background: var(--btn-bg);
  color: var(--text-primary);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.category-btn:hover {
  background: var(--btn-hover);
  border-color: var(--border-hover);
}

.category-btn.active {
  background: var(--btn-active);
  color: var(--btn-active-text);
  border-color: var(--btn-active);
}

.doc-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.doc-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: var(--bg-primary);
}

.doc-item:hover {
  background: var(--bg-secondary);
  border-color: var(--border-hover);
  transform: translateX(2px);
}

.doc-date {
  color: var(--text-secondary);
  width: 100px;
  flex-shrink: 0;
  transition: color 0.3s ease;
}

.doc-title {
  flex: 1;
  font-weight: 500;
  color: var(--text-primary);
}

.doc-category {
  color: var(--category-text);
  font-size: 14px;
  transition: color 0.3s ease;
}
</style>
