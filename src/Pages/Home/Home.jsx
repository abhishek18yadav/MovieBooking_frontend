import Trendingbar from '@/components/Molecules/Trendingbar.jsx'
import Navbar from '../../components/Molecules/Navbar.jsx'
import AllMovies from '@/components/Organism/AllMovies/AllMovies.jsx'
export const Home = () => {
    return (
        <>
        
            <Navbar />
            <Trendingbar />
            <AllMovies/>
        </>
    )
}