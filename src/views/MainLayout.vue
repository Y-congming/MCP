<template>
  <div class="glass-panel" style="display: flex; height: 100%;">
    <aside
      style="
        width: 240px;
        border-right: 1px solid rgba(148, 163, 184, 0.2);
        padding: 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 18px;
      "
    >
      <div style="display: flex; align-items: center; gap: 10px;">
        <div
          style="
            width: 32px;
            height: 32px;
            border-radius: 999px;
            background: radial-gradient(circle at 30% 0, #38bdf8, #4f46e5);
          "
        ></div>
        <div>
          <div style="font-weight: 600; letter-spacing: 0.03em;">MCP-RAG-LLM</div>
          <div style="font-size: 12px; color: #9ca3af;">统一大模型工作台</div>
        </div>
      </div>

      <el-menu
        :default-active="activeMenu"
        background-color="transparent"
        text-color="#e5e7eb"
        active-text-color="#38bdf8"
        class="scroll-y"
        style="flex: 1 1 auto; border-right: none;"
        @select="onSelect"
      >
        <el-menu-item index="chat">
          <el-icon><ChatDotRound /></el-icon>
          <span>对话中心</span>
        </el-menu-item>
        <el-menu-item index="rag">
          <el-icon><Collection /></el-icon>
          <span>知识库 & RAG</span>
        </el-menu-item>
        <el-menu-item index="mcp">
          <el-icon><Cpu /></el-icon>
          <span>MCP 工具管理</span>
        </el-menu-item>
        <el-menu-item index="settings">
          <el-icon><Setting /></el-icon>
          <span>系统设置</span>
        </el-menu-item>
      </el-menu>

      <div style="font-size: 12px; color: #9ca3af;">
        <div>当前环境：<strong>开发</strong></div>
        <div style="opacity: 0.7;">后端地址可在“系统设置”中配置</div>
      </div>
    </aside>

    <main style="flex: 1; padding: 18px 20px 18px 18px; display: flex; flex-direction: column; gap: 14px;">
      <header style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
        <div>
          <div style="font-size: 20px; font-weight: 600;">{{ title }}</div>
          <div style="font-size: 13px; color: #9ca3af;">{{ subtitle }}</div>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <el-select v-model="currentModel" size="small" style="width: 220px;">
            <el-option v-for="m in models" :key="m.value" :label="m.label" :value="m.value" />
          </el-select>
          <el-button size="small" plain type="primary">新建会话</el-button>
        </div>
      </header>

      <section class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <slot />
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ChatDotRound, Collection, Cpu, Setting } from '@element-plus/icons-vue';

const router = useRouter();
const route = useRoute();

const activeMenu = computed(() => (route.name as string) || 'chat');

const title = computed(() => (route.meta.title as string) || '对话中心');
const subtitle = computed(() => {
  if (route.name === 'chat') return '统一管理多个大模型与 MCP 工具的智能对话';
  if (route.name === 'rag') return '构建企业知识库与检索增强生成（RAG）流水线';
  if (route.name === 'mcp') return '集中管理 MCP 工具，打通外部系统能力';
  if (route.name === 'settings') return '平台级别配置、访问密钥与观测监控';
  return '';
});

const models = [
  { label: '默认模型（来自后端配置）', value: 'default' },
  { label: 'OpenAI GPT-4.1', value: 'gpt-4.1' },
  { label: 'DeepSeek-R1', value: 'deepseek-r1' },
  { label: '本地模型：Qwen-2.5', value: 'qwen-2.5' }
];

const currentModel = ref('default');

const onSelect = (index: string) => {
  router.push({ name: index as any });
};
</script>


