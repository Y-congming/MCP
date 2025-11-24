<template>
  <div style="display: grid; grid-template-columns: 320px 1.2fr 1fr; gap: 16px; height: 100%;">
    <!-- 知识库列表 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">知识库集合</div>
        <el-button size="small" type="primary" link @click="handleNewKB">新建</el-button>
      </div>

      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <el-empty v-if="knowledgeBases.length === 0" description="暂未创建知识库" :image-size="70" />
        <el-menu
          v-else
          :default-active="activeKBId"
          background-color="transparent"
          text-color="#e5e7eb"
          active-text-color="#38bdf8"
          style="border-right: none;"
          @select="handleSelectKB"
        >
          <el-menu-item v-for="kb in knowledgeBases" :key="kb.id" :index="kb.id">
            <span>{{ kb.name }}</span>
          </el-menu-item>
        </el-menu>
      </div>
    </section>

    <!-- 细节配置 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">向量化与检索配置</div>
        <el-button size="small" type="primary" plain>保存配置</el-button>
      </div>

      <el-form v-if="currentKB" :model="currentKB" label-width="90px" label-position="left" size="small">
        <el-form-item label="名称">
          <el-input v-model="currentKB.name" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="currentKB.description" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="Embedding">
          <el-select v-model="currentKB.embeddingModel">
            <el-option label="默认（从后端配置）" value="default" />
            <el-option label="bge-large-zh" value="bge-large-zh" />
            <el-option label="text-embedding-3-large" value="text-embedding-3-large" />
          </el-select>
        </el-form-item>
        <el-form-item label="索引类型">
          <el-select v-model="currentKB.indexType">
            <el-option label="向量数据库（如 Milvus, PGVector）" value="vector" />
            <el-option label="内存索引（测试用）" value="memory" />
          </el-select>
        </el-form-item>
        <el-form-item label="分块策略">
          <el-input-number v-model="currentKB.chunkSize" :min="256" :max="4096" :step="128" />
          <span style="font-size: 12px; color: #9ca3af; margin-left: 6px;">token 数</span>
        </el-form-item>
        <el-form-item label="检索 TopK">
          <el-input-number v-model="currentKB.topK" :min="1" :max="20" />
        </el-form-item>
      </el-form>

      <div v-else style="font-size: 13px; color: #9ca3af; margin-top: 10px;">
        请先左侧选择一个知识库，或点击“新建”创建。
      </div>
    </section>

    <!-- 文档上传与同步 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">文档与数据源</div>
        <div>
          <el-button size="small" type="primary" plain>上传文件</el-button>
          <el-button size="small" plain>触发重建索引</el-button>
        </div>
      </div>

      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <el-timeline>
          <el-timeline-item v-for="d in mockDocs" :key="d.id" :timestamp="d.time" placement="top" size="small">
            <div style="font-size: 13px; margin-bottom: 4px;">{{ d.name }}</div>
            <div style="font-size: 12px; color: #9ca3af;">{{ d.desc }}</div>
          </el-timeline-item>
        </el-timeline>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';

interface KnowledgeBase {
  id: string;
  name: string;
  description: string;
  embeddingModel: string;
  indexType: 'vector' | 'memory';
  chunkSize: number;
  topK: number;
}

const knowledgeBases = reactive<KnowledgeBase[]>([
  {
    id: 'kb_1',
    name: '产品文档',
    description: '面向内部研发团队的产品与架构说明文档集合',
    embeddingModel: 'bge-large-zh',
    indexType: 'vector',
    chunkSize: 512,
    topK: 5
  },
  {
    id: 'kb_2',
    name: '运维手册',
    description: '平台部署、监控与故障排查手册',
    embeddingModel: 'default',
    indexType: 'vector',
    chunkSize: 768,
    topK: 4
  }
]);

const activeKBId = ref('kb_1');

const currentKB = computed(() => knowledgeBases.find((k) => k.id === activeKBId.value));

const handleNewKB = () => {
  const id = `kb_${Date.now()}`;
  knowledgeBases.push({
    id,
    name: '新知识库',
    description: '',
    embeddingModel: 'default',
    indexType: 'vector',
    chunkSize: 512,
    topK: 5
  });
  activeKBId.value = id;
};

const handleSelectKB = (id: string) => {
  activeKBId.value = id;
};

const mockDocs = [
  {
    id: 'd1',
    name: '平台总体架构.md',
    desc: '来自 Git 仓库同步 · 已完成向量化',
    time: '5 分钟前'
  },
  {
    id: 'd2',
    name: '生产环境应急预案.pdf',
    desc: '手动上传 · 正常可检索',
    time: '1 小时前'
  },
  {
    id: 'd3',
    name: '常见问题 FAQ.xlsx',
    desc: '已开启每日自动同步',
    time: '昨天'
  }
];
</script>


