import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  sku: { type: String },
  images: {
    type: [String],
    required: [true, "images required"],
    validate: {
      validator: (v) => Array.isArray(v) && v.length >= 2,
      message: "each variant must have at least two images",
    },
  },
  price: {
    type: Number,
    required: [true, "price required"],
    min: [0, "price must be >= 0"],
  },
  specifications: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, "specifications required"],
    validate: {
      validator: (val) => {
        if (val == null) return false;
        if (typeof val === "object" && !Array.isArray(val)) {
          return Object.keys(val).length > 0;
        }
        return true;
      },
      message: "specifications must be a non-empty object",
    },
  },
  createdAt: { type: Date, default: Date.now },
});

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "title required"] },
    description: { type: String },

    images: {
      type: [String],
      required: [true, "product images required"],
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: "product must have at least two images",
      },
    },

    variants: [VariantSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);
