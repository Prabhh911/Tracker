const {Pool} = require("pg")

const pool = new Pool({
user:"postgres",
host:"localhost",
database:"auction_tracker",
password:"P",
port:5432
})

module.exports = pool