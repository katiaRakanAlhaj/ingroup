import {
  j as t,
  i as L,
  r as d,
  M as Q,
  c as J,
  d as U,
  b as W,
  e as Z,
  g as D,
  E as ee,
  h as te,
  S as ae,
} from "./index-CROdhhLY.js";
import { B as X, C as se } from "./contactSection-B4Loxty3.js";
import { g as G, S as re, P as le, a as ne } from "./pagination-BfrBtqqu.js";
import { u as ie } from "./useFetchContact-DcZH3y_r.js";
import "./index-Dm05mDbn.js";
import "./useTranslation-vIs21dnd.js";

const oe = ({ homeData: a }) => {
  var e, r, n, i, l, c;
  return t.jsx("div", {
    className: "lg:mt-[10rem] mt-[2rem] container1 mx-auto",
    children: t.jsxs("div", {
      className: "flex flex-col space-y-3",
      children: [
        t.jsx("h1", {
          className: "text-[2.5rem]  font-[700] text-center text-[#333333]",
          children:
            (e = a == null ? void 0 : a.data) == null
              ? void 0
              : e.about_us_title,
        }),
        t.jsx("p", {
          className: "text-[1.2rem] text-[#333333] font-[400] text-center",
          children:
            (n =
              (r = a == null ? void 0 : a.data) == null
                ? void 0
                : r.about_us_description) == null
              ? void 0
              : n
                  .split(
                    `
`,
                  )
                  .map((g, v) =>
                    t.jsxs("span", { children: [g, t.jsx("br", {})] }, v),
                  ),
        }),
        t.jsxs("div", {
          className: "grid lg:grid-cols-12 gap-y-4 gap-x-12 mt-[1.5rem]",
          children: [
            t.jsx("div", {
              className: "lg:col-span-7 col-span-full gap-x-4 relative",
              children: t.jsxs("div", {
                className:
                  "grid lg:grid-cols-12 gap-y-4 grid-cols-1 gap-x-6 items-center",
                children: [
                  t.jsx("img", {
                    className:
                      "lg:col-span-8 col-span-full rounded-tr-3xl rounded-bl-3xl w-full lg:h-[35rem] object-cover",
                    src:
                      (i = a == null ? void 0 : a.data) == null
                        ? void 0
                        : i.about_us_image,
                  }),
                  t.jsx("img", {
                    className:
                      "lg:col-span-4 col-span-full rounded-tr-3xl rounded-bl-3xl w-full lg:h-[20rem] object-cover",
                    src:
                      (l = a == null ? void 0 : a.data) == null
                        ? void 0
                        : l.about_us_image2,
                  }),
                  t.jsxs("div", {
                    className: `lg:w-[13rem] lg:h-[16rem] h-[10rem] bg-[#007BA2] absolute lg:-bottom-12 ${L.language == "en" ? "lg:left-1/2 lg:translate-x-1/4 " : "lg:-left-1/2 lg:-translate-x-1/4 "} translate-x-1/2 right-1/2 rounded-tr-xl rounded-bl-xl lg:block hidden`,
                    children: [
                      t.jsx("div", {
                        className:
                          "w-[1.5rem] h-full bg-[#005774] absolute left-0 top-0 rounded-bl-xl",
                      }),
                      t.jsx("p", {
                        className:
                          "text-[#FFFFFF] lg:text-[2rem] text-[1.5rem] font-[700] flex justify-center items-center text-center lg:translate-y-1/2 translate-y-1/4",
                        children: L.t("ING"),
                      }),
                    ],
                  }),
                ],
              }),
            }),
            t.jsx("div", {
              className: "lg:col-span-5 col-span-full flex flex-col space-y-4",
              children:
                ((c = a == null ? void 0 : a.data) == null
                  ? void 0
                  : c.about_us_image_description) &&
                t.jsxs(t.Fragment, {
                  children: [
                    t.jsx("p", {
                      className: "text-[#333333] font-[700] text-[1.2rem]",
                      children: a.data.about_us_image_description.split(`
`)[0],
                    }),
                    t.jsx("p", {
                      className: "text-[1rem] flex text-justify",
                      children: a.data.about_us_image_description
                        .split(
                          `
`,
                        )
                        .slice(1)
                        .join(" "),
                    }),
                  ],
                }),
            }),
          ],
        }),
      ],
    }),
  });
};

const ce = ({ homeData: a }) => {
  var r, n, i, l, c;
  const { EmploymentRef: e } = d.useContext(Q);
  return t.jsx("div", {
    ref: e,
    className:
      "scroll-mt-[10rem] lg:mt-[9rem] mt-[3rem] lg:h-[25rem] h-[28rem] w-full bg-[#005774]",
    children: t.jsx("div", {
      className: "container2 mx-auto h-full flex items-center relative",
      children: t.jsxs("div", {
        className: "grid lg:grid-cols-12 w-full",
        children: [
          t.jsxs("div", {
            className:
              "lg:col-span-8 col-span-full flex flex-col justify-center",
            children: [
              t.jsx("h1", {
                className: "font-[700] text-white text-[2.5rem]",
                children:
                  (r = a == null ? void 0 : a.data) == null
                    ? void 0
                    : r.third_section_title,
              }),
              t.jsx("p", {
                className: "text-white lg:w-[70%] font-[400] text-[1.2rem]",
                children:
                  (i =
                    (n = a == null ? void 0 : a.data) == null
                      ? void 0
                      : n.third_section_description) == null
                    ? void 0
                    : i
                        .split(
                          `
`,
                        )
                        .map((g, v) =>
                          t.jsxs("span", { children: [g, t.jsx("br", {})] }, v),
                        ),
              }),
              t.jsx("div", {
                className: "mt-[1rem]",
                children: t.jsx("a", {
                  href:
                    (l = a == null ? void 0 : a.data) == null
                      ? void 0
                      : l.third_section_link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: t.jsx(X, {
                    textTranslate: "translate-x-20",
                    title: L.t("see_more"),
                  }),
                }),
              }),
            ],
          }),
          t.jsx("div", {
            className: "lg:col-span-4 col-span-full",
            children: t.jsx("img", {
              className:
                "lg:w-[30rem] lg:block hidden lg:h-[30rem] object-cover absolute lg:-bottom-8",
              src:
                (c = a == null ? void 0 : a.data) == null
                  ? void 0
                  : c.third_section_image,
            }),
          }),
        ],
      }),
    }),
  });
};

function de(a) {
  let { swiper: e, extendParams: r, on: n, emit: i, params: l } = a;
  ((e.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
    r({
      autoplay: {
        enabled: !1,
        delay: 3e3,
        waitForTransition: !0,
        disableOnInteraction: !1,
        stopOnLastSlide: !1,
        reverseDirection: !1,
        pauseOnMouseEnter: !1,
      },
    }));
  let c,
    g,
    v = l && l.autoplay ? l.autoplay.delay : 3e3,
    m = l && l.autoplay ? l.autoplay.delay : 3e3,
    p,
    x = new Date().getTime(),
    F,
    E,
    b,
    A,
    I,
    u,
    j;
  function B(s) {
    !e ||
      e.destroyed ||
      !e.wrapperEl ||
      (s.target === e.wrapperEl &&
        (e.wrapperEl.removeEventListener("transitionend", B),
        !(j || (s.detail && s.detail.bySwiperTouchMove)) && S()));
  }
  const M = () => {
      if (e.destroyed || !e.autoplay.running) return;
      e.autoplay.paused ? (F = !0) : F && ((m = p), (F = !1));
      const s = e.autoplay.paused ? p : x + m - new Date().getTime();
      ((e.autoplay.timeLeft = s),
        i("autoplayTimeLeft", s, s / v),
        (g = requestAnimationFrame(() => {
          M();
        })));
    },
    w = () => {
      let s;
      return (
        e.virtual && e.params.virtual.enabled
          ? (s = e.slides.find((f) =>
              f.classList.contains("swiper-slide-active"),
            ))
          : (s = e.slides[e.activeIndex]),
        s ? parseInt(s.getAttribute("data-swiper-autoplay"), 10) : void 0
      );
    },
    C = (s) => {
      if (e.destroyed || !e.autoplay.running) return;
      (cancelAnimationFrame(g), M());
      let h = typeof s > "u" ? e.params.autoplay.delay : s;
      ((v = e.params.autoplay.delay), (m = e.params.autoplay.delay));
      const f = w();
      (!Number.isNaN(f) &&
        f > 0 &&
        typeof s > "u" &&
        ((h = f), (v = f), (m = f)),
        (p = h));
      const _ = e.params.speed,
        q = () => {
          !e ||
            e.destroyed ||
            (e.params.autoplay.reverseDirection
              ? !e.isBeginning || e.params.loop || e.params.rewind
                ? (e.slidePrev(_, !0, !0), i("autoplay"))
                : e.params.autoplay.stopOnLastSlide ||
                  (e.slideTo(e.slides.length - 1, _, !0, !0), i("autoplay"))
              : !e.isEnd || e.params.loop || e.params.rewind
                ? (e.slideNext(_, !0, !0), i("autoplay"))
                : e.params.autoplay.stopOnLastSlide ||
                  (e.slideTo(0, _, !0, !0), i("autoplay")),
            e.params.cssMode &&
              ((x = new Date().getTime()),
              requestAnimationFrame(() => {
                C();
              })));
        };
      return (
        h > 0
          ? (clearTimeout(c),
            (c = setTimeout(() => {
              q();
            }, h)))
          : requestAnimationFrame(() => {
              q();
            }),
        h
      );
    },
    N = () => {
      ((x = new Date().getTime()),
        (e.autoplay.running = !0),
        C(),
        i("autoplayStart"));
    },
    y = () => {
      ((e.autoplay.running = !1),
        clearTimeout(c),
        cancelAnimationFrame(g),
        i("autoplayStop"));
    },
    T = (s, h) => {
      if (e.destroyed || !e.autoplay.running) return;
      (clearTimeout(c), s || (u = !0));
      const f = () => {
        (i("autoplayPause"),
          e.params.autoplay.waitForTransition
            ? e.wrapperEl.addEventListener("transitionend", B)
            : S());
      };
      if (((e.autoplay.paused = !0), h)) {
        (I && (p = e.params.autoplay.delay), (I = !1), f());
        return;
      }
      ((p = (p || e.params.autoplay.delay) - (new Date().getTime() - x)),
        !(e.isEnd && p < 0 && !e.params.loop) && (p < 0 && (p = 0), f()));
    },
    S = () => {
      (e.isEnd && p < 0 && !e.params.loop) ||
        e.destroyed ||
        !e.autoplay.running ||
        ((x = new Date().getTime()),
        u ? ((u = !1), C(p)) : C(),
        (e.autoplay.paused = !1),
        i("autoplayResume"));
    },
    H = () => {
      if (e.destroyed || !e.autoplay.running) return;
      const s = G();
      (s.visibilityState === "hidden" && ((u = !0), T(!0)),
        s.visibilityState === "visible" && S());
    },
    R = (s) => {
      s.pointerType === "mouse" &&
        ((u = !0), (j = !0), !(e.animating || e.autoplay.paused) && T(!0));
    },
    $ = (s) => {
      s.pointerType === "mouse" && ((j = !1), e.autoplay.paused && S());
    },
    z = () => {
      e.params.autoplay.pauseOnMouseEnter &&
        (e.el.addEventListener("pointerenter", R),
        e.el.addEventListener("pointerleave", $));
    },
    V = () => {
      e.el &&
        typeof e.el != "string" &&
        (e.el.removeEventListener("pointerenter", R),
        e.el.removeEventListener("pointerleave", $));
    },
    K = () => {
      G().addEventListener("visibilitychange", H);
    },
    Y = () => {
      G().removeEventListener("visibilitychange", H);
    };
  (n("init", () => {
    e.params.autoplay.enabled && (z(), K(), N());
  }),
    n("destroy", () => {
      (V(), Y(), e.autoplay.running && y());
    }),
    n("_freeModeStaticRelease", () => {
      (b || u) && S();
    }),
    n("_freeModeNoMomentumRelease", () => {
      e.params.autoplay.disableOnInteraction ? y() : T(!0, !0);
    }),
    n("beforeTransitionStart", (s, h, f) => {
      e.destroyed ||
        !e.autoplay.running ||
        (f || !e.params.autoplay.disableOnInteraction ? T(!0, !0) : y());
    }),
    n("sliderFirstMove", () => {
      if (!(e.destroyed || !e.autoplay.running)) {
        if (e.params.autoplay.disableOnInteraction) {
          y();
          return;
        }
        ((E = !0),
          (b = !1),
          (u = !1),
          (A = setTimeout(() => {
            ((u = !0), (b = !0), T(!0));
          }, 200)));
      }
    }),
    n("touchEnd", () => {
      if (!(e.destroyed || !e.autoplay.running || !E)) {
        if (
          (clearTimeout(A),
          clearTimeout(c),
          e.params.autoplay.disableOnInteraction)
        ) {
          ((b = !1), (E = !1));
          return;
        }
        (b && e.params.cssMode && S(), (b = !1), (E = !1));
      }
    }),
    n("slideChange", () => {
      e.destroyed || !e.autoplay.running || (I = !0);
    }),
    Object.assign(e.autoplay, { start: N, stop: y, pause: T, resume: S }));
}

const ue = ({ homeData: a, companyData: e }) => {
  var r, n, i;
  return t.jsxs("div", {
    className: "lg:mt-[8rem] mt-[2rem] relative overflow-x-hidden",
    children: [
      t.jsxs("div", {
        className: "mb-10 container1 mx-auto",
        children: [
          t.jsx("h1", {
            className: "font-[700] text-[#333333] text-[2.5rem]",
            children:
              (r = a == null ? void 0 : a.data) == null
                ? void 0
                : r.our_company_title,
          }),
          t.jsx("p", {
            className: "text-[1.1rem] font-[400] text-[#333333] ",
            children:
              (i =
                (n = a == null ? void 0 : a.data) == null
                  ? void 0
                  : n.our_company_description) == null
                ? void 0
                : i
                    .split(
                      `
`,
                    )
                    .map((l, c) =>
                      t.jsxs("span", { children: [l, t.jsx("br", {})] }, c),
                    ),
          }),
        ],
      }),
      t.jsx(re, {
        modules: [le, de],
        pagination: { clickable: !0, el: ".custom-pagination" },
        spaceBetween: 30,
        slidesPerView: 1,
        breakpoints: { 1024: { slidesPerView: "auto" } },
        autoplay: { delay: 3e3, disableOnInteraction: !1 },
        className: "w-full",
        children:
          e == null
            ? void 0
            : e.data.map((l, c) =>
                t.jsx(
                  ne,
                  {
                    className: "lg:!w-[44rem] !w-full",
                    children: t.jsxs("div", {
                      className:
                        "group mb-[4rem] relative lg:w-[44rem] w-full lg:h-[22rem] h-[20rem] overflow-visible ",
                      children: [
                        t.jsx("div", {
                          className: "w-full h-full overflow-hidden",
                          children: t.jsx("img", {
                            className:
                              "w-full h-full object-cover filter grayscale group-hover:grayscale-0 transform transition-all duration-500 group-hover:scale-125",
                            src: l.image,
                            alt: l.title,
                          }),
                        }),
                        t.jsxs("div", {
                          className:
                            "absolute lg:left-13 lg:right-10 space-y-2 lg:w-[85%] bottom-[-3.5rem] lg:h-[9rem] h-[7rem] px-[2rem] bg-[#007BA2] flex flex-col justify-center",
                          children: [
                            t.jsx("h2", {
                              className:
                                "font-bold lg:text-[1.1rem] text-[1rem] text-white",
                              children: l.title,
                            }),
                            t.jsx("p", {
                              className:
                                "lg:text-[0.9rem] text-white text-wrap lg:w-[100%] md:w-[100%] line-clamp-2",
                              children: l.description,
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  c,
                ),
              ),
      }),
      t.jsx("div", {
        className: "custom-pagination mt-[1.5rem] flex justify-center gap-x-2",
      }),
      t.jsx("style", {
        children: `
        .custom-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background-color: #C4C4C4;
          opacity: 1;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background-color: #007BA2;
        }
      `,
      }),
    ],
  });
};

const me = ({ sliderData: a }) => {
  var H, R, $, z, V, K, Y, s, h, f, _, q;
  const e = (a == null ? void 0 : a.data) || [],
    r = (a == null ? void 0 : a.data) || [],
    [n, i] = d.useState(0),
    [l, c] = d.useState(0),
    [g, v] = d.useState(!1),
    [m, p] = d.useState(1),
    [x, F] = d.useState(0),
    [E, b] = d.useState(!1),
    [A, I] = d.useState(1),
    [u, j] = d.useState({}),
    [B, M] = d.useState({}),
    [w, C] = d.useState(!1),
    N = d.useRef(null),
    y = d.useRef(null);
  (d.useEffect(() => {
    e.length !== 0 &&
      e.forEach((o, k) => {
        const O = new Image();
        ((O.src = o.image),
          (O.onload = () => {
            j((P) => ({ ...P, [k]: !0 }));
          }),
          (O.onerror = () => {
            (console.warn(`Failed to load image: ${o.image}`),
              j((P) => ({ ...P, [k]: !0 })));
          }));
      });
  }, [e]),
    d.useEffect(() => {
      r.length !== 0 &&
        r.forEach((o, k) => {
          const O = new Image();
          ((O.src = o.image),
            (O.onload = () => {
              M((P) => ({ ...P, [k]: !0 }));
            }),
            (O.onerror = () => {
              (console.warn(`Failed to load large image: ${o.image}`),
                M((P) => ({ ...P, [k]: !0 })));
            }));
        });
    }, [r]),
    d.useEffect(() => {
      if (e.length !== 0)
        return (
          N.current && clearInterval(N.current),
          w ||
            (N.current = setInterval(() => {
              const o = (n + 1) % e.length;
              (p(o),
                v(!0),
                c(o),
                setTimeout(() => {
                  (v(!1), i(o));
                }, 1e3));
            }, 4e3)),
          () => {
            N.current && clearInterval(N.current);
          }
        );
    }, [n, e.length, w]),
    d.useEffect(() => {
      if (r.length !== 0)
        return (
          y.current && clearInterval(y.current),
          w ||
            (y.current = setInterval(() => {
              (I((x + 1) % r.length),
                b(!0),
                setTimeout(() => {
                  (b(!1), F((o) => (o + 1) % r.length));
                }, 1e3));
            }, 4e3)),
          () => {
            y.current && clearInterval(y.current);
          }
        );
    }, [x, r.length, w]));
  const T = () => {
      (C(!0),
        N.current && clearInterval(N.current),
        y.current && clearInterval(y.current));
    },
    S = () => {
      C(!1);
    };
  return e.length === 0
    ? null
    : t.jsxs("div", {
        className:
          "w-full lg:h-[77vh] h-[56vh] relative lg:overflow-visible overflow-x-hidden scrollbar-hide",
        onMouseEnter: T,
        onMouseLeave: S,
        children: [
          t.jsxs("div", {
            className: "w-full h-full relative",
            children: [
              t.jsxs("div", {
                className: "w-full h-full absolute",
                children: [
                  u[n] &&
                    t.jsx("img", {
                      className: "w-full h-full object-cover",
                      src: (H = e[n]) == null ? void 0 : H.image,
                      alt: "Slide background",
                      onLoad: () => j((o) => ({ ...o, [n]: !0 })),
                    }),
                  t.jsx("div", {
                    className:
                      "absolute inset-0 transition-opacity duration-300",
                    style: {
                      background:
                        "linear-gradient(0deg, rgba(0, 40, 53, 0.71), rgba(0, 40, 53, 0.71))",
                      opacity: u[n] ? 1 : 0,
                    },
                  }),
                ],
              }),
              g &&
                !w &&
                t.jsxs("div", {
                  className: "w-full h-full absolute animate-slideDown",
                  children: [
                    u[m] &&
                      t.jsx("img", {
                        className: "w-full h-full object-cover",
                        src: (R = e[m]) == null ? void 0 : R.image,
                        alt: "Next slide background",
                        onLoad: () => j((o) => ({ ...o, [m]: !0 })),
                      }),
                    t.jsx("div", {
                      className:
                        "absolute inset-0 transition-opacity duration-300",
                      style: {
                        background:
                          "linear-gradient(0deg, rgba(0, 40, 53, 0.71), rgba(0, 40, 53, 0.71))",
                        opacity: u[m] ? 1 : 0,
                      },
                    }),
                  ],
                }),
              t.jsx("div", {
                className: `absolute ${L.language == "en" ? "lg:left-20 left-4" : "lg:right-20 right-4"} lg:top-[28%] top-[28%] text-white lg:w-[30%] z-10`,
                children: t.jsxs("div", {
                  className: "h-48",
                  children: [
                    t.jsxs("div", {
                      className: `transition-all duration-1000 space-y-4 ${g && !w ? "animate-contentSlideOut" : ""}`,
                      children: [
                        t.jsx("p", {
                          className: "font-[700] lg:text-[2.3rem]",
                          children: ($ = e[l]) == null ? void 0 : $.title,
                        }),
                        t.jsx("p", {
                          className: "font-[400] lg:text-[1.2rem] w-[90%]",
                          children: (z = e[l]) == null ? void 0 : z.description,
                        }),
                        (V = e[l]) != null && V.link
                          ? t.jsx("a", {
                              href: (K = e[l]) == null ? void 0 : K.link,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              children: t.jsx(X, {
                                textTranslate: "translate-x-26",
                                title: L.t("explore"),
                              }),
                            })
                          : t.jsx(X, {
                              textTranslate: "translate-x-26",
                              title: L.t("explore"),
                            }),
                      ],
                    }),
                    g &&
                      !w &&
                      t.jsxs("div", {
                        className:
                          "absolute top-0 w-full animate-contentSlideIn space-y-4",
                        children: [
                          t.jsx("p", {
                            className: "font-[700] lg:text-[2.3rem]",
                            children: (Y = e[m]) == null ? void 0 : Y.title,
                          }),
                          t.jsx("p", {
                            className: "font-[400] lg:text-[1.2rem] w-[90%]",
                            children:
                              (s = e[m]) == null ? void 0 : s.description,
                          }),
                          (h = e[m]) != null && h.link
                            ? t.jsx("a", {
                                href: (f = e[m]) == null ? void 0 : f.link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: t.jsx(X, {
                                  textTranslate: "translate-x-26",
                                  title: L.t("explore"),
                                }),
                              })
                            : t.jsx(X, {
                                textTranslate: "translate-x-26",
                                title: L.t("explore"),
                              }),
                        ],
                      }),
                  ],
                }),
              }),
              t.jsx("div", {
                className: `absolute ${L.language == "en" ? "lg:left-24 left-4" : "lg:right-24 right-4"} lg:top-[calc(30%+18rem)] top-[calc(30%+13rem)] text-white w-[30%] z-10`,
                children: t.jsx("div", {
                  className: "flex space-x-3 mt-6",
                  children: e.map((o, k) =>
                    t.jsx(
                      "div",
                      {
                        className: `h-4 w-4 rounded-full transition-all duration-500 ${k === l ? "bg-[#FFC400] scale-150" : "bg-white"}`,
                      },
                      k,
                    ),
                  ),
                }),
              }),
            ],
          }),
          t.jsxs("div", {
            className: `absolute lg:block hidden ${L.language == "en" ? "lg:right-40 right-4" : "lg:left-40 left-4"} lg:top-[15%] top-[70%] lg:w-[50rem] lg:h-[33rem] w-[12rem] h-[12rem] overflow-hidden rounded-tr-3xl rounded-bl-3xl z-20`,
            children: [
              t.jsx("div", {
                className: "w-full h-full absolute",
                children:
                  B[x] &&
                  t.jsx("img", {
                    className: "w-full h-full object-cover",
                    src: (_ = r[x]) == null ? void 0 : _.image,
                    alt: "Large slide",
                    onLoad: () => M((o) => ({ ...o, [x]: !0 })),
                  }),
              }),
              E &&
                !w &&
                t.jsx("div", {
                  className: "w-full h-full absolute animate-slideLeft",
                  children:
                    B[A] &&
                    t.jsx("img", {
                      className: "w-full h-full object-cover",
                      src: (q = r[A]) == null ? void 0 : q.image,
                      alt: "Next large slide",
                      onLoad: () => M((o) => ({ ...o, [A]: !0 })),
                    }),
                }),
            ],
          }),
          t.jsx("style", {
            jsx: !0,
            children: `
        @keyframes slideDown {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(0%);
          }
        }

        .animate-slideDown {
          animation: slideDown 1s ease forwards;
          z-index: 5;
        }

        @keyframes slideLeft {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .animate-slideLeft {
          animation: slideLeft 1s ease forwards;
          z-index: 5;
        }

        /* New animations for content */
        @keyframes contentSlideIn {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .animate-contentSlideIn {
          animation: contentSlideIn 1s ease forwards;
        }

        @keyframes contentSlideOut {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(150%);
          }
        }

        .animate-contentSlideOut {
          animation: contentSlideOut 1s ease forwards;
        }
      `,
          }),
        ],
      });
};

// =========== EDITS START HERE: Added EventsSlider component ===========
// =========== EVENTS SLIDER (FIXED VERSION) ===========
const EventsSlider = () => {
  const [eventsData, setEventsData] = d.useState([]);
  const [pageData, setPageData] = d.useState(null); // For event-page data
  const [loading, setLoading] = d.useState(true);
  const [error, setError] = d.useState(null);

  d.useEffect(() => {
    const fetchData = async () => {
      try {
        // Get language from localStorage, URL, or default to 'en'
        const lang =
          localStorage.getItem("lang") ||
          localStorage.getItem("language") ||
          (window.location.pathname.includes("/ar/") ? "ar" : "en") ||
          "en";

        // Create headers with lang parameter
        const headers = {
          lang: lang,
          "Accept-Language": lang,
        };

        // Fetch both APIs in parallel with lang headers
        const [eventsResponse, pageResponse] = await Promise.all([
          J.get("/events", { headers }),
          J.get("/event-page", { headers }), // Fetch the page data with headers
        ]);

        setEventsData(eventsResponse.data?.data || []);
        setPageData(pageResponse.data?.data || null); // Store page data
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch events data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (error) {
    return t.jsx("div", {
      className: "text-center text-red-500 py-8",
      children: error,
    });
  }

  if (eventsData.length === 0) return null;

  // Get section description from event-page API
  const sectionDescription =
    pageData?.description || "Discover our latest events and activities";

  // Group events: 4 cards per slide (for desktop only)
  const groupedEvents = [];
  for (let i = 0; i < eventsData.length; i += 4) {
    groupedEvents.push(eventsData.slice(i, i + 4));
  }

  return t.jsxs("div", {
    className: "mt-[4rem]",
    style: {
      marginTop: "5rem",
    },
    children: [
      /* ===== MAIN CONTAINER ===== */
      t.jsxs("div", {
        className: "container4 mx-auto overflow-hidden",
        children: [
          /* ===== Section Header ===== */
          t.jsxs("div", {
            className: "mb-8",
            children: [
              t.jsx("h2", {
                className: "font-bold text-[#002F3C] mb-2",
                children: L.t("Events"),
                style: {
                  fontSize: "2.4rem",
                },
              }),
              t.jsx("p", {
                className: "text-[#666666]",
                style: {
                  fontSize: "1.2rem",
                },
                children: sectionDescription, // Dynamic from event-page API
              }),
            ],
          }),

          /* ===== Mobile: Show each card individually ===== */
          t.jsx("div", {
            className: "block lg:hidden", // Show only on mobile
            children: t.jsx(re, {
              modules: [le, de],
              autoplay: {
                delay: 5000,
                disableOnInteraction: false,
              },
              pagination: {
                clickable: true,
                el: ".events-pagination-1-mobile",
              },
              spaceBetween: 20,
              slidesPerView: 1,
              className: "w-full",
              children: eventsData.map((event, index) =>
                t.jsx(ne, {
                  key: `event-mobile-${event.id || index}`,
                  children: t.jsx("div", {
                    className:
                      "bg-white rounded-bl-3xl rounded-br-3xl transition-all duration-300 group h-[24rem] relative mx-4",
                    style: {
                      boxShadow: "0px 0px 4px 0px #00000040",
                      marginTop: "3rem",
                    },
                    children: t.jsxs("a", {
                      href: `/event/${event.id}`,
                      className: "block h-full",
                      children: [
                        t.jsx("div", {
                          className: "relative h-48 overflow-hidden",
                          children: t.jsx("img", {
                            src: event.banner,
                            className:
                              "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
                          }),
                        }),
                        t.jsxs("div", {
                          children: [
                            t.jsxs("div", {
                              className: "flex justify-between items-start",
                              children: [
                                t.jsx("h3", {
                                  className:
                                    "font-bold text-[#002F3C] p-4 text-[1rem] line-clamp-2",
                                  children: event.title,
                                }),
                                t.jsx("span", {
                                  className:
                                    "text-[0.8rem] text-[#333333] p-4 whitespace-nowrap",
                                  children: event.date,
                                  style: {
                                    fontSize: "0.8rem",
                                  },
                                }),
                              ],
                            }),
                            t.jsx("p", {
                              className:
                                "text-[#959595] text-[0.9rem] px-4 line-clamp-3 mb-4",
                              children: event.description,
                            }),
                            t.jsxs("div", {
                              className:
                                "absolute w-full bottom-0 overflow-hidden h-[3.5rem] rounded-bl-3xl rounded-br-3xl",
                              children: [
                                t.jsx("div", {
                                  className:
                                    "absolute inset-0 transition-all duration-300",
                                  style: {
                                    backgroundColor: "#FFC400",
                                    transition: "background-color 300ms",
                                  },
                                  "data-hover-color": "#005774",
                                }),
                                t.jsxs("div", {
                                  className:
                                    "relative h-full flex items-center justify-between px-4 transition-transform duration-300 group-hover:translate-x-16",
                                  children: [
                                    t.jsx("span", {
                                      className:
                                        "font-bold text-[#333333] group-hover:text-white transition-colors duration-300",
                                      children: L.t("see_more"),
                                      style: {
                                        fontSize: "1.2rem",
                                      },
                                    }),
                                    t.jsx("span", {
                                      className:
                                        "text-[#333333] group-hover:text-white transition-all duration-300 group-hover:translate-x-2",
                                      children: "→",
                                      style: {
                                        fontSize: "2rem",
                                      },
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              ),
            }),
          }),

          /* ===== Desktop: Keep original grouped layout ===== */
          t.jsx("div", {
            className: "hidden lg:block", // Show only on desktop
            children: t.jsxs("div", {
              children: [
                t.jsx(re, {
                  modules: [le, de],
                  autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                  },
                  pagination: {
                    clickable: true,
                    el: ".events-pagination-1-desktop",
                  },
                  spaceBetween: 40,
                  slidesPerView: 1,
                  breakpoints: {
                    1024: {
                      slidesPerView: groupedEvents.length > 1 ? 1.3 : 1,
                    },
                    1280: {
                      slidesPerView: groupedEvents.length > 1 ? 1.6 : 1,
                    },
                  },
                  className: "w-full",
                  children: groupedEvents.map((slideEvents, slideIndex) =>
                    t.jsx(ne, {
                      key: `slide-desktop-${slideIndex}`,
                      className: "lg:!w-[70rem] !w-full",
                      children: t.jsx("div", {
                        className:
                          "grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-[3rem]",
                        children: slideEvents.map((event, eventIndex) =>
                          t.jsx(
                            "div",
                            {
                              className:
                                "bg-white rounded-bl-3xl rounded-br-3xl transition-all duration-300 group lg:h-[23rem] h-[24rem] relative",
                              style: {
                                boxShadow: "0px 0px 4px 0px #00000040",
                                marginTop: "3rem",
                              },
                              children: t.jsxs("a", {
                                href: `/event/${event.id}`,
                                className: "block h-full",
                                children: [
                                  t.jsx("div", {
                                    className: "relative h-48 overflow-hidden",
                                    children: t.jsx("img", {
                                      src: event.banner,
                                      className:
                                        "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
                                    }),
                                  }),
                                  t.jsxs("div", {
                                    children: [
                                      t.jsxs("div", {
                                        className:
                                          "flex justify-between items-start",
                                        children: [
                                          t.jsx("h3", {
                                            className:
                                              "font-bold text-[#002F3C] p-4 text-[1rem] line-clamp-2",
                                            children: event.title,
                                          }),
                                          t.jsx("span", {
                                            className:
                                              "text-[#333333] p-4 whitespace-nowrap",
                                            children: event.date,
                                            style: {
                                              fontSize: "0.8rem",
                                            },
                                          }),
                                        ],
                                      }),
                                      t.jsx("p", {
                                        className:
                                          "text-[#959595] text-[0.9rem] px-4 line-clamp-3 mb-4",
                                        children: event.description,
                                      }),
                                      t.jsxs("div", {
                                        className:
                                          "absolute w-full bottom-0 overflow-hidden h-[3.5rem] rounded-bl-3xl rounded-br-3xl",
                                        children: [
                                          t.jsx("div", {
                                            className:
                                              "absolute inset-0 transition-all duration-300",
                                            style: {
                                              backgroundColor: "#FFC400",
                                              transition:
                                                "background-color 300ms",
                                            },
                                            "data-hover-color": "#005774",
                                          }),
                                          t.jsxs("div", {
                                            className:
                                              "relative h-full flex items-center justify-between px-4 transition-transform duration-300 group-hover:translate-x-16",
                                            children: [
                                              t.jsx("span", {
                                                className:
                                                  "font-bold text-[1.125rem] text-[#333333] group-hover:text-white transition-colors duration-300",
                                                children: L.t("see_more"),
                                                style: {
                                                  fontSize: "1.2rem",
                                                },
                                              }),
                                              t.jsx("span", {
                                                className:
                                                  "text-[#333333] text-2xl group-hover:text-white transition-all duration-300 group-hover:translate-x-2",
                                                children: "→",
                                                style: {
                                                  fontSize: "2rem",
                                                },
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            },
                            `event-desktop-${event.id || slideIndex}-${eventIndex}`,
                          ),
                        ),
                      }),
                    }),
                  ),
                }),

                /* ===== Pagination for desktop ===== */
                t.jsx("div", {
                  className:
                    "events-pagination-1-desktop mt-[3rem] flex justify-center gap-x-2",
                }),
              ],
            }),
          }),

          /* ===== Pagination for mobile ===== */
          t.jsx("div", {
            className:
              "events-pagination-1-mobile mt-[1.5rem] flex justify-center gap-x-2 lg:hidden",
          }),
        ],
      }),

      /* ===== Pagination Styles ===== */
      t.jsx("style", {
        children: `
          .events-pagination-1-desktop .swiper-pagination-bullet,
          .events-pagination-1-mobile .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background-color: #C4C4C4;
            opacity: 1;
          }
          .events-pagination-1-desktop .swiper-pagination-bullet-active,
          .events-pagination-1-mobile .swiper-pagination-bullet-active {
            background-color: #007BA2;
          }
          
          /* Hover effect for background color */
          .group:hover div[data-hover-color] {
            background-color: #005774 !important;
          }
        `,
      }),

      /* ===== Hover Animation Fix ===== */
      t.jsx("style", {
        children: `
          .group:hover .group-hover\\:translate-x-16 {
            transform: translateX(11rem);
          }
        `,
      }),
    ],
  });
};
// =========== END EVENTS SLIDER ===========

// =========== EDITS END HERE ===========

const pe = async () => (await J.get("/home-page")).data || [];
const fe = () => U({ queryKey: ["home"], queryFn: pe });
const ge = async () => (await J.get("/slider")).data || [];
const xe = () => U({ queryKey: ["slider"], queryFn: ge });

const Ne = () => {
  var I, u;
  const { EmploymentRef: a } = d.useContext(Q);
  const e = W();
  d.useEffect(() => {
    var j;
    e.hash === "#employment" &&
      ((j = a == null ? void 0 : a.current) == null ||
        j.scrollIntoView({ behavior: "smooth" }));
  }, [e]);
  const { data: r, isLoading: n, error: i } = fe();
  const { data: l, isLoading: c, error: g } = Z();
  const { data: v, isLoading: m, error: p } = xe();
  const { data: x, isLoading: F, error: E } = ie();

  return n || c || m || F
    ? t.jsx(D, {})
    : i || p || E || g
      ? t.jsx(ee, {})
      : t.jsxs("div", {
          children: [
            t.jsx(te, {
              title:
                (I = r == null ? void 0 : r.data) == null
                  ? void 0
                  : I.meta_title,
              description:
                (u = r == null ? void 0 : r.data) == null
                  ? void 0
                  : u.meta_description,
            }),
            t.jsx(ae, {}),
            t.jsx(me, { sliderData: v }),
            t.jsx(oe, { homeData: r }),
            t.jsx(ue, { homeData: r, companyData: l }),
            // =========== MOVED EventsSlider BEFORE Employment section ===========
            t.jsx(EventsSlider, {}),
            t.jsx(ce, { homeData: r }),
            // =========== END MOVE ===========
            t.jsx(se, { contactData: x }),
          ],
        });
};
export { Ne as default };
