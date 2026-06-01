import { useCart } from "../context/CartContext"

function ReceiptModal() {

  const {
    cart,
    total,
    isReceiptOpen,
    closeReceipt,
    clearCart
  } = useCart()

  function handleClose() {
    closeReceipt()
    clearCart()
  }

  return (
    <>

      {/* Overlay */}

      <div
        className={`
          fixed
          inset-0
          bg-black/60
          z-50
          flex
          items-center
          justify-center
          px-6
          transition

          ${
            isReceiptOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      >

        {/* Modal */}

        <div
          className="
            bg-white
            w-full
            max-w-2xl
            rounded-3xl
            p-10
            shadow-2xl
          "
        >

          <h2
            className="
              text-5xl
              font-bold
              text-center
              text-[#3E2723]
              mb-8
            "
          >
            ☕ Recibo
          </h2>

          <div className="space-y-5">

            {cart.map((item) => (

              <div
                key={item.id}
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  pb-4
                "
              >

                <div>

                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    Cantidad: {item.quantity}
                  </p>

                </div>

                <p className="font-bold text-lg">
                  $
                  {(item.price * item.quantity).toFixed(2)}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-10 text-right">

            <h3
              className="
                text-3xl
                font-bold
                text-[#3E2723]
              "
            >
              Total: ${total.toFixed(2)}
            </h3>

          </div>

          <button
            onClick={handleClose}
            className="
              w-full
              mt-10
              bg-[#3E2723]
              hover:bg-[#5D4037]
              text-white
              py-5
              rounded-2xl
              text-xl
              transition
            "
          >
            Finalizar
          </button>

        </div>

      </div>

    </>
  )
}

export default ReceiptModal