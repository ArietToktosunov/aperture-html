const navTag = document.querySelector(".header-nav")
const btnTag = document.querySelector(".header-nav-burgermenu")

btnTag.addEventListener('click', (e) => {
    e.stopPropagation();
    console.log('airet');
    navTag.classList.toggle("active");
})
document.addEventListener('click', (e)=>{
    if(!navTag.contains(e.target)){
        console.log('tolot');
        
        navTag.classList.remove("active");
    }
})
