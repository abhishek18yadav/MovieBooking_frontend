import AllMoviesContext from "@/Context/GetAllMoviesContext";
import { useContext } from "react";

const useAllMovies = () => {
  return useContext(AllMoviesContext);
};

export default useAllMovies;
