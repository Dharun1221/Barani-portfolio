function hamburg(){
    const navbar = document.querySelector('.dropdown');
    navbar.style.transform = 'translateY(0px)';
}

function cancel(){
    const navbar = document.querySelector('.dropdown');
    navbar.style.transform = 'translateY(-500px)';
}

const texts = [
    "Electronics & Communication Student",
    "Web Developer",
    "IoT Enthusiast"
];

let speed = 100;

const textElements = document.querySelector('.typewriter-text');

let textIndex = 0;
let characterIndex = 0;

function typeWriter(){
    if(!textElements) return; // defensive: stop if no target present
    if(characterIndex < texts[textIndex].length){
        textElements.innerHTML += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, speed);
    }
    else{
        setTimeout(eraseText, 1000);
    }
}

function eraseText(){
    if(textElements.innerHTML.length > 0){
        textElements.innerHTML = textElements.innerHTML.slice(0, -1);
        setTimeout(eraseText, 50);
    }
    else{
        textIndex = (textIndex + 1) % texts.length;
        characterIndex = 0;
        setTimeout(typeWriter, 500);
    }
}

function init(){
    typeWriter();
    // handle in-page navigation by activating sections (hash-based)
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
        a.addEventListener('click', function(e){
            const href = this.getAttribute('href');
            if(href && href.startsWith('#')){
                e.preventDefault();
                // update hash which triggers hashchange and shows that section
                if(window.location.hash !== href) window.location.hash = href;
                else handleHash();
                // close mobile menu if open
                const dropdown = document.querySelector('.dropdown');
                if(dropdown) dropdown.style.transform = 'translateY(-500px)';
            }
        });
    });
    // show correct section on load
    handleHash();
    window.addEventListener('hashchange', handleHash);
}

function handleHash(){
    const hash = window.location.hash || '#home';
    const sections = document.querySelectorAll('section');
    sections.forEach(s => {
        if('#'+s.id === hash) s.classList.add('active'); else s.classList.remove('active');
    });
    // update nav active state
    document.querySelectorAll('.nav-container .links a').forEach(a=>{
        a.classList.toggle('active', a.getAttribute('href') === hash);
    });
}

window.onload = init;