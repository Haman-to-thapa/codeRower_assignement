const Config = require('../models/Config');

// @desc    Get matrix by configurationId
// @route   GET /api/configurations/:id
// @access  Public
const getConfiguration = async (req, res) => {
  try {
    const config = await Config.findOne({ configurationId: req.params.id });

    if (config) {
      res.json(config.matrix);
    } else {
      res.status(404).json({ message: 'Configuration not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update remark by configurationId
// @route   PUT /api/configurations/:id
// @access  Public
const updateRemark = async (req, res) => {
  try {
    const { remark } = req.body;

    if (remark === undefined) {
      return res.status(400).json({ message: 'Remark is required' });
    }

    const config = await Config.findOneAndUpdate(
      { configurationId: req.params.id },
      { remark },
      { new: true }
    );

    if (config) {
      res.json({ message: 'success' });
    } else {
      res.status(404).json({ message: 'Configuration not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  getConfiguration,
  updateRemark,
};
