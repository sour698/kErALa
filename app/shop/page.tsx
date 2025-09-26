"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ShoppingBag,
  Star,
  IndianRupee,
  Plus,
  Minus,
  ArrowLeft,
  Search,
  Heart,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  subcategory: string
  rating: number
  reviews: number
  image: string
  images: string[]
  inStock: boolean
  stockCount: number
  tags: string[]
  artisan?: string
  origin: string
  materials: string[]
  dimensions?: string
  weight?: string
  featured: boolean
}

interface CartItem extends Product {
  quantity: number
}

const categories = [
  { id: "all", name: "All Items", count: 48 },
  { id: "handicrafts", name: "Handicrafts", count: 15 },
  { id: "jewelry", name: "Jewelry & Ornaments", count: 12 },
  { id: "textiles", name: "Textiles & Clothing", count: 8 },
  { id: "spices", name: "Spices & Food", count: 7 },
  { id: "art", name: "Art & Paintings", count: 6 },
]

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Traditional Kerala Kasavu Saree",
    description: "Elegant handwoven Kerala saree with golden border, perfect for festivals and special occasions.",
    price: 4500,
    originalPrice: 6000,
    category: "textiles",
    subcategory: "sarees",
    rating: 4.8,
    reviews: 124,
    image: "/kerala-kasavu-saree.jpg",
    images: ["/kerala-kasavu-saree.jpg", "/kerala-kasavu-saree-2.jpg"],
    inStock: true,
    stockCount: 15,
    tags: ["Traditional", "Handwoven", "Festival", "Elegant"],
    artisan: "Kumari Textiles",
    origin: "Kanjivaram, Kerala",
    materials: ["Cotton", "Gold Zari"],
    dimensions: "5.5m length",
    featured: true,
  },
  {
    id: "2",
    name: "Aranmula Kannadi (Metal Mirror)",
    description: "Authentic handcrafted metal mirror from Aranmula, a unique Kerala traditional artifact.",
    price: 2800,
    category: "handicrafts",
    subcategory: "mirrors",
    rating: 4.9,
    reviews: 89,
    image: "/aranmula-kannadi-mirror.jpg",
    images: ["/aranmula-kannadi-mirror.jpg"],
    inStock: true,
    stockCount: 8,
    tags: ["Authentic", "Handcrafted", "Traditional", "Unique"],
    artisan: "Aranmula Heritage Crafts",
    origin: "Aranmula, Kerala",
    materials: ["Bronze", "Copper"],
    dimensions: "6 inch diameter",
    weight: "500g",
    featured: true,
  },
  {
    id: "3",
    name: "Kerala Spice Gift Box",
    description: "Premium collection of authentic Kerala spices including cardamom, pepper, and cinnamon.",
    price: 1200,
    originalPrice: 1500,
    category: "spices",
    subcategory: "gift-sets",
    rating: 4.7,
    reviews: 156,
    image: "/kerala-spice-gift-box.jpg",
    images: ["/kerala-spice-gift-box.jpg"],
    inStock: true,
    stockCount: 25,
    tags: ["Organic", "Premium", "Gift", "Authentic"],
    origin: "Idukki, Kerala",
    materials: ["Cardamom", "Black Pepper", "Cinnamon", "Cloves"],
    weight: "250g",
    featured: false,
  },
  {
    id: "4",
    name: "Kathakali Face Mask Wall Art",
    description: "Colorful traditional Kathakali face mask, handpainted by local artisans.",
    price: 1800,
    category: "art",
    subcategory: "masks",
    rating: 4.6,
    reviews: 67,
    image: "/kathakali-face-mask.jpg",
    images: ["/kathakali-face-mask.jpg"],
    inStock: true,
    stockCount: 12,
    tags: ["Handpainted", "Traditional", "Colorful", "Wall Art"],
    artisan: "Kerala Folk Arts",
    origin: "Thrissur, Kerala",
    materials: ["Wood", "Natural Pigments"],
    dimensions: "12 x 8 inches",
    weight: "300g",
    featured: false,
  },
  {
    id: "5",
    name: "Temple Jewelry Necklace Set",
    description: "Exquisite gold-plated temple jewelry necklace with traditional Kerala designs.",
    price: 3200,
    originalPrice: 4000,
    category: "jewelry",
    subcategory: "necklaces",
    rating: 4.8,
    reviews: 93,
    image: "/kerala-temple-jewelry.jpg",
    images: ["/kerala-temple-jewelry.jpg"],
    inStock: true,
    stockCount: 6,
    tags: ["Gold-plated", "Traditional", "Temple", "Bridal"],
    artisan: "Heritage Jewelers",
    origin: "Thrissur, Kerala",
    materials: ["Brass", "Gold Plating", "Stones"],
    weight: "150g",
    featured: true,
  },
  {
    id: "6",
    name: "Coconut Shell Handicrafts Set",
    description: "Eco-friendly coconut shell bowls and decorative items, perfect for home decor.",
    price: 800,
    category: "handicrafts",
    subcategory: "bowls",
    rating: 4.4,
    reviews: 78,
    image: "/coconut-shell-handicrafts.jpg",
    images: ["/coconut-shell-handicrafts.jpg"],
    inStock: true,
    stockCount: 20,
    tags: ["Eco-friendly", "Natural", "Decorative", "Sustainable"],
    artisan: "Eco Crafts Kerala",
    origin: "Kollam, Kerala",
    materials: ["Coconut Shell"],
    dimensions: "Set of 4 bowls",
    weight: "400g",
    featured: false,
  },
]

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts)
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [showCart, setShowCart] = useState(false)

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("keralaCart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("keralaCart", JSON.stringify(cart))
  }, [cart])

  // Filter and sort products
  useEffect(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "featured":
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
      default:
        break
    }

    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchQuery, sortBy])

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })

    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart((prevCart) => prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item)))
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handleCheckout = () => {
    if (cart.length === 0) return

    alert("Your order has been placed successfully. Thank you for shopping with Yatrica! 🚀")

    setCart([])
    localStorage.removeItem("keralaCart")

    setShowCart(false)

    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Kerala Cultural Shop</h1>
                <p className="text-muted-foreground">Authentic handicrafts and cultural treasures</p>
              </div>
            </div>

            <Button variant="outline" onClick={() => setShowCart(!showCart)} className="relative">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Cart ({getTotalItems()})
              {getTotalItems() > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-24">
              {/* Search */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Search Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search handicrafts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Categories */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                          selectedCategory === category.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                        }`}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span className="font-medium">{category.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {category.count}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Sort */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sort By</CardTitle>
                </CardHeader>
                <CardContent>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Why Shop With Us</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Authentic Products</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Truck className="h-4 w-4 text-primary" />
                    <span>Free Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <RotateCcw className="h-4 w-4 text-primary" />
                    <span>Easy Returns</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">
                  {selectedCategory === "all"
                    ? "All Products"
                    : categories.find((c) => c.id === selectedCategory)?.name}
                </h2>
                <p className="text-muted-foreground">{filteredProducts.length} products found</p>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.featured && <Badge className="absolute top-2 left-2">Featured</Badge>}
                    {product.originalPrice && (
                      <Badge variant="destructive" className="absolute top-2 right-2">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    )}
                    <div className="absolute top-2 right-2 space-x-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-background/80 hover:bg-background">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg line-clamp-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>

                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium ml-1">{product.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="flex items-center text-lg font-bold">
                          <IndianRupee className="h-4 w-4" />
                          {product.price.toLocaleString()}
                        </div>
                        {product.originalPrice && (
                          <div className="flex items-center text-sm text-muted-foreground line-through">
                            <IndianRupee className="h-3 w-3" />
                            {product.originalPrice.toLocaleString()}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {product.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {product.artisan && <p className="text-xs text-muted-foreground">By {product.artisan}</p>}

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-muted-foreground">
                          {product.inStock ? `${product.stockCount} in stock` : "Out of stock"}
                        </span>
                        <Button size="sm" onClick={() => addToCart(product)} disabled={!product.inStock}>
                          <Plus className="mr-1 h-3 w-3" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Shopping Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowCart(false)}>
          <div
            className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Shopping Cart</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowCart(false)}>
                  ×
                </Button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                          <IndianRupee className="h-3 w-3 mr-1" />
                          {item.price.toLocaleString()}
                        </div>
                        <div className="flex items-center space-x-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-6 w-6 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-6 w-6 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        ×
                      </Button>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal ({getTotalItems()} items)</span>
                      <div className="flex items-center font-medium">
                        <IndianRupee className="h-4 w-4" />
                        {getTotalPrice().toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <div className="flex items-center">
                        <IndianRupee className="h-4 w-4" />
                        {getTotalPrice().toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4">
                    <Button className="w-full" onClick={handleCheckout}>
                      Proceed to Checkout
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowCart(false)}>
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
