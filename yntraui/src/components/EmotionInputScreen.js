// src/components/EmotionInputScreen.js
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { useNavigate } from "react-router-dom";

export default function EmotionInputScreen() {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = process.env.PUBLIC_URL + "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    };

    const startVideo = () => {
      navigator.mediaDevices
        .getUserMedia({ video: {} })
        .then((stream) => {
          videoRef.current.srcObject = stream;
        })
        .catch((err) => console.error("Error accessing webcam: ", err));
    };

    const detectEmotion = async () => {
      if (!videoRef.current) return;
      const result = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (result && result.expressions) {
        const sorted = Object.entries(result.expressions).sort((a, b) => b[1] - a[1]);
        const topEmotion = sorted[0][0];
        console.log("Detected emotion:", topEmotion);
        navigate(`/playlist/${topEmotion}`);
      }
    };

    loadModels().then(() => {
      setLoading(false);
      startVideo();
    });

    const interval = setInterval(detectEmotion, 3000); // check every 3 seconds

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Detecting Emotion...</h2>
      {loading && <p>Loading models...</p>}
      <video
        ref={videoRef}
        autoPlay
        muted
        width="640"
        height="480"
        style={{ border: "2px solid black", marginTop: "20px" }}
      />
    </div>
  );
}
