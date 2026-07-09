import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
    index: true
  },
  description: {
    type: String,
    trim: true
  },
  calories: {
    type: Number,
    required: true,
    default: 0
  },
  protein: {
    type: Number,
    required: true,
    default: 0
  },
  carbs: {
    type: Number,
    required: true,
    default: 0
  },
  fat: {
    type: Number,
    required: true,
    default: 0
  },
  fiber: {
    type: Number,
    default: 0
  },
  sugar: {
    type: Number,
    default: 0
  },
  sodium: {
    type: Number,
    default: 0
  },
  servingSize: {
    type: Number,
    default: 100
  },
  usdaId: {
    type: Number,
    index: true,
    sparse: true
  },
  source: {
    type: String,
    enum: ['MANUAL', 'API', 'USDA'],
    default: 'MANUAL'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

foodSchema.index({ name: 'text' });

export default mongoose.model('Food', foodSchema);

