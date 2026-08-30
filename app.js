let timeline = gsap.timeline();
timeline.to('.red1',{
    top: "-100%",
    delay: 0.5,
    duration: 1,
    ease: "expo.out",
});

timeline.from('.red2',{
    top: "100%",
    delay: 0.5,
    duration: 1,
    ease: "expo.out",
});
timeline.to("#loader",{
    delay: 0,
    display: "none",
    duration: 0.1,
    opacity: 0,
});

//Smooth scroll
const scroll = new LocomotiveScroll({
    el: document.querySelector('main'),
    smooth: true
});

let elements = document.querySelectorAll('.element');
elements.forEach((e) => {
    e.addEventListener('mouseenter', () => {
        let image = e.getAttribute('data-img');
        let page = document.querySelector("#page2");
        page.style.backgroundImage = `url(${image})`;
    })
})

window.addEventListener("load", () => {
  scroll.update();
});