import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Puisi from "../pages/Puisi/Puisi";
import DetailPuisi from "../pages/Puisi/DetailPuisi";
import Cerpen from "../pages/Cerpen/Cerpen";
import DetailCerpen from "../pages/Cerpen/DetailCerpen";
import Biografi from "../pages/Biografi/Biografi";
import Profile from "../pages/Profile/Profile";
import Bookmark from "../pages/Bookmark/Bookmark";
import Search from "../pages/Search/Search";
import Notifications from "../pages/Notifications/Notifications";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/puisi" element={<Puisi />} />
        <Route path="/karya" element={<Search />} />
        <Route path="/puisi/:id" element={<DetailPuisi />} />
        <Route path="/cerpen" element={<Cerpen />} />
        <Route path="/cerpen/:id" element={<DetailCerpen />} />
        <Route path="/biografi" element={<FeatherRoute />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/bookmark" element={<Bookmark />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

// Simple route wrapper for biografi
function FeatherRoute() {
  return <Biografi />;
}