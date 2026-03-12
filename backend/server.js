const express = require("express")
const cors = require("cors")

const emailRoutes = require("./routes/emailRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", emailRoutes)

app.listen(5000,()=>{
console.log("Server running on port 5000")
})