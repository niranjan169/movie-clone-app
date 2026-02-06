import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import Favorites from "./pages/Favorites";
import PrivateRoute from "./routes/privateRoute";
import MovieDetails from "./pages/MovieDetails";
import { AnimatePresence } from "framer-motion";


export default function App() {
    return (
        <BrowserRouter>
            <AnimatePresence mode="wait">
            <Routes>
                <Route path="/" element={<Login />} />
                <Route
                    path="/movies"
                    element={
                        <PrivateRoute>
                            <Movies />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/favorites"
                    element={
                        <PrivateRoute>
                            <Favorites />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/movie/:id"
                    element={
                        <PrivateRoute>
                            <MovieDetails />
                        </PrivateRoute>
                    }
                />

            </Routes>
            </AnimatePresence>
        </BrowserRouter>
    );
}
