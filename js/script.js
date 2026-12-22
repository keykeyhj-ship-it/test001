document.addEventListener('scroll', function(){
    if(window.scrollY >=240){
        document.querySelector('nav').classList.add('fixed');
    }else{ 
        document.querySelector('nav').classList.remove('fixed');
    }
})

