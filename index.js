const express = require("express")
const path = require("path")
const app = express();
const multer =  require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
   return cb(null, './uploads')
  },
  filename: function (req, file, cb) {
   return cb(null,`${Date.now()} -  ${file.originalname}`) 
  }
})
const upload  =  multer({storage})
app.set("view engine","ejs")
app.set("views",path.resolve("./view"))
app.use(express.urlencoded({extended : false}))
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.get("/",(req,res)=>
{
    res.render("home")
})
app.post("/upload", upload.single("profileImage"), (req, res) => {
  console.log(req.file);
  res.render("nice", { imagePath: `/uploads/${req.file.filename}` });
});
const port = 1000;
app.listen(port,() => console.log("SERVER STARTED"))

