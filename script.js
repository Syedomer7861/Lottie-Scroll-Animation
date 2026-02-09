import { gsap } from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";
import Lenis from "https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/+esm";
import lottie from "https://esm.sh/lottie-web@5.12.2";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

let scrollDirection = "down";
let lastScrollY = 0;

lenis.on("scroll", ({ scroll }) => {
    scrollDirection = scroll > lastScrollY ? "down" : "up";
    lastScrollY = scroll;
});

const heroImg = document.querySelector(".hero-img");
const lottieContainer = document.querySelector(".lottie");

const lottieAnimation = lottie.loadAnimation({
    container: lottieContainer,
    path: "./groovy.json",
    renderer: "svg",
    autoplay: false,
});

let heroImgInitialWidth = heroImg.offsetWidth;
let heroImgTargetWidth = 300;

ScrollTrigger.addEventListener("refreshInit", () => {
    gsap.set(heroImg, { width: "auto" });
    heroImgInitialWidth = heroImg.offsetWidth;

    heroImgTargetWidth = window.innerWidth < 600 ? 150 : 300;
});


ScrollTrigger.create({
    trigger: ".about",
    start: "top bottom",
    end: "top 30%",
    scrub: 1,
    onUpdate: (self) => {
        const heroImgCurrentWidth =
            heroImgInitialWidth -
            self.progress * (heroImgInitialWidth - heroImgTargetWidth);
        gsap.set(heroImg, { width: `${heroImgCurrentWidth}px` });
    },
});

let isAnimationPaused = false;

ScrollTrigger.create({
    trigger: ".about",
    start: "top 30%",
    end: "bottom top",
    scrub: 1,
    onUpdate: (self) => {
        const lottieOffset = self.progress * window.innerHeight * 1.1;

        isAnimationPaused = self.progress > 0;

        gsap.set(lottieContainer, {
            y: -lottieOffset,
            rotateY: scrollDirection === "up" ? -180 : 0,
        });
    },
});

lottieAnimation.addEventListener("DOMLoaded", () => {
    ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
            if (!isAnimationPaused) {
                const scrollDistance = self.scroll() - self.start;
                const pixelsPerFrame = 3;
                const frame =
                    Math.floor(scrollDistance / pixelsPerFrame) %
                    lottieAnimation.totalFrames;
                lottieAnimation.goToAndStop(frame, true);
            }

            gsap.set(lottieContainer, {
                rotateY: scrollDirection === "up" ? -180 : 0,
            });
        },
    });
});



/// its for my agency 




(function () {
  if (typeof window === "undefined") return;

  // Avoid reruns on fast refresh
  if (window.__CODECREST_CONSOLE__) return;
  window.__CODECREST_CONSOLE__ = true;

  const frames = [
`
 ██████╗  ██████╗ ██████╗ ███████╗
██╔════╝ ██╔═══██╗██╔══██╗██╔════╝
██║      ██║   ██║██║  ██║█████╗
██║      ██║   ██║██║  ██║██╔══╝
╚██████╗ ╚██████╔╝██████╔╝███████╗
 ╚═════╝  ╚═════╝ ╚═════╝ ╚══════╝
`,
`
 ██████╗ ██████╗ ███████╗███████╗████████╗
██╔════╝██╔═══██╗██╔════╝██╔════╝╚══██╔══╝
██║     ██║   ██║█████╗  ███████╗   ██║
██║     ██║   ██║██╔══╝  ╚════██║   ██║
╚██████╗╚██████╔╝███████╗███████║   ██║
 ╚═════╝ ╚═════╝ ╚══════╝╚══════╝   ╚═╝
`,
`
          With ❤️ by CodeCrest_Studio
`
  ];

  const style = `
    color:#00e5ff;
    font-family:monospace;
    font-size:12px;
    line-height:1.25;
  `;

  console.clear();

  let i = 0;
  const interval = setInterval(() => {
    console.clear();
    console.log(`%c${frames.slice(0, i + 1).join("\n")}`, style);
    i++;

    if (i === frames.length) {
      clearInterval(interval);
      console.log(
        "%cCrafting scalable, modern web experiences\nhttps://codecreststudio.vercel.app",
        "color:#9aa0a6; font-size:10px; font-family:monospace;"
      );
    }
  }, 550);
})();

