import React, { useEffect, useRef } from 'react'
import { useMusic } from '../contexts/MusicContext';

const MusicPlayer = () => {
  const {
    currentTrack,
    currentTime,
    formatTime,
    duration,
    setDuration,
    setCurrentTime,
    nextTrack,
    prevTrack,
    play,
    pause,
    isPlaying,
    volume,
    setVolume,
  } = useMusic();
  const audioRef = useRef(null);

  const handleTimeChange = (e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  }

  const handleVolumeChange = (e) => {
    const newVolue = parseFloat(e.target.value);
    setVolume(newVolue);
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if(!audio) return;

    if(isPlaying) {
      audio.play().catch((err) => console.log(err))
    } else {
      audio.pause()
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if(!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    }

    const handleEnded = () => {
      nextTrack()
    }

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("canplay", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("canplay", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    }
  }, [setDuration, setCurrentTime, currentTrack, nextTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    setCurrentTime(0);
    setDuration(0);
  }, [currentTrack, setCurrentTime, setDuration])

  const musicProgressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;
  const volumeProgressPercentage = 1 > 0 ? (volume / 1) * 100 : 0;

  return (
    <div className='music-player'>
      <audio ref={audioRef} src={currentTrack.url} preload='metadata' crossOrigin='anonymous' />

      <div className="track-info">
        <h3 className='track-title'>{currentTrack.title}</h3>
        <p className='track-artirt'>{currentTrack.artist}</p>
      </div>

      <div className="progress-container">
        <span className="time">{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime || 0}
          className='progress-bar'
          onChange={handleTimeChange}
          style={{ "--progress": `${musicProgressPercentage}%`}}
        />
        <span className="time">{formatTime(duration)}</span>
      </div>

      <div className="controls">
        <button className='control-btn' onClick={prevTrack}>⏮</button>
        <button
          className='control-btn play-btn'
          onClick={() => isPlaying ? pause() : play()}
        >
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button className='control-btn' onClick={nextTrack}>⏭</button>
      </div>

      <div className="volume-container">
        <span className="volume-icon">{volume === 0 ? '🔇' : '🔊'}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          className='progress-bar'
          onChange={handleVolumeChange}
          value={volume}
          style={{ "--progress": `${volumeProgressPercentage}%`, height: '3px' }}
        />
      </div>
    </div>
  )
}

export default MusicPlayer
