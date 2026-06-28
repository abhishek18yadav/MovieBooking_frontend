import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../../Api/MoviesApi.js"; // Import your API function to fetch movie details
import { Button } from "@/components/ui/button.jsx";
// Import getMovieById from your API file if not already done

export function MovieInfo() { // Destructured movieId assuming it comes from props
    const {id:movieId } = useParams(); // Use useParams to get the movieId from the URL
    const [movieInfo, setMovieInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovieInfo = async () => {
            try {
                setLoading(true);
                const response = await getMovieById(movieId);
                // Adjust this if your data is nested (e.g., response.data)
                console.log("Fetched Movie Info:", response); // Debugging line
                setMovieInfo(response?.data || response); 
            } catch (error) {
                console.error("Error fetching movie info:", error);
            } finally {
                setLoading(false);
            }
        };

        if (movieId) {
            fetchMovieInfo(); // Fixed: Added the missing function call
        }
    }, [movieId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
        );
    }

    if (!movieInfo) {
        return (
            <div className="min-h-screen bg-neutral-950 text-neutral-400 flex items-center justify-center">
                Movie details not found.
            </div>
        );
    }

    return (
        <div className=" display-flex flex-col min-h-screen bg-neutral-950 text-neutral-100 p-6 md:p-12 flex items-center justify-center">
            <div className="max-w-5xl w-full bg-neutral-900 border border-neutral-800/60 rounded-2xl overflow-hidden shadow-2xl shadow-red-950/20 flex flex-col md:flex-row gap-8 p-6 md:p-8">
                
                {/* Poster Container */}
                <div className="w-full md:w-1/3 flex-shrink-0 group overflow-hidden rounded-xl shadow-lg border border-neutral-800">
                    <img 
                        src={movieInfo?.poster} 
                        alt={movieInfo?.name || "Movie poster"} 
                        className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
                
                {/* Details Container */}
                <div className="w-full md:w-2/3 flex flex-col justify-center space-y-6">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-2 decoration-red-600 decoration-4">
                            {movieInfo?.name}
                        </h1>
                        
                        {/* Rating Badge */}
                        {movieInfo?.Imdb && (
                            <div className="inline-flex items-center gap-1.5 bg-red-950/40 border border-red-800/60 px-3 py-1 rounded-full text-xs font-semibold text-red-400 tracking-wide mt-2">
                                <span>★</span> IMDb {movieInfo?.Imdb}
                            </div>
                        )}
                    </div>

                    <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-2xl">
                        {movieInfo?.description || "No description available for this title."}
                    </p>
                    
                    {/* Metadata Section */}
                    <div className="pt-4 border-t border-neutral-800/80 grid grid-cols-2 gap-4 max-w-sm">
                        <div>
                            <span className="block text-xs font-medium uppercase tracking-wider text-neutral-500 mb-0.5">
                                Release Date
                            </span>
                            <span className="text-sm font-medium text-neutral-300">
                                {movieInfo?.releaseDate || "N/A"}
                            </span>
                        </div>
                    </div>

                    {/* Quick Interactive Button */}
                    <div className="pt-2">
                        <button className="px-6 py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold rounded-lg shadow-lg shadow-red-600/20 transition-colors duration-200 cursor-pointer">
                            Watch Now
                        </button>
                    </div>

                </div>
            </div>
            <div>
                <Button onClick={() => window.history.back()} className="mt-6 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded-lg shadow-lg shadow-neutral-800/20 transition-colors duration-200">
                    Go Back
                </Button>
            </div>
        </div>
    );
}
