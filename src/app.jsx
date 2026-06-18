import { useState } from "react";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      image: "https://picsum.photos/300?1"
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      image: "https://picsum.photos/300?2"
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image: "https://picsum.photos/300?3"
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      image: "https://picsum.photos/300?4"
    }
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, qty: 1 }
      ]);
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.qty,
    0
  );

  return (
    <>
      <header className="header">
        <h1>QuickCart</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </header>

      <div className="container">
        <div className="products">
          {filteredProducts.map((product) => (
            <div
              className="card"
              key={product.id}
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button
                onClick={() =>
                  addToCart(product)
                }
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h2>Shopping Cart</h2>

          {cart.map((item) => (
            <p key={item.id}>
              {item.name} x {item.qty}
            </p>
          ))}

          <hr />

          <h3>Total: ₹{total}</h3>
        </div>
      </div>
    </>
  );
}

export default App;