const express = require("express");
const path = require("path");
const { version } = require("./package.json");

const app = express();
const PORT = process.env.PORT || 3000;

// Home: shfaq faqen kryesore (posterin UIBM)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Sherben skedaret statike (p.sh. logo-n) nga folderi public
app.use(express.static(path.join(__dirname, "public")));

// Health: tregon statusin e aplikacionit
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    version,
  });
});

// Cdo route tjeter -> 404
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Kur ekzekutohet direkt (lokalisht ose ne VM) nis serverin.
// Perndryshe app vetem eksportohet.
if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveri po punon ne http://localhost:${PORT}`);
  });
}

module.exports = app;
