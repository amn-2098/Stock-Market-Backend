const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const RefCustomerSchema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
    package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
  },
  { _id: false }
);

const CustomerGroupSchema = new Schema(
  {
    hostname: { type: Schema.Types.ObjectId, ref: "Host", required: true },
    groupName: { type: String, required: true },
    groupDescription: { type: String },
    primaryCustomer: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    refCustomers: [RefCustomerSchema],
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
  }
);

module.exports = mongoose.model("CustomerGroup", CustomerGroupSchema);