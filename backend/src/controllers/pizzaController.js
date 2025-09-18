const { Pizza } = require("../models");

const getPizzas = async (req, res) => {
  const sort = req.query.sort;
  const sortParam = sort === "price-asc" ? "ASC" : sort === "price-desc" ? "DESC" : "";
  const pizzas = sort === 'default' ? await Pizza.find() : await Pizza.find({}, { sortOrder: sortParam });
  res.json(pizzas);
};

const createPizza = async (req, res) => {
  const pizza = new Pizza(req.body);
  await pizza.save();
  res.status(201).json(pizza);
};

module.exports = {
  getPizzas,
  createPizza,
};
