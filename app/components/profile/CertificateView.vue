<template>
  <div class="certificate-modal-backdrop" @click.self="$emit('close')">
    <div class="certificate-modal-content fade-in-el">
      <div class="modal-header">
        <h3>Pratinjau Sertifikat</h3>
        <button class="close-btn" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </button>
      </div>
      
      <!-- Certificate printable area -->
      <div class="certificate-print-area" id="certificate-print-container">
        <div class="certificate-border">
          <div class="certificate-inner-border">
            <!-- Seal Watermark -->
            <div class="certificate-seal-watermark">
              <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><circle cx="12" cy="12" r="8"/><path d="M12 6v6l4 2"/></svg>
            </div>

            <!-- Header -->
            <div class="cert-header">
              <div class="cert-brand">Learn<span>Space</span></div>
              <h1 class="cert-title">SERTIFIKAT KELULUSAN</h1>
              <p class="cert-subtitle">Sertifikat ini secara resmi diberikan kepada:</p>
            </div>

            <!-- Recipient name -->
            <div class="cert-recipient-name">
              {{ studentName }}
            </div>

            <!-- Completion statement -->
            <div class="cert-body-text">
              Atas keberhasilan dan pencapaiannya dalam menyelesaikan seluruh materi dan ujian evaluasi pada kursus:
              <h2 class="cert-course-title">"{{ courseTitle }}"</h2>
              dengan predikat kelulusan yang memuaskan pada platform pembelajaran digital Learn Space.
            </div>

            <!-- Signatures / Footer metadata -->
            <div class="cert-footer">
              <div class="footer-sign">
                <span class="sign-line font-signature">{{ instructorName }}</span>
                <span class="sign-label">Mentor & Instruktur Kelas</span>
              </div>
              <div class="footer-sign">
                <div class="mock-stamp">
                  <div class="stamp-inner">LEARN SPACE</div>
                </div>
              </div>
              <div class="footer-sign">
                <span class="sign-line">{{ formattedDate }}</span>
                <span class="sign-label">Tanggal Terbit</span>
              </div>
            </div>

            <!-- Hash ID -->
            <div class="cert-id-info">
              ID Sertifikat: <span class="hash-code">{{ certificateId }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="modal-footer-actions">
        <button class="btn btn-secondary" @click="$emit('close')">Tutup</button>
        <button class="btn btn-primary" @click="printCertificate">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          Cetak Sertifikat
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  studentName: string
  courseTitle: string
  courseId: string
  instructorName: string
  certificateId: string
}>()

defineEmits<{
  (e: 'close'): void
}>()

const formattedDate = computed(() => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date().toLocaleDateString('id-ID', options)
})

const printCertificate = () => {
  if (!import.meta.client) return
  
  // Set printable style dynamically or open print window
  const printContents = document.getElementById('certificate-print-container')?.innerHTML
  const originalContents = document.body.innerHTML
  
  if (printContents) {
    // Open a simple window to print cleanly
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Cetak Sertifikat - ${props.studentName}</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: 'Inter', sans-serif;
                background-color: #ffffff;
                color: #000000;
              }
              .certificate-print-area {
                width: 100%;
                max-width: 900px;
                margin: 0 auto;
                background-color: #fff;
                padding: 10px;
                box-sizing: border-box;
              }
              .certificate-border {
                border: 15px double #8b5cf6;
                padding: 10px;
                background: #fdfdfd;
              }
              .certificate-inner-border {
                border: 2px solid #ddd;
                padding: 40px;
                text-align: center;
                position: relative;
              }
              .cert-header {
                margin-bottom: 30px;
              }
              .cert-brand {
                font-size: 1.5rem;
                font-weight: 800;
                margin-bottom: 20px;
                letter-spacing: -0.02em;
                color: #4f46e5;
              }
              .cert-brand span {
                color: #8b5cf6;
              }
              .cert-title {
                font-size: 2.25rem;
                font-weight: 800;
                letter-spacing: 0.1em;
                color: #1e1b4b;
                margin: 10px 0;
              }
              .cert-subtitle {
                font-size: 1rem;
                color: #666;
                font-style: italic;
              }
              .cert-recipient-name {
                font-size: 2.5rem;
                font-weight: 700;
                color: #4f46e5;
                margin: 20px 0;
                border-bottom: 2px solid #ddd;
                display: inline-block;
                padding: 0 40px 10px;
              }
              .cert-body-text {
                font-size: 0.95rem;
                color: #555;
                line-height: 1.6;
                max-width: 600px;
                margin: 0 auto 40px;
              }
              .cert-course-title {
                font-size: 1.35rem;
                color: #1e1b4b;
                margin: 10px 0;
              }
              .cert-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: 50px;
              }
              .footer-sign {
                display: flex;
                flex-direction: column;
                align-items: center;
                width: 30%;
              }
              .sign-line {
                font-size: 1.1rem;
                font-weight: 600;
                border-bottom: 1.5px solid #222;
                width: 100%;
                padding-bottom: 6px;
                margin-bottom: 4px;
                text-align: center;
              }
              .font-signature {
                font-family: 'Brush Script MT', cursive, sans-serif;
                font-size: 1.5rem;
              }
              .sign-label {
                font-size: 0.75rem;
                color: #777;
              }
              .mock-stamp {
                width: 75px;
                height: 75px;
                border: 2px dashed #4f46e5;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 800;
                font-size: 0.65rem;
                color: #4f46e5;
                opacity: 0.6;
                transform: rotate(-15deg);
              }
              .cert-id-info {
                margin-top: 30px;
                font-size: 0.7rem;
                color: #999;
              }
            </style>
          </head>
          <body>
            <div class="certificate-print-area">${printContents}</div>
            <script>
              window.onload = function() {
                window.print();
                window.close();
              }
            <\/script>
          </body>
        </html>
      `)
      printWindow.document.close()
    }
  }
}
</script>

<style scoped>
.certificate-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(9, 13, 22, 0.75);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.certificate-modal-content {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-xl);
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: 90vh;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
}

.modal-header h3 {
  font-size: 1.15rem;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  transition: background-color var(--transition-fast);
}

.close-btn:hover {
  background-color: var(--bg-tertiary);
  color: var(--text-primary);
}

.certificate-print-area {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
  background-color: #ffffff;
  color: #0f172a;
}

.certificate-border {
  border: 12px double rgb(var(--secondary));
  padding: 8px;
  background: #fafaf9;
}

.certificate-inner-border {
  border: 1px solid #e2e8f0;
  padding: 40px 24px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.certificate-seal-watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: rgba(139, 92, 246, 0.035);
  pointer-events: none;
  z-index: 1;
}

.cert-header {
  position: relative;
  z-index: 2;
  margin-bottom: 30px;
}

.cert-brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
  color: rgb(var(--primary));
  margin-bottom: 16px;
}

.cert-brand span {
  color: rgb(var(--secondary));
}

.cert-title {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  color: #1e1b4b;
  margin: 10px 0;
}

.cert-subtitle {
  font-size: 0.9rem;
  color: #64748b;
  font-style: italic;
}

.cert-recipient-name {
  position: relative;
  z-index: 2;
  font-family: var(--font-display);
  font-size: 2.25rem;
  font-weight: 750;
  color: rgb(var(--primary));
  margin: 20px 0;
  border-bottom: 2px solid #e2e8f0;
  display: inline-block;
  padding: 0 40px 10px;
}

.cert-body-text {
  position: relative;
  z-index: 2;
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.6;
  max-width: 580px;
  margin: 0 auto 30px;
}

.cert-course-title {
  font-size: 1.15rem;
  color: #1e1b4b;
  margin: 8px 0;
  font-weight: 700;
}

.cert-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 40px;
}

.footer-sign {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
}

.sign-line {
  font-size: 0.95rem;
  font-weight: 600;
  border-bottom: 1px solid #1e293b;
  width: 100%;
  padding-bottom: 4px;
  margin-bottom: 4px;
  text-align: center;
  color: #0f172a;
}

.font-signature {
  font-family: 'Brush Script MT', cursive, sans-serif;
  font-size: 1.35rem;
  font-style: italic;
}

.sign-label {
  font-size: 0.7rem;
  color: #64748b;
}

.mock-stamp {
  width: 64px;
  height: 64px;
  border: 2px dashed rgb(var(--primary));
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.55rem;
  color: rgb(var(--primary));
  opacity: 0.55;
  transform: rotate(-15deg);
}

.stamp-inner {
  text-align: center;
}

.cert-id-info {
  position: relative;
  z-index: 2;
  margin-top: 30px;
  font-size: 0.65rem;
  color: #94a3b8;
}

.hash-code {
  font-family: monospace;
}

.modal-footer-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
}

.font-semibold {
  font-weight: 600;
}
</style>
