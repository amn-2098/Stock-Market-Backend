const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    hostName: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    mobileNo: {
      type: String,
      required: true,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
      required: true,
    },
    pinNo: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: false,
    },
    companyAddress: {
      type: String,
      required: false,
    },
    gstNo: {
      type: String,
      required: false,
    },
    profilePhoto: {
      type: String, // URL or path to photo
      required: false,
    },
    addressProof: {
      type: String, // URL or path to document
      required: false,
    },
    gstCertificate: {
      type: String, // URL or path to document
      required: false,
    },
    referenceBy: {
      type: String,
      required: false,
    },
    joiningForm: {
      type: String,
      required: false,
    },
    packages: [
      {
        paidOrDemo: {
          type: String,
          enum: ["Paid", "Demo"],
          required: true,
        },
        channel: {
          type: String,
          required: true,
        },
        package: {
          type: String,
          required: true,
        },
        customPackage: {
          type: String,
          required: false,
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);
