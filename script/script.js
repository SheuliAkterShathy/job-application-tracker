let interviewList = [];
let rejectedList = [];

let total = document.getElementById("total");
let interviewCount = document.getElementById("interviewCount");
let rejectedCount = document.getElementById("rejectedCount");

const mainContainer = document.querySelector("main");
const allCardSection = document.getElementById("allCards");
const filterSection = document.getElementById('filtered-section');

function calculateCount() {
  total.innerText = allCardSection.children.length;
  interviewCount.innerText = interviewList.length;
  rejectedCount.innerText = rejectedList.length;
}

calculateCount();

function toggleStyle(id){
    renterInterview()
//  console.log('jjh',id)
}

mainContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("interview-btn")) {
    const parenNode = event.target.parentNode.parentNode;

    const companyName = parenNode.querySelector(".company-name").innerText;
    const developerName = parenNode.querySelector(".developer").innerText;
    const status = parenNode.querySelector(".status").innerText;
    const notes = parenNode.querySelector(".notes").innerText;

    parenNode.querySelector(".status").innerText = "INTERVIEW";

    const cardInfo = {
      companyName,
      developerName,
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
    calculateCount();
  } else if (event.target.classList.contains("rejected-btn")) {
    const parenNode = event.target.parentNode.parentNode;

    const companyName = parenNode.querySelector(".company-name").innerText;
    const developerName = parenNode.querySelector(".developer").innerText;
    const status = parenNode.querySelector(".status").innerText;
    const notes = parenNode.querySelector(".notes").innerText;

    parenNode.querySelector(".status").innerText = "REJECTED";

    const cardInfo = {
      companyName,
      developerName,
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
    calculateCount();
  }
});

function renterInterview(){
    for (let interview of interviewList){
        console.log(interview)
    }
}
