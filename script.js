const accordionContent = document.querySelectorAll(".accordion-content")
const accordionContainer = document.querySelector(".accordion-container")

accordionContainer.addEventListener("click",(event)=>{
  const clickButton = event.target.closest(".accordion-btn")
  
  if(!clickButton){
    return;
  }

  const currentContent = clickButton.nextElementSibling;
  const isActive = currentContent.classList.contains("show");
    if(!isActive){    
    accordionContent.forEach((content)=>{     
    content.classList.remove("show")     
  })
    }
    currentContent.classList.toggle("show")
    console.log(clickButton.dataset.id)
})

// git-learning-test
