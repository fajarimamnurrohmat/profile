<template>
  <div class="landing-page">
    <!-- Navbar -->
    <nav class="navbar">
      <div class="logo">Profilku</div>
      <ul class="nav-links">
        <li><a href="#profil">Profil</a></li>
        <li><a href="#pendidikan">Pendidikan</a></li>
        <li><a href="#keahlian">Keahlian</a></li>
        <li><a href="#kontak">Kontak</a></li>
      </ul>
    </nav>

    <!-- navbar profile -->
    <header class="hero-section" id="profil">
      <div v-if="loading" class="loading">Memuat data...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else class="hero-content">
        <img :src="user.photo" alt="Foto Profil" class="profile-photo" />
        <h1>{{ user.name }}</h1>
        <p class="tagline">{{ user.focus }}</p>
        <p class="university">{{ user.university }}</p>
        <p class="status">{{ user.status }}</p>
      </div>
    </header>

    <!-- Detail Profil -->
    <section class="about-section">
      <h2>Tentang Saya</h2>
      <div class="info">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Universitas:</strong> {{ user.university }}</p>
        <p><strong>Jurusan:</strong> {{ user.major }}</p>
        <p><strong>Fokus:</strong> {{ user.focus }}</p>
        <p><strong>Status:</strong> {{ user.status }}</p>
      </div>
    </section>

    <!-- navbar pendidikan -->
    <section id="pendidikan" class="section">
      <h2>Pendidikan</h2>
      <p>{{ user.university }}</p>
      <p>{{ user.major }}</p>
    </section>

    <!-- navbar keahlian -->
    <section id="keahlian" class="section">
      <h2>Keahlian</h2>
      <ul>
        <li>Pengembangan Website</li>
        <li>Frontend dengan Vue.js</li>
        <li>Backend dengan Node.js (Hapi.js)</li>
        <li>Database PostgreSQL</li>
      </ul>
    </section>

    <!-- navbar kontak -->
    <section id="kontak" class="section">
      <h2>Kontak</h2>
      <p>Email: {{ user.email }}</p>
    </section>

    <!-- footer -->
    <footer class="footer">
      <p>© 2025 {{ user.name }}. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: "ProfilePage",
  data() {
    return {
      user: {},
      loading: true,
      error: null,
    };
  },
  mounted() {
    this.getUserProfile();
  },
  methods: {
    async getUserProfile() {
      try {
        const response = await fetch(
          "https://randomapi.com/api/obhkhcdl?key=8VFJ-7DJ1-QQME-MM6V"
        );
        const result = await response.json();
        if (result.results && result.results[0].data) {
          this.user = result.results[0].data;
        } else {
          this.error = "Data tidak ditemukan.";
        }
      } catch (err) {
        this.error = "Gagal mengambil data profil.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
body {
  margin: 0;
  font-family: "Poppins", sans-serif;
  background: #f9f9f9;
}

.landing-page {
  color: #333;
  width: 100%;
  margin: 0 auto;
  background: #f9f9f9;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 60px;
  background: linear-gradient(90deg, #1e3c72, #2a5298);
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 20px;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 30px;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
}

.nav-links li a:hover {
  text-decoration: underline;
}

.hero-section {
  text-align: center;
  padding: 80px 20px;
  background: linear-gradient(120deg, #2a5298, #1e3c72);
  color: white;
  border-bottom-left-radius: 100px;
  border-bottom-right-radius: 100px;
}

.profile-photo {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #fff;
  margin-bottom: 15px;
  box-shadow: 0 4px 20px rgba(255, 255, 255, 0.3);
}

.hero-content h1 {
  font-size: 32px;
  margin-bottom: 10px;
}

.tagline {
  font-size: 18px;
  font-weight: 400;
  color: #e2e2e2;
}

.university,
.status {
  font-size: 15px;
  color: #ccc;
}

.about-section {
  background: white;
  margin: 40px auto;
  max-width: 800px;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-align: left;
}

.about-section h2 {
  color: #2a5298;
  margin-bottom: 15px;
}

.info p {
  margin: 6px 0;
}

.section {
  text-align: center;
  padding: 60px 20px;
}

.section h2 {
  color: #2a5298;
  margin-bottom: 15px;
}

.footer {
  text-align: center;
  background: #1e3c72;
  color: white;
  padding: 15px 0;
  margin-top: 40px;
}

.loading,
.error {
  font-size: 16px;
  color: #ddd;
}

.container-fluid {
  padding: 0 !important;
  margin: 0 !important;
  width: 100vw !important;
  max-width: 100vw !important;
  overflow-x: hidden !important;
}
</style>
