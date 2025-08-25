const link1 = document.querySelector('.link1');
const link2 = document.querySelector('.link2');
const link3 = document.querySelector('.link3');
const link4 = document.querySelector('.link4');
const modal1 = document.querySelector('.modal1');
const modal2 = document.querySelector('.modal2');
const modal3 = document.querySelector('.modal3');
const modal4 = document.querySelector('.modal4');
const hidden = document.querySelector('.hidden');

link1.addEventListener("click", function(){
    modal1.classList.remove('hidden');
    modal2.classList.add('hidden');
    modal3.classList.add('hidden');
    modal4.classList.add('hidden');
});
link2.addEventListener("click", function(){
    modal2.classList.remove('hidden');
    modal1.classList.add('hidden');
    modal3.classList.add('hidden');
    modal4.classList.add('hidden');
});
link3.addEventListener("click", function(){
    modal3.classList.remove('hidden');
    modal2.classList.add('hidden');
    modal1.classList.add('hidden');
    modal4.classList.add('hidden');
});
link4.addEventListener("click", function(){
    modal4.classList.remove('hidden');
    modal2.classList.add('hidden');
    modal3.classList.add('hidden');
    modal1.classList.add('hidden');
});