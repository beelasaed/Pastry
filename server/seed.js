const mongoose = require('mongoose');
require('dotenv').config();

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true }
});

const Product = mongoose.model('Product', productSchema);

const products = [
    {
        name: "Classic Croissant",
        price: 4.5,
        category: "Pastries",
        description: "Buttery, flaky, and golden-brown French classic.",
        imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Pain au Chocolat",
        price: 5.0,
        category: "Pastries",
        description: "Flaky pastry filled with two batons of rich dark chocolate.",
        imageUrl: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Artisan Sourdough",
        price: 8.0,
        category: "Bread",
        description: "Naturally leavened with a crisp crust and airy interior.",
        imageUrl: "https://images.unsplash.com/photo-1585478282226-1d7132f4228c?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Cappuccino",
        price: 4.25,
        category: "Coffee",
        description: "Expertly pulled espresso with silky steamed milk and foam.",
        imageUrl: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Blueberry Muffin",
        price: 3.75,
        category: "Cakes",
        description: "Bursting with fresh blueberries and topped with sugar crumble.",
        imageUrl: "https://images.unsplash.com/photo-1607958996333-41aef7caafaa?auto=format&fit=crop&q=80&w=800"
    },
    {
        name: "Iced Latte",
        price: 4.75,
        category: "Drinks",
        description: "Chilled espresso and milk over ice, perfect for a sunny day.",
        imageUrl: "https://images.unsplash.com/photo-1517701604599-bb0d6e19b9a6?auto=format&fit=crop&q=80&w=800"
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB for seeding');

        await Product.deleteMany();
        console.log('🗑️ Existing products cleared');

        await Product.insertMany(products);
        console.log('🌱 Database seeded with delicious treats!');

        process.exit();
    } catch (err) {
        console.error('❌ Seeding error:', err);
        process.exit(1);
    }
};

seedDatabase();
