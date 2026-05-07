const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value;

  if (!email || !password) {
    message.textContent = "Isi semua kolom terlebih dahulu.";
    return;
  }

  if (password.length < 8) {
    message.textContent = "Password harus minimal 8 karakter.";
    return;
  }

  message.style.color = "#4ade80";
  message.textContent = "Login berhasil! (Demo statis)";
  setTimeout(() => {
    message.textContent = "";
    message.style.color = "";
    form.reset();
  }, 2500);
});
