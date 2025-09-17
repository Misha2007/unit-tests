const kood = require("../parandatudKood.js");

describe("matemaatilisedArvutused", () => {
  const element = kood(10, 5);

  test("summa is correct", () => {
    expect(element.summa).toEqual(15);
  });

  test("vahe is correct", () => {
    expect(element.vahe).toEqual(5);
  });

  test("jagatis is correct", () => {
    expect(element.jagatis).toEqual(2);
  });

  test("korrutis is correct", () => {
    expect(element.korrutis).toEqual(100);
  });
});
