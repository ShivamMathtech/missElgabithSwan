# Dress API Backend Server

This repository contains the backend server for the Dress API, built using **Express** and **Node.js** with a **MongoDB** database managed by **Mongoose**. The server is designed to provide a robust API for managing dress-related data, supporting CRUD operations and efficient data access.

## Features

- RESTful API endpoints for managing dresses
- Built with [Express](https://expressjs.com/) and [Node.js](https://nodejs.org/)
- MongoDB database integration with [Mongoose](https://mongoosejs.com/)
- Environment-based configuration
- Organized project structure for scalability

## Endpoints

Here are some example endpoints (customize with your actual endpoint names as needed):

| Method | Endpoint           | Description          |
| ------ | ------------------ | -------------------- |
| GET    | `/api/dresses`     | Get all dresses      |
| GET    | `/api/dresses/:id` | Get a dress by ID    |
| POST   | `/api/dresses`     | Create a new dress   |
| PUT    | `/api/dresses/:id` | Update a dress by ID |
| DELETE | `/api/dresses/:id` | Delete a dress by ID |

## Technologies Used

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/ShivamMathtech/missElgabithSwan.git
   cd missElgabithSwan
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory and specify your MongoDB connection string and other environment variables:

   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The server should start on the specified port (default: 5000).

## Example Dress Model (Mongoose)

```js
const mongoose = require("mongoose");

const DressSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    size: { type: String, required: true },
    color: { type: String, required: true },
    price: { type: Number, required: true },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Dress", DressSchema);
```

## Project Structure

```
G:.
│   App.js
│
├───config
│       db.config.js
│
├───controller
│       product.controller.js
│       user.Controller.js
│
├───middlewares
│       admin.middleware.js
│       auth.middleware.js
│       upload.middleware.js
│       validate.middleware.js
│
├───model
│       Product.model.js
│       User.model.js
│
├───route
│       produt.route.js
│       userRoute.js
│
├───utils
│       jwttoken.util.js
│       response.js
│
└───validators
|        user.validator.js
|


```

## Contributing

1. Fork the repository
2. Create your branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Create a pull request

## License

This project is licensed under the [MIT License](LICENSE).

---

**Developed by ShivamMathtech**
