import { Routes, Route } from "react-router-dom";
import NotFound from "./Pages/NotFound/NotFound";
import Auth from "./Pages/Auth/Auth";
import { SignupCardContainer } from "./components/Organism/Auth/SignupCardContainer";
import { SigninCardContainer } from "./components/Organism/Auth/SigninCardContainer";
import { Home } from "./Pages/Home/Home";
import { MovieInfo } from "./Pages/Movie/MovieInfo";
const  AppRoutes = () =>{
    return (
        <Routes>
            <Route path="/auth/signup" element={<Auth><SignupCardContainer /></Auth>} />
            <Route path="/auth/signin" element={<Auth><SigninCardContainer /></Auth>} />
            <Route path="/home" element={<Home />} />
            <Route path="/movie/:id" element={<MovieInfo />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}
export default AppRoutes;
