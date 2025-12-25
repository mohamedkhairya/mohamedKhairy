


var btn = document.querySelector(".button");
var layer = document.querySelector(".overlay");
var xmark = document.querySelector(".fa-xmark");
var Actions = document.querySelector(".Actionss");
var submit = document.getElementById("submit");

var avatar = document.getElementById("avatarInput");
var Name = document.getElementById("contactName");
var Phone = document.getElementById("contactPhone");
var Email = document.getElementById("contactEmail");
var Address = document.getElementById("contactAddress");
var Group = document.getElementById("contactGroup");
var Notes = document.getElementById("contactNotes");
var Favorite = document.getElementById("contactFavorite");
var Emergency = document.getElementById("contactEmergency");
var updataBtn = document.getElementById("updataBtn");
var searchInput = document.getElementById("searchInput");



btn.addEventListener("click", function () {
    layer.classList.toggle("d-none");
});

layer.addEventListener("click", function (e) {
    if (e.target === layer) {
        layer.classList.add("d-none");
    }
});

xmark.addEventListener("click", function () {
    layer.classList.add("d-none");
});

Actions.addEventListener("click", function () {
    layer.classList.add("d-none");
});


// **********************************************************************
// create project array
let project;

if(localStorage.project != null) {
    project = JSON.parse(localStorage.project);
} else {
    project = [];
}
let currentIndex = null;

submit.onclick = function (e) {
    e.preventDefault();
    
    let newName = Name.value.trim();
    let newPhone = Phone.value.trim();
    let newEmail = Email.value.trim();
    
    let errorMsg = document.getElementById("errorMsg");
    errorMsg.style.display = "none";

    if (!newName || !newPhone || !newEmail) {
        errorMsg.style.display = "block";
        errorMsg.textContent = "Please obtain all the underlying reasons";
        return;
    }

    if (project.some((contact, index) => contact.name.toLowerCase() === newName.toLowerCase() && index != currentIndex)) {
        errorMsg.style.display = "block";
        errorMsg.textContent = "The name already exists!";
        return;
    }

    if (project.some((contact, index) => contact.phone === newPhone && index != currentIndex)) {
        errorMsg.style.display = "block";
        errorMsg.textContent = "The phone number already exists!";
        return;
    }

    if (project.some((contact, index) => contact.email.toLowerCase() === newEmail.toLowerCase() && index != currentIndex)) {
        errorMsg.style.display = "block";
        errorMsg.textContent = "The email address already exists!";
        return;
    }

    let pronew = {
        avatar: avatar.files[0]? `<img src="${URL.createObjectURL(avatar.files[0])}" alt="Avatar" class="img-fluid rounded-circle">` : project[currentIndex]?.avatar || "",
        name: newName,
        phone: newPhone,
        email: newEmail,
        address: Address.value,
        group: Group.value,
        notes: Notes.value,
        favorite: Favorite.checked,
        emergency: Emergency.checked
    }

    if (currentIndex != null) {
        project[currentIndex] = pronew;
        currentIndex = null;
    } else {
        project.push(pronew);
    }

    localStorage.setItem('project', JSON.stringify(project));
    read();
    readings();
    readin();
    updateTotalContacts();
    updateTotal();
    updateTotals();
    clearInputs();
}
// **********************************************************************





// ************************clearInputs**************************************************
function clearInputs() {
    avatar.value = "";
    Name.value = "";
    Phone.value = "";
    Email.value = "";
    Address.value = "";
    Group.value = "";
    Notes.value = "";
    Favorite.checked = false;
    Emergency.checked = false;
}
// **************************************************************************

// ************************read************************************************
function read() {
    let box = document.querySelector(".onebox");
    let reading = '';

    for (let i = 0; i < project.length; i++) {
        reading += `
 <div class="oneboxs overflow-hidden ">
              <div class="kmkm p-3"> 
            <div class="oneboxs1  d-flex align-items-center gap-2">
               <h3>${project[i].name.charAt(0).toUpperCase()}</h3>
              <div>
                <h4 class="m-0 text-white">${project[i].name}</h4>
              <p class="m-0"><i class="fa-solid fa-phone "></i> ${project[i].phone}</p>
               </div>
                </div>

                <div class="emaile d-flex align-items-center gap-2 mt-1">
                 <i class="fa-solid fa-envelope"></i>
                 <p class="text-muted">${project[i].email}</p>
                </div>

                <div class="Cairo d-flex align-items-center gap-2 mt-1">
                 <i class="fa-solid fa-location-dot"></i>
                 <p class="text-muted">${project[i].address}</p>
                </div>
                
                <div class="Emergency d-flex align-items-center gap-2 mt-1">
                 <p class="family">family</p>
                 <p class=""><i class="fa-solid fa-heart-pulse text-rose-500 mr-1"></i>Emergency</p>
                </div>
                  </div>
                <div class="for d-flex align-items-center justify-content-between  ">

                  <div class="for-5 d-flex align-items-center gap-3">
                   <i class="fa-solid fa-envelope envelopeBtn" data-envelope="${i}"></i>
                <i class="fa-solid fa-phone phoneBtn" data-phone="${i}"></i>
                   
                  </div>
                  <div class="for-3 d-flex align-items-center gap-3">
                  <i class="fa-solid fa-star text-amber-400 mr-1 starBtn" star-text="${i}"></i>
                  <i class="fa-solid fa-heart-pulse text-rose-500 mr-1 heartBtn" heart-pulse="${i}"></i>
                  <i class="fa-solid fa-pen updataBtn" data-all="${i}"></i>

                    <i class="fa-solid fa-trash deleteBtn" data-index="${i}"></i>
                  </div>

                </div>

          </div> 


          
     
        `;
    }

    box.innerHTML = reading;
// deleteBtn
    document.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        deleteBtn(this.dataset.index);
    });
});

// updataBtn
 document.querySelectorAll(".updataBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        updateBtn(this.dataset.all);
    });
});


// heartBtn
 document.querySelectorAll(".heartBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        heartBtn(this.dataset.pulse);
    });
});

// starBtn
 document.querySelectorAll(".starBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        starBtn(this.dataset.text);
    });
});


// email
document.querySelectorAll(".envelopeBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        envelopeBtn(this.dataset.envelope);
    });
});

}
// *******
read(); //
// *******
// ************************************************************************





// ******************************email**********************************
function envelopeBtn(i) {
    const email = project[i].email;
    const subject = encodeURIComponent("تواصل");
    const body = encodeURIComponent("مرحبا، هذه رسالة تجريبية");

    // فتح Gmail في نفس الصفحة
window.open("https://www.google.com", "_blank");
}
// ****************************************************************




// ****************************total and Favorites and Emergency***********
function updateTotalContacts() {
    document.querySelector(".three h2").textContent = project.length;
}
updateTotalContacts();


function updateTotal() {
    document.querySelector(".thre h2").textContent = project.length;
}
updateTotal();


function updateTotals() {
    document.querySelector(".thres h2").textContent = project.length;
}
updateTotals();

// **********************************************************************



// box2*******************************************************************************************//
function readings (){                                                                             //  
      let box = document.querySelector(".bmw-2");
    let reading = '';
    

    for (let i = 0; i < project.length; i++) {
        reading += `
            <div class="icon-1 d-flex justify-content-between align-items-center w-100 mb-3">
                <div class=" lift-1 d-flex align-items-center gap-2">
                 <h3>${project[i].name.charAt(0).toUpperCase()}</h3>

                    <div>
                        <h4 class="m-0 text-white">${project[i].name}</h4>
                        <p class="m-0 text-white">${project[i].phone}</p>
                    </div>
                </div>
                <i class="fa-solid fa-phone"></i>
            </div>
        `;
    }

    box.innerHTML = reading;
}                                                                                                 //
readings ()                                                                                       //
                                                                                                  //
// ************************************************************************************************
// ************************************************************************************************
function readin (){                                                                               //
      let box = document.querySelector(".bmw-2-1");
    let reading = '';
    

    for (let i = 0; i < project.length; i++) {
        reading += `
            <div class="icon-1 d-flex justify-content-between align-items-center w-100 mb-3">
                <div class=" lift-1 d-flex align-items-center gap-2">
                                   <h3>${project[i].name.charAt(0).toUpperCase()}</h3>

                    <div>
                        <h4 class="m-0 text-white">${project[i].name}</h4>
                        <p class="m-0 text-white">${project[i].phone}</p>
                    </div>
                </div>
                <i class="fa-solid fa-phone"></i>
            </div>
        `;
    }

    box.innerHTML = reading;
}                                                                                                 //
readin ()                                                                                         //
// ************************************************************************************************



// deleteBtn********************************
function deleteBtn(i) {
    project.splice(i, 1);
    localStorage.setItem('project', JSON.stringify(project));
    read();
    readings ()
    readin ()
    updateTotalContacts(); 
    updateTotal();
    updateTotals();



}
// *****************************************

// نجمه و قلب 
function heartBtn(i) {
    project.splice(i, 1);
    localStorage.setItem('project', JSON.stringify(project));
    readin ();
 
updateTotals();
   
}
function starBtn(i) {
    project.splice(i, 1);
    localStorage.setItem('project', JSON.stringify(project));
   
   readings ()
     updateTotal();

   
}



// updateBtn********************************
function updateBtn(i) {
    currentIndex = i;  // نخزن رقم العنصر اللي هيتعدل

    Name.value = project[i].name;
    Phone.value = project[i].phone;
    Email.value = project[i].email;
    Address.value = project[i].address;
    Group.value = project[i].group;
    Notes.value = project[i].notes;
    Favorite.checked = project[i].favorite;
    Emergency.checked = project[i].emergency;

    layer.classList.remove("d-none"); // افتح الفورم
}

// ********************************************

// Search***********************************
function search() {
    let searchTerm = searchInput.value.toLowerCase();
    let box = document.querySelector(".onebox");
    let reading = '';


    for (let i = 0; i < project.length; i++) {
        if (
            project[i].name &&
            project[i].name.toLowerCase().startsWith(searchTerm)
        ) {
            reading += `
         <div class="oneboxs overflow-hidden ">
              <div class="p-3"> 
            <div class="oneboxs1  d-flex align-items-center gap-2">
                <h3>M</h3>
              <div>
                <h4 class="m-0 text-white">${project[i].name}</h4>
              <p class="m-0"><i class="fa-solid fa-phone "></i> ${project[i].phone}</p>
               </div>
                </div>

                <div class="emaile d-flex align-items-center gap-2 mt-1">
                 <i class="fa-solid fa-envelope"></i>
                 <p class="text-muted">${project[i].email}</p>
                </div>

                <div class="Cairo d-flex align-items-center gap-2 mt-1">
                 <i class="fa-solid fa-location-dot"></i>
                 <p class="text-muted">${project[i].address}</p>
                </div>
                
                <div class="Emergency d-flex align-items-center gap-2 mt-1">
                 <p class="family">family</p>
                 <p class=""><i class="fa-solid fa-heart-pulse text-rose-500 mr-1"></i>Emergency</p>
                </div>
                  </div>
                <div class="for d-flex align-items-center justify-content-between  ">

                  <div class="for-5 d-flex align-items-center gap-3">
                  <i class="fa-solid fa-envelope envelopeBtn" envelopeBtn-envelope="${i}"></i>

                  <i class="fa-solid fa-phone"></i>
                  </div>
                  <div class="for-3 d-flex align-items-center gap-3">
                  <i class="fa-solid fa-star text-amber-400 mr-1 starBtn" star-text="${i}"></i>
                  <i class="fa-solid fa-heart-pulse text-rose-500 mr-1 heartBtn" heart-pulse="${i}"></i>
                  <i class="fa-solid fa-pen updataBtn" data-all="${i}"></i>

                    <i class="fa-solid fa-trash deleteBtn" data-index="${i}"></i>
                  </div>

                </div>

          </div> 


            `;
        }
    }

    box.innerHTML = reading;
    
}
// ********************************************



