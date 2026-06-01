import Hero from "../components/Hero"
import Products from "../components/Products"

function Home() {
  return (
    <div>

      <Hero />

      {/* Estadísticas */}

      <section className="py-20 px-6 bg-white">

        <div
          className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-3
            gap-10
            text-center
          "
        >

          <div className="bg-[#f8f5f2] p-10 rounded-3xl shadow-md">
            <h2 className="text-5xl font-bold text-yellow-600 mb-4">
              10K+
            </h2>

            <p className="text-gray-700 text-lg">
              Clientes satisfechos
            </p>
          </div>

          <div className="bg-[#f8f5f2] p-10 rounded-3xl shadow-md">
            <h2 className="text-5xl font-bold text-yellow-600 mb-4">
              4.9★
            </h2>

            <p className="text-gray-700 text-lg">
              Valoración promedio
            </p>
          </div>

          <div className="bg-[#f8f5f2] p-10 rounded-3xl shadow-md">
            <h2 className="text-5xl font-bold text-yellow-600 mb-4">
              24/7
            </h2>

            <p className="text-gray-700 text-lg">
              Atención premium
            </p>
          </div>

        </div>

      </section>

      <Products />

    </div>
  )
}

export default Home