import ProductCard from "../components/ProductCard"
import { products } from "../data/products"

function Menu() {
  return (
    <section
      className="
        min-h-screen
        bg-[#f8f5f2]
        flex
        items-center
        justify-center
        px-6
        pt-56
        pb-20
      "
    >

      <div className="w-full max-w-7xl">

        {/* TITULO */}

        <div className="text-center mb-20">

          <h1
            className="
              text-4xl
              md:text-6xl
              font-bold
              text-[#3E2723]
              mb-6
            "
          >
            Nuestro Menú
          </h1>

          <p
            className="
              text-lg
              md:text-xl
              text-gray-600
              max-w-3xl
              mx-auto
              leading-9
            "
          >
            Disfruta nuestros cafés premium preparados
            cuidadosamente para brindarte una experiencia
            única y profesional.
          </p>

        </div>

        {/* PRODUCTOS */}

        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-10
          "
        >

          {products.map((product) => (

            <div
              key={product.id}
              className="w-[320px]"
            >

              <ProductCard product={product} />

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Menu