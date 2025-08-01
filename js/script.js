window.addEventListener('DOMContentLoaded', () => {
  const judul = document.getElementById('judul');
  const subjudul = document.getElementById('subjudul');

  setTimeout(() => {
    judul.style.opacity = 1;
    judul.style.transform = "translateY(0)";
  }, 300);

  setTimeout(() => {
    subjudul.style.opacity = 1;
    subjudul.style.transform = "translateY(0)";
  }, 700);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.circle, .message-us, .headquarter h2').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 1s ease';
  observer.observe(el);
});

document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const tglLahir = document.getElementById("tglLahir").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
  const pesan = document.getElementById("pesan").value;

  document.getElementById("currentTime").textContent = new Date().toString();
  document.getElementById("outNama").textContent = nama;
  document.getElementById("outTgl").textContent = tglLahir;
  document.getElementById("outGender").textContent = gender;
  document.getElementById("outPesan").textContent = pesan;
});
