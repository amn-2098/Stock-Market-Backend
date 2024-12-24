const { Schema, model } = require("mongoose");

const stateSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        isoCode: {
            type: String,
            required: true,
        },
        countryId: {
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
        collection: "states",
    }
);

const State = model("State", stateSchema);

module.exports = State;
