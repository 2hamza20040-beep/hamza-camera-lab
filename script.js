const openMessage = document.getElementById("openMessage");
const permissionBox = document.getElementById("permissionBox");
const messageBox = document.getElementById("messageBox");

const allowCamera = document.getElementById("allowCamera");
const skipCamera = document.getElementById("skipCamera");

const permissionStatus =
  document.getElementById("permissionStatus");

// فتح اختبار الصلاحية
openMessage.addEventListener("click", () => {
  permissionBox.classList.remove("hidden");
  openMessage.disabled = true;
});

// طلب إذن الكاميرا بعد توضيح السبب
allowCamera.addEventListener("click", async () => {
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("المتصفح لا يدعم تشغيل الكاميرا");
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false
    });

    // لا نسجل أو نرسل أي فيديو
    stream.getTracks().forEach(track => track.stop());

    permissionStatus.textContent =
      "تم منح إذن الكاميرا. أوقفنا استخدامها بعد الاختبار.";

    showMessage();

  } catch (error) {
    permissionStatus.textContent =
      "لم يتم منح إذن الكاميرا أو تعذر تشغيلها.";

    showMessage();
  }
});

// رفض إذن الكاميرا
skipCamera.addEventListener("click", () => {
  permissionStatus.textContent =
    "اخترت عدم السماح بالكاميرا، وهذا حقك.";

  showMessage();
});

// إظهار الرسالة في الحالتين
function showMessage() {
  messageBox.classList.remove("hidden");
}
