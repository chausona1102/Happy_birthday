const wrapper = document.getElementById('wrapper');
const audio = document.querySelector('.audio');
console.log(audio)
window.addEventListener('scroll', () => {
    if(window.scrollY >= 300) {
        audio.play();
        wrapper.style.display = 'flex';
    }else {
        wrapper.style.display = 'none';
        audio.pause();
    }

})