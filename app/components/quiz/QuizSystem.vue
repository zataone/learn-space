<template>
  <div class="quiz-container fade-in-el">
    <!-- Quiz Header -->
    <header class="quiz-header-box">
      <h2>{{ quiz.title }}</h2>
      <p class="subtitle" v-if="quizState === 'intro'">Uji pemahaman Anda terhadap materi bab ini. Batas kelulusan minimum adalah 80%.</p>
    </header>

    <!-- State 1: Intro Screen (if already taken or starting fresh) -->
    <div class="quiz-state-intro glass-panel text-center" v-if="quizState === 'intro'">
      <div class="quiz-badge-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>
      </div>
      
      <!-- Show Last Attempt Score if exists -->
      <div class="last-attempt-box" v-if="hasLastAttempt">
        <p class="last-attempt-label">Skor Tertinggi Anda</p>
        <div class="last-score" :class="{ pass: lastScore >= 80, fail: lastScore < 80 }">
          {{ lastScore }}%
        </div>
        <div class="attempt-status" :class="{ pass: lastScore >= 80, fail: lastScore < 80 }">
          {{ lastScore >= 80 ? 'LULUS (Materi Selesai)' : 'BELUM LULUS (Ulangi Kuis)' }}
        </div>
      </div>
      
      <div class="quiz-details-list">
        <div class="detail-row">
          <span>Jumlah Pertanyaan:</span>
          <strong>{{ quiz.questions.length }} Pilihan Ganda</strong>
        </div>
        <div class="detail-row">
          <span>Syarat Kelulusan:</span>
          <strong>Minimal Jawaban Benar: 4 dari 5 (80%)</strong>
        </div>
      </div>
      
      <button class="btn btn-primary btn-large btn-full" @click="startQuiz">
        {{ hasLastAttempt ? 'Ulangi Kuis' : 'Mulai Pengerjaan Kuis' }}
      </button>
    </div>

    <!-- State 2: Active Quiz Screen -->
    <div class="quiz-state-active" v-else-if="quizState === 'active'">
      <div class="quiz-progress-bar-row">
        <span class="quiz-progress-text">Pertanyaan <strong>{{ currentQuestionIndex + 1 }}</strong> dari {{ quiz.questions.length }}</span>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" :style="{ width: ((currentQuestionIndex + 1) / quiz.questions.length) * 100 + '%' }"></div>
        </div>
      </div>

      <div class="question-card glass-panel">
        <h3 class="question-text">{{ currentQuestion.text }}</h3>
        
        <div class="options-list">
          <button 
            v-for="(option, idx) in currentQuestion.options" 
            :key="idx" 
            class="option-btn glass-panel"
            :class="{ selected: selectedAnswers[currentQuestionIndex] === idx }"
            @click="selectOption(idx)"
          >
            <span class="option-letter">{{ String.fromCharCode(65 + idx) }}</span>
            <span class="option-text-val">{{ option }}</span>
          </button>
        </div>
      </div>

      <div class="quiz-footer-actions">
        <button 
          class="btn btn-secondary" 
          :disabled="currentQuestionIndex === 0"
          @click="prevQuestion"
        >
          Sebelumnya
        </button>

        <button 
          v-if="currentQuestionIndex < quiz.questions.length - 1"
          class="btn btn-primary" 
          :disabled="selectedAnswers[currentQuestionIndex] === undefined"
          @click="nextQuestion"
        >
          Selanjutnya
        </button>
        
        <button 
          v-else
          class="btn btn-primary" 
          :disabled="selectedAnswers[currentQuestionIndex] === undefined"
          @click="submitQuiz"
        >
          Kirim & Lihat Hasil
        </button>
      </div>
    </div>

    <!-- State 3: Score Results Screen -->
    <div class="quiz-state-result glass-panel text-center fade-in-el" v-else-if="quizState === 'result'">
      <div class="result-badge-container">
        <!-- Success Check Icon -->
        <div class="result-icon-box success-icon" v-if="scoreResult >= 80">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <!-- Failed Cross Icon -->
        <div class="result-icon-box danger-icon" v-else>
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </div>
      </div>

      <h3 class="result-title">{{ scoreResult >= 80 ? 'Selamat! Anda Lulus Kuis' : 'Maaf, Anda Belum Lulus' }}</h3>
      <p class="result-subtitle">
        {{ scoreResult >= 80 ? 'Anda telah berhasil menguasai materi bab ini dengan sangat baik.' : 'Tinjau kembali materi pembelajaran dan silakan coba lagi kuis ini.' }}
      </p>

      <div class="score-card-result glass-panel">
        <div class="score-display">
          <span class="score-num" :class="{ pass: scoreResult >= 80, fail: scoreResult < 80 }">{{ scoreResult }}%</span>
          <span class="score-label">Skor Anda</span>
        </div>
        <div class="score-stats-grid">
          <div class="stat-item">
            <span class="val">{{ correctCount }}</span>
            <span class="lbl">Benar</span>
          </div>
          <div class="stat-item">
            <span class="val">{{ quiz.questions.length - correctCount }}</span>
            <span class="lbl">Salah</span>
          </div>
        </div>
      </div>

      <div class="result-actions">
        <button class="btn btn-secondary" @click="retryQuiz">Coba Lagi</button>
        <button v-if="scoreResult >= 80" class="btn btn-primary" @click="finishQuiz">Selesai & Lanjutkan</button>
        <button v-else class="btn btn-primary" @click="quizState = 'intro'">Kembali</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useStore } from '~/composables/useStore'

const props = defineProps<{
  quizId: string
  courseId: string
  lessonId: string
}>()

const emit = defineEmits<{
  (e: 'completed'): void
}>()

const store = useStore()

// State management
const quizState = ref<'intro' | 'active' | 'result'>('intro')
const currentQuestionIndex = ref(0)
const selectedAnswers = ref<Record<number, number>>({})
const scoreResult = ref(0)
const correctCount = ref(0)

const quiz = computed(() => {
  return store.quizzes.value[props.quizId] || { id: '', title: 'Kuis', questions: [] }
})

const currentQuestion = computed(() => {
  return quiz.value.questions[currentQuestionIndex.value] || { id: '', text: '', options: [], correctAnswerIndex: 0 }
})

const hasLastAttempt = computed(() => {
  return store.quizScores.value[props.quizId] !== undefined
})

const lastScore = computed(() => {
  return store.quizScores.value[props.quizId] || 0
})

const startQuiz = () => {
  currentQuestionIndex.value = 0
  selectedAnswers.value = {}
  quizState.value = 'active'
}

const selectOption = (optionIndex: number) => {
  selectedAnswers.value[currentQuestionIndex.value] = optionIndex
}

const nextQuestion = () => {
  if (currentQuestionIndex.value < quiz.value.questions.length - 1) {
    currentQuestionIndex.value++
  }
}

const prevQuestion = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

const submitQuiz = () => {
  let correct = 0
  quiz.value.questions.forEach((q, idx) => {
    if (selectedAnswers.value[idx] === q.correctAnswerIndex) {
      correct++
    }
  })
  
  correctCount.value = correct
  const percentage = Math.round((correct / quiz.value.questions.length) * 100)
  scoreResult.value = percentage
  
  // Submit score to store
  store.submitQuizScore(props.quizId, percentage)
  
  // If score is passing (>= 80%), mark quiz lesson as complete
  if (percentage >= 80) {
    store.completeLesson(props.courseId, props.lessonId)
    emit('completed')
  }
  
  quizState.value = 'result'
}

const retryQuiz = () => {
  startQuiz()
}

const finishQuiz = () => {
  quizState.value = 'intro'
}

onMounted(() => {
  store.loadState()
})
</script>

<style scoped>
.quiz-container {
  padding: 30px;
}

.quiz-header-box {
  margin-bottom: 24px;
}

.quiz-header-box h2 {
  font-size: 1.35rem;
  margin-bottom: 6px;
}

.quiz-header-box .subtitle {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.text-center {
  text-align: center;
}

/* Intro State */
.quiz-state-intro {
  padding: 40px 30px;
  border-radius: var(--radius-lg);
  max-width: 500px;
  margin: 0 auto;
}

.quiz-badge-icon {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background-color: var(--primary-light);
  color: rgb(var(--primary));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  box-shadow: 0 4px 15px rgba(var(--primary), 0.1);
}

.last-attempt-box {
  background-color: var(--bg-tertiary);
  padding: 16px;
  border-radius: var(--radius-md);
  margin-bottom: 24px;
}

.last-attempt-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
  margin-bottom: 4px;
}

.last-score {
  font-size: 2.25rem;
  font-weight: 850;
  line-height: 1.2;
}

.last-score.pass { color: rgb(var(--success)); }
.last-score.fail { color: rgb(var(--danger)); }

.attempt-status {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  margin-top: 4px;
}

.attempt-status.pass { color: rgb(var(--success)); }
.attempt-status.fail { color: rgb(var(--danger)); }

.quiz-details-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 30px;
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}

.detail-row span {
  color: var(--text-secondary);
}

.detail-row strong {
  color: var(--text-primary);
}

/* Active Quiz State */
.quiz-progress-bar-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.quiz-progress-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.quiz-progress-track {
  width: 100%;
  height: 6px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.quiz-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  transition: width 0.3s ease-in-out;
}

.question-card {
  padding: 30px;
  border-radius: var(--radius-lg);
  margin-bottom: 30px;
}

.question-text {
  font-size: 1.15rem;
  line-height: 1.4;
  margin-bottom: 24px;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  text-align: left;
  padding: 16px 20px;
  border-radius: var(--radius-md);
  background-color: var(--bg-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all var(--transition-fast);
}

.option-btn:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-tertiary);
}

.option-btn.selected {
  border-color: rgb(var(--primary));
  background-color: var(--primary-light);
}

.option-letter {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}

.option-btn:hover .option-letter {
  border-color: var(--border-hover);
}

.option-btn.selected .option-letter {
  background-color: rgb(var(--primary));
  color: white;
  border-color: rgb(var(--primary));
}

.option-text-val {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 500;
  transition: color var(--transition-fast);
}

.option-btn.selected .option-text-val {
  color: rgb(var(--primary));
  font-weight: 600;
}

.quiz-footer-actions {
  display: flex;
  justify-content: space-between;
}

/* Result State */
.quiz-state-result {
  padding: 40px 30px;
  border-radius: var(--radius-lg);
  max-width: 500px;
  margin: 0 auto;
}

.result-badge-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.result-icon-box {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.result-icon-box.success-icon {
  background-color: var(--success-light);
  color: rgb(var(--success));
}

.result-icon-box.danger-icon {
  background-color: var(--danger-light);
  color: rgb(var(--danger));
}

.result-title {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.result-subtitle {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.score-card-result {
  padding: 24px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 30px;
}

.score-display {
  display: flex;
  flex-direction: column;
}

.score-num {
  font-size: 3rem;
  font-weight: 850;
  line-height: 1.1;
}

.score-num.pass { color: rgb(var(--success)); }
.score-num.fail { color: rgb(var(--danger)); }

.score-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
  margin-top: 4px;
}

.score-stats-grid {
  display: flex;
  gap: 24px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-item .val {
  font-size: 1.5rem;
  font-weight: 700;
}

.stat-item .lbl {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
