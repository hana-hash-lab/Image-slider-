const nextEL = document.querySelector(".next");
const pervEL = document.querySelector(".perv");


const imgsEL = document.querySelectorAll("img")

const imagecontainerEL = document.querySelector(".image-container");

let currentimg = 1;

let timeout;

nextEL.addEventListener("click", () => {
    currentimg++;
    clearTimeout(timeout)
    updateimg();
});

pervEL.addEventListener("click", () => {
    currentimg--
    clearTimeout(timeout)
    updateimg();
});


updateimg()

function updateimg() {
    if(currentimg > imgsEL.length){
        currentimg = 1;
    }else if (currentimg < 1){
        currentimg = imgsEL.length;
    }
    imagecontainerEL.style.transform =
        `translateX(-${(currentimg - 1) * 500}px)`;
       timeout = setTimeout(()=>{
            currentimg++
            updateimg()
        }, 3000)
}