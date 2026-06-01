function Contact() {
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
          w-full
          max-w-4xl
          bg-white
          p-12
          rounded-3xl
          shadow-2xl
        "
      >

        <h1
          className="
            text-5xl
            md:text-6xl
            font-bold
            text-center
            text-[#3E2723]
            mb-10
          "
        >
          Contacto
        </h1>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Nombre"
            className="
              w-full
              p-5
              rounded-2xl
              border
              border-gray-300
              outline-none
              focus:ring-2
              focus:ring-yellow-500
            "
          />

          <input
            type="email"
            placeholder="Correo electrónico"
            className="
              w-full
              p-5
              rounded-2xl
              border
              border-gray-300
              outline-none
              focus:ring-2
              focus:ring-yellow-500
            "
          />

          <textarea
            rows="6"
            placeholder="Escribe tu mensaje..."
            className="
              w-full
              p-5
              rounded-2xl
              border
              border-gray-300
              outline-none
              focus:ring-2
              focus:ring-yellow-500
            "
          />

          <button
            className="
              w-full
              bg-[#3E2723]
              hover:bg-[#5D4037]
              text-white
              py-5
              rounded-2xl
              text-lg
              transition
            "
          >
            Enviar Mensaje
          </button>

        </form>

      </div>

    </section>
  )
}

export default Contact