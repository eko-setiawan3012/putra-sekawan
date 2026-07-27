/* ================= NAVBAR ================= */

const navbar = document.getElementsByTagName('nav')[0];

window.addEventListener('scroll', function () {

    if (window.scrollY > 1) {

        navbar.classList.toggle("nav-color", window.scrollY > 50);

    } else {

        navbar.classList.replace(
            'nav-color',
            'bg-transparent'
        );

    }

});

/* ================= LAYANAN ================= */

layananCards.forEach((card) => {

    card.addEventListener('click', () => {

        card.classList.toggle('active');

    });

});

/* INITIAL */

layananCards.forEach((card) => {

    card.style.opacity = '0';

    card.style.transform =
    'translateY(60px)';

    card.style.transition =
    '.8s ease';

});



/* ================= FULLSCREEN ================= */

if(fullscreen && closeFullscreen){

    closeFullscreen.addEventListener("click",()=>{

        fullscreen.classList.remove("active");

    });

}


/* ================= GALLERY ================= */

document.querySelectorAll('.gallery-item').forEach((item) => {

    
    const video =
    item.querySelector('video');

    let current = 0;

    /* ================= SHOW SLIDE ================= */

    function showSlide(index){

        images.forEach((img) => {

            img.classList.remove('active');

        });

        images[index].classList.add('active');

    }

    /* ================= NEXT ================= */

    if(nextBtn){

        nextBtn.addEventListener('click', (e) => {

            e.stopPropagation();

            current++;

            if(current >= images.length){

                current = 0;

            }

            showSlide(current);

        });

    }

    /* ================= PREV ================= */

    if(prevBtn){

        prevBtn.addEventListener('click', (e) => {

            e.stopPropagation();

            current--;

            if(current < 0){

                current = images.length - 1;

            }

            showSlide(current);

        });

    }

    /* ================= FULLSCREEN IMAGE ================= */

    images.forEach((img) => {

        img.addEventListener('click', (e) => {

            e.stopPropagation();

            fullscreen.classList.add('active');

            fullscreenImg.src = img.src;

        });

    });

    /* ================= VIDEO ================= */

    if(video){

        video.addEventListener('click', (e) => {

            e.stopPropagation();

            if(video.paused){

                video.play();

            }else{

                video.pause();

            }

        });

    }

});


/* ================= CLOSE FULLSCREEN ================= */

closeFullscreen.addEventListener('click', () => {

    fullscreen.classList.remove('active');

});


/* ================= CLOSE BG ================= */

fullscreen.addEventListener('click', (e) => {

    if(e.target === fullscreen){

        fullscreen.classList.remove('active');

    }

});

/* =========================
   GANTI GAMBAR REKOMENDASI
========================= */

function gantiGambar(idGambar, element){

    document.getElementById(idGambar).src = element.src;

}