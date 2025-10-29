document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".phv_form");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const address = document.getElementById("address").value.trim();
        const city = document.getElementById("city").value.trim();
        const state = document.getElementById("state").value.trim();
        const zip = document.getElementById("zip").value.trim();

        if (!email || !password || !address || !city || !state || !zip) {
            alert("⚠️ Vui lòng điền đầy đủ tất cả các ô!");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("❌ Email không hợp lệ!");
            return;
        }

        if (password.length < 6) {
            alert("🔒 Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        alert("✅ Đăng nhập thành công!");
    });
});
