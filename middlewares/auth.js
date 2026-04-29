const { User } = require('../models');
const jwt = require('../services/jwt');

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(); // OK route publique
  }

  const [, token] = authHeader.split(' ');

  try {
    const userPayload = await jwt.isValid(token);

    const user = await User.findOne({
      where: { email: userPayload?.data?.email }
    });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user;
    return next();

  } catch (err) {
    return res.status(401).json({
      message: 'Invalid token, please login again'
    });
  }
};