document.addEventListener("DOMContentLoaded", ()=>{
    const track = document.getElementById("track");
    const cards = document.querySelectorAll(".menu-card");
    const navArea = document.getElementById("internal-nav");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let currentIndex = 0;
    let itemsVisible = 4;

    function updateItemsVisible(){
        if(window.innerWidth <= 480){
            itemsVisible = 1;
        } else if(window.innerWidth <= 768){
            itemsVisible = 2;
        }else if(window.innerWidth <= 1200){
            itemsVisible = 3;
        }else{
            itemsVisible = 4
        }
    }
    updateItemsVisible();
    const maxIndex = Math.max(0, cards.length - itemsVisible);
    const dotWrap = document.createElement("div");
    dotWrap.className = "dot-container";
    for(let i = 0; i <= maxIndex; i++){
        const dot = document.createElement("span");
        dot.className = "dot";
        if(i === 0){
            dot.classList.add("active")
        }
        dot.addEventListener("click", () =>{
            moveToIndex(i)
        })
        dotWrap.appendChild(dot);
    }
    navArea.appendChild(dotWrap)

    function moveToIndex(index){
        currentIndex = Math.max(0, Math.min(index,maxIndex));
        const cardWidth = cards[0].offsetWidth;
        const gap = 30;
        const offSet = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${offSet}px)`;
        document.querySelectorAll(".dot").forEach((d,i)=>{
            d.classList.toggle("active", i === currentIndex);
        })
    }

    nextBtn.addEventListener("click",() => {
        currentIndex = (currentIndex >= maxIndex) ? 0 : currentIndex + 1;
        moveToIndex(currentIndex);
    })

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex <= 0) ? maxIndex : currentIndex - 1;
        moveToIndex(currentIndex);
    })

    window.addEventListener('resize', () => {
        updateItemsVisible();
        moveToIndex(currentIndex);
    });
})