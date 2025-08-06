"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, CameraOff, Music } from "lucide-react"// open source hai icon deti hai

export default function EmotionPage({
    onEmotionDetected, onNavigate
}) {
    const videoRef = useRef(null) // -> dom document object model ka hai 
    const canvaRef = useRef(null)
    const [isActive, setIsActive] = useState(false)
    const [detectedEmotion, setDetectedEmotion] = useState("")// string ki taraf hold kr di
    const [confidence, setConfidence] = useState(0)// ye numeric value dega ki emotion kitne level ka hai 
    const [stream, setStream] = useState(null) // webcam stream dekhega 


    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 640, height: 480
                },
            })
            setStream(mediaStream)// stream karega 
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream// video ko show karega 
            }
            setIsActive(true)
        }
        catch (error) {
            console.error("error accessing camera", error)
        }

    }
    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach((track) => track.stop())// null state mai send kar dega after checking the stream is on
            setStream(null)
        }
        setIsActive(false)
    }

    const simulateEmotionDetection = () => {
        const emotion = ["happy", "sad", "angry", "suprised", "neutral", "excited"]
        const randomEmotion = emotion[Math.floor(Math.random() * emotion.length)]
        const randomConfidence = Math.floor(Math.random() * 30) + 70

        setDetectedEmotion(randomEmotion)
        setConfidence(randomConfidence)
        onEmotionDetected(randomEmotion)
    }
    const generatePlaylist = () => {
        if (detectedEmotion) {
            onNavigate("playlist")
        }
    }
    useEffect(() => {
        return () => {
            stopCamera()
        }
    }, [])
    return (
        <div className="emotion-container">
            <Card className="emotion-card">
                <div className="card-header">
                    <h2 className="card-title">
                        <Camera className="w-5 h-5" />
                        Facial Emotion Detection
                    </h2>
                    <p className="card-description">
                        Use your camera to detect emotions and get personalized music recommendations
                    </p>
                </div>
                <div className="card-content">
                    <div className="camera-section">
                        <div className="video-container">
                            {isActive ? (
                                <>
                                    <video ref={videoRef} autoPlay muted className="camera-feed" />
                                    <canvas ref={canvasRef} className="emotion-overlay" />
                                </>
                            ) : (
                                <div className="camera-placeholder">
                                    <CameraOff className="w-16 h-16" text-gray-400 />
                                    <p> Camera not active</p>
                                </div>
                            )}
                        </div>
                        <div className="camera-controls">
                            {!isActive ? (
                                <Button onClick={startCamera} className="retro-button">
                                    <Camera className="w-4 h-4 mr-2" />
                                    Start Camera
                                </Button>
                            ) : (
                                <div className="active-controls">
                                    <Button onClick={stopCamera} variant="outline">
                                        <CameraOff className="w-4 h-4 mr-2" />
                                        Stop Camera
                                    </Button>
                                    <Button onClick={simulateEmotionDetection} className="retro-button">
                                        Analyze Emotion
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    {detectedEmotion && (
                        <div className="emotion-results">
                            <Card className="result-card">
                                <div className="card-header">
                                    <h3 className="card-title">Detected Emotion</h3>
                                </div>
                                <div className="card-content">
                                    <div className="emotion-display">
                                        <span className="emotion-name">{detectedEmotion}</span>
                                        <span className="confidence-score">{confidence}% confidence</span>
                                    </div>
                                    <Button onClick={generatePlaylist} className="w-full retro-button mt-4">
                                        <Music className="w-4 h-4 mr-2" />
                                        Generate Playlist
                                    </Button>
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    )
}
