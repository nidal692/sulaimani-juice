import React, { useState } from "react";

const drinks = [
  {
    name: "cocktail juice",
    description: "A very refreshing mix of all kind of seasonal fruit",
    prices: { small: 3, medium: 3.5, large: 4 },
  },
  {
    name: "orange juice",
    description: "Freshly squeezed orange juice",
    prices: { small: 1.5, medium: 2, large: 2.5 },
  },
  {
    name: "strawberry juice",
    description: "The best strawberry smash u could ever taste",
    prices: { small: 1.5, medium: 2, large: 2.5 },
  },
  {
    name: "nuetella shake",
    description: "Our special shake of nuetella and avocado",
    prices: { small: 4, medium: 4.5, large: 5 },
  },
  {
    name: "avocado",
    description: "Our special avocado",
    prices: { small: 4, medium: 4.5, large: 5 },
  },
  {
    name: "mango",
    description: "Our special mango",
    prices: { small: 2, medium: 2.5, large: 3 },
  },
  {
    name: "carrot",
    description: "Fresh carrots amazing taste",
    prices: { small: 1, medium: 1.5, large: 2 },
  },
  {
    name: "dragon fuit",
    description: "the unique dragon fuit juice",
    prices: { small: 4, medium: 4.5, large: 5 },
  },
  {
    name: "pomegranate juice",
    description: "one of the most healthy juice",
    prices: { small: 4, medium: 4.5, large: 5 },
  },
  {
    name: "minted lemonade",
    description: "mint and lemonade refreshing XD",
    prices: { small: 1, medium: 1.5, large: 2 },
  },
];

function Menu() {
  const [total, setTotal] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [lastAction, setLastAction] = useState(null);

  const handlePriceClick = (drinkName, size, price) => {
    setTotal((prev) => prev + price);

    const newItem = { drinkName, size, price };
    setSelectedItems((prev) => [...prev, newItem]);

    setLastAction(newItem);
  };

  const handleUndo = () => {
    if (!lastAction) return;

    setTotal((prev) => prev - lastAction.price);
    setSelectedItems((prev) =>
      prev.filter((item, idx) => idx !== prev.length - 1)
    );

    setLastAction(null);
  };

  const handleRestart = () => {
    setTotal(0);
    setSelectedItems([]);
    setLastAction(null);
  };

  return (
    <div className="container">
      <header>
        <div className="logo">
          <img src="/logo.png" alt="logo" width="450px" />
        </div>
        <h1>Sulaimani Menu</h1>
      </header>

      <table id="juice-table">
        <thead>
          <tr>
            <th>Drink</th>
            <th>Description</th>
            <th>small</th>
            <th>medium</th>
            <th>large</th>
          </tr>
        </thead>

        <tbody>
          {drinks.map((drink, index) => (
            <tr key={index}>
              <td>{drink.name}</td>
              <td>{drink.description}</td>

              {/* Small */}
              <td
                onClick={() =>
                  handlePriceClick(drink.name, "small", drink.prices.small)
                }
              >
                {drink.prices.small}$
              </td>

              {/* Medium */}
              <td
                onClick={() =>
                  handlePriceClick(drink.name, "medium", drink.prices.medium)
                }
              >
                {drink.prices.medium}$
              </td>

              {/* Large */}
              <td
                onClick={() =>
                  handlePriceClick(drink.name, "large", drink.prices.large)
                }
              >
                {drink.prices.large}$
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div id="total" style={{ color: "white", marginTop: "10px" }}>
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>

      <div style={{ marginTop: "20px", color: "white" }}>
        <h3>Selected Items:</h3>

        {selectedItems.length === 0 ? (
          <p>No items selected yet.</p>
        ) : (
          <ul>
            {selectedItems.map((item, i) => (
              <li key={i}>
                {item.drinkName} ({item.size}) — ${item.price}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button id="restart" onClick={handleRestart}>
        Restart
      </button>

      <button id="undo" onClick={handleUndo}>
        Undo
      </button>
    </div>
  );
}

export default Menu;
