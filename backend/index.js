const express = require("express");
const cors = require("cors");          // Add this
const sendWelcomeEmail = require("./sendEmail");

const app = express();
app.use(cors());                       // Enable CORS
app.use(express.json());

// Optional: GET route to test backend in browser
app.get("/", (req, res) => {
  res.send("CohortCollab Email Backend is running!");
});

// POST route for sending welcome email
app.post("/signup-email", async (req, res) => {
  const { email, name } = req.body;

  try {
    await sendWelcomeEmail(email, name);
    res.send({ success: true, message: "Welcome email sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: "Failed to send email" });
  }
});

app.listen(3000, () => console.log("Email server running on http://localhost:3000"));

