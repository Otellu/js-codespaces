const { Pizza } = require("../models");
const { GetPizzaSchema } = require("../schema/pizzaSchema");

const getPizzas = async (req, res) => {
  try {
    const { filter, sort, page } = GetPizzaSchema.parse(req.query);

    const pizzas = await Pizza.find({
      page: Number(page) || 1,
      sortOrder: sort === "price-desc" ? "desc" : "asc",
      veg: filter === "veg" ? true : filter === "non-veg" ? false : undefined,
    });
    res.json(pizzas);
  } catch (error) {
    res.status(400).json({ error: "Invalid request", zod: error.message });
  }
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
