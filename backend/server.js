import express from "express";
import cors from "cors";
import fs from "fs"; // Built-in module to read files
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 5001;

// Path setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Load the Dictionary into memory when server starts
const dictionaryPath = path.join(__dirname, "dictionary.json");
let dictionaryData = {};

try {
    // Read the dictionary.json file
    const rawData = fs.readFileSync(dictionaryPath, "utf8");
    dictionaryData = JSON.parse(rawData);
    console.log("📚 Dictionary loaded successfully!");
} catch (error) {
    console.error("❌ Error loading dictionary.json:", error.message);
    // Initialize as empty object if file fails to load
    dictionaryData = {};
}

// --- Route: Explain Ingredients (Dictionary Lookup) ---
app.post("/api/explain", (req, res) => {
  const { ingredients } = req.body;
  
  if (!ingredients) {
    return res.status(400).json({ error: "Please provide an ingredient name." });
  }

  // Clean the user input (lowercase, remove extra spaces)
  const searchTerm = ingredients.toLowerCase().trim();
  
  // Look for the ingredient in our JSON data
  const foundData = dictionaryData[searchTerm];

  if (foundData) {
    // Format the output for the frontend
    const formattedResult = `
      <h3>✅ Found: ${searchTerm.toUpperCase()}</h3>
      <ul>
        <li><strong>What is it?</strong> ${foundData.description}</li>
        <li><strong>Why is it used?</strong> ${foundData.function}</li>
        <li><strong>Health Check:</strong> ${foundData.concern}</li>
      </ul>
    `;
    res.json({ result: formattedResult });
  } else {
    // If NOT found in the dictionary
    res.json({ 
      result: `
        <h3>❌ Not Found</h3>
        <p>Sorry, I don't have a definition for "<strong>${searchTerm}</strong>" yet.</p>
        <p><em>Tip: Make sure the spelling matches exactly what is in your dictionary.json file.</em></p>
      ` 
    });
  }
});

// Serve Frontend Files
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// Fallback for any other requests
app.get("*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Dictionary Server running on http://localhost:${PORT}`);
});