const wrapper = document.getElementById('wrapper');
const audio = document.querySelector('.audio');
const label = document.querySelector('.click');
function changeText() {
    label.innerText = 'Scroll to bottom ⬇';
    label.removeEventListener('click', changeText);
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 300) {
            audio.play();
            wrapper.style.display = 'flex';
            // label.removeEventListener('click', changeText)
        } else {
            wrapper.style.display = 'none';
            audio.pause();
        }
    })
}
label.addEventListener('click', changeText);