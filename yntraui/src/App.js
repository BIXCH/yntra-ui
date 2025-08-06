// // src/App.js
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Home from "./pages/Home";
// import EmotionInputScreen from "./components/EmotionInputScreen";
// import PlaylistPage from "./pages/PlaylistPage";
// import "./App.css"; // XP.css styles here

// export default function App() {
//   return (
//     <Router>
//       <div className="window">
//         <div className="title-bar">
//           <div className="title-bar-text">Moodify.exe</div>
//           <div className="title-bar-controls">
//             <button aria-label="Minimize"></button>
//             <button aria-label="Maximize"></button>
//             <button aria-label="Close"></button>
//           </div>
//         </div>

//         <div className="window-body" style={{ display: "flex" }}>
//           {/* Sidebar with navigation */}
//           <div className="icon-grid" style={{ flex: "0 0 120px" }}>
//             <Link to="/" className="icon">
//               <img src="/icons/home.ico" alt="Home" />
//               <span>Home</span>w
//             </Link>
//             <div className="icon">
//               <img src="/icons/folder.ico" alt="Folder" />
//               <span>Folder</span>
//             </div>
//             <div className="icon">
//               <img src="/icons/history.ico" alt="History" />
//               <span>History</span>
//             </div>
//             <Link to="/emotion" className="icon">
//               <img src="/icons/sound.ico" alt="Emotion Detection" />
//               <span>Emotion</span>
//             </Link>
//             <div className="icon">
//               <img src="/icons/random1.ico" alt="Random" />
//               <span>Random</span>
//             </div>
//           </div>

//           {/* Page content based on route */}
//           <div className="content-area" style={{ flex: 1, paddingLeft: "20px" }}>
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/emotion" element={<EmotionInputScreen />} />
//               <Route path="/playlist/:emotion" element={<PlaylistPage />} />
//             </Routes>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// }


// src/App.js

import React, { useEffect, useRef, useState } from "react";// use effect niche use kiya hai , use ref -> reference ke liye hota hai , use-State-> Allows you to add local state to function components
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import * as faceapi from "face-api.js";
import Webcam from "react-webcam";
import Home from "./pages/Home";
import PlaylistPage from "./pages/PlaylistPage";
import "./App.css"; // XP.css styles here

function EmotionInputScreen() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = process.env.PUBLIC_URL + "/models";
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
          faceapi.nets.ageGenderNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
        console.log("✅ Models loaded");
      } catch (err) {
        console.error("Error loading models:", err);
      }
    };
    loadModels();
  }, []);

  useEffect(() => {
    let interval;

    if (modelsLoaded) {
      interval = setInterval(async () => {
        if (
          webcamRef.current &&
          webcamRef.current.video &&
          webcamRef.current.video.readyState === 4
        ) {
          const video = webcamRef.current.video;
          const detections = await faceapi
            .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceExpressions()
            .withAgeAndGender();

          const canvas = canvasRef.current;
          const displaySize = {
            width: video.videoWidth,
            height: video.videoHeight,
          };
          faceapi.matchDimensions(canvas, displaySize);
          const resized = faceapi.resizeResults(detections, displaySize);

          canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
          faceapi.draw.drawDetections(canvas, resized);
          faceapi.draw.drawFaceLandmarks(canvas, resized);
          faceapi.draw.drawFaceExpressions(canvas, resized);

          resized.forEach(({ detection, age, gender, genderProbability }) => {
            new faceapi.draw.DrawTextField(
              [
                `${Math.round(age)} years`,
                `${gender} (${(genderProbability * 100).toFixed(0)}%)`,
              ],
              detection.box.bottomLeft
            ).draw(canvas);
          });
        }
      }, 200);
    }

    return () => clearInterval(interval);
  }, [modelsLoaded]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Emotion Detection</h2>
      <div style={{ position: "relative", display: "inline-block" }}>
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          style={{
            width: 640,
            height: 480,
            borderRadius: "8px",
            border: "2px solid #000",
          }}
        />
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 640,
            height: 480,
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-text">Moodify.exe</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize"></button>
            <button aria-label="Maximize"></button>
            <button aria-label="Close"></button>
          </div>
        </div>

        <div className="window-body" style={{ display: "flex" }}>
          {/* Sidebar */}
          <div className="icon-grid" style={{ flex: "0 0 120px" }}>
            <Link to="/" className="icon">
              <img src="/icons/home.ico" alt="Home" />
              <span>Home</span>
            </Link>
            <div className="icon">
              <img src="/icons/folder.ico" alt="Folder" />
              <span>Folder</span>
            </div>
            <div className="icon">
              <img src="/icons/history.ico" alt="History" />
              <span>History</span>
            </div>
            <Link to="/emotion" className="icon">
              <img src="/icons/sound.ico" alt="Emotion" />
              <span>Emotion</span>
            </Link>
            <div className="icon">
              <img src="/icons/random1.ico" alt="Random" />
              <span>Random</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="content-area" style={{ flex: 1, paddingLeft: "20px" }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/emotion" element={<EmotionInputScreen />} />
              <Route path="/playlist/:emotion" element={<PlaylistPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
