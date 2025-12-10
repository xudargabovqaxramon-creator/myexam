const jwt = require("jsonwebtoken");
const { v4 } = require("uuid");
const { read_file, write_file } = require("../fs/file-manager.js");
const returnTk = require("../utils/tokenreturn.js");
const checkings = require("../utils/checked.js");

///  get

const get_td = async (req, res) => {
  try {
    const file_d = read_file("info.json");
    res.status(200).json(file_d);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get one

const one_td = async (req, res) => {
  try {
    const { id } = req.params;

    const file_d = read_file("info.json");
    const finded_file = file_d.find((item) => item.id === id);

    if (!finded_file) {
      return res.status(404).json({
        message: " no info left",
      });
    }
    res.status(200).json(finded_file);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


//   post 



const td_post = async (req, res) => {
  try {
    const { desc , check} = req.body;

    const file_d = read_file("info.json");

    const token = returnTk(req);
  


    if (!desc) {
      return res.status(404).json({
        message: " desc  kiriting",
      });
    }
   
    const searchCheck = ["done", "failed", "halfdone"]
    if (!searchCheck.includes(check)) {
      return res.status(404).json({
        message: "done failed halfdone mumkin"
      })
    }

    
    if (check === "done") {
      
    write_file("done.json", file_d);
    res.status(201).json({
      message: "info added",
    });
    }


    file_d.push({
      id: v4(),
      desc,
      check,
      token: token
    });

    write_file("info.json", file_d);
    res.status(201).json({
      message: "info added",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// PUT

const put_td = async (req, res) => {
  try {
    const { desc, check } = req.body;
    const { id } = req.params;
    

    if (!desc || !check) {
      return res.status(404).json({
        message: " desc va check kiriting",
      });
    }


    const searchCheck = ["done", "failed", "halfdone"]
    if (!searchCheck.includes(check)) {
      return res.status(404).json({
        message: "done failed halfdone mumkin"
      })
    }



    const file_d = read_file("info.json");
    const finded_file = file_d.find((item) => item.id === id);

    if (!finded_file) {
      return res.status(404).json({
        message: "no info left",
      });
    }


    const token = returnTk(req);
    console.log(token);
    

    const todo_token = jwt.verify(finded_file.token,process.env.SECRETKY)
    const decode = jwt.verify(token, process.env.SECRETKY);



    if (todo_token.email !== decode.email) {
       return res.status(404).json({
        message: "bu todoning egasi siz emassiz",
      });
    }


    checkings("done.json", file_d)

    file_d.forEach((item) => {
      if (item.id === id) {
        item.desc = desc ? desc : item.desc;
        item.check = check ? check : item.check;
      }
    });

    write_file("info.json", file_d);

    res.status(201).json({
      message: "updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//  delete

const delete_td = async (req, res) => {
  try {
    const { id } = req.params;

    const file_d = read_file("info.json");
    const finded_file = file_d.find((item) => item.id === id);

    if (!finded_file) {
      return res.status(404).json({
        message: "info not found",
      });
    }



    const token = returnTk(req);

    const todo_token = jwt.verify(finded_file.token,process.env.SECRETKY)
    const decode = jwt.verify(token, process.env.SECRETKY);


    if (todo_token.email !== decode.email) {
       return res.status(404).json({
        message: "bu todoning egasi siz emassiz",
      });
    }




    file_d.forEach((item, index) => {
      if (item.id === id) {
        file_d.splice(index, 1);
      }
    });

    write_file("info.json", file_d);
    res.status(200).json({
      message: "deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//  done todo

const get_done_todo = async (req, res) => {
  try {
    const file_d = read_file("done.json");
    res.status(200).json(file_d);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  get_td,
  one_td,
  td_post,
  put_td,
  delete_td,
  get_done_todo
};
