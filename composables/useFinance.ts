export const useFinance = () => {
  const cashDrawer = useState("cash_drawer", () => 0);

  const transfers = useState("cash_transfers", () => []);

  const transferToAdmin = (amount) => {
    if (amount <= cashDrawer.value) {
      cashDrawer.value -= amount;
      transfers.value.push({
        id: Date.now(),
        amount,
        date: new Date().toISOString(),
        status: "pending",
      });
    }
  };

  return { cashDrawer, transfers, transferToAdmin };
};
