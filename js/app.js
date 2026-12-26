(function(){
  "use strict";
  const DB="studentinfo_db";
  const departments=["Computer Science","Mechanical Engineering","Electrical Engineering","Commerce","Business Administration"];
  const names=["Aarav Sharma","Diya Patel","Rohan Verma","Ananya Iyer","Arjun Nair","Meera Reddy","Kabir Singh","Ishita Kapoor","Vihaan Gupta","Saanvi Joshi","Aditya Rao","Kavya Menon","Reyansh Das","Aditi Bose","Dhruv Mishra","Nisha Pillai","Yash Kulkarni","Riya Banerjee","Sai Prasad","Tanvi Shah"];
  function seed(){
    const students=names.map((name,i)=>({id:"STU"+String(2026001+i),name,phone:"98"+String(i).padStart(8,"0"),email:name.toLowerCase().replaceAll(" ",".")+"@example.com",department:departments[i%departments.length],year:["1st Year","2nd Year","3rd Year","4th Year"][i%4],semester:["1st Semester","3rd Semester","5th Semester","7th Semester"][i%4],status:i%7===0?"Inactive":"Active",gpa:(7.1+(i%18)/10).toFixed(2),dob:["2004-02-14","2005-06-22","2004-11-08"][i%3],gender:i%2?"Female":"Male",nationality:"Indian",bloodGroup:["A+","B+","O+","AB+"] [i%4],permanentAddress:"Fictional Address "+(i+1)+", India",currentAddress:"Fictional Address "+(i+1)+", India",city:["Chennai","Mumbai","Bengaluru","Pune"][i%4],state:["Tamil Nadu","Maharashtra","Karnataka","Maharashtra"][i%4],pin:String(600001+i),country:"India",enrollmentDate:"2026-01-"+String(i%28+1).padStart(2,"0"),father:"Guardian "+name.split(" ")[0],mother:"Parent "+name.split(" ")[1],guardianPhone:"97"+String(i).padStart(8,"0"),guardianEmail:"guardian"+i+"@example.com",relationship:"Father",photo:""}));
    const academics=students.slice(0,16).map((s,i)=>({id:"AC"+i,studentId:s.id,subject:["Data Structures","Thermodynamics","Circuit Analysis","Financial Accounting","Marketing Management"][i%5],academicYear:"2025-2026",semester:s.semester,credits:[3,4,3,2][i%4],grade:["A","A+","B+","A-"][i%4],gpa:[8.4,9.2,7.8,8.7][i%4]}));
    const attendance=[], fees=[], documents=[];
    for(let i=0;i<60;i++){const s=students[i%students.length];attendance.push({id:"AT"+i,studentId:s.id,date:"2026-12-"+String((i%26)+1).padStart(2,"0"),subject:["Data Structures","Mathematics","English","Physics"][i%4],status:["Present","Present","Absent","OD"][i%4]});}
    for(let i=0;i<30;i++){const s=students[i%students.length];fees.push({id:"FE"+i,studentId:s.id,feeType:["Tuition Fee","Exam Fee","Transport Fee","Hostel Fee"][i%4],total:[75000,3500,18000,42000][i%4],paid:i%3===0?[75000,3500,18000,42000][i%4]:i%3===1?([75000,3500,18000,42000][i%4]/2):0,dueDate:"2026-12-"+String((i%28)+1).padStart(2,"0"),paymentDate:i%3===0?"2026-12-10":"",status:i%3===0?"Paid":"Pending"});}
    return {students,academics,attendance,fees,documents,activities:[{text:"Student records initialized",time:"Today, 9:30 AM",icon:"fa-database"},{text:"December attendance report available",time:"Yesterday",icon:"fa-calendar-check"},{text:"Fee cycle updated",time:"2 days ago",icon:"fa-wallet"}]};
  }
  function getDB(){let db=localStorage.getItem(DB);if(!db){const initial=seed();localStorage.setItem(DB,JSON.stringify(initial));return initial}try{return JSON.parse(db)}catch(e){const initial=seed();localStorage.setItem(DB,JSON.stringify(initial));return initial}}
  function saveDB(db){localStorage.setItem(DB,JSON.stringify(db))}
  function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
  function toast(message,type="success"){const el=document.createElement("div");el.className="toast "+(type==="error"?"error":"");el.textContent=message;const box=document.getElementById("toastContainer");if(box){box.appendChild(el);setTimeout(()=>el.remove(),3500)}}
  function confirmAction(message){return window.confirm(message)}
  function openModal(title,html){const modal=document.getElementById("modal");document.getElementById("modalContent").innerHTML='<h2>'+title+'</h2>'+html;document.getElementById("modalBackdrop").classList.add("open")}
  function closeModal(){document.getElementById("modalBackdrop").classList.remove("open")}
  function studentName(id){return getDB().students.find(s=>s.id===id)?.name||id}
  function go(route){navigate(route)}
  function navigate(route){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===route));document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.route===route));document.getElementById("pageTitle").textContent=route==="id-card"?"ID Cards":route.charAt(0).toUpperCase()+route.slice(1);location.hash=route;document.getElementById("sidebar").classList.remove("open");document.getElementById("sidebarOverlay").classList.remove("open");window.dispatchEvent(new CustomEvent("sis:navigate",{detail:{route}}))}
  function csv(filename,rows){const text=rows.map(r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download=filename;a.click();URL.revokeObjectURL(a.href)}
  function renderDashboard(){
    const db=getDB(),active=db.students.filter(s=>s.status==="Active").length,inactive=db.students.length-active,attendance=db.attendance.length?Math.round(db.attendance.filter(a=>a.status==="Present").length/db.attendance.length*100):0,pending=db.fees.filter(f=>f.status==="Pending").reduce((n,f)=>n+f.total-f.paid,0);
    const cards=[["Students","fa-user-group",db.students.length,"+12% this month"],["Active","fa-user-check",active,"Currently enrolled"],["Inactive","fa-user-xmark",inactive,"Require review"],["Departments","fa-building",departments.length,"Across campus"],["Attendance","fa-calendar-check",attendance+"%","This month"],["Pending Fees","fa-indian-rupee-sign","₹"+pending.toLocaleString("en-IN"),"Outstanding"]];
    document.getElementById("dashboardStats").innerHTML=cards.map(c=>`<div class="stat-card"><div class="stat-card-top"><div class="stat-icon"><i class="fa-solid ${c[1]}"></i></div><span class="stat-trend">${c[3]}</span></div><h3>${c[2]}</h3><p>${c[0]}</p></div>`).join("");
    document.getElementById("recentStudents").innerHTML=db.students.slice(-5).reverse().map(s=>`<div class="table-mini-row"><strong>${escapeHTML(s.name)}</strong><span>${s.department}</span><span>${s.status}</span></div>`).join("")||'<div class="empty-state">No registrations</div>';
    document.getElementById("recentActivities").innerHTML=db.activities.slice(0,4).map(a=>`<div class="activity-item"><div class="activity-icon"><i class="fa-solid ${a.icon}"></i></div><div><p>${escapeHTML(a.text)}</p><small>${escapeHTML(a.time)}</small></div></div>`).join("");
    renderCharts();
  }
  function renderCharts(){
    if(typeof Chart==="undefined")return;
    const db=getDB(),avg=departments.map(d=>{const ss=db.students.filter(s=>s.department===d);return ss.length?ss.reduce((n,s)=>n+Number(s.gpa||0),0)/ss.length:0});
    ["performanceChart","departmentChart"].forEach(id=>{const old=Chart.getChart(id);if(old)old.destroy()});
    new Chart(document.getElementById("performanceChart"),{type:"bar",data:{labels:departments.map(d=>d.split(" ")[0]),datasets:[{label:"Average GPA",data:avg,backgroundColor:"#059669",borderRadius:7}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:10}}}});
    new Chart(document.getElementById("departmentChart"),{type:"doughnut",data:{labels:departments,datasets:[{data:departments.map(d=>db.students.filter(s=>s.department===d).length),backgroundColor:["#059669","#34d399","#0f766e","#60a5fa","#a78bfa"]}]},options:{responsive:true,plugins:{legend:{position:"bottom"}}}});
  }
  window.SIS={DB,departments,seed,getDB,saveDB,escapeHTML,toast,confirmAction,openModal,closeModal,studentName,navigate,csv,renderDashboard,renderCharts};
  document.addEventListener("DOMContentLoaded",()=>{
    if(!sessionStorage.getItem("studentinfo_session")){location.href="login.html";return}
    const db=getDB();if(!db.activities)db.activities=[];saveDB(db);
    departments.forEach(d=>{["departmentFilter","feeStudentFilter"].forEach(id=>{});});
    const deptFilter=document.getElementById("departmentFilter");departments.forEach(d=>deptFilter.insertAdjacentHTML("beforeend",`<option>${d}</option>`));
    document.querySelectorAll("[data-route]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();navigate(a.dataset.route)}));
    document.querySelectorAll("[data-route-action]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.routeAction)));
    document.getElementById("menuBtn").addEventListener("click",()=>{document.getElementById("sidebar").classList.toggle("open");document.getElementById("sidebarOverlay").classList.toggle("open")});
    document.getElementById("sidebarOverlay").addEventListener("click",()=>{document.getElementById("sidebar").classList.remove("open");document.getElementById("sidebarOverlay").classList.remove("open")});
    document.getElementById("modalClose").addEventListener("click",closeModal);document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target===e.currentTarget)closeModal()});
    document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("studentinfo_theme",document.body.classList.contains("dark")?"dark":"light");document.querySelector("#themeToggle i").className=document.body.classList.contains("dark")?"fa-solid fa-sun":"fa-solid fa-moon"});
    if(localStorage.getItem("studentinfo_theme")==="dark"){document.body.classList.add("dark");document.querySelector("#themeToggle i").className="fa-solid fa-sun"}
    document.getElementById("logoutBtn").addEventListener("click",()=>{sessionStorage.removeItem("studentinfo_session");location.href="login.html"});
    navigate(location.hash.slice(1)||"dashboard");renderDashboard();
  });
})();
