export const useInventory = () => {
  const products = useState("inventory_products", () => [
    {
      id: 1,
      name: "تيشرت قطن نيو ستور",
      category: "تيشرتات",
      price: 350,
      stock: 15,
      size: "XL",
    },
    {
      id: 2,
      name: "بنطلون جينز أزرق",
      category: "بنطلونات",
      price: 600,
      stock: 5,
      size: "32",
    },
  ]);

  return { products };
};
