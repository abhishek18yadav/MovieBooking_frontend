
import {  useState } from "react";
import useAllMovies from "@/Hooks/Context/useAllMovies";
import { useNavigate } from "react-router-dom";
export default function AllMovies() {
    const { allMovies } = useAllMovies();
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    let movies = [];
    try {
        movies = Array.isArray(allMovies)
            ? allMovies
            : Array.isArray(allMovies?.data)
            ? allMovies.data
            : Array.isArray(allMovies?.data?.data)
            ? allMovies.data.data
            : [];
    } catch (fetchError) {
        setError(fetchError?.message || "Unable to load movies");
    }

    return (
        <div>
            <div className="flex justify-start px-4 items-center h-20 bg-gray-200">
                <h1 className="text-2xl font-bold text-red-800">All Movies</h1>
            </div>
            {error && (
                <div className="p-4 text-sm text-red-600">{error}</div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4  ">
                {movies.map((movie) => {
                    return (
                        <div key={movie._id || movie.id} className="rounded overflow-hidden shadow-sm bg-white hover:scale-105 transition-transform duration-300 hover:cursor-pointer">
                            <img
                                onClick={() => navigate(`/movie/${movie._id || movie.id}`)}
                                src={movie.poster || movie.Poster}
                                alt={movie.name || movie.Title || "Movie poster"}
                                className="w-full h-48 object-cover cursor-pointer"
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
 