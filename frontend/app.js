function render(){

const route = location.hash || "#/dashboard"

if(route === "#/dashboard") renderDashboard()
if(route === "#/inbox") renderInbox()

}

window.addEventListener("hashchange",render)
render()

function renderDashboard(){

document.getElementById("app").innerHTML = `
<h2>Dashboard</h2>
<p>Welcome to Auction Tracker</p>
`

}

function renderInbox(){

const html = `

<h2>Email Inbox</h2>

<div class="folder-grid">

<div class="folder" onclick="loadEmails('MSTC')">
MSTC <span id="mstcCount">0</span>
</div>

<div class="folder" onclick="loadEmails('GeM')">
GeM <span id="gemCount">0</span>
</div>

<div class="folder" onclick="loadEmails('RailTel')">
RailTel <span id="railtelCount">0</span>
</div>

</div>

<table>

<thead>
<tr>
<th>Subject</th>
<th>Sender</th>
<th>Date</th>
<th>Auction</th>
</tr>
</thead>

<tbody id="emailTable"></tbody>

</table>
`

document.getElementById("app").innerHTML = html

loadFolderCounts()

}

async function loadFolderCounts(){

const res = await fetch("http://localhost:5000/api/folders")
const data = await res.json()

data.forEach(f=>{

if(f.portal==="MSTC")
document.getElementById("mstcCount").innerText = f.count

if(f.portal==="GeM")
document.getElementById("gemCount").innerText = f.count

if(f.portal==="RailTel")
document.getElementById("railtelCount").innerText = f.count

})

}

async function loadEmails(portal){

const res = await fetch(`http://localhost:5000/api/emails/${portal}`)
const emails = await res.json()

const table = document.getElementById("emailTable")

table.innerHTML = emails.map(e=>`

<tr>
<td>${e.subject}</td>
<td>${e.sender}</td>
<td>${new Date(e.received_at).toLocaleString()}</td>
<td><a href="${e.auction_link}" target="_blank">Open</a></td>
</tr>

`).join("")

}