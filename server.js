import express from "express";
import cors from "cors";
import {
  simpleUserRegistration,
  dogAgeCalculator,
  squareOperation,
  etfInvestmentSimulator,
} from "./utilities1.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Simple Registration
app.post("/register", (req, res) => {
  try {
    const result = simpleUserRegistration(req.body);
    res.json({ message: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Dog Age
app.post("/dog-age", (req, res) => {
  try {
    const dogYears = Number(req.body.dogYears);
    const result = dogAgeCalculator(dogYears);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Square
app.post("/square", (req, res) => {
  try {
    const result = squareOperation(req.body.number);
    res.json({ result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ETF Simulator
app.post("/etf", (req, res) => {
  try {
    const result = etfInvestmentSimulator(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
