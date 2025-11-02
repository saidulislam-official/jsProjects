const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countable = document.getElementById("countable");

let count = 0;

increaseBtn.onclick = () => {
        count++;
        countable.textContent = count; 
 };
decreaseBtn.onclick = () =>{
    count--;
    countable.textContent = count;
};
resetBtn.onclick = () =>{
    count = 0;
    countable.textContent = count;
}
