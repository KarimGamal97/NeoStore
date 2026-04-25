export const useProcurement = () => {
  const purchaseOrders = useState("purchase_orders", () => []);

  const createOrder = (order) => {
    purchaseOrders.value.push({
      id: Date.now(),
      date: new Date().toISOString(),
      ...order,
    });
  };

  return { purchaseOrders, createOrder };
};
