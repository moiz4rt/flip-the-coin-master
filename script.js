const btn = document.getElementById('btn');
const coin = document.getElementById('coin');
const coin_side = document.getElementById('coin-side');

btn.addEventListener('click', () => funcHandler());

let funcHandler = headTails;

function headTails() {
    coin.classList.toggle('anim-normal');
    coin.classList.toggle('anim-quick');

    setTimeout(() => {
        coin.classList.toggle('anim-quick');
        let isHeads = Math.random() > 0.5;
        coin.classList.toggle(isHeads ? 'face-heads' : 'face-tails');
        coin_side.textContent = isHeads ? 'Heads' : 'Tails';
        funcHandler = () => location.reload();
    }, 2000);
}