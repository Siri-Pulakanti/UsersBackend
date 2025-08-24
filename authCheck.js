const authCheck = (req, res, next) => {
  if (req.query.token == "12345") {
    next();
  } else {
    res.status(401).json({
      success: false,
      message: "Unathorized, valid token required",
    });
  }
};

module.exports = authCheck;
