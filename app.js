let tip = 0;
let bill = 0 ;
let participantCount = 0 ; 
let totalTip = 0;
let totalPerPerson = 0 ; 
    
const selectionBtns =  document.querySelectorAll('.selector__btn');
const selectionCustom = document.querySelector('.selector__custom')
const billPrice = document.getElementById('amount')
const participants = document.getElementById('participant-count')
const tipValue = document.querySelector('.display__value'); 
const totalValue = document.querySelector('.display__total-value'); 
const reset = document.querySelector('.reset-btn'); 
const error = document.querySelector('.participant-count__error'); 

selectionBtns.forEach(button =>{
  button.addEventListener('click', ()=>{
       

    selectionBtns.forEach(b =>{b.classList.remove('active')});

   button.classList.add('active')

   tip = (button.value)/100; 
   

    calculateTip()
        
  })
})

selectionCustom.addEventListener('input', (e)=>{
    tip = (e.target.value)/100

    console.log(tip);
    
  }
)
  
billPrice.addEventListener('input', (e)=>{
  bill = e.target.value;
   calculateTip()

})

participants.addEventListener('input' , (e)=>{
  participantCount = e.target.value ; 

    if(participantCount == 0){
    error.classList.add('display')
   tipValue.innerHTML = "0.00";
    totalValue.innerHTML = "0.00" 
  }
  else{
    error.classList.remove('display')
  }

  calculateTip()
  
})

function calculateTip() {
  
  if (!bill || !tip || !participantCount || participantCount == 0) {
    tipValue.innerHTML = "0.00";
    totalValue.innerHTML = "0.00"
    return;
  }


  totalTip = (bill * tip)/participantCount

  totalPerPerson = (bill/participantCount) + totalTip ; 

 tipValue.innerHTML = Math.round(totalTip * 100)/100;

 totalValue.innerHTML =  Math.round(totalPerPerson * 100)/100; 
}

reset.addEventListener('click' , () =>{

  const inputs = document.querySelectorAll('.input-styling');
  selectionBtns.forEach(b =>{b.classList.remove('active')});

  bill = 0 ; 
  tip = 0 ; 
  participantCount = 0 ; 
  totalTip = 0; 
  totalPerPerson = 0; 

  inputs.forEach(input =>{

    if (input.id == 'custom') {
      input.value = 'custom'
    }else{

      input.value = 0
    }
  })

  console.log('click');

  calculateTip(); 
})
