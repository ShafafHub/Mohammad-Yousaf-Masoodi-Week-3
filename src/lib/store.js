const { readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");

const productsPath = path.join(__dirname, "..", "..", "data", "products.json");
const categoriesPath = path.join(
  __dirname,
  "..",
  "..",
  "data",
  "categories.json",
);

const products = JSON.parse(readFileSync(productsPath, "utf8"));
function saveProducts() {
  writeFileSync(productsPath, JSON.stringify(products, null, 2), "utf8");
}

const categories = JSON.parse(readFileSync(categoriesPath, "utf8"));
function saveCategories() {
  writeFileSync(categoriesPath, JSON.stringify(categories, null, 2), "utf8");
}

function listProducts({ search, limit, offset } = {}) {
  let result = [...products];
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }
  const start = Number(offset) || 0;
  const end = limit ? start + Number(limit) : undefined;
  return result.slice(start, end);
}

function findProductById(id) {
  return products.find((p) => p.id === id) || null;
}

function findProductBySku(sku){
  return  products.find((p)=> p.sku === sku) || null ;
}

function createProduct(data) {
  const id = `p${Date.now()}`;
  const product = { id, ...data };

  products.push(product);
  saveProducts();
  return product;
}

function updateProduct(id, data) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const updated = { ...products[index], ...data, id };
  products[index] = updated;
  saveProducts();
  return updated;
}

function deleteProduct(id) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  saveProducts();
  return true;
}

function listCategories({ search, limit, offset } = {}) {
  let result = [...categories];
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(term));
  }
  const start = Number(offset) || 0;
  const end = limit ? start + Number(limit) : undefined;
  saveCategories();
  return result.slice(start, end);
}

function findCategoryById(id) {
  return categories.find((c) => c.id === id) || null;
}

function findProductsByCategoryId(id) {
  const arr = products.filter((p) => p.categoryId === id) || null;
  if (arr.length === 0) {
    return null;
  } else {
    return arr;
  }
}

function createCategory(data) {
  const id = `c${Date.now()}`;
  const category = { id, ...data };
  categories.push(category);
  saveCategories();
  return category;
}

function updateCategory(id, data) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return null;
  const updated = { ...categories[index], ...data, id };
  categories[index] = updated;
  saveCategories();
  return updated;
}

function deleteCategory(id) {
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  saveCategories();
  return true;
}

module.exports = {
  listProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  listCategories,
  findProductsByCategoryId,
  findCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  findProductBySku
};
