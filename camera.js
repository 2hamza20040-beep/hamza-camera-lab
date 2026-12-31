const localVideo = document.getElementById("localVideo");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const offerBox = document.getElementById("offerBox");
const answerBox = document.getElementById("answerBox");
const copyOfferBtn = document.getElementById("copyOfferBtn");
const applyAnswerBtn = document.getElementById("applyAnswerBtn");
const statusText = document.getElementById("status");

let stream = null;
let peer = null;

const config = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" }
  ]
};

startBtn.addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false
    });

    localVideo.srcObject = stream;

    peer = new RTCPeerConnection(config);

    stream.getTracks().forEach(track => {
      peer.addTrack(track, stream);
    });

    const offer = await peer.createOffer();
    await peer.setLocalDescription(offer);

    await waitForIce();

    offerBox.value = JSON.stringify(peer.localDescription);

    statusText.textContent = "الكاميرا تعمل - أرسل رمز الاتصال لجهازك الثاني";
  } catch (error) {
    statusText.textContent = "تعذر تشغيل الكاميرا: " + error.message;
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

copyOfferBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(offerBox.value);
  statusText.textContent = "تم نسخ رمز الاتصال";
});

applyAnswerBtn.addEventListener("click", async () => {
  try {
    if (!peer) throw new Error("شغل الكاميرا أولاً");

    const answer = JSON.parse(answerBox.value);
    await peer.setRemoteDescription(answer);

    statusText.textContent = "تم إرسال طلب الربط";
  } catch (error) {
    statusText.textContent = "رمز الرد غير صحيح";
  }
});

stopBtn.addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    stream = null;
  }

  if (peer) {
    peer.close();
    peer = null;
  }

  localVideo.srcObject = null;
  statusText.textContent = "تم إيقاف الكاميرا والبث";
});
