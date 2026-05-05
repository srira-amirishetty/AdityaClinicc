const mongoose = require("mongoose");

const ShareLinkSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  filePath: { type: String, required: true },
  expiresAt: { type: Date, required: true }
});

// Automatically delete expired docs if you like (MongoDB TTL index)
ShareLinkSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("ShareLink", ShareLinkSchema);
