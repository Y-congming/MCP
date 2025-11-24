<template>
  <div style="display: grid; grid-template-columns: 260px 1fr; gap: 16px; height: 100%;">
    <section class="glass-panel" style="padding: 14px; display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
        <div style="font-weight: 600; font-size: 13px;">会话列表</div>
        <el-button size="small" type="primary" link @click="handleNewSession">新建</el-button>
      </div>
      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0;">
        <el-empty v-if="sessions.length === 0" description="暂无会话，先来一轮对话吧" :image-size="70" />
        <el-menu
          v-else
          :default-active="currentSessionId"
          class="el-menu-vertical-demo"
          background-color="transparent"
          text-color="#e5e7eb"
          active-text-color="#38bdf8"
          style="border-right: none;"
          @select="onSelectSession"
        >
          <el-menu-item v-for="s in sessions" :key="s.id" :index="s.id">
            <span>{{ s.title }}</span>
          </el-menu-item>
        </el-menu>
      </div>
    </section>

    <section
      class="glass-panel"
      style="display: flex; flex-direction: column; padding: 14px; gap: 10px; position: relative;"
    >
      <div class="scroll-y" style="flex: 1 1 auto; min-height: 0; padding-right: 4px;">
        <div v-if="!currentSession || currentSession.messages.length === 0" style="margin-top: 40px; text-align: center;">
          <div style="font-size: 20px; font-weight: 600; margin-bottom: 10px;">开始一轮智能对话</div>
          <div style="font-size: 13px; color: #9ca3af; margin-bottom: 16px;">
            支持结合 RAG 知识库与 MCP 工具，完成检索、执行和回答一体化流程。
          </div>
          <el-tag type="success" effect="plain">提示：在系统设置中配置后端接口后即可真正连通大模型</el-tag>
        </div>

        <div v-else style="display: flex; flex-direction: column; gap: 12px;">
          <div v-for="m in currentSession.messages" :key="m.id" style="display: flex;">
            <div
              v-if="m.role === 'user'"
              style="margin-left: auto; max-width: 70%; padding: 10px 12px; border-radius: 14px; background: #38bdf8; color: #0f172a; font-size: 14px;"
            >
              {{ m.content }}
            </div>
            <div
              v-else
              style="margin-right: auto; max-width: 72%; padding: 10px 12px; border-radius: 14px; background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(148, 163, 184, 0.35); font-size: 14px;"
            >
              <div v-if="m.role === 'assistant'">
                {{ m.content }}
              </div>
              <div v-else style="font-size: 12px; color: #a5b4fc;">
                [工具调用] {{ m.content }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer style="border-top: 1px solid rgba(148, 163, 184, 0.2); padding-top: 8px;">
        <el-form @submit.prevent>
          <el-input
            v-model="input"
            type="textarea"
            :rows="3"
            resize="none"
            placeholder="向你的大模型助手提问（支持结合知识库和 MCP 工具）..."
            @keydown.enter.exact.prevent="handleSend"
          />
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
            <div style="font-size: 11px; color: #9ca3af;">
              Enter 发送，Shift+Enter 换行。请求会被转发给后端统一编排（RAG + MCP）。
            </div>
            <el-button type="primary" size="small" :disabled="!input.trim()" @click="handleSend">
              发送
            </el-button>
          </div>
        </el-form>
      </footer>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useChatStore } from '@/stores/chat';

const chatStore = useChatStore();

const sessions = computed(() => chatStore.sessions);
const currentSession = computed(() => chatStore.currentSession);
const currentSessionId = computed(() => chatStore.currentSessionId);

const input = ref('');

const handleNewSession = () => {
  chatStore.createSession('新对话', 'default');
};

const onSelectSession = (id: string) => {
  chatStore.switchSession(id);
};

const handleSend = () => {
  const content = input.value.trim();
  if (!content) return;
  chatStore.appendMessage({ role: 'user', content, metadata: {} });

  // 这里先用前端 Mock，实际可以改为请求后端进行 RAG+MCP 编排
  setTimeout(() => {
    chatStore.appendMessage({
      role: 'assistant',
      content: '这是一个示例回答。配置后端接口后，将由实际大模型 + RAG + MCP 流程生成回复。',
      metadata: { mock: true }
    });
  }, 500);

  input.value = '';
};

onMounted(() => {
  if (!currentSession.value) {
    handleNewSession();
  }
});
</script>


