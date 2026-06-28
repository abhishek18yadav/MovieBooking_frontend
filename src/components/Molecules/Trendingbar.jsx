import React, { useEffect, useState } from "react";
import { getAllMovies } from "../../Api/MoviesApi.js";
import { useNavigate } from "react-router-dom";

export default function Trendingbar() {
  const [trendingMovie, setTrendingMovie] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const loadTrendingMovie = async () => {
      try {
        const response = await getAllMovies();
        const movies = Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.data?.data)
          ? response.data.data
          : Array.isArray(response?.data)
          ? response.data
          : [];

        if (movies.length === 0) {
          setTrendingMovie(null);
          return;
        }

        const sortedMovies = [...movies].sort(
          (a, b) => (b?.Imdb ?? 0) - (a?.Imdb ?? 0)
        );

        setTrendingMovie(sortedMovies[0]);
      } catch (fetchError) {
        setError(fetchError?.message || 'Unable to load trending movie');
      }
    };

    loadTrendingMovie();
  }, []);
  return (
    <div className="w-full rounded-xl overflow-hidden bg-slate-100 shadow-sm">
      {trendingMovie ? (
        <img
          onClick={() => trendingMovie?._id && navigate(`/movie/${trendingMovie._id}`)}
          src={trendingMovie.poster}
          alt={trendingMovie.name || 'Trending movie'}
          className="w-screen h-56 object-contain transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer"
        />
      ) : error ? (
        <div className="p-4 text-sm text-red-600">{error}</div>
      ) : (
        <div className="w-full h-56 bg-slate-200 flex items-center justify-center text-sm text-slate-500">
          Loading trending movie...
        </div>
      )}
    </div>
  );
}
