// Mở Liên hệ
function openLienHe() {
  document.getElementById("lienhe").classList.add("show");
}

// Đóng Liên hệ
function closeLienHe() {
  document.getElementById("lienhe").classList.remove("show");
}

document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("lienhe");
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  // Đóng khi click ra ngoài popup
  popup.addEventListener("click", function (e) {
    if (e.target === popup) {
      closeLienHe();
    }
  });

  // Đóng khi nhấn ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && popup.classList.contains("show")) {
      closeLienHe();
    }
  });

  // Hiện thông báo
  function showMessage(text, color = "lightgreen") {
    msg.textContent = text;
    msg.style.color = color;
  }

  // Xử lý submit form
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      showMessage("Cảm ơn bạn đã liên hệ!");

      form.reset();

      // Đóng popup sau 1.5 giây
      setTimeout(() => {
        closeLienHe();
        msg.textContent = "";
      }, 1500);
    });
  }
});
