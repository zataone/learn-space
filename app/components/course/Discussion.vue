<template>
  <div class="discussion-container fade-in-el">
    <h3>Forum Diskusi Materi</h3>
    <p class="subtitle">Ajukan pertanyaan terkait materi video di bawah ini. Mentor atau siswa lain akan membantu menjawab.</p>

    <!-- New Question Form -->
    <form @submit.prevent="submitQuestion" class="new-question-form glass-panel">
      <div class="user-row-input">
        <img :src="store.user.value.avatar" alt="Avatar" class="form-avatar" />
        <div class="input-wrapper">
          <textarea 
            v-model="newQuestionContent" 
            placeholder="Ada yang ingin ditanyakan mengenai materi ini?" 
            rows="3"
            class="textarea-input"
            required
          ></textarea>
          <div class="form-footer">
            <span class="char-counter" :class="{ limit: newQuestionContent.length > 500 }">
              {{ newQuestionContent.length }} / 500
            </span>
            <button type="submit" class="btn btn-primary btn-sm" :disabled="!newQuestionContent.trim()">
              Kirim Pertanyaan
            </button>
          </div>
        </div>
      </div>
    </form>

    <!-- Discussions List -->
    <div class="discussions-list">
      <div class="no-discussions" v-if="lessonDiscussions.length === 0">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <p>Belum ada diskusi untuk materi ini. Jadilah yang pertama bertanya!</p>
      </div>

      <div v-else class="discussion-item glass-panel" v-for="disc in lessonDiscussions" :key="disc.id">
        <!-- Question Head -->
        <div class="discussion-head">
          <div class="user-info">
            <img :src="disc.avatar" alt="Avatar" class="user-avatar" />
            <div>
              <span class="user-name font-semibold">{{ disc.user }}</span>
              <span class="post-time">{{ disc.timestamp }}</span>
            </div>
          </div>
          
          <!-- Like Button -->
          <button class="like-btn" :class="{ liked: disc.likedByUser }" @click="store.likeDiscussion(lessonId, disc.id)">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" :fill="disc.likedByUser ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="heart-icon"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            <span>{{ disc.likes }}</span>
          </button>
        </div>

        <!-- Question Body -->
        <div class="discussion-body">
          <p>{{ disc.content }}</p>
        </div>

        <!-- Replies Section -->
        <div class="replies-container">
          <div class="reply-item" v-for="reply in disc.replies" :key="reply.id">
            <div class="reply-head">
              <div class="user-info">
                <img :src="reply.avatar" alt="Avatar" class="reply-avatar" />
                <div>
                  <span class="reply-user font-semibold" :class="{ instructor: reply.user.includes('Instructor') }">
                    {{ reply.user }}
                  </span>
                  <span class="reply-time">{{ reply.timestamp }}</span>
                </div>
              </div>
            </div>
            <div class="reply-body">
              <p>{{ reply.content }}</p>
            </div>
          </div>
        </div>

        <!-- Toggle Reply Input Button -->
        <button class="toggle-reply-btn" @click="toggleReplyForm(disc.id)">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>Tulis Balasan</span>
        </button>

        <!-- Reply Input Field (shows when active) -->
        <form @submit.prevent="submitReply(disc.id)" class="reply-form" v-if="activeReplyId === disc.id">
          <textarea 
            v-model="replyContent" 
            placeholder="Tulis balasan Anda..." 
            rows="2"
            class="textarea-input reply-textarea"
            required
          ></textarea>
          <div class="reply-form-footer">
            <button type="button" class="btn btn-secondary btn-xs" @click="activeReplyId = null">Batal</button>
            <button type="submit" class="btn btn-primary btn-xs" :disabled="!replyContent.trim()">Kirim</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStore } from '~/composables/useStore'

const props = defineProps<{
  lessonId: string
}>()

const store = useStore()

const newQuestionContent = ref('')
const replyContent = ref('')
const activeReplyId = ref<string | null>(null)

const lessonDiscussions = computed(() => {
  return store.discussions.value[props.lessonId] || []
})

const submitQuestion = () => {
  if (!newQuestionContent.value.trim()) return
  store.addDiscussion(props.lessonId, newQuestionContent.value)
  newQuestionContent.value = ''
}

const toggleReplyForm = (discId: string) => {
  if (activeReplyId.value === discId) {
    activeReplyId.value = null
  } else {
    activeReplyId.value = discId
    replyContent.value = ''
  }
}

const submitReply = (discId: string) => {
  if (!replyContent.value.trim()) return
  store.addReply(props.lessonId, discId, replyContent.value)
  replyContent.value = ''
  activeReplyId.value = null
}
</script>

<style scoped>
.discussion-container {
  padding: 24px;
}

.discussion-container h3 {
  font-size: 1.25rem;
  margin-bottom: 4px;
}

.discussion-container .subtitle {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

/* New Question Form */
.new-question-form {
  padding: 20px;
  border-radius: var(--radius-lg);
  margin-bottom: 30px;
}

.user-row-input {
  display: flex;
  gap: 16px;
}

.form-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  object-fit: cover;
  flex-shrink: 0;
}

.input-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.textarea-input {
  width: 100%;
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
  background-color: var(--bg-tertiary);
  resize: vertical;
  outline: none;
  font-size: 0.9rem;
  transition: all var(--transition-fast);
  color: var(--text-primary);
}

.textarea-input:focus {
  border-color: rgb(var(--primary));
  box-shadow: 0 0 0 2px rgba(var(--primary), 0.1);
  background-color: var(--bg-secondary);
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.char-counter {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.char-counter.limit {
  color: rgb(var(--danger));
}

.btn-sm {
  padding: 8px 16px;
  font-size: 0.8rem;
}

/* Discussions List */
.discussions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.no-discussions {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-muted);
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.discussion-item {
  padding: 24px;
  border-radius: var(--radius-lg);
}

.discussion-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  object-fit: cover;
}

.user-name {
  display: block;
  font-size: 0.85rem;
  color: var(--text-primary);
}

.post-time {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.like-btn {
  background: none;
  border: 1px solid var(--border-color);
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  border-radius: var(--radius-full);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all var(--transition-fast);
}

.like-btn:hover {
  background-color: var(--bg-tertiary);
  border-color: var(--border-hover);
  color: var(--text-primary);
}

.like-btn.liked {
  color: rgb(var(--danger));
  background-color: var(--danger-light);
  border-color: rgba(var(--danger), 0.2);
}

.discussion-body {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 16px;
}

/* Replies Section */
.replies-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-left: 20px;
  padding-left: 16px;
  border-left: 2px solid var(--border-color);
  margin-bottom: 16px;
}

.reply-item {
  display: flex;
  flex-direction: column;
}

.reply-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.reply-avatar {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  object-fit: cover;
}

.reply-user {
  font-size: 0.8rem;
  color: var(--text-primary);
}

.reply-user.instructor {
  color: rgb(var(--primary));
  font-weight: 700;
}

.reply-time {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-left: 8px;
}

.reply-body {
  font-size: 0.85rem;
  color: var(--text-secondary);
  padding-left: 40px;
}

/* Actions buttons */
.toggle-reply-btn {
  background: none;
  border: none;
  color: rgb(var(--primary));
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  transition: background-color var(--transition-fast);
  margin-left: 20px;
}

.toggle-reply-btn:hover {
  background-color: var(--primary-light);
}

/* Reply Input fields */
.reply-form {
  margin-top: 12px;
  margin-left: 20px;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reply-textarea {
  font-size: 0.85rem;
}

.reply-form-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.btn-xs {
  padding: 6px 12px;
  font-size: 0.75rem;
  border-radius: var(--radius-sm);
}

.font-semibold {
  font-weight: 600;
}
</style>
