import { Outlet, useLocation } from "react-router-dom"

import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function MainLayout() {

  const location = useLocation()

  const hideFooter =
    location.pathname === "/menu"

  return (
    <div
      className="
        min-h-screen
        flex
        flex-col
      "
    >

      <Navbar />

      <main className="flex-1">

        <Outlet />

      </main>

      {!hideFooter && <Footer />}

    </div>
  )
}

export default MainLayout