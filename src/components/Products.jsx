import ProductCard from "./ProductCard"
import { products } from "../data/products"

function Products() {
  return (
    <section className="py-24 px-6 bg-[#f8f5f2]">

      <div className="max-w-7xl mx-auto">

        <h2
          className="
            text-5xl
            md:text-6xl
            font-bold
            text-center
            text-[#3E2723]
            mb-16
          "
        >
          Nuestro Menú
        </h2>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Products