import combineContext  from '../utils/CombineContext.jsx'
import { AuthContextProvider } from './AuthContext.jsx';
export const AppContextProvider = combineContext(
    AuthContextProvider
);