import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAllMovies from "@/Hooks/Context/useAllMovies";

export default function Trendingbar() {
  const { allMovies } = useAllMovies();
  const [trendingMovie, setTrendingMovie] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadTrendingMovie = () => {
      try {
        const movies = Array.isArray(allMovies)
          ? allMovies
          : Array.isArray(allMovies?.data)
          ? allMovies.data
          : Array.isArray(allMovies?.data?.data)
          ? allMovies.data.data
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
        setError(fetchError?.message || "Unable to load trending movie");
      }
    };

    loadTrendingMovie();
  }, [allMovies]);

  return (
    <div className="w-full rounded-xl overflow-hidden bg-slate-100 shadow-sm flex justify-center items-center py-3">
      {trendingMovie ? (
        <img
          onClick={() => trendingMovie?._id && navigate(`/movie/${trendingMovie._id}`)}
          src={trendingMovie.poster}
          alt={trendingMovie.name || "Trending movie"}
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
