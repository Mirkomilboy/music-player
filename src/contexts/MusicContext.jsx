import { createContext, useContext, useEffect, useState } from "react";

const songs = [
  {
    id: 1,
    title: "Bo'ydoqlik",
    artist: "Jaloliddin",
    url: "/songs/boydoqlik.mp3",
    duration: "3:30",
  },
  {
    id: 2,
    title: "Bu kishim",
    artist: "Jaloliddin",
    url: "/songs/bu-kishim.mp3",
    duration: "3:25",
  },
  {
    id: 3,
    title: "Do'stim",
    artist: "Jaloliddin",
    url: "/songs/dostim.mp3",
    duration: "5:13",
  },
  {
    id: 4,
    title: "Endi sevmasam kerak",
    artist: "Jaloliddin",
    url: "/songs/endi-sevmasam-kerak.mp3",
    duration: "2:42",
  },
  {
    id: 5,
    title: "may ichsam",
    artist: "Jaloliddin",
    url: "/songs/may-ichsam.mp3",
    duration: "4:39",
  },
  {
    id: 6,
    title: "Qo'qonlik qiz remix",
    artist: "Jaloliddin",
    url: "/songs/qoqonlik-remix.mp3",
    duration: "4:54",
  },
  {
    id: 7,
    title: "Ra'no",
    artist: "Jaloliddin",
    url: "/songs/rano.mp3",
    duration: "2:51",
  },
  {
    id: 8,
    title: "Yugurgannikimas buyurganniki",
    artist: "Jaloliddin",
    url: "/songs/yugurgannikimas-buyurganniki.mp3",
    duration: "4:21",
  },
  {
    id: 9,
    title: "Yuragimey remix",
    artist: "Jaloliddin",
    url: "/songs/yuragim-ey-remix.mp3",
    duration: "3:32",
  },
]

const MusicContext = createContext();

export const MusicProvider = ({children}) => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const savedPlaylists = localStorage.getItem("musicPlayerPlaylists")
    if(savedPlaylists) {
      const playlists = JSON.parse(savedPlaylists)
      setPlaylists(playlists)
    }
  }, [])

  useEffect(() => {
    if(playlists.length > 0) {
      localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists))
    } else {
      localStorage.removeItem("musicPlayerPlaylists")
    }
  }, [playlists]);

  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  }

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex])
      return nextIndex;
    });
    setIsPlaying(false);
  }

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev == 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[nextIndex])
      return nextIndex;
    });
  }

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    }

    setPlaylists((prev) => [...prev, newPlaylist])
  }

  const deletePlaylist = (playlistId) => {
    setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId))
  }

  const AddSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) => prev.map((playlist) => {
      if(playlist.id === playlistId) {
        return {... playlist, songs: [...playlist.songs, song]}
      } else {
        return playlist
      }
    }))
  }

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return <MusicContext.Provider
    value={{
      allSongs,
      handlePlaySong,
      currentTrack,
      currentTrackIndex,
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
      playlists,
      createPlaylist,
      AddSongToPlaylist,
      setCurrentTrack,
      deletePlaylist
    }}
  >
    {children}
  </MusicContext.Provider>
}

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if(!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }

  return contextValue;
}