(function(){
  "use strict";
  function options(select){if(!select)return;select.innerHTML='<option value="">All Students</option>'+window.SIS.getDB().students.map(s=>`<option value="${s.id}">${window.SIS.escapeHTML(s.name)}</option>`).join("")}
  function init(){
    options(document.getElementById("academicStudentFilter"));
    document.getElementById("academicStudentFilter")?.addEventListener("change",render);
    document.getElementById("addAcademicBtn")?.addEventListener("click",()=>form());
    document.getElementById("exportAcademics")?.addEventListener("click",exportCSV);
    render();
  }
  function render(){
    const db=window.SIS.getDB(),filter=document.getElementById("academicStudentFilter")?.value,rows=db.academics.filter(r=>!filter||r.studentId===filter);
    document.getElementById("academicTable").innerHTML=rows.map(r=>`<tr><td>${window.SIS.escapeHTML(window.SIS.studentName(r.studentId))}</td><td>${window.SIS.escapeHTML(r.subject)}</td><td>${r.academicYear}</td><td>${r.semester}</td><td>${r.credits}</td><td>${r.grade}</td><td>${r.gpa}</td><td><div class="action-btns"><button onclick="SISAcademics.form('${r.id}')"><i class="fa-solid fa-pen"></i></button><button onclick="SISAcademics.remove('${r.id}')"><i class="fa-solid fa-trash"></i></button></div></td></tr>`).join("")||'<tr><td colspan="8"><div class="empty-state">No academic records.</div></td></tr>';
  }
  function form(id){
    const db=window.SIS.getDB(),r=db.academics.find(x=>x.id===id)||{studentId:"",subject:"",academicYear:"2025-2026",semester:"1st Semester",credits:3,grade:"A",gpa:""};
    window.SIS.openModal(id?"Edit Academic Record":"Add Academic Record",`<form id="academicForm" class="form-grid"><label>Student<select name="studentId" required>${db.students.map(s=>`<option value="${s.id}" ${r.studentId===s.id?"selected":""}>${window.SIS.escapeHTML(s.name)}</option>`).join("")}</select></label><label>Subject<input name="subject" value="${window.SIS.escapeHTML(r.subject)}" required></label><label>Academic Year<input name="academicYear" value="${r.academicYear}" required></label><label>Semester<select name="semester">${["1st Semester","2nd Semester","3rd Semester","4th Semester","5th Semester","6th Semester","7th Semester","8th Semester"].map(v=>`<option ${r.semester===v?"selected":""}>${v}</option>`).join("")}</select></label><label>Credits<input type="number" name="credits" min="1" value="${r.credits}" required></label><label>Grade<input name="grade" value="${r.grade}" required></label><label>GPA<input type="number" step=".01" name="gpa" min="0" max="10" value="${r.gpa}" required></label><button class="btn btn-primary span-2" type="submit">Save Record</button></form>`);
    document.getElementById("academicForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.credits=Number(d.credits);d.gpa=Number(d.gpa);if(id){Object.assign(db.academics.find(x=>x.id===id),d)}else{d.id="AC"+Date.now();db.academics.push(d)}window.SIS.saveDB(db);window.SIS.closeModal();window.SIS.toast("Academic record saved.");render()});
  }
  function remove(id){if(!window.SIS.confirmAction("Delete this academic record?"))return;const db=window.SIS.getDB();db.academics=db.academics.filter(r=>r.id!==id);window.SIS.saveDB(db);render();window.SIS.toast("Academic record deleted.")}
  function exportCSV(){const db=window.SIS.getDB();window.SIS.csv("academics.csv",[["Student","Subject","Year","Semester","Credits","Grade","GPA"],...db.academics.map(r=>[window.SIS.studentName(r.studentId),r.subject,r.academicYear,r.semester,r.credits,r.grade,r.gpa])])}
  window.SISAcademics={init,render,form,remove};
  document.addEventListener("DOMContentLoaded",init);
})();
