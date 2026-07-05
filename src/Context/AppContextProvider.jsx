import combineContext  from '../utils/CombineContext.jsx'
import { AuthContextProvider } from './AuthContext.jsx';
import { GetAllMoviesContextProvider } from './GetAllMoviesContext.jsx';
export const AppContextProvider = combineContext(
    AuthContextProvider,
    GetAllMoviesContextProvider
);