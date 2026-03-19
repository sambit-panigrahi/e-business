export const getDashboard = async (req, res) => {
  try {

    const dashboardData = {
      totalSales: 500000,
      totalPurchases: 350000,
      totalProfit: 150000,
      pendingPayments: 80000,
      stockAvailable: 120,

      recentActivities: [
        {
          type: "Sale",
          name: "Binay Traders",
          amount: 25000
        },
        {
          type: "Purchase",
          name: "Asutosh Suppliers",
          amount: 40000
        },
        {
          type: "Payment",
          name: "Raj Enterprises",
          amount: 10000
        }
      ],

      chartData: {
        sales: 500000,
        purchases: 350000,
        profit: 150000
      }

    };

    res.status(200).json(dashboardData);

  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard data"
    });
  }
};