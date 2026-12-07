// app.js — Logika utama aplikasi Revou Coding Camp.
// ProgressStore menangani penyimpanan progress di localStorage.

const ProgressStore = {
  /**
   * Memuat progress dari localStorage.
   * Returns: Set berisi id materi yang lulus.
   * - Key kosong / JSON korup / hasil bukan array => Set kosong (Req 4.2, 4.3).
   * - Array valid => Set dari id-id materi (Req 4.1).
   */
  load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed);
    } catch (e) {
      return new Set();
    }
  },

  /**
   * Menyimpan progress ke localStorage (Req 3.1, 3.3, 4.1).
   * completed: Set berisi id materi yang lulus.
   * localStorage penuh / disabled (private mode) => tangkap error,
   * tampilkan pesan kecil, jangan crash.
   */
  save(completed) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify([...completed]));
      this._showSaveWarning(null);
    } catch (e) {
      this._showSaveWarning("Progress tidak dapat disimpan");
    }
  },

  /**
   * Menandai materi dengan `id` sebagai selesai (Req 3.1, 3.3, 4.1).
   * Idempoten: memanggil dengan id yang sudah ada tidak mengubah apa pun.
   * Returns: Set terbaru setelah id ditambahkan.
   */
  markComplete(id) {
    const completed = this.load();
    if (!completed.has(id)) {
      completed.add(id);
      this.save(completed);
    }
    return completed;
  },

  /**
   * Menampilkan pesan kecil bila penyimpanan gagal (juga log ke console).
   * note: string pesan, atau null untuk menyembunyikan.
   */
  _showSaveWarning(note) {
    if (!note) {
      const el = document.getElementById("save-warning");
      if (el) el.remove();
      return;
    }
    console.warn(note);
    let el = document.getElementById("save-warning");
    if (!el) {
      el = document.createElement("div");
      el.id = "save-warning";
      el.style.cssText =
        "position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);" +
        "background:#b91c1c;color:#fff;padding:0.5rem 1rem;border-radius:0.5rem;" +
        "font-size:0.875rem;z-index:9999;";
      document.body.appendChild(el);
    }
    el.textContent = note;
  },
};
