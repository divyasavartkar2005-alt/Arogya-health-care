// ======================================
// HEALTH CAMP MANAGEMENT SYSTEM
// script.js Part 1
// ======================================

// Show Success Message
function showMessage(message){

    let success=document.getElementById("successMessage");

    if(success){

        success.innerHTML=message;

        success.style.display="block";

        setTimeout(function(){

            success.style.display="none";

        },2000);

    }

}

// Save Form Data

function saveForm(formId){

    let form=document.getElementById(formId);

    if(!form) return;

    let data={};

    let elements=form.querySelectorAll("input,select,textarea");

    elements.forEach(function(item){

        data[item.name]=item.value;

    });

    localStorage.setItem(formId,JSON.stringify(data));

}

// Load Form Data

function loadForm(formId){

    let saved=localStorage.getItem(formId);

    if(saved){

        let data=JSON.parse(saved);

        let form=document.getElementById(formId);

        if(form){

            let elements=form.querySelectorAll("input,select,textarea");

            elements.forEach(function(item){

                if(data[item.name]!==undefined){

                    item.value=data[item.name];

                }

            });

        }

    }

}

// Required Validation

function validateForm(formId){

    let form=document.getElementById(formId);

    if(!form) return true;

    let fields=form.querySelectorAll("[required]");

    for(let i=0;i<fields.length;i++){

        if(fields[i].value.trim()==""){

            fields[i].focus();

            alert("Please fill all required fields.");

            return false;

        }

    }

    return true;

}
// ======================================
// HEALTH CAMP MANAGEMENT SYSTEM
// script.js Part 2
// ======================================

// Next Page

function nextPage(page){

    window.location.href = page;

}

// Previous Page

function previousPage(page){

    window.location.href = page;

}

// Save + Next

function saveAndNext(formId,nextPageName){

    if(validateForm(formId)){

        saveForm(formId);

        showMessage("✔ Data Saved Successfully...");

        setTimeout(function(){

            window.location.href = nextPageName;

        },1000);

    }

}

// Loading Animation

window.addEventListener("load",function(){

    document.body.style.opacity="1";

});

// Button Click Animation

document.addEventListener("DOMContentLoaded",function(){

    let buttons=document.querySelectorAll(".btn");

    buttons.forEach(function(btn){

        btn.addEventListener("click",function(){

            btn.style.transform="scale(0.95)";

            setTimeout(function(){

                btn.style.transform="scale(1)";

            },150);

        });

    });

});

// Dashboard Counter Animation

function animateCounter(id,target){

    let element=document.getElementById(id);

    if(!element) return;

    let count=0;

    let speed=Math.ceil(target/50);

    let timer=setInterval(function(){

        count+=speed;

        if(count>=target){

            count=target;

            clearInterval(timer);

        }

        element.innerHTML=count;

    },20);

}

// Current Date

function currentDate(id){

    let input=document.getElementById(id);

    if(input){

        let today=new Date().toISOString().split("T")[0];

        input.value=today;

    }

}
// ======================================
// HEALTH CAMP MANAGEMENT SYSTEM
// script.js Part 3
// ======================================

// Clear Form

function clearForm(formId){

    let form=document.getElementById(formId);

    if(form){

        form.reset();

        localStorage.removeItem(formId);

    }

}

// Auto Load All Forms

window.addEventListener("DOMContentLoaded",function(){

    let forms=document.querySelectorAll("form");

    forms.forEach(function(form){

        loadForm(form.id);

    });

});

// Search Table

function searchTable(inputId,tableId){

    let input=document.getElementById(inputId);

    let table=document.getElementById(tableId);

    if(!input || !table) return;

    let filter=input.value.toUpperCase();

    let rows=table.getElementsByTagName("tr");

    for(let i=1;i<rows.length;i++){

        let text=rows[i].innerText.toUpperCase();

        rows[i].style.display=text.indexOf(filter)>-1 ? "" : "none";

    }

}

// Scroll To Top

function scrollTopPage(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// Dashboard Counts

function updateDashboard(){

    let camps=localStorage.getItem("campForm") ? 1 : 0;

    let patients=localStorage.getItem("registrationForm") ? 1 : 0;

    let reports=localStorage.getItem("followupForm") ? 1 : 0;

    animateCounter("campCount",camps);

    animateCounter("patientCount",patients);

    animateCounter("reportCount",reports);

}

// Auto Dashboard

window.addEventListener("load",function(){

    updateDashboard();

});

// Keyboard Shortcut (Ctrl + S)

document.addEventListener("keydown",function(e){

    if(e.ctrlKey && e.key==="s"){

        e.preventDefault();

        alert("✔ Data Saved");

    }

});

// Welcome Message

window.addEventListener("load",function(){

    console.log("Health Camp Management System Loaded Successfully");

});