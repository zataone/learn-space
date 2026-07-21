<template>
  <div class="video-container" ref="playerContainer" @mousemove="showControlsTemporarily" @mouseleave="hideControls">
    <!-- YouTube API Target -->
    <div class="yt-player-iframe-wrapper">
      <div id="yt-player"></div>
    </div>

    <!-- Centered Large Play/Pause Button Overlay (fades out when playing) -->
    <transition name="fade">
      <div class="video-play-overlay" v-if="isPaused || isOverlayVisible" @click="togglePlay">
        <div class="play-icon-wrapper">
          <svg v-if="isPaused" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        </div>
      </div>
    </transition>

    <!-- Custom Control Bar -->
    <div class="video-controls glass-panel" :class="{ 'controls-visible': areControlsVisible || isPaused }">
      <!-- Time Slider Seekbar -->
      <div class="timeline-container" @mousedown="startSeek" ref="timelineRef">
        <div class="timeline-bg"></div>
        <div class="timeline-progress" :style="{ width: progressPercent + '%' }"></div>
        <div class="timeline-handle" :style="{ left: progressPercent + '%' }"></div>
      </div>

      <div class="controls-row">
        <!-- Play / Pause / Time Info -->
        <div class="controls-left">
          <button class="control-btn" @click="togglePlay" :title="isPaused ? 'Putar' : 'Jeda'">
            <svg v-if="isPaused" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          </button>

          <span class="video-time">
            {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
          </span>
        </div>

        <!-- Volume / Playback Speed / Fullscreen -->
        <div class="controls-right">
          <!-- Volume control -->
          <div class="volume-container">
            <button class="control-btn" @click="toggleMute">
              <svg v-if="volume === 0 || isMuted" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>
              <svg v-else-if="volume < 0.5" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            </button>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              v-model="volume" 
              class="volume-slider"
              @input="onVolumeChange"
            />
          </div>

          <!-- Speed controller -->
          <div class="speed-container">
            <button class="control-btn txt-btn" @click="showSpeedMenu = !showSpeedMenu">
              {{ playbackSpeed }}x
            </button>
            <div class="speed-dropdown glass-panel" v-if="showSpeedMenu">
              <button 
                v-for="speed in [0.5, 1, 1.25, 1.5, 2]" 
                :key="speed" 
                class="speed-option"
                :class="{ active: playbackSpeed === speed }"
                @click="changeSpeed(speed)"
              >
                {{ speed }}x
              </button>
            </div>
          </div>

          <!-- Fullscreen button -->
          <button class="control-btn" @click="toggleFullscreen" title="Layar Penuh">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useStore } from '~/composables/useStore'

// Declare global YT interface for typescript compiler
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: (() => void) | undefined;
  }
}

const props = defineProps<{
  src: string
  courseId: string
  lessonId: string
}>()

const emit = defineEmits<{
  (e: 'completed'): void
}>()

const store = useStore()

// References
const playerContainer = ref<HTMLDivElement | null>(null)
const timelineRef = ref<HTMLDivElement | null>(null)

// Video State
const isPaused = ref(true)
const isOverlayVisible = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.8)
const isMuted = ref(false)
const playbackSpeed = ref(1)
const showSpeedMenu = ref(false)

// YouTube Player instance
let ytPlayer: any = null
let progressInterval: any = null

// Controls display timer
const areControlsVisible = ref(true)
let controlsTimer: any = null

const progressPercent = computed(() => {
  if (duration.value === 0) return 0
  return (currentTime.value / duration.value) * 100
})

// Helper: Extract YouTube ID
const extractYoutubeId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
  const match = url.match(regExp)
  return (match && match[2].length === 11) ? match[2] : null
}

// Progress loop
const startProgressTracking = () => {
  clearInterval(progressInterval)
  progressInterval = setInterval(() => {
    if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
      currentTime.value = ytPlayer.getCurrentTime()
      duration.value = ytPlayer.getDuration()
      
      // Save progress to local state
      store.saveVideoProgress(props.lessonId, currentTime.value)
    }
  }, 500)
}

const stopProgressTracking = () => {
  clearInterval(progressInterval)
}

// YT API Event Handlers
const onPlayerReady = (event: any) => {
  if (ytPlayer) {
    const savedProgress = store.getVideoProgress(props.lessonId)
    currentTime.value = savedProgress
    duration.value = ytPlayer.getDuration()
    
    // Seek to saved progress on initial load
    if (savedProgress > 0) {
      ytPlayer.seekTo(savedProgress, true)
    }
    ytPlayer.setVolume(volume.value * 100)
    ytPlayer.setPlaybackRate(playbackSpeed.value)
  }
}

const onPlayerStateChange = (event: any) => {
  // YT.PlayerState definitions:
  // -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (video cued)
  const state = event.data
  
  if (state === 1) { // Playing
    isPaused.value = false
    startProgressTracking()
  } else if (state === 2) { // Paused
    isPaused.value = true
    stopProgressTracking()
  } else if (state === 0) { // Ended
    isPaused.value = true
    stopProgressTracking()
    store.completeLesson(props.courseId, props.lessonId)
    emit('completed')
  }
}

// Load YouTube Script & Initialize
const initYTPlayer = () => {
  const videoId = extractYoutubeId(props.src)
  if (!videoId) return

  // If YT script is already loaded and window.YT exists
  if (window.YT && window.YT.Player) {
    createPlayer(videoId)
  } else {
    // If not loaded, inject YT script
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)
    }

    // Set callback for API load
    window.onYouTubeIframeAPIReady = () => {
      createPlayer(videoId)
    }

    // Backup polling if window.onYouTubeIframeAPIReady doesn't fire
    const pollInterval = setInterval(() => {
      if (window.YT && window.YT.Player) {
        clearInterval(pollInterval)
        createPlayer(videoId)
      }
    }, 200)
  }
}

const createPlayer = (videoId: string) => {
  // Clear any existing player target contents before constructing
  const playerDiv = document.getElementById('yt-player')
  if (!playerDiv) return

  try {
    const savedProgress = store.getVideoProgress(props.lessonId)
    
    ytPlayer = new window.YT.Player('yt-player', {
      height: '100%',
      width: '100%',
      videoId: videoId,
      playerVars: {
        autoplay: 0,
        controls: 0, // Hides default controls
        disablekb: 1,
        fs: 0, // Hide fullscreen button
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        iv_load_policy: 3,
        enablejsapi: 1,
        origin: import.meta.client ? window.location.origin : undefined
      },
      events: {
        onReady: onPlayerReady,
        onStateChange: onPlayerStateChange
      }
    })
  } catch (err) {
    console.error('Error creating YouTube Player:', err)
  }
}

// Lifecycle
onMounted(() => {
  initYTPlayer()
})

// Watch lesson or source changes to reload video
watch(
  [() => props.lessonId, () => props.src],
  ([newLessonId, newSrc]) => {
    const videoId = extractYoutubeId(newSrc)
    if (!videoId) return

    if (!ytPlayer) {
      initYTPlayer()
    } else if (typeof ytPlayer.cueVideoById === 'function') {
      stopProgressTracking()
      isPaused.value = true
      playbackSpeed.value = 1
      
      const savedProgress = store.getVideoProgress(newLessonId)
      currentTime.value = savedProgress
      
      // Cue new video at correct timestamp
      ytPlayer.cueVideoById({
        videoId: videoId,
        startSeconds: savedProgress
      })
    }
  }
)

onBeforeUnmount(() => {
  stopProgressTracking()
  clearTimeout(controlsTimer)
  if (ytPlayer && typeof ytPlayer.destroy === 'function') {
    ytPlayer.destroy()
  }
})

// UI & Media Controls
const togglePlay = () => {
  if (!ytPlayer || typeof ytPlayer.playVideo !== 'function') return
  
  if (isPaused.value) {
    ytPlayer.playVideo()
    isPaused.value = false
    isOverlayVisible.value = true
    setTimeout(() => isOverlayVisible.value = false, 500)
  } else {
    ytPlayer.pauseVideo()
    isPaused.value = true
  }
}

const formatTime = (timeInSeconds: number) => {
  if (isNaN(timeInSeconds)) return '00:00'
  const minutes = Math.floor(timeInSeconds / 60)
  const seconds = Math.floor(timeInSeconds % 60)
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

const onVolumeChange = () => {
  if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
    ytPlayer.setVolume(volume.value * 100)
    ytPlayer.setMuted(volume.value === 0)
    isMuted.value = volume.value === 0
  }
}

const toggleMute = () => {
  if (!ytPlayer || typeof ytPlayer.setMuted !== 'function') return
  isMuted.value = !isMuted.value
  ytPlayer.setMuted(isMuted.value)
}

const changeSpeed = (speed: number) => {
  if (ytPlayer && typeof ytPlayer.setPlaybackRate === 'function') {
    playbackSpeed.value = speed
    ytPlayer.setPlaybackRate(speed)
    showSpeedMenu.value = false
  }
}

// Custom timeline seeking
const startSeek = (e: MouseEvent) => {
  if (!ytPlayer || !timelineRef.value || typeof ytPlayer.seekTo !== 'function') return
  
  const setPosition = (clientX: number) => {
    const rect = timelineRef.value!.getBoundingClientRect()
    const relativeX = clientX - rect.left
    let percent = relativeX / rect.width
    if (percent < 0) percent = 0
    if (percent > 1) percent = 1
    
    const targetSeconds = percent * duration.value
    ytPlayer.seekTo(targetSeconds, true)
    currentTime.value = targetSeconds
  }

  setPosition(e.clientX)

  const onMouseMove = (moveEvent: MouseEvent) => {
    setPosition(moveEvent.clientX)
  }

  const onMouseUp = () => {
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('mouseup', onMouseUp)
  }

  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
}

// Fullscreen
const toggleFullscreen = () => {
  if (!playerContainer.value) return
  if (!document.fullscreenElement) {
    playerContainer.value.requestFullscreen().catch(err => {
      console.error(`Error attempting to enable fullscreen: ${err.message}`)
    })
  } else {
    document.exitFullscreen()
  }
}

// Show/Hide overlays
const showControlsTemporarily = () => {
  areControlsVisible.value = true
  clearTimeout(controlsTimer)
  controlsTimer = setTimeout(() => {
    if (!isPaused.value && !showSpeedMenu.value) {
      areControlsVisible.value = false
    }
  }, 2500)
}

const hideControls = () => {
  if (!isPaused.value && !showSpeedMenu.value) {
    areControlsVisible.value = false
  }
}
</script>

<style scoped>
.video-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background-color: #000000;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.yt-player-iframe-wrapper {
  width: 100%;
  height: 100%;
  pointer-events: auto;
}

/* We force the generated iframe to fill container */
:deep(#yt-player) {
  width: 100% !important;
  height: 100% !important;
  display: block;
}

.video-play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.15);
  cursor: pointer;
  z-index: 5;
}

.play-icon-wrapper {
  width: 64px;
  height: 64px;
  background-color: rgba(var(--primary), 0.85);
  backdrop-filter: blur(4px);
  color: white;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(var(--primary), 0.4);
  transition: transform var(--transition-fast), background-color var(--transition-fast);
}

.play-icon-wrapper svg {
  margin-left: 4px;
}

.video-play-overlay:hover .play-icon-wrapper {
  transform: scale(1.1);
  background-color: rgb(var(--primary));
}

/* Video controls panel */
.video-controls {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity var(--transition-normal), transform var(--transition-normal);
  z-index: 10;
  border-radius: var(--radius-md);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

.video-container:hover .video-controls,
.controls-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Custom timeline progress bar */
.timeline-container {
  height: 14px;
  display: flex;
  align-items: center;
  position: relative;
  cursor: pointer;
}

.timeline-bg {
  width: 100%;
  height: 4px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  transition: height var(--transition-fast);
}

.timeline-progress {
  position: absolute;
  left: 0;
  height: 4px;
  background: linear-gradient(90deg, rgb(var(--primary)) 0%, rgb(var(--secondary)) 100%);
  border-radius: var(--radius-full);
  transition: height var(--transition-fast);
}

.timeline-handle {
  position: absolute;
  width: 12px;
  height: 12px;
  background-color: white;
  border-radius: var(--radius-full);
  transform: translateX(-50%);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.timeline-container:hover .timeline-bg,
.timeline-container:hover .timeline-progress {
  height: 6px;
}

.timeline-container:hover .timeline-handle {
  opacity: 1;
}

.controls-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.controls-left, .controls-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.control-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--transition-fast);
}

.control-btn:hover {
  background-color: rgba(255, 255, 255, 0.15);
}

.control-btn svg {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
}

.txt-btn {
  font-weight: 700;
  font-size: 0.8rem;
  width: auto;
  padding: 0 8px;
}

.video-time {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.8rem;
  font-weight: 500;
  font-family: monospace;
}

/* Volume Slider */
.volume-container {
  display: flex;
  align-items: center;
  gap: 6px;
}

.volume-slider {
  width: 0;
  height: 4px;
  -webkit-appearance: none;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  outline: none;
  transition: width var(--transition-normal);
  cursor: pointer;
}

.volume-container:hover .volume-slider {
  width: 60px;
}

.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 10px;
  height: 10px;
  background-color: white;
  border-radius: var(--radius-full);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
}

/* Speed Dropdown Menu */
.speed-container {
  position: relative;
}

.speed-dropdown {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  padding: 6px;
  border-radius: var(--radius-md);
  width: 70px;
  z-index: 20;
  box-shadow: var(--shadow-lg);
}

.speed-option {
  background: none;
  border: none;
  padding: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-align: center;
  transition: all var(--transition-fast);
}

.speed-option:hover {
  background-color: var(--primary-light);
  color: rgb(var(--primary));
}

.speed-option.active {
  background-color: rgb(var(--primary));
  color: white;
}

/* Transitions */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
