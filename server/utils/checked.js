const { write_file } = require("../fs/file-manager");


const checkings = async (check, file_name ,changed_file, arr ) => {
    try {
     

    } catch (error) {
        res.status(500).json({
      message: error.message,
    })
    }
}


module.exports = checkings