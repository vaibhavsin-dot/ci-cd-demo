function showMessage() {
    const msg = document.getElementById("msg");

    msg.innerHTML = "✅ Pipeline executed successfully! Website deployed 🚀";

    msg.style.opacity = "0";
    setTimeout(() => {
        msg.style.opacity = "1";
    }, 200);
}