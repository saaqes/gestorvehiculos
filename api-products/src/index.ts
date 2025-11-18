import express from "express";

const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Laptop", price: 3500, category: "electronics" },
  { id: 2, name: "Keyboard", price: 150, category: "electronics" },
  { id: 3, name: "Shirt", price: 80, category: "clothing" },
  { id: 4, name: "Book", price: 40, category: "books" }
];
app.get("/products", (req, res) => {
  let result = [...products];

  const { category, minPrice, maxPrice } = req.query;

  if (category) {
    result = result.filter(p => p.category === category);
  }

  if (minPrice) {
    const min = Number(minPrice);
    if (isNaN(min)) {
      return res.status(400).json({ error: "minPrice must be a number" });
    }
    result = result.filter(p => p.price >= min);
  }

  if (maxPrice) {
    const max = Number(maxPrice);
    if (isNaN(max)) {
      return res.status(400).json({ error: "maxPrice must be a number" });
    }
    result = result.filter(p => p.price <= max);
  }

  res.json(result);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

app.post("/products", (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category
  };

  products.push(newProduct);

  res.json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price, category } = req.body;

  if (name) product.name = name;
  if (price) product.price = price;
  if (category) product.category = category;

  res.json(product);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const deleted = products.splice(index, 1);

  res.json({
    message: "Product deleted",
    deleted
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
