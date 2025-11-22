// static/app.js
const video = document.getElementById('video');
const snapBtn = document.getElementById('snap');
const recommendBtn = document.getElementById('recommend');
const labelSpan = document.getElementById('label');
const resultsDiv = document.getElementById('results');

// get webcam
navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
  video.srcObject = stream;
}).catch(err => {
  alert('Cannot access webcam: ' + err.message);
});

function captureImageDataURL() {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth || 320;
  canvas.height = video.videoHeight || 240;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.9); // base64
}

let lastEmotion = null;
snapBtn.onclick = async () => {
  const dataUrl = captureImageDataURL();
  labelSpan.textContent = 'Analyzing...';
  try {
    const res = await fetch('/predict_face', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ image: dataUrl })
    });
    const j = await res.json();
    if (j.error) {
      labelSpan.textContent = 'Error: ' + j.error;
      console.error(j);
      return;
    }
    lastEmotion = j.label;
    labelSpan.textContent = 'Detected: ' + j.label;
    console.log('Probs:', j.probs);
  } catch (err) {
    labelSpan.textContent = 'Request failed';
    console.error(err);
  }
}

recommendBtn.onclick = async () => {
  if (!lastEmotion) {
    alert('Please capture face first.');
    return;
  }
  resultsDiv.innerHTML = 'Getting recommendations...';
  const res = await fetch('/recommend', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ emotion: lastEmotion })
  });
  const recs = await res.json();
  if (recs.error) {
    resultsDiv.innerHTML = 'Error: ' + recs.error;
    return;
  }
  resultsDiv.innerHTML = '';
  recs.forEach(r => {
    const div = document.createElement('div');
    div.className = 'song';
    const title = document.createElement('div');
    title.innerHTML = `<b>${r.title || r.filename}</b> — ${r.artist || ''} (${r.mood || ''})`;
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.src = r.preview;
    div.appendChild(title);
    div.appendChild(audio);
    resultsDiv.appendChild(div);
  });
}
