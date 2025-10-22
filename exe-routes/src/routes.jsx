import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About/about";
import Contact from "./pages/Contact/contact";

import Error from "./pages/Error/error";


function AppRoutes () {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                <Route path="*" element={<Error />} />
            </Routes>
            <Footer />  
        </BrowserRouter>
    )
}

export default AppRoutes;