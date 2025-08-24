let count = 0;
const reqCounter = (req, res, next) => {
  count += 1;
  console.log("Total request so far:", count);
  next();
};

module.exports = reqCounter;
