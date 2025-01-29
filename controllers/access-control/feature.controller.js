const Feature = require('../../modles/access-control/feature');

// Create Feature
exports.createFeature = async (req, res) => {
    try {
        const feature = new Feature(req.body);
        await feature.save();
        res.status(201).json(feature);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get All Features
exports.getFeatures = async (req, res) => {
    try {
        const features = await Feature.find();
        res.status(200).json(features);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};