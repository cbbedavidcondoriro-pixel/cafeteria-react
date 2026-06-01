function Hero() {
  return (
    <section
      className="
        relative
        h-screen
        bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600')]
        bg-cover
        bg-center
        flex
        items-center
        justify-center
      "
    >

      <div className="absolute inset-0 bg-black/60" />

      <div
        className="
          relative
          z-10
          max-w-4xl
          text-center
          px-6
          text-white
        "
      >

        <h1
          className="
            text-6xl
            md:text-8xl
            font-extrabold
            leading-tight
            mb-8
          "
        >
          Café Premium
          <span className="block text-yellow-400">
            Experiencia Única
          </span>
        </h1>

        <p
          className="
            text-xl
            md:text-2xl
            text-gray-200
            leading-9
            mb-10
          "
        >
          Disfruta cafés exclusivos preparados
          con granos seleccionados de la más alta calidad.
        </p>

        <div
          className="
            flex
            flex-col
            sm:flex-row
            justify-center
            gap-6
          "
        >

          <button
            className="
              bg-yellow-500
              hover:bg-yellow-400
              text-black
              px-10
              py-5
              rounded-2xl
              text-xl
              font-bold
              transition
              shadow-2xl
            "
          >
            Ver Menú
          </button>

          <button
            className="
              border
              border-white
              hover:bg-white
              hover:text-black
              px-10
              py-5
              rounded-2xl
              text-xl
              transition
            "
          >
            Reservar Mesa
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero