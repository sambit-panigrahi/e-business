// Get all sellers
export const getSellers = async (req, res) => {
  try {

    const sellers = [
      {
        name: "Asutosh Suppliers",
        phone: "9871112233",
        city: "Bhubaneswar",
        due: 40000
      },
      {
        name: "Maa Durga Traders",
        phone: "9090909090",
        city: "Cuttack",
        due: 15000
      },
      {
        name: "Krishna Distributors",
        phone: "9888887777",
        city: "Puri",
        due: 22000
      }
    ];

    res.status(200).json(sellers);

  } catch (error) {
    res.status(500).json({ message: "Error fetching sellers" });
  }
};


// Add new seller
export const addSeller = async (req, res) => {
  try {

    const newSeller = req.body;

    console.log("New Seller Added:", newSeller);

    res.status(201).json({
      message: "Seller added successfully",
      seller: newSeller
    });

  } catch (error) {
    res.status(500).json({ message: "Error adding seller" });
  }
};