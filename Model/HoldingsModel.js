const { model } = require ( "mongoose");

const HoldingsSchemas = require ( "../Schemas/HoldingsSchemas");

const HoldingsModel = new model ( " Holdings " , HoldingsSchemas);

module.exports = { HoldingsModel };