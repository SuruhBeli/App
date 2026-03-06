/* =====================================================
   GLOBAL BACK CONTROL (APP MODE)
   - No history stack
   - Back selalu ke index.html
   - Cocok: PWA / TWA / Playstore App Feel
===================================================== */
(function () {

  const page = window.location.pathname.split("/").pop() || "index.html";

  // Jangan lock di halaman index (biar bisa keluar app normal)
  if (page === "index.html") return;

  // Hapus history sebelumnya (biar tidak balik ke halaman lama)
  history.replaceState(null, "", "index.html");

  // Tambah state dummy untuk tangkap tombol back
  history.pushState({ app: true }, "", page);

  // Saat tombol back ditekan
  window.addEventListener("popstate", function () {
    // Langsung ke home TANPA history
    window.location.replace("index.html");
  });

})();