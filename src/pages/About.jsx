function About() {
  return (
    <section
      className="
        min-h-screen
        bg-[#f8f5f2]
        flex
        items-center
        justify-center
        px-6
        py-32
      "
    >

      <div
        className="
          max-w-5xl
          bg-white
          rounded-3xl
          shadow-2xl
          p-12
          text-center
        "
      >

        <h1
          className="
            text-5xl
            md:text-6xl
            font-bold
            text-[#3E2723]
            mb-8
          "
        >
          Sobre Nosotros
        </h1>

        <p
          className="
            text-lg
            md:text-xl
            text-gray-600
            leading-9
          "
        >
          En CoffeeShop creemos que cada taza de café
          debe convertirse en una experiencia única.
          Nuestro compromiso es ofrecer productos
          premium preparados con granos seleccionados
          cuidadosamente de distintas partes del mundo.
        </p>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-3
            gap-8
            mt-14
          "
        >

          <div className="bg-[#f8f5f2] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-3">
              Calidad
            </h3>

            <p className="text-gray-600">
              Ingredientes premium y cafés exclusivos.
            </p>
          </div>

          <div className="bg-[#f8f5f2] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-3">
              Experiencia
            </h3>

            <p className="text-gray-600">
              Atención moderna y ambiente único.
            </p>
          </div>

          <div className="bg-[#f8f5f2] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-3">
              Pasión
            </h3>

            <p className="text-gray-600">
              Amamos crear momentos especiales.
            </p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default About