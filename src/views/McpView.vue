<template>
  <div style="display: grid; grid-template-columns: 320px 1.2fr 1fr; gap: 16px; height: 100%;">
    <!-- MCP 工具列表 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">已注册 MCP 工具</div>
        <el-button size="small" type="primary" link>新增工具</el-button>
      </div>

      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <el-menu
          :default-active="activeToolId"
          background-color="transparent"
          text-color="#e5e7eb"
          active-text-color="#38bdf8"
          style="border-right: none;"
          @select="handleSelectTool"
        >
          <el-menu-item v-for="t in tools" :key="t.id" :index="t.id">
            <span>{{ t.name }}</span>
            <el-tag
              :type="t.status === 'online' ? 'success' : 'info'"
              size="small"
              style="margin-left: 6px;"
            >
              {{ t.status === 'online' ? '在线' : '未连接' }}
            </el-tag>
          </el-menu-item>
        </el-menu>
      </div>
    </section>

    <!-- 工具详情与配置 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">工具详情</div>
        <el-button size="small" type="primary" plain>保存配置</el-button>
      </div>

      <div v-if="currentTool">
        <div style="margin-bottom: 12px;">
          <div style="font-size: 15px; font-weight: 600; margin-bottom: 4px;">{{ currentTool.name }}</div>
          <div style="font-size: 12px; color: #9ca3af;">{{ currentTool.description }}</div>
        </div>

        <el-descriptions :column="1" size="small" border>
          <el-descriptions-item label="类型">
            {{ currentTool.type }}
          </el-descriptions-item>
          <el-descriptions-item label="入口地址">
            {{ currentTool.endpoint }}
          </el-descriptions-item>
          <el-descriptions-item label="认证方式">
            {{ currentTool.authType }}
          </el-descriptions-item>
        </el-descriptions>

        <div style="margin-top: 12px;">
          <div style="font-size: 13px; font-weight: 500; margin-bottom: 6px;">启用场景</div>
          <el-checkbox-group v-model="currentTool.scenarios">
            <el-checkbox label="chat">对话调用</el-checkbox>
            <el-checkbox label="rag">知识库同步</el-checkbox>
            <el-checkbox label="scheduled">定时任务</el-checkbox>
          </el-checkbox-group>
        </div>
      </div>
      <div v-else style="font-size: 13px; color: #9ca3af;">请选择左侧一个 MCP 工具查看详情。</div>
    </section>

    <!-- 即时调试台 -->
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div style="font-weight: 600; font-size: 13px;">工具调试</div>
        <el-button size="small" type="primary" plain>发送测试请求</el-button>
      </div>

      <el-input
        v-model="testInput"
        type="textarea"
        :rows="5"
        resize="none"
        placeholder="构造要发送给 MCP 工具的参数（JSON）……"
      />

      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <div style="font-size: 12px; color: #9ca3af; margin-bottom: 4px;">响应预览（Mock）</div>
        <pre
          style="
            background: rgba(15, 23, 42, 0.95);
            border-radius: 10px;
            padding: 10px;
            font-size: 12px;
            color: #e5e7eb;
            border: 1px solid rgba(148, 163, 184, 0.35);
            white-space: pre-wrap;
            word-break: break-all;
          "
        >{{ preview }}</pre>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';

interface McpTool {
  id: string;
  name: string;
  description: string;
  endpoint: string;
  type: 'http' | 'grpc' | 'local';
  authType: 'none' | 'api_key' | 'oauth2';
  status: 'online' | 'offline';
  scenarios: string[];
}

const tools = reactive<McpTool[]>([
  {
    id: 't1',
    name: 'Jira 工单查询',
    description: '通过 MCP 调用 Jira API，查询和更新项目工单',
    endpoint: 'mcp://jira',
    type: 'http',
    authType: 'oauth2',
    status: 'online',
    scenarios: ['chat']
  },
  {
    id: 't2',
    name: 'Prometheus 指标',
    description: '查询 Prometheus 监控指标，用于对话式排障',
    endpoint: 'mcp://prometheus',
    type: 'http',
    authType: 'none',
    status: 'offline',
    scenarios: ['chat', 'scheduled']
  }
]);

const activeToolId = ref('t1');

const currentTool = computed(() => tools.find((t) => t.id === activeToolId.value));

const handleSelectTool = (id: string) => {
  activeToolId.value = id;
};

const testInput = ref('{\n  "action": "demo",\n  "payload": {}\n}');

const preview = computed(() =>
  JSON.stringify(
    {
      ok: true,
      message: '这是本地 Mock 响应。配置后端后，将由实际 MCP Server 返回结果。',
      tool: currentTool.value?.name
    },
    null,
    2
  )
);
</script>


