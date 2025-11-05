const getAllProductsStatic = (req, res) => {
  throw new Error('Testing async error');
  res.status(200).json({ msg: 'products testing route' });
};

const getAllProducts = (req, res) => {
  res.status(200).json({ msg: 'products route' });
};

module.exports = {
  getAllProducts,
  getAllProductsStatic,
};
