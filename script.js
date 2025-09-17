// Copyright 2025 created by JarruCoder and don't use my js for your production

let tm = gsap.timeline();
let cursorA = document.querySelector(".cursorA");
let cursorB = document.querySelector(".cursorB");

tm.from("nav", {
    y: -100,
    duration: 1,
    opacity: 0
})

tm.from("#links", { 
    y: -100,
    duration: 1,
    opacity: 0,
    delay: 0.3,
})

tm.from(".hero .left", {
    x: -100,
    duration: 1,
    opacity: 0,
    delay: 0.6,
})

tm.from(".hero .right", {
    x: 100,
    duration: 1,
    opacity: 0,
    delay: 0.9,
})

document.addEventListener("mousemove", function(dets) {
    gsap.to(cursorA, {
        left: dets.x,
        top: dets.y,
        duration: 0.5
    });
    
    gsap.to(cursorB, {
        left: dets.x,
        top: dets.y,
        duration: 0.8
    });
});

tm.from(".clients img", {
    y: 100,
    duration: 1,
    opacity: 0,
    stagger: 0.3,
    delay: 1.2,
})

tm.from(".services .line", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: ".services .line",
        start: "top 70%",
        end: "top 20%",
        scrub: 2,
        // markers: true,
    },
})

tm.from(".services .cards1", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: ".services .cards1",
        start: "top 70%",
        end: "top 20%",
        scrub: 2,
        // markers: true,
    },
})

tm.from(".services .cards2", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: ".services .cards2",
        start: "top 70%",
        end: "top 20%",
        scrub: 2,
        // markers: true,
    },
})

tm.from(".services .cards3", {
    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: ".services .cards3",
        start: "top 70%",
        end: "top 20%",
        scrub: 2,
        // markers: true,
    },
})
tm.from(".services .fp", {
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".services .fp",
        start: "top 70%",
        end: "top 20%",
        scrub: 1,
    },
})

tm.from(".services .fp .left h2", {
    y: -100,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: ".services .fp",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.5,
    },
})

tm.from(".services .fp .left p", {
    x: -100,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
        trigger: ".services .fp",
        start: "top 70%",
        end: "top 20%",
        scrub: 2,
    },
})

tm.from(".services .fp .left .bac", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
        trigger: ".services .fp",
        start: "top 100%",
        end: "top 20%",
        scrub: 2.5,
    },
})

tm.from(".services .fp .right", {
    x: 100,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
        trigger: ".services .fp",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.3,
    },
})

tm.from(".contact .flex .form", {
    x: -100,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
        trigger: ".contact .flex .form",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.3,
    },
})

tm.from(".contact .flex .right", {
    x: 100,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
        trigger: ".contact .flex .right",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.3,
    },
})

tm.from("footer", {
    y: -100,
    opacity: 0,
    duration: 1.3,
    scrollTrigger: {
        trigger: "footer",
        start: "top 100%",
        end: "top 100%",
        scrub: 1.3,
    },
})