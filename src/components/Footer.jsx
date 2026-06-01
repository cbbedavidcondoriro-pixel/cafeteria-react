function Footer() {
  return (
    <footer className="bg-[#3E2723] text-white py-20 px-6">

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          md:grid-cols-3
          gap-12
        "
      >

        <div>

          <h2 className="text-4xl font-bold mb-5">
            ☕ CoffeeShop
          </h2>

          <p className="text-gray-300 leading-8">
            Café premium preparado para ofrecer
            experiencias únicas.
          </p>

        </div>

        <div>

          <h3 className="text-2xl font-semibold mb-5">
            Navegación
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li>Inicio</li>
            <li>Menú</li>
            <li>Nosotros</li>
            <li>Contacto</li>

          </ul>

        </div>

        <div>

          <h3 className="text-2xl font-semibold mb-5">
            Contacto
          </h3>

          <div className="space-y-3 text-gray-300">

            <p>coffeeshop@email.com</p>
            <p>+591 77777777</p>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer