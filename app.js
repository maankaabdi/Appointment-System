const header = document.querySelector("header");
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    header.classList.add("token");
    nav.classList.add("token");
  } else {
    header.classList.remove("token");
    nav.classList.remove("token");
  }
});

// ===== Doctors Slider =====
const doctorsContainer = document.querySelector(".doctor-slide");
const slides = document.querySelectorAll(".slide");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");

let currentIndex = 0;

// update slider
const updateSlider = (index) => {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");

  doctorsContainer.style.transform = `translateX(-${index * 100}%)`;
};

// left arrow
btnLeft.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlider(currentIndex);
});

// right arrow
btnRight.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider(currentIndex);
});
// appointment
const doctors = [
  "Dr Ayaan - Dhakhtarka Haweenka",
  "Dr Maxamed - Qaliinka Guud",
  "Dr Cabdi - Lafaha",
  "Dr Hodan - Carruurta",
  "Dr Sahra - Maqaarka",
  "Dr Cali - Cunaha iyo Sanka",
  "Dr Yuusuf - Kilyaha",
  "Dr Qamar - Wadnaha",
  "Dr Anfac - Dhimirka",
  "Dr Maxamad - Sambabada"
];

const doctorSelect = document.getElementById("doctor");
doctors.forEach(d => {
  const opt = document.createElement("option");
  opt.textContent = d;
  opt.value = d;
  doctorSelect.appendChild(opt);
});

const form = document.getElementById("form");
const list = document.getElementById("list");
const msg = document.getElementById("message");
const clearAll = document.getElementById("clearAll");


let users = JSON.parse(localStorage.getItem("users")) || [];
let queue = users.length ? users[users.length - 1].number + 1 : 1;

displayUsers();

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const phone = document.getElementById("phone").value;
  const doctor = doctorSelect.value;
  const date = document.getElementById("date").value;

  if (!name || !age || !phone || !doctor || !date) {
    msg.textContent = "Fadlan buuxi dhammaan xogta";
    return;
  }

  users.push({ number: queue++, name, age, phone, doctor, date ,});
  save();
  displayUsers();
  form.reset();
});

function displayUsers() {
  list.innerHTML = "";
  users.forEach((u, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${u.number} - ${u.name} (${u.doctor}) 
    <button onclick="deleteUser(${i})">Delete</button>`;
    list.appendChild(li);
  });
}

function deleteUser(i) {
  users.splice(i, 1);
  save();
  displayUsers();
}

clearAll.onclick = () => {
  users = [];
  queue = 1;
  save();
  displayUsers()
};

function save() {
  localStorage.setItem("users", JSON.stringify(users));
}

// nnnnnnnnnnnnnnn
const printBtn = document.getElementById("printBtn");

printBtn.onclick = () => {
  if(users.length === 0){
    alert("Ma jiro appointment la daabici karo");
    return;
  }

  let content = `
    <h2>Maali Hospital</h2>
    <p><strong>Appointment Ticket</strong></p>
    <hr>
  `;

  users.forEach(u => {
    content += `
      <div>
        <strong>#${u.number}</strong><br>
        Magac: ${u.name}<br>
        Da’: ${u.age}<br>
        Phone: ${u.phone}<br>
        Dhakhtar: ${u.doctor}<br>
        Qayb: ${u.department}<br>
        Taariikh: ${u.date}
      </div>
      <button class="del" onclick="deleteUser(${i})">Delete</button>
    `;
  });

  const win = window.open("", "", "width=600,height=600");
  win.document.write(content);
  win.print();
};

const navBtn=document.getElementById("navBtn");
const navUl=nav.querySelector("ul");
const closeNav= navUl.querySelector("button");

// handle close nav button click
closeNav.addEventListener("click",e => {
  navUl.classList.remove("token");
})


