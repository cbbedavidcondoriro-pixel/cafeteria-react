import { Link } from "react-router-dom"

import CartButton from "./CartButton"

function Navbar() {
  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-[#3E2723]/95
        backdrop-blur-md
        border-b
        border-white/10
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          items-center
          justify-between
        "
      >

        <Link
          to="/"
          className="
            text-3xl
            font-bold
            text-white
            tracking-wide
          "
        >
          ☕ CoffeeShop
        </Link>

        <ul
          className="
            hidden
            md:flex
            items-center
            gap-10
            text-lg
            text-white
          "
        >

          <li>
            <Link
              to="/"
              className="hover:text-yellow-400 transition"
            >
              Inicio
            </Link>
          </li>

          <li>
            <Link
              to="/menu"
              className="hover:text-yellow-400 transition"
            >
              Menú
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="hover:text-yellow-400 transition"
            >
              Nosotros
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="hover:text-yellow-400 transition"
            >
              Contacto
            </Link>
          </li>

        </ul>

        <CartButton />

      </div>

    </nav>
  )
}

export default Navbar