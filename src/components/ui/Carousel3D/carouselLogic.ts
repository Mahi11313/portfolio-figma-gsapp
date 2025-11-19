import { gsap } from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

export function initCarousel(carousel: HTMLDivElement) {
  const images = carousel.querySelectorAll<HTMLDivElement>(".carousel-image");

  const radius = 242;
  const progress = { value: 0 };

  // New: helper to highlight the front-most item
  function updateActiveTile() {
    const angles: { el: HTMLDivElement; z: number }[] = [];

    images.forEach((el, index) => {
      const theta = index / images.length - progress.value;
      const z = Math.cos(theta * Math.PI * 2) * radius; // depth
      angles.push({ el, z });
    });

    // find tile closest to camera (highest z)
    const active = angles.reduce((a, b) => (a.z > b.z ? a : b));

    images.forEach((el) => el.classList.remove("active"));
    active.el.classList.add("active"); // add class
  }

  // Wheel + Drag observer
  Observer.create({
    target: carousel,
    type: "wheel,pointer",
    onPress: () => {
      carousel.style.cursor = "grabbing";
    },
    onRelease: () => {
      carousel.style.cursor = "grab";
    },
    onChange: (self) => {
      gsap.killTweensOf(progress);

      const p =
        self.event.type === "wheel"
          ? self.deltaY * -0.0005
          : self.deltaX * 0.05;

      gsap.to(progress, {
        duration: 2,
        ease: "power4.out",
        value: `+=${p}`,
      });
    },
  });

  // Main render loop
  const animate = () => {
    images.forEach((image, index) => {
      const theta = index / images.length - progress.value;
      const x = -Math.sin(theta * Math.PI * 2) * radius;
      const z = Math.cos(theta * Math.PI * 2) * radius;

      image.style.transform = `
        translate3d(${x}px, 0px, ${z}px)
        rotateY(${360 * -theta}deg)
      `;
    });

    updateActiveTile(); // NEW: call active-highlight logic
  };

  gsap.ticker.add(animate);
}
