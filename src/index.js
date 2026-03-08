const express = require("express");
const {
  listProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  listCategories,
  findCategoryById,
  createCategory,
  findProductsByCategoryId,
  updateCategory,
  deleteCategory,
  findProductBySku,
} = require("./lib/store");
const { validateProduct, validateCategory } = require("./lib/validate");
function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

function createApp() {
  const app = express();
  app.use(express.json());

  app.use(logger);

  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/products", (req, res) => {
    const { search, limit, offset } = req.query;
    const items = listProducts({ search, limit, offset });
    res.json(items);
  });

  app.get("/products/:id", (req, res) => {
    const product = findProductById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found." });
    return res.json(product);
  });

  app.get("/products/sku/:sku", (req, res) => {
    const product = findProductBySku(req.params.sku);
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json(product);
  });

  app.post("/products", (req, res) => {
    const errors = validateProduct(req.body);
    if (errors.length) return res.status(400).json({ errors });

    if (req.body.sku) {
      const existing = findProductBySku(req.body.sku);
      if (existing)
        return res.status(409).json({ error: "SKU must be unique" });
    }

    const product = createProduct(req.body);
    return res.status(201).json(product);
  });

  app.put("/products/:id", (req, res) => {
    const errors = validateProduct(req.body);
    if (errors.length) return res.status(400).json({ errors });
    if (req.body.sku) {
      const existing = findProductBySku(req.body.sku);

      if (existing)
        return res.status(409).json({ error: "SKU must be unique" });
    }
    const updated = updateProduct(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Product not found." });
    return res.json(updated);
  });

  app.delete("/products/:id", (req, res) => {
    const ok = deleteProduct(req.params.id);
    if (!ok) return res.status(404).json({ error: "Product not found." });
    return res.status(204).send();
  });

  app.get("/categories", (req, res) => {
    const { search, limit, offset } = req.query;
    const items = listCategories({ search, limit, offset });
    res.json(items);
  });

  app.get("/categories/:id", (req, res) => {
    const category = findCategoryById(req.params.id);
    if (!category)
      return res.status(404).json({ error: "Category not found." });
    return res.json(category);
  });

  app.get("/categories/:id/products", (req, res) => {
    const category = findProductsByCategoryId(req.params.id);
    if (!category)
      return res.status(404).json({ error: "Category not found." });
    return res.json(category);
  });

  app.post("/categories", (req, res) => {
    const errors = validateCategory(req.body);
    if (errors.length) return res.status(400).json({ errors });
    const category = createCategory(req.body);
    return res.status(201).json(category);
  });

  app.put("/categories/:id", (req, res) => {
    const errors = validateCategory(req.body);
    if (errors.length) return res.status(400).json({ errors });
    const updated = updateCategory(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Category not found." });
    return res.json(updated);
  });

  app.delete("/categories/:id", (req, res) => {
    const ok = deleteCategory(req.params.id);
    if (!ok) return res.status(404).json({ error: "Category not found." });
    return res.status(204).send();
  });

  app.use((req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  return app;
}

function startServer(port = 3000) {
  const app = createApp();
  app.listen(port, () => {
    console.log(`Catalog API running on http://localhost:${port}`);
  });
  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  startServer(port);
}

module.exports = { createApp, startServer };
