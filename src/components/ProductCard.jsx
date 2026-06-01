import { useCart } from "../context/CartContext"

function ProductCard({ product }) {

  const { addToCart } = useCart()

  return (
    <div
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
    >

      <img
        src={product.image}
        alt={product.name}
        className="
          w-full
          h-64
          object-cover
        "
      />

      <div className="p-6">

        <h2
          className="
            text-3xl
            font-bold
            text-[#3E2723]
            mb-3
          "
        >
          {product.name}
        </h2>

        <p
          className="
            text-gray-600
            text-lg
            mb-6
            leading-7
          "
        >
          {product.description}
        </p>

        <div className="flex items-center justify-between">

          <span
            className="
              text-3xl
              font-bold
              text-yellow-700
            "
          >
            ${product.price}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="
              bg-[#3E2723]
              hover:bg-[#5D4037]
              text-white
              px-5
              py-3
              rounded-xl
              transition
            "
          >
            Agregar
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductCard