
let total = document.getElementById('total');


const mainContainer = document.querySelector('main');
const allCardSection = document.getElementById('allCards');


function calculateCount() {
    total.innerText = allCardSection.children.length;
  
    
}

calculateCount();

mainContainer.addEventListener('click',function(event){
    if(event.target.classList.contains('interview-btn')){
        const parenNode = event.target.parentNode.parentNode;
        console.log(parenNode)

    }
})

