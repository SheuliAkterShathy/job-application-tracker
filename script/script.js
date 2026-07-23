let interviewList = [];
let rejectedList = [];
let allJobs = [];
let currentStatus = "all";

let total = document.getElementById("total");
let interviewCount = document.getElementById("interviewCount");
let rejectedCount = document.getElementById("rejectedCount");
let totalJobsCount = document.getElementById("total-jobs-count");

const allFilterBtn = document.getElementById("all-filter-btn");
const interviewFilterBtn = document.getElementById("interview-filter-btn");
const rejectedFilterBtn = document.getElementById("rejected-filter-btn");

const mainContainer = document.querySelector("main");
const allCardSection = document.getElementById("allCards");
const filterSection = document.getElementById("filtered-section");
const cards = document.querySelectorAll("#allCards>div");

function calculateCount() {
  total.innerText = allCardSection.children.length;
  interviewCount.innerText = interviewList.length;
  rejectedCount.innerText = rejectedList.length;
  totalJobsCount.innerText = allCardSection.children.length;

  if (currentStatus == "all-filter-btn") {
    totalJobsCount.innerText = allCardSection.children.length;
  } else if (currentStatus == "interview-filter-btn") {
    totalJobsCount.innerText =
      interviewList.length + " of " + allCardSection.children.length;
  } else if (currentStatus == "rejected-filter-btn") {
    totalJobsCount.innerText =
      rejectedList.length + " of " + allCardSection.children.length;
  }
}

calculateCount();

function toggleStyle(id) {
  allFilterBtn.classList.add("bg-white");
  interviewFilterBtn.classList.add("bg-white");
  rejectedFilterBtn.classList.add("bg-white");

  allFilterBtn.classList.remove("bg-[#3B82F6]");
  interviewFilterBtn.classList.remove("bg-[#3B82F6]");
  rejectedFilterBtn.classList.remove("bg-[#3B82F6]");

  const selected = document.getElementById(id);

  currentStatus = id;

  selected.classList.remove("bg-white");
  selected.classList.add("bg-[#3B82F6]");

  if (id == "all-filter-btn") {
    allCardSection.classList.remove("hidden");
    filterSection.classList.add("hidden");
    renderAll();
  } else if (id == "interview-filter-btn") {
    allCardSection.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renterInterview();
  } else if (id == "rejected-filter-btn") {
    allCardSection.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renterRejection();
  }
  calculateCount();
}

cards.forEach((card) => {
  allJobs.push({
    companyName: card.querySelector(".company-name").innerText,
    developer: card.querySelector(".developer").innerText,
    status: card.querySelector(".status").innerText,
    notes: card.querySelector(".notes").innerText,
  });
});

mainContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("interview-btn")) {
    const parenNode = event.target.parentNode.parentNode;

    const companyName = parenNode.querySelector(".company-name").innerText;
    const developer = parenNode.querySelector(".developer").innerText;
    const status = parenNode.querySelector(".status").innerText;
    const notes = parenNode.querySelector(".notes").innerText;

    parenNode.querySelector(".status").innerText = "INTERVIEW";

    const cardInfo = {
      companyName,
      developer,
      status: "INTERVIEW",
      notes,
    };

    const companyExist = interviewList.find(
      (item) => item.companyName == cardInfo.companyName,
    );

    if (!companyExist) {
      interviewList.push(cardInfo);
    }
    rejectedList = rejectedList.filter(
      (item) => item.companyName != cardInfo.companyName,
    );

    if (currentStatus == "rejected-filter-btn") {
      renterRejection();
    }

    calculateCount();
  } else if (event.target.classList.contains("rejected-btn")) {
    const parenNode = event.target.parentNode.parentNode;

    const companyName = parenNode.querySelector(".company-name").innerText;
    const developer = parenNode.querySelector(".developer").innerText;
    const status = parenNode.querySelector(".status").innerText;
    const notes = parenNode.querySelector(".notes").innerText;

    parenNode.querySelector(".status").innerText = "REJECTED";

    const cardInfo = {
      companyName,
      developer,
      status: "REJECTED",
      notes,
    };

    const companyExist = rejectedList.find(
      (item) => item.companyName == cardInfo.companyName,
    );

    if (!companyExist) {
      rejectedList.push(cardInfo);
    }
    interviewList = interviewList.filter(
      (item) => item.companyName != cardInfo.companyName,
    );

    if (currentStatus == "interview-filter-btn") {
      renterInterview();
    }

    calculateCount();
  }

  // delete-job
  else if (event.target.classList.contains("delete-button")) {
    const parenNode = event.target.parentNode.parentNode;

    const companyName = parenNode.querySelector(".company-name").innerText;

    const cardInfo = {
      companyName,
    };

    allJobs = allJobs.filter(
      (item) => item.companyName != cardInfo.companyName,
    );

   if(currentStatus == "all-filter-btn"){
    renderAll
   }

    if (currentStatus == "interview-filter-btn") {
       interviewList = interviewList.filter(
      (item) => item.companyName != cardInfo.companyName
    );
      renterInterview();
    }

   

    if (currentStatus == "rejected-filter-btn") {
       rejectedList = rejectedList.filter(
      (item) => item.companyName != cardInfo.companyName
    );
      renterRejection();
    }

    renderAll();

    calculateCount();
  }
});

function noJobsAvailable() {
  filterSection.innerHTML = `
  <div class="w-[85%] mx-auto bg-white p-14 rounded-lg space-y-5 text-center">
          <i class="fa-regular fa-file fa-4x text-[#002C5C]"></i>
          <h3>No jobs available</h3>
          <p>Check back soon for new job opportunities</p>
      </div>
 `;
}
function renderAll() {
  allCardSection.innerHTML = "";
  // if (interviewList.length == 0) {
  //   noJobsAvailable();
  // }

  for (let job of allJobs) {
    console.log(job.companyName);
    let div = document.createElement("div");
    div.className =
      "bg-white p-6 rounded-lg md:flex justify-between items-start shadow";
    div.innerHTML = `
       <div class="space-y-5">
            <div>
              <h2 class="company-name font-bold text-[#002C5C] text-[18px]">
                ${job.companyName}
              </h2>
              <p class="developer"> ${job.developer}</p>
            </div>
            <p>
              <span>Los Angeles, CA</span> • <span>Part-time</span> •
              <span>$80,000 - $120,000</span>
            </p>
            <span
              class="status border px-3 py-2 font-semibold rounded-md bg-[#F8FAFC] text-[#002C5C]"
            >
              ${job.status}
            </span>
            <p class="notes mt-5">
              ${job.notes}
            </p>
            <button
              class="interview-btn border border-green-500 text-green-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              INTERVIEW
            </button>
            <button
              class="rejected-btn border border-red-500 text-red-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              REJECTED
            </button>
          </div>
          <button
            class="w-10 h-10 flex items-center justify-center border border-black/20 rounded-full cursor-pointer hover:bg-red-400 hover:text-white transition"
          >
            <i class="delete-button fa-solid fa-trash-can"></i>
          </button>
      
      
      `;
    allCardSection.appendChild(div);
  }
}
function renterInterview() {
  filterSection.innerHTML = "";
  if (interviewList.length == 0) {
    noJobsAvailable();
  }

  for (let interview of interviewList) {
    let div = document.createElement("div");
    div.className =
      "bg-white p-6 rounded-lg md:flex justify-between items-start shadow";
    div.innerHTML = `
       <div class="space-y-5">
            <div>
              <h2 class="company-name font-bold text-[#002C5C] text-[18px]">
                ${interview.companyName}
              </h2>
              <p class="developer"> ${interview.developer}</p>
            </div>
            <p>
              <span>Los Angeles, CA</span> • <span>Part-time</span> •
              <span>$80,000 - $120,000</span>
            </p>
            <span
              class="status border px-3 py-2 font-semibold rounded-md bg-[#F8FAFC] text-[#002C5C]"
            >
              ${interview.status}
            </span>
            <p class="notes mt-5">
              ${interview.notes}
            </p>
            <button
              class="interview-btn border border-green-500 text-green-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              INTERVIEW
            </button>
            <button
              class="rejected-btn border border-red-500 text-red-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              REJECTED
            </button>
          </div>
          <button
            class="w-10 h-10 flex items-center justify-center border border-black/20 rounded-full cursor-pointer hover:bg-red-400 hover:text-white transition"
          >
            <i class="delete-button fa-solid fa-trash-can"></i>
          </button>
      
      
      `;
    filterSection.appendChild(div);
  }
}
function renterRejection() {
  filterSection.innerHTML = "";

  if (rejectedList.length == 0) {
    noJobsAvailable();
  }

  for (let reject of rejectedList) {
    let div = document.createElement("div");
    div.className =
      "bg-white p-6 rounded-lg md:flex justify-between items-start shadow";
    div.innerHTML = `
       <div class="space-y-5">
            <div>
              <h2 class="company-name font-bold text-[#002C5C] text-[18px]">
                ${reject.companyName}
              </h2>
              <p class="developer"> ${reject.developer}</p>
            </div>
            <p>
              <span>Los Angeles, CA</span> • <span>Part-time</span> •
              <span>$80,000 - $120,000</span>
            </p>
            <span
              class="status border px-3 py-2 font-semibold rounded-md bg-[#F8FAFC] text-[#002C5C]"
            >
              ${reject.status}
            </span>
            <p class="notes mt-5">
              ${reject.notes}
            </p>
            <button
              class="interview-btn border border-green-500 text-green-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              INTERVIEW
            </button>
            <button
              class="rejected-btn border border-red-500 text-red-500 px-3 py-2 font-semibold rounded-md cursor-pointer"
            >
              REJECTED
            </button>
          </div>
          <button
            class="w-10 h-10 flex items-center justify-center border border-black/20 rounded-full cursor-pointer hover:bg-red-400 hover:text-white transition"
          >
            <i class="delete-button fa-solid fa-trash-can"></i>
          </button>
      
      
      `;
    filterSection.appendChild(div);
  }
}

// delete-item
