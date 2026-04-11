# 📦 Product Manager — React Native App

A mobile app built with React Native and Expo that lets you browse products from an online API and save your favorites locally using SQLite for offline access.

---

## ✨ Features

- Browse products fetched from [FakeStoreAPI](https://fakestoreapi.com/products)
- View product image, name, and price
- Save products to local SQLite database
- View saved favorites in a dedicated screen
- Delete products from favorites
- Works offline for saved products
- Duplicate prevention on save

---

## 🛠️ Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [React Navigation – Bottom Tabs](https://reactnavigation.org/docs/bottom-tab-navigator/)
- [@expo/vector-icons](https://icons.expo.fyi/)

---

## 📁 Project Structure

```
ProductCatalogue/
├── App.js
├── screens/
│   ├── HomeScreen.js       # Fetches and displays products from API
│   └── FavorisScreen.js    # Displays locally saved products
└── database/
    └── db.js               # SQLite setup and query functions
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [npm](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/client) app on your phone (iOS or Android)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/ProductCatalogue.git
cd ProductCatalogue
```

**2. Install dependencies**

```bash
npm install
```

**3. Install Expo-specific packages**

```bash
npx expo install expo-sqlite
npx expo install @expo/vector-icons
```

**4. Install React Navigation**

```bash
npm install @react-navigation/native
npm install @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
```

**5. Start the app**

```bash
npx expo start
```

**6. Open on your phone**

Scan the QR code shown in the terminal using the **Expo Go** app.

---

## 📱 Screens

### Home
- Fetches products from the FakeStoreAPI on load
- Displays each product with image, title, price
- "Save" button stores the product locally

### Favorites
- Shows all products saved in SQLite
- "Delete" button removes a product from local storage
- Displays a message if no products are saved yet

---

## 🗄️ Database Schema

```sql
CREATE TABLE IF NOT EXISTS produits (
  id INTEGER PRIMARY KEY,
  title TEXT,
  price REAL,
  image TEXT
);
```

---

## ⚠️ Notes

- Internet connection is required to load products on the Home screen
- Saved products are accessible offline via the Favorites screen
- Saving the same product twice is prevented automatically

---

## 👨‍💻 Author

Built as a student project exploring React Native, REST APIs, and local SQLite storage with Expo.