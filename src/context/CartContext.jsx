import {
  createContext,
  useContext,
  useState
} from "react"

const CartContext = createContext()

export function CartProvider({ children }) {

  const [cart, setCart] = useState([])

  const [isCartOpen, setIsCartOpen] =
    useState(false)

  // NUEVO
  const [isReceiptOpen, setIsReceiptOpen] =
    useState(false)

  function openCart() {
    setIsCartOpen(true)
  }

  function closeCart() {
    setIsCartOpen(false)
  }

  function toggleCart() {
    setIsCartOpen((prev) => !prev)
  }

  // RECIBO
  function openReceipt() {
    setIsReceiptOpen(true)
  }

  function closeReceipt() {
    setIsReceiptOpen(false)
  }

  // LIMPIAR
  function clearCart() {
    setCart([])
  }

  // AGREGAR
  function addToCart(product) {

    setIsCartOpen(true)

    setCart((prev) => {

      const existing = prev.find(
        (item) => item.id === product.id
      )

      if (existing) {

        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        )

      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1
        }
      ]

    })

  }

  // ELIMINAR
  function removeFromCart(id) {

    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    )

  }

  // AUMENTAR
  function increaseQuantity(id) {

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    )

  }

  // DISMINUIR
  function decreaseQuantity(id) {

    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )

  }

  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{

        cart,

        addToCart,
        removeFromCart,

        increaseQuantity,
        decreaseQuantity,

        total,

        isCartOpen,
        openCart,
        closeCart,
        toggleCart,

        // NUEVO
        isReceiptOpen,
        openReceipt,
        closeReceipt,

        clearCart

      }}
    >

      {children}

    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}