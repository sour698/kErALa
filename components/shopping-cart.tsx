"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, IndianRupee, CheckCircle, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
  category: string
}

interface ShoppingCartProps {
  className?: string
}

export function ShoppingCartWidget({ className }: ShoppingCartProps) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const savedCart = localStorage.getItem("keralaCart")
    console.log("[v0] Loading cart from localStorage:", savedCart)
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        setCart(parsedCart)
        console.log("[v0] Cart loaded successfully:", parsedCart)
      } catch (error) {
        console.error("[v0] Error parsing cart data:", error)
        setCart([])
      }
    }

    const handleCartUpdate = () => {
      const updatedCart = localStorage.getItem("keralaCart")
      if (updatedCart) {
        try {
          const parsedCart = JSON.parse(updatedCart)
          setCart(parsedCart)
          console.log("[v0] Cart updated from external source:", parsedCart)
        } catch (error) {
          console.error("[v0] Error parsing updated cart data:", error)
        }
      } else {
        setCart([])
      }
    }

    window.addEventListener("cartUpdated", handleCartUpdate)
    return () => window.removeEventListener("cartUpdated", handleCartUpdate)
  }, [])

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const featuredProducts = [
    {
      id: "featured-1",
      name: "Kerala Kasavu Saree",
      price: 4500,
      image: "/kerala-kasavu-saree.jpg",
      category: "Textiles",
    },
    {
      id: "featured-2",
      name: "Aranmula Mirror",
      price: 2800,
      image: "/aranmula-kannadi-mirror.jpg",
      category: "Handicrafts",
    },
    {
      id: "featured-3",
      name: "Spice Gift Box",
      price: 1200,
      image: "/kerala-spice-gift-box.jpg",
      category: "Spices",
    },
  ]

  const handleCheckout = async () => {
    if (cart.length === 0) {
      console.log("[v0] Cannot checkout - cart is empty")
      return
    }

    console.log("[v0] Starting checkout process with", cart.length, "items")
    setIsCheckingOut(true)

    // Simulate checkout process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsCheckingOut(false)
    setCheckoutSuccess(true)

    console.log("[v0] Checkout process completed, showing success message")

    setTimeout(() => {
      setCheckoutSuccess(false)
      // Clear cart after successful order
      setCart([])
      localStorage.removeItem("keralaCart")

      // Show success message in a more user-friendly way
      const successMessage = "Your order has been placed successfully. Thank you for shopping with Yatrica! 🚀"

      // Create a temporary success notification
      const notification = document.createElement("div")
      notification.innerHTML = `
        <div style="
          position: fixed; 
          top: 20px; 
          right: 20px; 
          background: #10b981; 
          color: white; 
          padding: 16px 24px; 
          border-radius: 8px; 
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          z-index: 9999;
          font-family: system-ui;
          font-weight: 500;
          max-width: 400px;
        ">
          ${successMessage}
        </div>
      `
      document.body.appendChild(notification)

      // Remove notification after 5 seconds
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification)
        }
      }, 5000)

      window.dispatchEvent(new CustomEvent("cartUpdated"))
    }, 1000)
  }

  const handleBrowseShop = () => {
    console.log("[v0] Navigating to shop page")
    router.push("/shop")
  }

  const addSampleItem = () => {
    const sampleItem: CartItem = {
      id: `sample-${Date.now()}`,
      name: "Kerala Kasavu Saree",
      price: 4500,
      image: "/kerala-kasavu-saree.jpg",
      quantity: 1,
      category: "Textiles",
    }

    const updatedCart = [...cart, sampleItem]
    setCart(updatedCart)
    localStorage.setItem("keralaCart", JSON.stringify(updatedCart))
    console.log("[v0] Added sample item to cart:", sampleItem)

    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <ShoppingBag className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Cultural Shop</span>
          </div>
          {getTotalItems() > 0 && (
            <Badge variant="secondary" className="text-xs bg-primary text-white">
              {getTotalItems()} items
            </Badge>
          )}
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          Authentic Kerala handicrafts and cultural treasures
        </CardDescription>
      </CardHeader>
      <CardContent>
        {cart.length > 0 ? (
          <div className="space-y-4">
            <div className="space-y-2">
              {cart.slice(0, 2).map((item) => (
                <div key={item.id} className="flex items-center space-x-2 text-xs sm:text-sm">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-6 h-6 sm:w-8 sm:h-8 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate text-xs sm:text-sm">{item.name}</p>
                    <p className="text-foreground/70 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <div className="flex items-center text-xs">
                    <IndianRupee className="h-3 w-3" />
                    <span className="text-xs">{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
              {cart.length > 2 && <p className="text-xs text-foreground/70">+{cart.length - 2} more items</p>}
            </div>

            <div className="border-t pt-2">
              <div className="flex justify-between text-xs sm:text-sm font-medium">
                <span>Total:</span>
                <div className="flex items-center">
                  <IndianRupee className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>{getTotalPrice().toLocaleString()}</span>
                </div>
              </div>
            </div>

            {checkoutSuccess ? (
              <Button className="w-full" size="sm" disabled>
                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                <span className="text-xs sm:text-sm">Redirecting to Checkout...</span>
              </Button>
            ) : (
              <Button className="w-full text-xs sm:text-sm" size="sm" onClick={handleCheckout} disabled={isCheckingOut}>
                {isCheckingOut ? (
                  <>
                    <Loader2 className="mr-2 h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Proceed to Checkout"
                )}
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-foreground/70 text-xs sm:text-sm text-center">Your cart is empty</p>

            <div className="space-y-3">
              <h4 className="font-medium text-xs sm:text-sm">Featured Products</h4>
              {featuredProducts.map((product) => (
                <div key={product.id} className="flex items-center space-x-2 text-xs sm:text-sm">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-6 h-6 sm:w-8 sm:h-8 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate text-xs sm:text-sm">{product.name}</p>
                    <p className="text-foreground/70 text-xs">{product.category}</p>
                  </div>
                  <div className="flex items-center text-xs">
                    <IndianRupee className="h-3 w-3" />
                    <span>{product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full bg-transparent text-xs sm:text-sm mb-2"
              size="sm"
              onClick={addSampleItem}
            >
              Add Sample Item (Test)
            </Button>

            <Button
              variant="outline"
              className="w-full bg-transparent text-xs sm:text-sm"
              size="sm"
              onClick={handleBrowseShop}
            >
              <ShoppingBag className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              Browse Shop
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
