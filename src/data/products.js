const products = [
  // 📱 ELECTRONICS
  {
    id: 1,
    name: "iPhone 15",
    category: "Electronics",
    price: 79900,
    image:
      "https://images.unsplash.com/photo-1695048132832-b41495f12eb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXBob25lJTIwMTV8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "Electronics",
    price: 74999,
    image:
      "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "MacBook Pro M3",
    category: "Electronics",
    price: 199900,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "Electronics",
    price: 29990,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Apple Watch Series 9",
    category: "Electronics",
    price: 41900,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },

  // 👗 FASHION
  {
    id: 6,
    name: "Men T-Shirt",
    category: "Fashion",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1627225925683-1da7021732ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHQlMjBzaGlydCUyMG1vZGVsfGVufDB8fDB8fHww",
  },
  {
    id: 7,
    name: "Women Dress",
    category: "Fashion",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1499939667766-4afceb292d05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fGRyZXNzfGVufDB8fDB8fHww",
  },
  {
    id: 8,
    name: "Jeans",
    category: "Fashion",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Running Shoes",
    category: "Fashion",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },

  // 🏋️ SPORTS
  {
    id: 10,
    name: "Yoga Mat",
    category: "Sports",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHlvZ2ElMjBtYXR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 11,
    name: "Dumbbells Set",
    category: "Sports",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Skipping Rope",
    category: "Sports",
    price: 299,
    image:
      "https://plus.unsplash.com/premium_photo-1777973546940-3a07bdecbdf1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMzfHxTa2lwcGluZyUyMFJvcGV8ZW58MHx8MHx8fDA%3D",
  },

  // 💍 JEWELRY
  {
    id: 13,
    name: "Gold Ring",
    category: "Jewelry",
    price: 6500,
    image:
      "https://images.unsplash.com/photo-1774686348055-8490cb881a20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGdvbGRlbiUyMHJpbmd8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 14,
    name: "Diamond Necklace",
    category: "Jewelry",
    price: 15999,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Bracelet",
    category: "Jewelry",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QnJhY2VsZXR8ZW58MHx8MHx8fDA%3D",
  },

  // 🏠 HOME
  {
    id: 16,
    name: "Sofa Set",
    category: "Home",
    price: 18999,
    image:
      "https://images.unsplash.com/photo-1664711942326-2c3351e215e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNvZmElMjBzZXR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 17,
    name: "Table Lamp",
    category: "Home",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
  },

  // 🎮 GAMING
  {
    id: 18,
    name: "PlayStation 5",
    category: "Gaming",
    price: 54990,
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxheXN0YXRpb24lMjA1fGVufDB8fDB8fHww",
  },
  {
    id: 19,
    name: "Gaming Controller",
    category: "Gaming",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1691359006593-3481cc87c36a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fEdhbWluZyUyMENvbnRyb2xsZXJ8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 20,
    name: "Gaming Headset",
    category: "Gaming",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1677086813101-496781a0f327?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdhbWluZyUyMGhlYWRzZXR8ZW58MHx8MHx8fDA%3D",
  },
];

export default products;