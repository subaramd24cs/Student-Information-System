(function(){
  "use strict";
  function toast(message,type="success"){const box=document.getElementById("toastContainer");if(!box)return;const el=document.createElement("div");el.className="toast "+(type==="error"?"error":"");el.textContent=message;box.appendChild(el);setTimeout(()=>el.remove(),3500)}
  document.addEventListener("DOMContentLoaded",()=>{
    const toggle=document.getElementById("togglePassword"),password=document.getElementById("loginPassword");
    if(toggle&&password)toggle.addEventListener("click",()=>{password.type=password.type==="password"?"text":"password";toggle.innerHTML=password.type==="password"?'<i class="fa-solid fa-eye"></i>':'<i class="fa-solid fa-eye-slash"></i>'});
    const forgot=document.getElementById("forgotPassword");if(forgot)forgot.addEventListener("click",e=>{e.preventDefault();toast("For this demo, use the documented credentials.","success")});
    const login=document.getElementById("loginForm");
    if(login)login.addEventListener("submit",e=>{e.preventDefault();if(!login.checkValidity()){login.reportValidity();toast("Please enter valid credentials.","error");return}const email=document.getElementById("loginEmail").value.trim(),password=document.getElementById("loginPassword").value;if(email==="admin@studentinfo.demo"&&password==="StudentInfo123!"){sessionStorage.setItem("studentinfo_session","demo-admin");toast("Signed in successfully.");setTimeout(()=>location.href="index.html",400)}else toast("Use the demo credentials documented in README.","error")});
    const reg=document.getElementById("registerForm");
    if(reg)reg.addEventListener("submit",e=>{e.preventDefault();if(!reg.checkValidity()){reg.reportValidity();toast("Please complete all required fields.","error");return}const data=new FormData(reg);if(data.get("password")!==data.get("confirm")){toast("Passwords do not match.","error");return}const accounts=JSON.parse(localStorage.getItem("studentinfo_accounts")||"[]");accounts.push({name:data.get("name"),email:data.get("email")});localStorage.setItem("studentinfo_accounts",JSON.stringify(accounts));toast("Account preferences created locally.");setTimeout(()=>location.href="login.html",500)});
  });
})();
