require("dotenv").config()
const imaps = require("imap-simple")
const { simpleParser } = require("mailparser")

const config = {
 imap:{
  user:process.env.EMAIL_USER,
  password:process.env.EMAIL_PASS,
  host:process.env.EMAIL_HOST,
  port:process.env.EMAIL_PORT,
  tls:true
 }
}

const imaps = require("imap-simple")
const { simpleParser } = require("mailparser")

async function fetchEmails(){

const connection = await imaps.connect(config)
await connection.openBox("INBOX")

const messages = await connection.search(["ALL"],{bodies:[""]})

for(let item of messages){

const part = item.parts.find(p=>p.which==="")
const mail = await simpleParser(part.body)

console.log(mail.subject)

}

connection.end()

}

module.exports = fetchEmails