const { Schema, model } = require("mongoose");

const countrySchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        isoCode: {
            type: String,
            required: true,
        },
        flag: {
            type: String,
            required: true,
        },
        phonecode: {
            type: String,
            required: true,
        },
        currency: {
            type: String,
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
        timezones: [{}],
    },
    {
        timestamps: true,
        collection: "countries",
    }
);

const Country = model("Country", countrySchema);

module.exports = Country;
