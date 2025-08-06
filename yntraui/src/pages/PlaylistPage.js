import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

function PlaylistPage() {
  const { emotion } = useParams(); // "happy", "sad", etc.
  const selectedMood = emotion; // mood = emotion from URL

  // You can later fetch this dynamically
  const userLanguages = ['english']; // Simulating user's preferred language(s)

  const [playlist, setPlaylist] = useState([
    {
      id: 1,
      title: 'Kesariya',
      language: 'hindi',
      mood: 'happy',
      listened: false,
      url: 'https://www.example.com/kesariya.mp3',
    },
    {
      id: 2,
      title: 'Burn',
      language: 'english',
      mood: 'happy',
      listened: false,
      url: 'https://www.example.com/burn.mp3',
    },
    {
      id: 3,
      title: 'Alone',
      language: 'english',
      mood: 'sad',
      listened: false,
      url: 'https://www.example.com/alone.mp3',
    },
  ]);

  // Filter songs based on mood, language, and if not listened
  const filteredSongs = playlist.filter(
    song =>
      song.mood === selectedMood &&
      userLanguages.includes(song.language) &&
      !song.listened
  );

  const handleListen = id => {
    setPlaylist(prev =>
      prev.map(song =>
        song.id === id ? { ...song, listened: true } : song
      )
    );
  };

  return (
    <div className="window" style={{ width: '600px', margin: 'auto' }}>
      <div className="title-bar">
        <div className="title-bar-text">{emotion} Playlist</div>
      </div>
      <div className="window-body">
        {filteredSongs.length === 0 ? (
          <p>No new songs found for your mood and language preference.</p>
        ) : (
          filteredSongs.map(song => (
            <div key={song.id} style={{ marginBottom: '10px' }}>
              <p style={{ fontWeight: 'bold' }}>
                {song.title} <span style={{ color: 'red' }}>(New)</span>
              </p>
              <audio
                controls
                src={song.url}
                onPlay={() => handleListen(song.id)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PlaylistPage;
