const { Schema, model } = require("mongoose");

const citySchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        countryId: {
            type: Schema.Types.ObjectId,
            required: true,
        },
        stateId: {
            type: Schema.Types.ObjectId,
            required: true,
        },
        latitude: {
            type: String,
            // required: true,
        },
        longitude: {
            type: String,
            // required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
        collection: "cities",
    }
);

const City = model("City", citySchema);

module.exports = City;
