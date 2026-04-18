const express = require("express");
const cors = require("cors");

const foodRoutes = require("./routes/food_routes");
const blogRoutes = require("./routes/blog_routes");
const authRoutes = require("./routes/auth_routes");
const mealRoutes = require("./routes/meal_routes");
const exerciseRoutes = require("./routes/exercise_routes");
const waterRoutes = require("./routes/water_routes");




const app = express();

// JSON body verisini okuyabilmek için body parser görevi görür.
app.use(express.json());

// Mobil uygulamanın API ile haberleşebilmesi için CORS açılır.
app.use(cors());

// API durum kontrol endpoint'i.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Daily Fuel Tracker API is running.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/water", waterRoutes);







module.exports = app;
