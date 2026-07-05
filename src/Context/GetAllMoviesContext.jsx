import { getAllMovies } from "@/Api/MoviesApi.js";
import { createContext, useEffect, useState } from "react";

const AllMoviesContext = createContext();

export const GetAllMoviesContextProvider = ({ children }) => {
    const [allMovies, setAllMovies] = useState([]);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await getAllMovies();
                setAllMovies(response);
            } catch (error) {
                console.error("Failed to load movies:", error);
            }
        };

        fetchMovies();
    }, []);

    return (
        <AllMoviesContext.Provider value={{ allMovies, setAllMovies }}>
            {children}
        </AllMoviesContext.Provider>
    );
};

export default AllMoviesContext;