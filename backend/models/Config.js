const mongoose = require('mongoose');

const configSchema = mongoose.Schema(
  {
    configurationId: {
      type: String,
      required: true,
      unique: true,
    },
    matrix: {
      type: [[String]],
      required: true,
    },
    remark: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Config', configSchema);
