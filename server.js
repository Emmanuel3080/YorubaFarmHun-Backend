const express = require("express")
const morgan = require("morgan")
const dotenv = require("dotenv")
dotenv.config()


const cors = require("cors");
const connectDatabase = require("./Config/ConnctDatabase");
const handleError = require("./HandleError/ErrrorHandler");
const FarmerRoutes = require("./Routes/FarmerRoutes");
const userRoute = require("./Routes/UserRoutes");

const app = express()

app.use(express.json())
app.use(cors())
app.use(morgan("dev"))

const port = process.env.PORTNUMBER

app.listen(port, () => {
    console.log(`Port Running at http://localhost:${port}`);

})


connectDatabase()

app.get('/', (req, res) => {
    res.send("Yoruba FarmHub is Active")
})

app.use("/farmer", FarmerRoutes)
app.use("/user", userRoute)


app.use("/{*any}", handleError)

app.all("/{*any}", (req, res) => {
    res.status(500).json({
        message: `${req.method} ${req.originalUrl} is not a valid endpoint on this server `
    })
})