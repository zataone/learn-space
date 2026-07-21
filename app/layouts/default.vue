<template>
  <div class="layout-default">
    <Navbar />
    <main class="layout-main">
      <slot />
    </main>
    <footer class="layout-footer">
      <div class="container footer-content">
        <div class="footer-brand">
          <h3>Learn<span>Space</span></h3>
          <p>Platform Kursus Online premium untuk menguasai berbagai keahlian masa depan secara praktis, interaktif, dan terstruktur.</p>
        </div>
        <div class="footer-links">
          <h4>Kategori</h4>
          <ul>
            <li><a href="/courses?category=Web%20Development">Web Development</a></li>
            <li><a href="/courses?category=Design">UI/UX Design</a></li>
            <li><a href="/courses">Semua Kursus</a></li>
          </ul>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Learn Space. Hak Cipta Dilindungi Undang-Undang. Terinspirasi oleh Udemy & Coursera.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/components/shared/Navbar.vue'
</script>

<style scoped>
.layout-default {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout-main {
  flex: 1;
  padding-top: 80px; /* Space for fixed navbar */
}

.layout-footer {
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 60px 0 30px;
  margin-top: 80px;
  transition: background-color var(--transition-normal), border-color var(--transition-normal);
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}

.footer-brand h3 {
  font-size: 1.5rem;
  margin-bottom: 12px;
}

.footer-brand h3 span {
  color: rgb(var(--primary));
}

.footer-brand p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  max-width: 400px;
}

.footer-links h4 {
  font-size: 1rem;
  margin-bottom: 15px;
}

.footer-links ul {
  list-style: none;
}

.footer-links li {
  margin-bottom: 8px;
}

.footer-links a {
  color: var(--text-secondary);
  font-size: 0.9rem;
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: rgb(var(--primary));
}

.footer-bottom {
  border-top: 1px solid var(--border-color);
  padding-top: 30px;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
}
</style>
