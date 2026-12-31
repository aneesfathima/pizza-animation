
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);

  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const baseRef = useRef<HTMLImageElement>(null);
  const sauceRef = useRef<HTMLImageElement>(null);
  const cheeseRef = useRef<HTMLImageElement>(null);
  const toppingsRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // HERO INTRO
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(subtitleRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          headingRef.current,
          {
            y: 60,
            opacity: 0,
            scale: 0.9,
            duration: 1,
          },
          "-=0.4"
        );

      // INITIAL PIZZA LAYERS
      gsap.set(baseRef.current, {
        y: 90,
        rotation: -12,
      });

      gsap.set(sauceRef.current, {
        y: 45,
        rotation: 8,
      });

      gsap.set(cheeseRef.current, {
        y: 0,
        rotation: -5,
      });

      gsap.set(toppingsRef.current, {
        y: -65,
        rotation: 12,
      });

      // SCROLL ANIMATION
      const pizzaTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=1400",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      pizzaTimeline
        .to(
          baseRef.current,
          {
            y: 35,
            rotation: 360,
            scale: 0.95,
            ease: "none",
          },
          0
        )
        .to(
          sauceRef.current,
          {
            y: 22,
            rotation: 360,
            ease: "none",
          },
          0
        )
        .to(
          cheeseRef.current,
          {
            y: 10,
            rotation: 360,
            ease: "none",
          },
          0
        )
        .to(
          toppingsRef.current,
          {
            y: 0,
            rotation: 360,
            scale: 1,
            ease: "none",
          },
          0
        );

      // FLOATING INGREDIENTS
      gsap.utils.toArray<HTMLElement>(".ingredient").forEach((item, index) => {
        gsap.to(item, {
          y: index % 2 === 0 ? -25 : 25,
          x: index % 2 === 0 ? 12 : -12,
          rotation: index % 2 === 0 ? 15 : -15,
          duration: 3 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="overflow-hidden bg-[#100b08] text-white">

      {/* NAVBAR */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-6 md:px-12">
        <h1 className="text-xl font-extrabold md:text-2xl">
          PIZZA <span className="text-orange-500">HOUSE.</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#" className="transition hover:text-orange-500">Home</a>
          <a href="#pizza-stage" className="transition hover:text-orange-500">Our Pizza</a>
          <a href="#story" className="transition hover:text-orange-500">About</a>
        </div>

        <a
          href="#pizza-stage"
          className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold transition hover:scale-105 hover:bg-orange-600"
        >
          Order Now
        </a>
      </nav>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-5 text-center"
      >
        <div className="hero-glow" />

        {/* Floating ingredients */}
        <span className="ingredient absolute left-[10%] top-[25%] text-4xl">🍅</span>
        <span className="ingredient absolute right-[12%] top-[30%] text-4xl">🌿</span>
        <span className="ingredient absolute left-[20%] bottom-[20%] text-3xl">🍄</span>
        <span className="ingredient absolute right-[20%] bottom-[18%] text-3xl">🫒</span>

        <p
          ref={subtitleRef}
          className="relative mb-6 text-xs tracking-[7px] text-orange-400 md:text-sm"
        >
          FRESH • HOT • DELICIOUS
        </p>

        <h2
          ref={headingRef}
          className="relative text-6xl font-black leading-[0.95] md:text-8xl"
        >
          TASTE THE
          <span className="block text-orange-500">MAGIC</span>
        </h2>

        <p className="relative mt-7 max-w-md text-sm text-gray-400 md:text-base">
          Authentic taste. Fresh ingredients. Made with love.
        </p>

        <a
          href="#pizza-stage"
          className="relative mt-9 rounded-full bg-orange-500 px-8 py-4 font-bold shadow-lg shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-600"
        >
          Explore the Magic ↓
        </a>

        <p className="relative mt-12 animate-bounce text-xs tracking-[4px] text-orange-400">
          SCROLL TO DISCOVER
        </p>
      </section>

      {/* PIZZA ANIMATION */}
      <section
        id="pizza-stage"
        ref={stageRef}
        className="relative h-screen overflow-hidden"
      >
        <div className="pizza-glow" />

        {/* Decorative ingredients */}
        <span className="ingredient absolute left-[8%] top-[20%] text-4xl">🍅</span>
        <span className="ingredient absolute right-[10%] top-[25%] text-4xl">🌿</span>
        <span className="ingredient absolute left-[15%] bottom-[20%] text-3xl">🫒</span>
        <span className="ingredient absolute right-[15%] bottom-[18%] text-4xl">🍄</span>

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">

          <p className="mb-5 text-xs tracking-[6px] text-orange-400 md:text-sm">
            MADE FRESH • MADE WITH LOVE
          </p>

          <h2 className="mb-8 text-3xl font-extrabold md:text-5xl">
            The Art of <span className="text-orange-500">Perfect Pizza</span>
          </h2>

          {/* Pizza layers */}
          <div className="relative h-[300px] w-[300px] md:h-[440px] md:w-[440px]">

            <img
              ref={baseRef}
              src="/images/base.png"
              alt="Pizza base"
              className="pizza-layer"
            />

            <img
              ref={sauceRef}
              src="/images/sauce.png"
              alt="Tomato sauce"
              className="pizza-layer"
            />

            <img
              ref={cheeseRef}
              src="/images/cheese.png"
              alt="Mozzarella cheese"
              className="pizza-layer"
            />

            <img
              ref={toppingsRef}
              src="/images/toppings.png"
              alt="Pizza toppings"
              className="pizza-layer"
            />

          </div>

          <p className="mt-7 text-sm text-gray-400">
            Every layer makes it special.
          </p>

          <p className="mt-4 text-xs tracking-[4px] text-orange-500">
            KEEP SCROLLING
          </p>
        </div>
      </section>

      {/* STORY SECTION */}
      <section
        id="story"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        <div className="hero-glow" />

        <p className="relative text-xs tracking-[6px] text-orange-500">
          MADE WITH LOVE
        </p>

        <h2 className="relative mt-6 text-4xl font-black md:text-6xl">
          Every Slice Has a Story
        </h2>

        <p className="relative mt-6 max-w-xl leading-7 text-gray-400">
          Fresh ingredients, authentic flavours and a passion for
          perfection. Every pizza is crafted to make your day delicious.
        </p>

        <a
          href="#"
          className="relative mt-9 rounded-full bg-orange-500 px-8 py-4 font-bold transition hover:scale-105 hover:bg-orange-600"
        >
          Back to Top ↑
        </a>
      </section>

    </main>
  );
}
