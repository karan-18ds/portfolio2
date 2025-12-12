import { useState, useEffect } from "react";
import ModernAudioPlayer from "./ModernAudioPlayer";
import Pattern from "./Pattern";
import Loader from "./Pattern";

const NOCODEAPI_URL = "https://v1.nocodeapi.com/karan20/spotify/NblNloWIgkyXEgYY/search";

export default function MuseFlow() {
  const [search, setSearch] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    fetchDefaultTracks();
    // eslint-disable-next-line
  }, []);

  const fetchDefaultTracks = async () => {
    setLoading(true);
    setError("");
    setSongs([]);
    try {
      const res = await fetch(`${NOCODEAPI_URL}?q=top%20hits&type=track`);
      const data = await res.json();
      if (data.tracks?.items?.length > 0) {
        setSongs(data.tracks.items);
      } else {
        setError("No songs found.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSongs = async (query) => {
    setLoading(true);
    setError("");
    setSongs([]);
    try {
      const res = await fetch(`${NOCODEAPI_URL}?q=${encodeURIComponent(query)}&type=track`);
      const data = await res.json();
      if (data.tracks?.items?.length > 0) {
        setSongs(data.tracks.items);
      } else {
        setError("No songs found.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setSearched(true);
      fetchSongs(search);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white px-4 py-6">
      {/* Navbar */}
      <nav className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex gap-4 text-lg font-semibold text-emerald-400">
          <a href="#" className="hover:text-emerald-300 transition">All</a>
          <a href="#" className="hover:text-emerald-300 transition">Music</a>
          <a href="#" className="hover:text-emerald-300 transition">Podcast</a>
        </div>

        <form
          onSubmit={handleSearch}
          className="w-full md:max-w-md flex"
        >
          <input
            type="text"
            placeholder="Search for songs or artists..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </form>

        <div className="text-center md:text-right">
          <i className="fa-solid fa-music text-emerald-400 text-xl"> SnapTune </i>
          <p className="text-sm text-gray-400 mt-1">ENJOY MUSIC LIKE NEVER BEFORE!</p>
        </div>
      </nav>

      {/* Songs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading && (
          <div className="col-span-full text-center">
            <Loader />
          </div>
        )}
        {error && (
          <div className="col-span-full text-center text-red-400">
            {error}
          </div>
        )}
        {searched && !loading && songs.length === 0 && (
          <div className="col-span-full text-center text-white">
            No songs found.
          </div>
        )}
        {songs.map((song, idx) => (
          <div
            key={song.id}
            className="bg-gray-900 border border-emerald-700 p-4 rounded-xl hover:scale-105 hover:border-emerald-500 transition-transform shadow-lg"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <img
              src={song.album.images?.[0]?.url || ""}
              alt={`${song.name} cover`}
              className="rounded-lg mb-4 w-full object-cover aspect-square"
            />
            <b className="block text-lg text-emerald-300">{song.name}</b>
            <p className="text-sm text-gray-400">{song.artists.map(a => a.name).join(", ")}</p>

            {song.preview_url && (
              <ModernAudioPlayer
                src={song.preview_url}
                title={song.name}
                artist={song.artists.map(a => a.name).join(", ")}
                cover={song.album.images?.[0]?.url || ""}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
