const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Config = require('./models/Config');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear existing
    await Config.deleteMany({ configurationId: 'qwertyuiop' });

    // Insert test data
    await Config.create({
      configurationId: 'qwertyuiop',
      matrix: [
        ['sym1', 'sym2', 'sym3'],
        ['sym4', 'sym6', 'sym8'],
        ['sym5', 'sym1', 'sym0']
      ],
      remark: 'Test remark for assignment'
    });

    console.log('Data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
