import { ref, computed, watch, onMounted } from 'vue'

export interface Lesson {
  id: string
  title: string
  type: 'video' | 'quiz'
  duration: string
  videoUrl?: string
  quizId?: string
}

export interface Chapter {
  id: string
  name: string
  lessons: Lesson[]
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  instructor: string
  instructorAvatar: string
  rating: number
  reviewCount: number
  duration: string
  category: string
  image: string
  gradient: string
  chapters: Chapter[]
}

export interface Reply {
  id: string
  user: string
  avatar: string
  content: string
  timestamp: string
}

export interface Discussion {
  id: string
  user: string
  avatar: string
  content: string
  timestamp: string
  likes: number
  likedByUser?: boolean
  replies: Reply[]
}

export interface QuizQuestion {
  id: string
  text: string
  options: string[]
  correctAnswerIndex: number
}

export interface Quiz {
  id: string
  title: string
  questions: QuizQuestion[]
}

// Initial Mock Data with YouTube Links
const initialCourses: Course[] = [
  {
    id: 'course-nuxt-3',
    title: 'Mastering Nuxt 3 & Vue 3: Pembuatan Aplikasi Premium',
    slug: 'mastering-nuxt-3-vue-3',
    description: 'Pelajari cara membangun aplikasi web modern berskala besar menggunakan Nuxt 3, TypeScript, dan state management yang tangguh. Course ini dirancang untuk membawa Anda dari tingkat dasar hingga mahir dalam merancang performa web optimal, modular, dan memukau secara visual.',
    instructor: 'Alex Widjaja',
    instructorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
    rating: 4.9,
    reviewCount: 312,
    duration: '2 Jam 15 Menit',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
    chapters: [
      {
        id: 'nuxt-ch-1',
        name: 'Bab 1: Pengenalan & Setup Arsitektur',
        lessons: [
          {
            id: 'nuxt-les-1-1',
            title: 'Selamat Datang di Learn Space & Pengenalan Kursus',
            type: 'video',
            duration: '03:10',
            // YouTube Video: Nuxt in 100 Seconds (Fireship)
            videoUrl: 'https://www.youtube.com/watch?v=h9c25983804'
          },
          {
            id: 'nuxt-les-1-2',
            title: 'Memahami Struktur Folder Nuxt 3 (Compatibility V4)',
            type: 'video',
            duration: '02:40',
            // YouTube Video: Vue.js Explained in 100 Seconds (Fireship)
            videoUrl: 'https://www.youtube.com/watch?v=nhBVL41-_Cw'
          }
        ]
      },
      {
        id: 'nuxt-ch-2',
        name: 'Bab 2: Core Components & Layouts',
        lessons: [
          {
            id: 'nuxt-les-2-1',
            title: 'Mendesain Custom Video Player dengan HTML5 & CSS',
            type: 'video',
            duration: '04:15',
            // YouTube Video: Tailwind in 100 Seconds (Fireship)
            videoUrl: 'https://www.youtube.com/watch?v=mr15Xzb1Ook'
          },
          {
            id: 'nuxt-les-2-2',
            title: 'Kuis Evaluasi Dasar Nuxt 3 & Vue 3',
            type: 'quiz',
            duration: '5 Pertanyaan',
            quizId: 'quiz-nuxt-1'
          }
        ]
      },
      {
        id: 'nuxt-ch-3',
        name: 'Bab 3: State Management & Progres Otomatis',
        lessons: [
          {
            id: 'nuxt-les-3-1',
            title: 'Sinkronisasi Progres Belajar Real-Time ke LocalStorage',
            type: 'video',
            duration: '03:50',
            // YouTube Video: CSS Variables in 100 Seconds (Fireship)
            videoUrl: 'https://www.youtube.com/watch?v=APjP1S5nL6I'
          },
          {
            id: 'nuxt-les-3-2',
            title: 'Kuis Evaluasi State & Integrasi Akhir',
            type: 'quiz',
            duration: '5 Pertanyaan',
            quizId: 'quiz-nuxt-2'
          }
        ]
      }
    ]
  },
  {
    id: 'course-uiux-glass',
    title: 'UI/UX Design Modern dengan Glassmorphism & Animasi CSS',
    slug: 'ui-ux-glassmorphism-animasi',
    description: 'Kuasai teknik desain antarmuka modern yang futuristik menggunakan konsep Glassmorphism, skema warna HSL yang harmonis, serta mikro-animasi CSS untuk menghasilkan visual yang wowed dan interaktif.',
    instructor: 'Clara Sutedjo',
    instructorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 4.8,
    reviewCount: 145,
    duration: '1 Jam 45 Menit',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1541462608141-2ff01dd914e0?w=600&auto=format&fit=crop&q=80',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    chapters: [
      {
        id: 'ui-ch-1',
        name: 'Bab 1: Desain Estetis Modern',
        lessons: [
          {
            id: 'ui-les-1-1',
            title: 'Prinsip Dasar Desain Premium di Web',
            type: 'video',
            duration: '03:20',
            // YouTube Video: JavaScript in 100 Seconds (Fireship)
            videoUrl: 'https://www.youtube.com/watch?v=DHjqpvDnNGE'
          },
          {
            id: 'ui-les-1-2',
            title: 'Rahasia Glassmorphism Efek Blur & Transparansi',
            type: 'video',
            duration: '02:50',
            // YouTube Video: Nuxt 3 Beginners Course (freeCodeCamp)
            videoUrl: 'https://www.youtube.com/watch?v=n591G9xJd6U'
          },
          {
            id: 'ui-les-1-3',
            title: 'Kuis UI/UX Design & Glassmorphic CSS',
            type: 'quiz',
            duration: '5 Pertanyaan',
            quizId: 'quiz-uiux-1'
          }
        ]
      }
    ]
  }
]

const initialQuizzes: Record<string, Quiz> = {
  'quiz-nuxt-1': {
    id: 'quiz-nuxt-1',
    title: 'Kuis Evaluasi Dasar Nuxt 3 & Vue 3',
    questions: [
      {
        id: 'q-n1-1',
        text: 'Manakah fitur Nuxt 3 yang secara otomatis mengimpor komponen Vue tanpa perlu deklarasi import manual?',
        options: ['Auto-routing', 'Auto-imports', 'Server Routes', 'State Hydration'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n1-2',
        text: 'Secara default, di folder manakah Nuxt v4 meletakkan file utama aplikasi (seperti app.vue, pages, components)?',
        options: ['src/', 'app/', 'root/', 'components/'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n1-3',
        text: 'Hook atau composable bawaan Nuxt 3 yang digunakan untuk membuat state reaktif global yang aman dari SSR adalah...',
        options: ['reactive()', 'ref()', 'useState()', 'provide()'],
        correctAnswerIndex: 2
      },
      {
        id: 'q-n1-4',
        text: 'Mengapa TypeScript direkomendasikan dalam pengembangan aplikasi Nuxt 3?',
        options: ['Agar load website lebih cepat', 'Untuk memberikan Type-safety dan autocompletion saat koding', 'Agar CSS berjalan lebih lancar', 'Menghilangkan semua server-side rendering'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n1-5',
        text: 'File konfigurasi utama Nuxt 3 dinamakan...',
        options: ['nuxt.config.ts', 'tsconfig.json', 'package.json', 'app.config.ts'],
        correctAnswerIndex: 0
      }
    ]
  },
  'quiz-nuxt-2': {
    id: 'quiz-nuxt-2',
    title: 'Kuis Evaluasi State & Integrasi Akhir',
    questions: [
      {
        id: 'q-n2-1',
        text: 'Teknik apa yang kita gunakan untuk menyimpan progres belajar agar tidak hilang saat halaman di-refresh?',
        options: ['Session Cookie', 'Vue Router query', 'State Pinia + LocalStorage persistence', 'Memory cache'],
        correctAnswerIndex: 2
      },
      {
        id: 'q-n2-2',
        text: 'Apa event HTML5 Video yang paling tepat didengarkan untuk mendeteksi bahwa video telah selesai ditonton?',
        options: ['pause', 'ended', 'timeupdate', 'stalled'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n2-3',
        text: 'Di dalam Nuxt 3, di folder manakah API endpoint server-side diletakkan?',
        options: ['api/', 'server/api/', 'server/routes/', 'server/'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n2-4',
        text: 'Bagaimana cara memicu event dari child component (seperti CustomVideoPlayer) ke parent component (seperti Classroom page) di Vue 3?',
        options: ['Menggunakan props', 'Menggunakan defineEmits()', 'Menggunakan state management saja', 'Menggunakan window.alert()'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-n2-5',
        text: 'Jika progres pengerjaan materi dan kuis dalam suatu kursus sudah mencapai 100%, fitur apa yang dapat diakses pengguna di halaman profil?',
        options: ['Diskon kursus baru', 'Klaim sertifikat digital', 'Reset kata sandi', 'Mode gelap eksklusif'],
        correctAnswerIndex: 1
      }
    ]
  },
  'quiz-uiux-1': {
    id: 'quiz-uiux-1',
    title: 'Kuis UI/UX Design & Glassmorphic CSS',
    questions: [
      {
        id: 'q-ui-1',
        text: 'Properti CSS manakah yang paling krusial untuk menghasilkan efek blur latar belakang pada desain Glassmorphism?',
        options: ['filter: blur()', 'backdrop-filter: blur()', 'background-color: transparent', 'box-shadow'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-ui-2',
        text: 'Mengapa border transparan tipis diperlukan pada panel Glassmorphic?',
        options: ['Agar loading lebih cepat', 'Untuk memberikan batas yang memperjelas kedalaman (depth) visual panel', 'Untuk menutupi gambar di belakang', 'Untuk menyembunyikan teks'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-ui-3',
        text: 'Sistem warna apa yang paling fleksibel untuk membuat harmoni warna karena memisahkan nilai warna, kejenuhan, dan kecerahan?',
        options: ['HEX', 'RGB', 'HSL', 'CMYK'],
        correctAnswerIndex: 2
      },
      {
        id: 'q-ui-4',
        text: 'Mana di antara berikut yang merupakan contoh mikro-animasi pada elemen interaktif?',
        options: ['Slide transisi halaman utuh', 'Perubahan skala tombol 5% lebih besar secara halus saat di-hover', 'Video intro 10 detik', 'Efek loading screen hitam putih'],
        correctAnswerIndex: 1
      },
      {
        id: 'q-ui-5',
        text: 'Apa tujuan utama dari implementasi Dark Mode di aplikasi pembelajaran?',
        options: ['Menghemat ruang penyimpanan data', 'Mengurangi ketegangan mata saat belajar di malam hari', 'Menyembunyikan kualitas UI yang buruk', 'Mempercepat kecepatan internet'],
        correctAnswerIndex: 1
      }
    ]
  }
}

// Initial Mock Discussions
const initialDiscussions: Record<string, Discussion[]> = {
  'nuxt-les-1-1': [
    {
      id: 'disc-1',
      user: 'Budi Santoso',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'Materi pembuka yang sangat menarik! Apakah ke depannya kita juga akan membahas optimasi SEO secara detail di Nuxt 3?',
      timestamp: '2 jam yang lalu',
      likes: 4,
      replies: [
        {
          id: 'rep-1',
          user: 'Alex Widjaja (Instructor)',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
          content: 'Halo Budi! Ya betul sekali, di Bab 3 kita akan belajar optimasi meta tag, OpenGraph, dan integrasi schema markup untuk SEO di Nuxt.',
          timestamp: '1 jam yang lalu'
        }
      ]
    },
    {
      id: 'disc-2',
      user: 'Siti Rahma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      content: 'Saya sangat menyukai UI pemutarnya, sangat responsif!',
      timestamp: '5 jam yang lalu',
      likes: 2,
      replies: []
    }
  ]
}

// Default credentials simulated database
const defaultUsersDb = [
  {
    name: 'Zain Developer',
    email: 'zain.developer@learnspace.com',
    password: 'password123',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
    enrolledCourses: ['course-nuxt-3'],
    completedCourses: [],
    hoursLearned: 1.2
  }
]

export const useStore = () => {
  // Core reactive states
  const courses = ref<Course[]>(initialCourses)
  const quizzes = ref<Record<string, Quiz>>(initialQuizzes)
  
  const isLoggedIn = ref(false)
  const user = ref({
    name: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
    enrolledCourses: [] as string[],
    completedCourses: [] as string[],
    hoursLearned: 0,
    certificates: {} as Record<string, string>
  })

  const completedLessons = ref<string[]>([])
  const videoProgress = ref<Record<string, number>>({})
  const quizScores = ref<Record<string, number>>({})
  const discussions = ref<Record<string, Discussion[]>>(initialDiscussions)
  const isDarkMode = ref(false)
  const toast = ref({
    show: false,
    message: '',
    type: 'info' as 'success' | 'error' | 'info'
  })

  // Load from LocalStorage on mount
  const loadState = () => {
    if (import.meta.client) {
      const storedLoggedIn = localStorage.getItem('learn_space_logged_in')
      const storedUser = localStorage.getItem('learn_space_user')
      const storedLessons = localStorage.getItem('learn_space_completed_lessons')
      const storedProgress = localStorage.getItem('learn_space_video_progress')
      const storedScores = localStorage.getItem('learn_space_quiz_scores')
      const storedDiscussions = localStorage.getItem('learn_space_discussions')
      const storedTheme = localStorage.getItem('learn_space_theme')

      isLoggedIn.value = storedLoggedIn === 'true'
      if (isLoggedIn.value && storedUser) {
        user.value = JSON.parse(storedUser)
        if (!user.value.certificates) {
          user.value.certificates = {}
        }
      } else {
        // Reset defaults if not logged in
        user.value = {
          name: '',
          email: '',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
          enrolledCourses: [],
          completedCourses: [],
          hoursLearned: 0,
          certificates: {}
        }
      }

      if (storedLessons) completedLessons.value = JSON.parse(storedLessons)
      if (storedProgress) videoProgress.value = JSON.parse(storedProgress)
      if (storedScores) quizScores.value = JSON.parse(storedScores)
      if (storedDiscussions) discussions.value = JSON.parse(storedDiscussions)
      if (storedTheme) {
        isDarkMode.value = storedTheme === 'dark'
        applyTheme()
      }
    }
  }

  // Save to LocalStorage helper
  const saveState = () => {
    if (import.meta.client) {
      localStorage.setItem('learn_space_logged_in', String(isLoggedIn.value))
      localStorage.setItem('learn_space_user', JSON.stringify(user.value))
      localStorage.setItem('learn_space_completed_lessons', JSON.stringify(completedLessons.value))
      localStorage.setItem('learn_space_video_progress', JSON.stringify(videoProgress.value))
      localStorage.setItem('learn_space_quiz_scores', JSON.stringify(quizScores.value))
      localStorage.setItem('learn_space_discussions', JSON.stringify(discussions.value))
    }
  }

  // Apply CSS Class for Theme
  const applyTheme = () => {
    if (import.meta.client) {
      if (isDarkMode.value) {
        document.documentElement.classList.add('dark-mode')
      } else {
        document.documentElement.classList.remove('dark-mode')
      }
      localStorage.setItem('learn_space_theme', isDarkMode.value ? 'dark' : 'light')
    }
  }

  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
    applyTheme()
  }

  // Authentication Actions
  const login = (email: string, pass: string): boolean => {
    if (!import.meta.client) return false

    // Fetch local user db or use defaults
    const dbString = localStorage.getItem('learn_space_users_db')
    const db = dbString ? JSON.parse(dbString) : defaultUsersDb

    const found = db.find((u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === pass)
    if (found) {
      isLoggedIn.value = true
      user.value = {
        name: found.name,
        email: found.email,
        avatar: found.avatar,
        enrolledCourses: found.enrolledCourses || [],
        completedCourses: found.completedCourses || [],
        hoursLearned: found.hoursLearned || 0,
        certificates: found.certificates || {}
      }
      saveState()
      return true
    }
    return false
  }

  const register = (name: string, email: string, pass: string): boolean => {
    if (!import.meta.client) return false

    const dbString = localStorage.getItem('learn_space_users_db')
    const db = dbString ? JSON.parse(dbString) : [...defaultUsersDb]

    // Check if email already exists
    if (db.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
      return false
    }

    const newUser = {
      name,
      email,
      password: pass,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=120&h=120&fit=crop&crop=face`,
      enrolledCourses: [],
      completedCourses: [],
      hoursLearned: 0,
      certificates: {}
    }

    db.push(newUser)
    localStorage.setItem('learn_space_users_db', JSON.stringify(db))

    // Automatically login
    isLoggedIn.value = true
    user.value = {
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar,
      enrolledCourses: [],
      completedCourses: [],
      hoursLearned: 0,
      certificates: {}
    }
    saveState()
    return true
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = {
      name: '',
      email: '',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
      enrolledCourses: [],
      completedCourses: [],
      hoursLearned: 0,
      certificates: {}
    }
    saveState()
  }

  const enrollInCourse = (courseId: string) => {
    if (!isLoggedIn.value) return
    if (!user.value.enrolledCourses.includes(courseId)) {
      user.value.enrolledCourses.push(courseId)
      saveState()
    }
  }

  const completeLesson = (courseId: string, lessonId: string) => {
    if (!isLoggedIn.value) return
    if (!completedLessons.value.includes(lessonId)) {
      completedLessons.value.push(lessonId)
      
      // Check if course is fully completed
      const course = courses.value.find(c => c.id === courseId)
      if (course) {
        const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
        const completedFromCourse = course.chapters.reduce((sum, ch) => {
          return sum + ch.lessons.filter(l => completedLessons.value.includes(l.id)).length
        }, 0)
        
        if (completedFromCourse === totalLessons) {
          if (!user.value.completedCourses.includes(courseId)) {
            user.value.completedCourses.push(courseId)
          }
          if (!user.value.certificates) {
            user.value.certificates = {}
          }
          if (!user.value.certificates[courseId]) {
            const cleanId = courseId.replace('course-', '').toUpperCase()
            const hash = Math.random().toString(36).substr(2, 6).toUpperCase()
            user.value.certificates[courseId] = `LS-${cleanId}-${hash}`
          }
        }
      }
      saveState()
    }
  }

  const saveVideoProgress = (lessonId: string, seconds: number) => {
    if (!isLoggedIn.value) return
    videoProgress.value[lessonId] = seconds
    saveState()
  }

  const getVideoProgress = (lessonId: string) => {
    return videoProgress.value[lessonId] || 0
  }

  const addDiscussion = (lessonId: string, content: string) => {
    if (!isLoggedIn.value) return
    if (!discussions.value[lessonId]) {
      discussions.value[lessonId] = []
    }
    
    const newDisc: Discussion = {
      id: 'disc-' + Date.now(),
      user: user.value.name,
      avatar: user.value.avatar,
      content,
      timestamp: 'Baru saja',
      likes: 0,
      replies: []
    }
    
    discussions.value[lessonId].unshift(newDisc)
    saveState()
  }

  const addReply = (lessonId: string, discussionId: string, content: string) => {
    if (!isLoggedIn.value) return
    const list = discussions.value[lessonId] || []
    const discussion = list.find(d => d.id === discussionId)
    if (discussion) {
      discussion.replies.push({
        id: 'rep-' + Date.now(),
        user: user.value.name,
        avatar: user.value.avatar,
        content,
        timestamp: 'Baru saja'
      })
      saveState()
    }
  }

  const likeDiscussion = (lessonId: string, discussionId: string) => {
    if (!isLoggedIn.value) return
    const list = discussions.value[lessonId] || []
    const discussion = list.find(d => d.id === discussionId)
    if (discussion) {
      if (discussion.likedByUser) {
        discussion.likes--
        discussion.likedByUser = false
      } else {
        discussion.likes++
        discussion.likedByUser = true
      }
      saveState()
    }
  }

  const submitQuizScore = (quizId: string, score: number) => {
    if (!isLoggedIn.value) return
    const currentScore = quizScores.value[quizId] || 0
    if (score > currentScore) {
      quizScores.value[quizId] = score
    }
    saveState()
  }

  const getCourseProgress = (courseId: string) => {
    const course = courses.value.find(c => c.id === courseId)
    if (!course) return 0
    const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
    if (totalLessons === 0) return 0
    
    const completedCount = course.chapters.reduce((sum, ch) => {
      return sum + ch.lessons.filter(l => completedLessons.value.includes(l.id)).length
    }, 0)
    
    return Math.round((completedCount / totalLessons) * 100)
  }

  const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    toast.value = { show: true, message, type }
    setTimeout(() => {
      if (toast.value.message === message) {
        toast.value.show = false
      }
    }, 4000)
  }

  // Initialize
  onMounted(() => {
    loadState()
  })

  return {
    courses,
    quizzes,
    isLoggedIn,
    user,
    completedLessons,
    videoProgress,
    quizScores,
    discussions,
    isDarkMode,
    toggleDarkMode,
    login,
    register,
    logout,
    enrollInCourse,
    completeLesson,
    saveVideoProgress,
    getVideoProgress,
    addDiscussion,
    addReply,
    likeDiscussion,
    submitQuizScore,
    getCourseProgress,
    loadState,
    toast,
    triggerToast
  }
}
