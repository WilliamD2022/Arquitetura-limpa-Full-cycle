import request from "supertest";
import Product from "../../../domain/product/entity/product";
import ProductRepository from "../../product/repository/sequelize/product.repository";
import { app, sequelize } from "../express";

describe("E2E test for product", () => {
  beforeEach(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should list all products in json", async () => {
    const productRepository = new ProductRepository();
    await productRepository.create(new Product("1", "Product 1", 100));
    await productRepository.create(new Product("2", "Product 2", 200));

    const response = await request(app).get("/product").send();

    expect(response.status).toBe(200);
    expect(response.body.products.length).toBe(2);
    expect(response.body).toEqual({
      products: [
        {
          id: "1",
          name: "Product 1",
          price: 100,
        },
        {
          id: "2",
          name: "Product 2",
          price: 200,
        },
      ],
    });
  });

  it("should list all products in xml", async () => {
    const productRepository = new ProductRepository();
    await productRepository.create(new Product("1", "Product 1", 100));
    await productRepository.create(new Product("2", "Product 2", 200));

    const response = await request(app)
      .get("/product")
      .set("Accept", "application/xml")
      .send();

    expect(response.status).toBe(200);
    expect(response.text).toContain(`<?xml version="1.0" encoding="UTF-8"?>`);
    expect(response.text).toContain(`<products>`);
    expect(response.text).toContain(`<product>`);
    expect(response.text).toContain(`<id>1</id>`);
    expect(response.text).toContain(`<name>Product 1</name>`);
    expect(response.text).toContain(`<price>100</price>`);
    expect(response.text).toContain(`<id>2</id>`);
    expect(response.text).toContain(`<name>Product 2</name>`);
    expect(response.text).toContain(`<price>200</price>`);
    expect(response.text).toContain(`</products>`);
  });
});
