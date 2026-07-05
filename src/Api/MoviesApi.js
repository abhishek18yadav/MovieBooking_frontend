import axiosConfig from '../Config/apiConfig.js';

export const getAllMovies = async () => {
  try {
    const response = await axiosConfig.get('/movies');
    return response.data;
  } catch (error) {
    console.log(error);
    throw error?.response?.data || error;
  }
};
export const getMovieById = async (movieId) => {
    try {
        const response = await axiosConfig.get(`/movies/${movieId}`);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error?.response?.data || error;
    }
};
