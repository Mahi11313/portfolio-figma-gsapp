const tl = gsap
  .timeline({ repeat: -1, defaults: { ease: "power2.inOut" } })
  .fromTo(".plane", {
      scale: 0.6
    },{
      duration: 4,
      scale: 1.2,
      motionPath: {
        path: ".mp",
        align: ".mp",
        alignOrigin: [0.5, 0.5],
        autoRotate: true
      }
    }, 0)
  .to("#svg-stage", { duration: 0.7, opacity: 1 }, 0.25)
  .from(".mp", { duration: 3.8, drawSVG: 0 }, 0.28)
  .to(".mp", { duration: 2, drawSVG: "94% 94%", ease: "power2" }, "-=2")
  .to("#svg-stage", { duration: 0.7, opacity: 0 }, "-=0.9");
