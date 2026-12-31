const remoteVideo = document.getElementById("remoteVideo");
const offerBox = document.getElementById("offerBox");
const answerBox = document.getElementById("answerBox");
const createAnswerBtn = document.getElementById("createAnswerBtn");
const copyAnswerBtn = document.getElementById("copyAnswerBtn");
const statusText = document.getElementById("status");

let peer = null;

const config = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" }
  ]
};

createAnswerBtn.addEventListener("click", async () => {
  try {
    const offer = JSON.parse(offerBox.value);

    peer = new RTCPeerConnection(config);

    peer.ontrack = event => {
      remoteVideo.srcObject = event.streams[0];
      statusText.textContent = "تم استقبال البث بنجاح 📷";
    };

    peer.onconnectionstatechange = () => {
      if (peer.connectionState === "failed") {
        statusText.textContent = "تعذر الاتصال";
      }
    };

    await peer.setRemoteDescription(offer);

    const answer = await peer.createAnswer();
    await peer.setLocalDescription(answer);

    await waitForIce();

    answerBox.value = JSON.stringify(peer.localDescription);

    statusText.textContent = "انسخ رمز الرد وأرسله إلى صفحة الكاميرا";
  } catch (error) {
    statusText.textContent = "تعذر إنشاء الاتصال: " + error.message;
  }
});

function waitForIce() {
  return new Promise(resolve => {
    if (peer.iceGatheringState === "complete") {
      resolve();
      return;
    }

    peer.addEventListener("icegatheringstatechange", () => {
      if (peer.iceGatheringState === "complete") {
        resolve();
      }
    });
  });
}

copyAnswerBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(answerBox.value);
  statusText.textContent = "تم نسخ رمز الرد";
});
