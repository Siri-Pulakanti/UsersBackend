const adminLogger = (req, res, next) => {
  console.log("hello admin enjoy your privilages");
  next();
};

module.exports = adminLogger;
