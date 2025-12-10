const jwt = require("jsonwebtoken")
const { read_file } = require("../fs/file-manager")

const checking = (req, res, next) => {
    try {
      const bearerToken = req.headers.authorization
        

      if (!bearerToken) {
        return res.status(500).json({
            message : "bearer Token not found "
        })
      }
      const token  = bearerToken.split(" ")

      if (token[0] !== "Bearer") {
        return res.status(500).json({
            message : "bearer Token  is required"
        })
      }

      if (!token) {
        return res.status(500).json({
            message : "token not found"
        })
      }


      const file_u = read_file("users.json");

      const decode = jwt.verify(token[1],process.env.SECRETKY)
      
       const finded_u = file_u.find((item) => item.email === decode.email);

    if (!finded_u) {
      return res.status(404).json({
        message: "rigister bolmagansiz",
      });
    }

      
     next()
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


module.exports = checking