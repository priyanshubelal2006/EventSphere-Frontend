import { Route, Routes, useLocation } from "react-router"
import Navbar from "./components/common/Navbar"
import Footer from "./components/common/Footer"
import NotFound from "./pages/NotFound"
import Home from "./pages/Home"
import { useEffect } from "react"
import EventDetailsPage from "./pages/EventDetailsPage"
import { Toaster } from "sonner"
import FavoritesPage from "./pages/FavouritePage"
import ExplorePage from "./pages/ExplorePage"
import ProfilePage from "./pages/ProfilePage"
import DashboardPage from "./pages/DashboardPage"
import MyRegestrationPage from "./pages/MyRegestrationPage"
import CreateEventPage from "./pages/CreateEventPage"


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
}

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">

      <ScrollToTop />

      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/events/:slug" element={<EventDetailsPage />}></Route>
          <Route path="/favorites" element={<FavoritesPage />}></Route>
          <Route path="/explore" element={<ExplorePage />}></Route>
          <Route path="/profile" element={<ProfilePage />}></Route>
          <Route path="/dashboard" element={<DashboardPage />}></Route>
          <Route path="/regestration" element={<MyRegestrationPage />}></Route>
          <Route path="/create-event" element={<CreateEventPage />}></Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </div>
      <Footer />
      <Toaster
        richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}
      />
    </div>
  )
}
export default App