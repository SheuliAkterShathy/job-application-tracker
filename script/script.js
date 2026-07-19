
let total = document.getElementById('total');

const allCardSection = document.getElementById('allCards');


function calculateCount() {
    total.innerText = allCardSection.children.length;
  
    
}

calculateCount()