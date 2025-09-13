// admin.js
(function(){
  function getCurrentUser(){
    try { return JSON.parse(localStorage.getItem('currentUser')); }
    catch(e){ return null; }
  }

  const current = getCurrentUser();
  if(!current || current.role !== 'admin'){
    alert("Bạn không có quyền truy cập!");
    window.location.href = "DatSan.html"; // quay về trang chính
  }

  // ví dụ: hiển thị danh sách user (demo lấy từ localStorage)
  function getUsers(){
    return JSON.parse(localStorage.getItem('users_v1') || '[]');
  }

  const container = document.getElementById("usersContainer");
  const users = getUsers();
  if(users.length === 0){
    container.innerHTML = "<p>Chưa có người dùng.</p>";
  } else {
    container.innerHTML = "<ul>" + users.map(u => `<li>${u.email} - ${u.role}</li>`).join("") + "</ul>";
  }

  // logout
  window.logout = function(){
    localStorage.removeItem("currentUser");
    window.location.href = "DatSan.html";
  }
})();
