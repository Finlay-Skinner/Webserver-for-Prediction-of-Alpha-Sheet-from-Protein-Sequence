import InputPage from "../pages/inputPage";
import AboutPage from "../pages/aboutPage";
import NavBar from "../components/navBar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
    return (
        <Router>
            <NavBar /> {/* Adds the navigation bar to the top of every page */}
            <Routes>
                <Route path="/" element={<InputPage />} />
                <Route path="/about" element={<AboutPage />} />
            </Routes>
        </Router>
    );
}

export default App;