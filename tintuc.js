function openNews() {
  const newsPanel = document.getElementById("news");
  const topServices = document.getElementById("topServices");

  // Ẩn thanh nút vàng
  if (topServices) topServices.style.display = "none";

  // Hiện overlay tin tức
  newsPanel.classList.add("show");

  // Đóng khi click ra ngoài overlay (không phải click vào nội dung)
  newsPanel.addEventListener("click", function handler(e) {
    if (e.target === newsPanel) {
      closeNews();
      newsPanel.removeEventListener("click", handler);
    }
  });
}

function closeNews() {
  const newsPanel = document.getElementById("news");
  const topServices = document.getElementById("topServices");

  // Hiện lại thanh nút vàng
  if (topServices) topServices.style.display = "flex";

  // Ẩn overlay tin tức
  newsPanel.classList.remove("show");
}
