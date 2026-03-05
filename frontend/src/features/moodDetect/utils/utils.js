export const detectMood = ({setMood,latestLandmarks}) => {
  if (!latestLandmarks.current) {
    setMood("Face Not Detected");
    return;
  }

  const lm = latestLandmarks.current;

  // 1. Better Normalization
  // Use both Height and Width to create a "Face Scale" factor
  const faceHeight = Math.abs(lm[10].y - lm[152].y);
  const faceWidth = Math.abs(lm[234].x - lm[454].x);
  const faceScale = (faceHeight + faceWidth) / 2;

  // 2. Advanced Mouth Metrics
  const upperLip = lm[13];
  const lowerLip = lm[14];
  const leftCorner = lm[61];
  const rightCorner = lm[291];

  const mouthOpen = Math.abs(upperLip.y - lowerLip.y) / faceScale;
  const mouthWidth = Math.abs(leftCorner.x - rightCorner.x) / faceScale;
  const mouthCenterY = (upperLip.y + lowerLip.y) / 2;
  const cornerAvgY = (leftCorner.y + rightCorner.y) / 2;
  
  // Smile Curvature (Positive = Up)
  const curvature = (mouthCenterY - cornerAvgY) / faceScale;

  // 3. Eyes & Brows
  const leftEyeTop = lm[159], leftEyeBot = lm[145];
  const rightEyeTop = lm[386], rightEyeBot = lm[374];
  
  const eyeOpenAvg = (Math.abs(leftEyeTop.y - leftEyeBot.y) + Math.abs(rightEyeTop.y - rightEyeBot.y)) / (2 * faceScale);

  // Brow tension: Distance between inner brows (Point 9 vs Point 107/336)
  const innerBrowDist = Math.abs(lm[55].x - lm[285].x) / faceScale;

  // -------------------------
  // REFINED LOGIC CASCADE
  // -------------------------

  // 1. SURPRISED (Eyes wide + Mouth vertically open + Mouth NOT wide)
  if (eyeOpenAvg > 0.03 && mouthOpen > 0.14) {
    setMood("energetic");
  } 
  
  // 2. HAPPY (High curvature OR wide mouth with moderate curvature)
  // Happy people stretch their mouth wider (mouthWidth > 0.45ish)
  else if (curvature > 0.025 || (curvature > 0.015 && mouthWidth > 0.35)) {
    setMood("happy");
  } // 4. SAD (Corners down + Eyes often droopy/neutral)
  else if (curvature < 0.005) {
    setMood("sad");
  }

  // 5. NEUTRAL
  else {
    setMood("neutral");
  }
  
  console.log(innerBrowDist,eyeOpenAvg)
};