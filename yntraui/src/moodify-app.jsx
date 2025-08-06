"use client"

import { useState } from "react"
import { Home, History, Mic, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import HomePage from "@/components/pages/home-page"
import EmotionPage from "@/components/pages/emotion-page"
import VoicePage from "@/components/pages/voice-page"
import TextPage from "@/components/pages/text-page"
import PlaylistPage from "@/components/pages/playlist-page"
import HistoryPage from "@/components/pages/history-page"

export default function MoodifyApp() {
  const [currentPage, setCurrentPage] = useState("home")
  const [detectedEmotion, setDetectedEmotion] = useState("")

  const navigationItems = [
    { id: "home", label: "Home", icon: Home, path: "/" },
    { id: "emotion", label: "Face", icon: "😊", path: "/emotion" },
    { id: "voice", label: "Voice", icon: Mic, path: "/voice" },
    { id: "text", label: "Text", icon: "📝", path: "/text" },
    { id: "history", label: "History", icon: History, path: "/history" },
    { id: "random", label: "Random", icon: Shuffle, path: "/random" },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "emotion":
        return <EmotionPage onEmotionDetected={setDetectedEmotion} onNavigate={setCurrentPage} />
      case "voice":
        return <VoicePage onEmotionDetected={setDetectedEmotion} onNavigate={setCurrentPage} />
      case "text":
        return <TextPage onEmotionDetected={setDetectedEmotion} onNavigate={setCurrentPage} />
      case "playlist":
        return <PlaylistPage emotion={detectedEmotion} onNavigate={setCurrentPage} />
      case "history":
        return <HistoryPage onNavigate={setCurrentPage} />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="moodify-window">
      <div className="title-bar">
        <div className="title-bar-text">Moodify.exe - Music Mood Analyzer</div>
        <div className="title-bar-controls">
          <Button variant="ghost" size="sm" className="title-button">
            _
          </Button>
          <Button variant="ghost" size="sm" className="title-button">
            □
          </Button>
          <Button variant="ghost" size="sm" className="title-button">
            ×
          </Button>
        </div>
      </div>

      <div className="window-body">
        {/* Sidebar Navigation */}
        <div className="sidebar">
          <div className="icon-grid">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`icon ${currentPage === item.id ? "active" : ""}`}
              >
                {typeof item.icon === "string" ? (
                  <span className="icon-emoji">{item.icon}</span>
                ) : (
                  <item.icon className="icon-svg" />
                )}
                <span className="icon-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="content-area">{renderPage()}</div>
      </div>
    </div>
  )
}
