import { X } from "lucide-react"

import { useCart } from "../context/CartContext"

import CartItem from "./CartItem"

import ReceiptModal from "./ReceiptModal"

function CartSidebar() {

  const {
    cart,
    total,
    isCartOpen,
    closeCart,
    openReceipt
  } = useCart()

  return (
    <>

      {/* Overlay */}

      <div
        onClick={closeCart}
        className={`
          fixed
          inset-0
          bg-black/50
          z-40
          transition-opacity
          duration-300

          ${
            isCartOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* Sidebar */}

      <aside
        className={`
          fixed
          top-0
          right-0
          h-screen
          w-[380px]
          bg-white
          shadow-2xl
          z-50
          p-6
          overflow-y-auto
          transition-transform
          duration-300

          ${
            isCartOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* Header */}

        <div className="flex items-center justify-between mb-8">

          <h2
            className="
              text-3xl
              font-bold
              text-[#3E2723]
            "
          >
            🛒 Carrito
          </h2>

          <button
            onClick={closeCart}
            className="
              hover:text-red-500
              transition
            "
          >
            <X size={28} />
          </button>

        </div>

        {/* Productos */}

        <div className="space-y-6">

          {cart.length === 0 ? (

            <div
              className="
                text-center
                py-20
              "
            >

              <h3 className="text-2xl font-bold mb-3">
                Tu carrito está vacío
              </h3>

              <p className="text-gray-500">
                Agrega productos deliciosos ☕
              </p>

            </div>

          ) : (

            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))

          )}

        </div>

        {/* Footer */}

        {cart.length > 0 && (

          <div className="mt-10 border-t pt-6">

            <div className="flex items-center justify-between mb-6">

              <h3 className="text-2xl font-bold">
                Total
              </h3>

              <span
                className="
                  text-3xl
                  font-bold
                  text-yellow-700
                "
              >
                ${total.toFixed(2)}
              </span>

            </div>

            <button
              onClick={openReceipt}
              className="
                w-full
                bg-[#3E2723]
                hover:bg-[#5D4037]
                text-white
                py-4
                rounded-2xl
                text-lg
                transition
                shadow-lg
              "
            >
              Finalizar Compra
            </button>

          </div>

        )}

      </aside>

      {/* Modal Recibo */}

      <ReceiptModal />

    </>
  )
}

export default CartSidebar