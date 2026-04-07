"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const REDIRECT_SECONDS = 10;
const NotFoundPage = () => {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);
  const [isRedirectCanceled, setIsRedirectCanceled] = useState(false);

  const quickLinks = [
    { label: "All Coins", href: "/coins", ariaLabel: "Go to coins page" },
  ];

  const particles = useMemo(
    () => [
      { left: "6%", top: "14%", delay: "0s", duration: "11s" },
      { left: "14%", top: "72%", delay: "1.8s", duration: "13s" },
      { left: "22%", top: "34%", delay: "0.6s", duration: "10s" },
      { left: "31%", top: "83%", delay: "2.4s", duration: "12.5s" },
      { left: "40%", top: "18%", delay: "1.2s", duration: "9.5s" },
      { left: "49%", top: "61%", delay: "2.8s", duration: "14s" },
      { left: "58%", top: "27%", delay: "0.9s", duration: "12s" },
      { left: "66%", top: "78%", delay: "2.1s", duration: "10.5s" },
      { left: "74%", top: "10%", delay: "0.3s", duration: "13.5s" },
      { left: "82%", top: "48%", delay: "1.4s", duration: "11.5s" },
      { left: "90%", top: "69%", delay: "2.6s", duration: "12.2s" },
      { left: "95%", top: "26%", delay: "0.7s", duration: "9s" },
    ],
    []
  );

  useEffect(() => {
    if (isRedirectCanceled || secondsLeft <= 0) return;

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft, isRedirectCanceled]);

  useEffect(() => {
    if (!isRedirectCanceled && secondsLeft === 0) {
      router.push("/");
    }
  }, [secondsLeft, isRedirectCanceled, router]);

  return (
    <main
      className="main-container relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden"
      aria-labelledby="not-found-title"
      aria-describedby="not-found-description"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            key={`particle-${index}`}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <section className="relative z-10 w-full max-w-2xl rounded-2xl border border-purple-600/30 bg-dark-500/80 p-8 text-center shadow-2xl shadow-black/20 backdrop-blur sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-100">
          404 error
        </p>

        <p className="glitch-404 mt-4" aria-hidden="true">
          404
        </p>

        <div
          className="robot-wrap mt-5 flex justify-center"
          role="img"
          aria-label="Broken robot illustration"
        >
          <svg
            className="robot"
            width="118"
            height="118"
            viewBox="0 0 118 118"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="59" cy="59" r="58" fill="rgba(27, 37, 75, 0.35)" />
            <rect
              x="31"
              y="34"
              width="56"
              height="46"
              rx="12"
              fill="#1E2833"
              stroke="#A3AED0"
              strokeWidth="2"
            />
            <circle cx="48" cy="56" r="6" fill="#FF685F" />
            <circle cx="70" cy="56" r="6" fill="#76DA44" />
            <path
              d="M41 72C45.5 67 54 64 59 64C64 64 72.5 67 77 72"
              stroke="#A3AED0"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="47" y="22" width="24" height="8" rx="4" fill="#A3AED0" />
            <circle
              cx="59"
              cy="19"
              r="4"
              fill="#76DA44"
              className="antenna-dot"
            />
            <path
              d="M84 40L95 31"
              stroke="#FF685F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M91 42L102 35"
              stroke="#FF685F"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h1
          id="not-found-title"
          className="mt-3 text-balance text-3xl font-bold text-white sm:text-4xl"
        >
          Oops! Page not found
        </h1>
        <p
          id="not-found-description"
          className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-6 text-gray-300 sm:text-base"
        >
          The page you are looking for does not exist or may have been moved.
          Return to the homepage to continue exploring live crypto data.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            aria-label="Go back to homepage"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-green-500 px-5 text-sm font-semibold text-dark-900 transition-colors hover:bg-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-500"
          >
            Back to homepage
          </Link>
        </div>

        <div className="mt-6" role="status" aria-live="polite">
          {isRedirectCanceled ? (
            <p className="text-sm text-purple-100">Auto-redirect canceled.</p>
          ) : (
            <p className="text-sm text-purple-100">
              Redirecting to homepage in {secondsLeft}s...
            </p>
          )}

          {!isRedirectCanceled && (
            <button
              type="button"
              onClick={() => setIsRedirectCanceled(true)}
              aria-label="Cancel automatic redirect"
              className="mt-3 inline-flex h-9 items-center justify-center rounded-lg border border-purple-600/60 px-4 text-sm font-medium text-purple-100 transition-colors hover:bg-purple-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-100 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-500"
            >
              Cancel redirect
            </button>
          )}
        </div>

        <nav className="mt-8" aria-label="Did you mean quick links">
          <p className="text-sm font-semibold text-white">Did you mean...</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.ariaLabel}
                className="inline-flex h-9 items-center justify-center rounded-full border border-purple-600/50 bg-dark-400/60 px-4 text-sm font-medium text-purple-100 transition-colors hover:border-purple-100/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-100 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-500"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <style jsx>{`
        .glitch-404 {
          font-size: clamp(3rem, 14vw, 6.5rem);
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #a3aed0;
          text-shadow:
            0 0 24px rgba(118, 218, 68, 0.18),
            -2px 0 rgba(255, 104, 95, 0.35),
            2px 0 rgba(118, 218, 68, 0.3);
          animation:
            float404 3.6s ease-in-out infinite,
            glitch404 2.8s steps(2, end) infinite;
        }

        .particle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: rgba(163, 174, 208, 0.45);
          box-shadow: 0 0 12px rgba(118, 218, 68, 0.24);
          animation: drift 11s ease-in-out infinite;
        }

        .robot {
          transform-origin: center;
          transition: transform 240ms ease;
        }

        .robot-wrap:hover .robot,
        .robot-wrap:focus-within .robot {
          transform: rotate(-4deg) translateY(-2px);
          animation: robotShake 700ms ease-in-out;
        }

        .antenna-dot {
          animation: blink 1.4s ease-in-out infinite;
        }

        @keyframes float404 {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes glitch404 {
          0%,
          100% {
            clip-path: inset(0 0 0 0);
          }
          20% {
            clip-path: inset(6% 0 18% 0);
          }
          40% {
            clip-path: inset(35% 0 8% 0);
          }
          60% {
            clip-path: inset(12% 0 32% 0);
          }
          80% {
            clip-path: inset(2% 0 48% 0);
          }
        }

        @keyframes drift {
          0%,
          100% {
            transform: translateY(0) scale(1);
            opacity: 0.35;
          }
          50% {
            transform: translateY(-18px) scale(1.2);
            opacity: 0.7;
          }
        }

        @keyframes robotShake {
          0%,
          100% {
            transform: rotate(-4deg) translateY(-2px);
          }
          25% {
            transform: rotate(-1deg) translateY(-1px);
          }
          50% {
            transform: rotate(-6deg) translateY(-2px);
          }
          75% {
            transform: rotate(-2deg) translateY(-1px);
          }
        }

        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.35;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .glitch-404,
          .particle,
          .robot,
          .robot-wrap:hover .robot,
          .robot-wrap:focus-within .robot,
          .antenna-dot {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </main>
  );
};

export default NotFoundPage;
