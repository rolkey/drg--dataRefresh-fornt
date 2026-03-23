<template>
  <div class="detail">
    <button class="back-btn" @click="goBack">← 返回</button>

    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="content">
      <h1>{{ doc?.title }}</h1>
      <div class="meta">
        <span>分类: {{ getCategoryName(doc?.category || "") }}</span>
        <span>日期: {{ doc?.date }}</span>
      </div>
      <!-- 使用 v-html 渲染 markdown -->
      <div class="markdown-body" v-html="renderedMarkdown"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import MarkdownIt from "markdown-it";
import { docsApi, type DocInfo } from "../api/docs";

const route = useRoute();
const router = useRouter();
const doc = ref<DocInfo | null>(null);
const loading = ref(true);
const error = ref("");

// 初始化 markdown-it
const md = new MarkdownIt({
  html: true, // 允许 HTML 标签
  linkify: true, // 自动转换 URL
  typographer: true, // 优化排版
});

// 计算属性，渲染 markdown
const renderedMarkdown = computed(() => {
  return doc.value?.content ? md.render(doc.value.content) : "";
});

const categoryMap: Record<string, string> = {
  guangxi: "广西医保",
  policy: "国家政策",
  drugs: "药品信息",
  materials: "耗材信息",
  services: "服务信息",
};

const getCategoryName = (name: string) => categoryMap[name] || name;

const goBack = () => {
  router.push("/");
};

const loadDoc = async () => {
  loading.value = true;
  error.value = "";
  try {
    doc.value = await docsApi.getDocById(route.params.id as string);
    if (!doc.value) {
      error.value = "文档不存在";
    }
  } catch (e) {
    error.value = "加载失败";
  } finally {
    loading.value = false;
  }
};

onMounted(loadDoc);
</script>

<style scoped>
.detail {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.back-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

.back-btn:hover {
  background: #f5f5f5;
}

.content h1 {
  margin-bottom: 10px;
}

.meta {
  color: #888;
  margin-bottom: 20px;
  display: flex;
  gap: 20px;
}

.loading,
.error {
  text-align: center;
  padding: 40px;
  color: #888;
}

.error {
  color: #e74c3c;
}

/* 添加 markdown 样式 */
.markdown-body {
  line-height: 1.6;
  text-align: left;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
}

.markdown-body :deep(p) {
  margin-top: 0;
  margin-bottom: 16px;
}

.markdown-body :deep(code) {
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 85%;
  background-color: rgba(27, 31, 35, 0.05);
  border-radius: 3px;
}

.markdown-body :deep(pre) {
  padding: 16px;
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  background-color: #f6f8fa;
  border-radius: 3px;
}

.markdown-body :deep(pre code) {
  background-color: transparent;
}
</style>
