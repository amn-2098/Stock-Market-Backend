const mongoose = require('mongoose');

const AccessControlSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    features: [
        {
            feature: { type: mongoose.Schema.Types.ObjectId, ref: 'feature', required: true },
            permissions: {
                type: [String],
                enum: ['edit', 'view', 'all', 'delete'],
                required: true
            }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('access-control', AccessControlSchema);