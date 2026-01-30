
window.onload=function(){
document.getElementById('switchtoreght').onclick=switchtoregjs;
document.getElementById('switchtologht').onclick=switchtologjs;
document.getElementById('login-btn').onclick=loginValidationjs;
document.getElementById('reg-btn').onclick=registerValidation;

// switchtoreg
function switchtoregjs(){
    document.getElementById('register-portal').style="display:inline-block";
document.getElementById('login-portal').style="display:none";
}
function switchtologjs()
{
    document.getElementById('register-portal').style="display:none";
    document.getElementById('login-portal').style="display:inline-block";
}

//acc no pin pattern 
var accNopat = "^[0-9]{6}$";
 var accpinpat="^[0-9]{4}$";
//  login validation
function loginValidationjs(){
    var lAccnojs = document.getElementById('lAccno').value;
    var lAccpinjs = document.getElementById('lAccPin').value;
if(lAccnojs.match(accNopat) && lAccpinjs.match(accpinpat))
    {
        alert("welcome");
        portal(lAccnojs,lAccpinjs);
    }
    else
        {
        document.getElementById('errmsg').innerHTML="enter valid information";
    }
}
// register validation
function registerValidation(){
var raccname=document.getElementById('RAccname').value;
var raccno=document.getElementById('RAccno').value;
var raccpin=document.getElementById('RAccpin').value;
var rconaccpin=document.getElementById('RAccconfirmpin').value;
if (raccname!==null && raccno.match(accNopat) && raccpin.match(accpinpat) && raccpin==rconaccpin)
{
    alert("registered")
}
else{
    alert("please enter a valid information");
}
}
// portal
function portal(accnojs,accpinjs){
    var currentuseracc=document.getElementById('lAccno').value;
    var balance=0;
    currentuseracc=accnojs;
    balance=1000;
    
    document.getElementById('login-portal').style="display:none";
    document.getElementById('register-portal').style="display:none";
    document.getElementById('portal').style="display:inline-block";
    document.getElementById('username').innerHTML = "Account No: " + currentUserAcc;
    document.getElementById('totalbal').innerHTML = "Balance: Rs " + balance;
}
}

