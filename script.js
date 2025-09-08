let i = document.querySelector("textarea");
let span = document.querySelector("span");


i.addEventListener("input", function() {
    let left = 10 - i.value.length;
    span.textContent = left;
    
    
    

    if(left < 0){
        span.style.color = "red"
       
        
        
    }
    else{
        span.style.color = "white"
        
        
    }
})