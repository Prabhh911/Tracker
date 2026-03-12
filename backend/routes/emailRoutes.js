const express = require("express")
const router = express.Router()

router.get("/folders",(req,res)=>{

res.json([
{portal:"MSTC",count:5},
{portal:"GeM",count:3},
{portal:"RailTel",count:2}
])

})

router.get("/emails/:portal",(req,res)=>{

const emails=[
{
subject:"New Scrap Auction",
sender:"mstc@portal.com",
received_at:new Date(),
auction_link:"https://example.com"
}
]

res.json(emails)

})

module.exports = router