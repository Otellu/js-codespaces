const { z } = require("zod");

const GetPizzaSchema = z.object({
  filter: z.enum(["veg", "non-veg", "all"]).optional(),
  sort: z.enum(["default", "price-asc", "price-desc"]).optional(),
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
});

module.exports = { GetPizzaSchema };
