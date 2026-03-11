const buttons=document.querySelectorAll(".menutypes");
const items=document.querySelectorAll(".menucards");

// show all items
items.forEach(items => items.style.display="block");

buttons.forEach(button=>{
button.addEventListener("click", ()=>{
    // active button chnage
    buttons.forEach(btn=> btn.classList.remove("active"));
    button.classList.add("active");
    const filter=button.getAttribute("data-filter");
    items.forEach(items=>{
        if(filter==="all")
        {
            items.style.display="block";
        }
        else{
            if(items.classList.contains(filter)){
                items.style.display="block";
            }
            else{
                items.style.display="none"; 
            }
        }
    })
})
})
