export const usePos = () => {
  const cart = useState("cart", () => []);

  const addToCart = (item) => {
    const existing = cart.value.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.value.push({ ...item, quantity: 1 });
    }
  };

  const removeFromCart = (id) => {
    cart.value = cart.value.filter((i) => i.id !== id);
  };

  const subTotal = computed(() =>
    cart.value.reduce((a, b) => a + b.price * b.quantity, 0),
  );

  return { cart, addToCart, removeFromCart, subTotal };
};
