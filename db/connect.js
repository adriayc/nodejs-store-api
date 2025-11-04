const mongoose = require('mongoose');

const connectDB = (url) => {
  // Old version
  //   return mongoose.connect(url, {
  //     useNewUrlParser: true,
  //     useCreateIndex: true,
  //     useFindAndModify: true,
  //     useUnifiedTopology: true,
  //   });
  return mongoose.connect(url);
};

module.exports = connectDB;
