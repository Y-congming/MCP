<template>
  <div class="glass-panel" style="padding: 16px; height: 100%; display: flex; flex-direction: column; gap: 14px;">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="基础配置" name="basic" />
      <el-tab-pane label="模型路由" name="routing" />
      <el-tab-pane label="观测 & 日志" name="observability" />
    </el-tabs>

    <section v-if="activeTab === 'basic'" class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
      <el-form :model="basicForm" label-width="120px" label-position="left" style="max-width: 640px;">
        <el-form-item label="后端 API 地址">
          <el-input v-model="basicForm.apiBaseUrl" placeholder="例如：http://localhost:8000" />
        </el-form-item>
        <el-form-item label="管理密钥">
          <el-input v-model="basicForm.apiKey" type="password" show-password />
        </el-form-item>
        <el-form-item label="默认模型">
          <el-select v-model="basicForm.defaultModel">
            <el-option label="由后端决定" value="backend_default" />
            <el-option label="OpenAI GPT-4.1" value="gpt-4.1" />
            <el-option label="DeepSeek-R1" value="deepseek-r1" />
          </el-select>
        </el-form-item>
        <el-form-item label="主题">
          <el-radio-group v-model="basicForm.theme">
            <el-radio-button label="dark">深色</el-radio-button>
            <el-radio-button label="light">浅色</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary">保存</el-button>
          <el-button>恢复默认</el-button>
        </el-form-item>
      </el-form>
    </section>

    <section v-else-if="activeTab === 'routing'" class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
      <div style="font-size: 13px; color: #9ca3af; margin-bottom: 8px;">
        配置不同业务场景下的模型路由规则，例如“代码助手”使用更强推理模型，“FAQ 问答”使用轻量模型。
      </div>
      <el-table :data="modelRules" size="small" border style="max-width: 900px;">
        <el-table-column prop="scene" label="业务场景" width="180" />
        <el-table-column prop="description" label="说明" />
        <el-table-column label="路由到模型" width="220">
          <template #default="{ row }">
            <el-select v-model="row.model">
              <el-option label="默认" value="default" />
              <el-option label="GPT-4.1" value="gpt-4.1" />
              <el-option label="DeepSeek-R1" value="deepseek-r1" />
              <el-option label="Qwen-2.5" value="qwen-2.5" />
            </el-select>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <section v-else class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
      <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px;">
        <div class="glass-panel" style="padding: 12px;">
          <div style="font-size: 13px; font-weight: 600; margin-bottom: 8px;">调用统计（Mock）</div>
          <ul style="list-style: none; padding: 0; margin: 0; font-size: 13px;">
            <li style="margin-bottom: 4px;">今日总调用：<strong>186</strong></li>
            <li style="margin-bottom: 4px;">平均延迟：<strong>1.2 s</strong></li>
            <li style="margin-bottom: 4px;">错误率：<strong>0.5 %</strong></li>
          </ul>
        </div>
        <div class="glass-panel" style="padding: 12px;">
          <div style="font-size: 13px; font-weight: 600; margin-bottom: 8px;">最近错误（Mock）</div>
          <pre
            style="
              background: rgba(15, 23, 42, 0.95);
              border-radius: 10px;
              padding: 10px;
              font-size: 12px;
              color: #e5e7eb;
              border: 1px solid rgba(148, 163, 184, 0.35);
              white-space: pre-wrap;
            "
          >[2025-11-17 10:15:23] RAG_PIPELINE_TIMEOUT: 检索阶段超时，已自动降级为普通对话。
[2025-11-17 09:58:01] MCP_CONN_ERROR: 无法连接 MCP Jira 工具，请检查网络或凭证配置。</pre>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

const activeTab = ref<'basic' | 'routing' | 'observability'>('basic');

const basicForm = reactive({
  apiBaseUrl: 'http://localhost:8000',
  apiKey: '',
  defaultModel: 'backend_default',
  theme: 'dark'
});

const modelRules = reactive([
  {
    scene: '默认对话',
    description: '通用问答和知识问询',
    model: 'default'
  },
  {
    scene: '代码助手',
    description: '代码生成、重构与解释',
    model: 'gpt-4.1'
  },
  {
    scene: '内部知识库',
    description: '结合企业知识库进行 RAG 问答',
    model: 'qwen-2.5'
  }
]);
</script>


