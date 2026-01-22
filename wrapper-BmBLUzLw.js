import {
  w as K,
  d as P,
  a as I,
  j as e,
  L as j,
  i as a,
  b as V,
  u as L,
  r as N,
  M as q,
  e as W,
  x as X,
  O as Z,
} from "./index-CROdhhLY.js";
import {
  S as J,
  M as _,
  a as D,
  l as ee,
  F as te,
  b as se,
  c as re,
  d as le,
} from "./index-EIbs3F5L.js";
import { u as E } from "./useTranslation-vIs21dnd.js";
import { u as ie } from "./useFetchContact-BSV34DZO.js";
import { S as ne } from "./socialIcons-DeV0OrHb.js";
const O = "assets/logoIraqi-PGiNj-JE.png",
  ae =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABDCAYAAAAoCNNNAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAU1SURBVHgB7Zu/ctVGFMY/M4zThIknoYkbK01owsQZp3GFaNICT4DzBJgnsHmC4Cfg5gUyzjhN0kRpQuWJM7gJKSIakgIYMqaBxpwPreACu2f3SLumQL+ZHc2VVtrVp/1z9uy5wMTExMRElAUM4Pj4eFEOlaSzkj6UtOguPZP0UNL9hYWFf1EAKbuWwwVJq5KW5i4dSPpTUiNltzBiEkIqwZf+WtKKpA8i2Y8k7Uul7iIDUvaGHLbQfYAYM0k3LIIkCyEV+UIOa4gL8CYUZE8q9QQDkHIrOdySVMPOtpR7IyVjkhBSGTbFcxgOuwzFeGi5Scpl8/8Vr3cBKzel3OuxTFEhpDLrcjiP8ZjEcC3hD4wToScqxinolWF3yCEC4YD6jRtoESmXLz+2JcyzKc/c1DKcUirDgTGXCD1nEp+ZOiha2HICe9FaBGeHM8jPea1VuC6hfr2BLGnP1YT4FGWgCFqrqFGOa6ELXiHkq1CEEq2hRxP5Ksqx5Ayytwi1iE9QlrPKtRplWfWdDAlhbQ2HklpD/kX5Mm+V4cYHC42kHUmPDfdUvpOnA5kt1mMrc/Tv7sUqnCzXpewDNxukdqmPfCdPYzzL7kuWGlw1rrqyL2AkISEeSPocabwwlGBEvuSR51wrLwYDm7BPtfd8J0NjhGlNMIAHyrUDlKXxndSEeIpyaL6KH1GOx9LqGt8FrxCSmQukLH6EAIfKtRnKsRu6oFmWWmXHcNc3PvQ4Z8ouyhD0TQSFcJXdR15Sn8kls8U2SEH1WKnLcLmRlc7pe7yttYa5cls5fIt8HMgzt7UMqhCOn5FnFjE5VSUvu0cOMTgLXYxligrhBs49SXcwDM4+e0OcuHLPTA5XYDPf56H5fVGeE+1mVi82jSw6cFPWIhSAA+6hVGTUVOysx22km9ENujGhScw/eF+D5vRn6FapH6Nbm/BlX+5rSPp7rACecit0q9NL6NY1/UqydYn7GrsWASYmJiYmJiYmJjIx1LKs0Vl3tOwqvPJec4HTovMyDYpciZRL/yjN/GV0Vi1/91YtLdpHkv4ZEq1jXWvU6DZo68RbZjBGrgTK7bcJuTufstVgjtZJDRThvgEFGLI526LbfxjkdXLrGnrJrZE6hCvmfbeCVkkJFOljFVYxjg2p0PeWG9xqt8Y42GX2YmKkCMGolbEi9FxJbRlupWneLwnAKL+ftAyxiBl2h1wikFsp+5suSGUd+eBu3JqWQYuYqdA5Q3LCbvZdQr4SQSprTmAvWovYQhkua63CVTZ1u9FKMEBFE+IyyrGhXMsdtzXPuVDYUihipka+iDYfl5RryygHRfAGwYRaRI2yaAPwO4nWCQlRIZ0WncvdaiOseM5ZB0gaTNx3sTiJTS3CQuNsg5s4ebhVwHiH/zCSUKCIZd+Rs8D/cvwSJ8+6lM1g9xXDPd7WExKiRTocVK/BiPuSb547khdjRVPXFRXseP8lEOoa7yRqxfEIZfFG64QCRRrk35afRxtY76McRyFfhTZY7qAcjXKNM0GpsKWgw0YTgrNAiVaxozlq3HK5RLSOGqSiRcxQhKS/ARlokbaQY6uIBpQYOdSCVGIRM2wVuboIhU2LVehaxS/I10XuyDPV+I6UQBG658aK0YvQpt7g/vJEZ8pYMf6SZ92OZUqyLJ0YQ7tJI+krxkzDiBPjBwzrJhSQMVu/pWS2erErpEeutOg82DNkwBCtQwForO2nBK71DN3XqNCtULmKnDet2QX6f+M2KIDzavf7Gr0FypenxUhj6V7uSJ2JifeY52vrns6ZC39tAAAAAElFTkSuQmCC",
  U = "assets/ING-BilZHmBW.png",
  oe = async () => (await K.get("/food-industry/categories")).data || [],
  ce = () => P({ queryKey: ["categories"], queryFn: oe }),
  B = ({ companyLink: r, onItemClick: d, mobile: o = !1, currentLang: u }) => {
    var x;
    const { t: c } = E(),
      h = I(),
      { data: i } = ce(),
      n =
        ((x = i == null ? void 0 : i.data) == null
          ? void 0
          : x.map((l) => ({
              id: l.id,
              name: l.name,
              image: l.image,
              path: `/${u}/${r}/category/products/${l.id}`,
            }))) || [];
    if (o)
      return e.jsx("div", {
        className: "flex flex-row justify-between space-y-3 py-2",
        children: n.map((l) =>
          e.jsxs(
            j,
            {
              to: l.path,
              onClick: d,
              className:
                "flex items-center gap-3 text-nowrap text-white text-[0.9rem] font-[400] py-2 px-4 hover:bg-[#003d52] rounded-lg transition-colors",
              children: [
                e.jsx("img", {
                  className: "w-[1rem] h-[1rem]",
                  src: l.image,
                  alt: l.name,
                }),
                e.jsx("span", { children: l.name }),
              ],
            },
            l.id
          )
        ),
      });
    const m = (l) => {
      r && l && h(l);
    };
    return e.jsx("div", {
      style: { boxShadow: "0px 4px 4px 0px #00000040" },
      className:
        "absolute bg-white -bottom-[6.1rem] w-[27rem] h-[4rem] rounded-bl-xl rounded-br-xl flex justify-between items-center px-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500",
      children: n.map((l) =>
        e.jsxs(
          "div",
          {
            className: "flex gap-x-2 items-center",
            children: [
              e.jsx("div", {
                children: e.jsx("img", {
                  className: "w-[2rem] h-[2rem]",
                  src: l.image,
                  alt: l.name,
                }),
              }),
              e.jsx("div", {
                children: e.jsx("p", {
                  onClick: () => m(l.path),
                  className: "cursor-pointer hover:text-[#FFC400]",
                  children: l.name,
                }),
              }),
            ],
          },
          l.id
        )
      ),
    });
  },
  Q = ({ companyLink: r, onItemClick: d, mobile: o = !1, currentLang: u }) => {
    const c = [
      { name: a.t("picture"), path: "picture" },
      { name: a.t("video"), path: "video" },
    ];
    return o
      ? e.jsx("div", {
          className: "flex justify-between space-y-2 py-2",
          children: c.map((h, i) =>
            e.jsx(
              j,
              {
                to: `/${u}/${r}/${h.path}`,
                onClick: d,
                className:
                  "text-white text-[1.1rem] font-[400] py-2 px-4 hover:bg-[#003d52] rounded-lg transition-colors",
                children: h.name,
              },
              i
            )
          ),
        })
      : e.jsx("div", {
          style: { boxShadow: "0px 4px 4px 0px #00000040" },
          className:
            "absolute bg-white -bottom-[6.1rem] w-[15rem] h-[4rem] rounded-bl-xl rounded-br-xl flex justify-between items-center px-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500",
          children: c.map((h, i) =>
            e.jsx(
              j,
              {
                to: `/${u}/${r}/${h.path}`,
                className: `cursor-pointer hover:text-[#FFC400] ${
                  i !== c.length - 1
                    ? a.language === "en"
                      ? "border-r border-[#959595] pr-8"
                      : "border-l border-[#959595] pl-12"
                    : ""
                }`,
                children: h.name,
              },
              i
            )
          ),
        });
  },
  T = ({
    companyLink: r,
    onItemClick: d,
    mobile: o = !1,
    extraPagesData: u = [],
    currentLang: c,
  }) => {
    var w;
    const { t: h } = E(),
      i = I(),
      n = [
        {
          name: h("our_vision"),
          path: `/${c}/${r}/vission`,
          label: "our_vision",
        },
        {
          name: h("our_mission"),
          path: `/${c}/${r}/mission`,
          label: "our_mission",
        },
        {
          name: h("Certificate"),
          path: `/${c}/${r}/certificate`,
          label: "Certificate",
        },
      ],
      m =
        ((w = u == null ? void 0 : u.data) == null
          ? void 0
          : w.map((s) => ({
              name: a.language === "en" ? s.title_en : s.title_ar,
              path: `/${c}/${r}/extra-page/${s.id}`,
              label: a.language === "en" ? s.title_en : s.title_ar,
            }))) || [],
      x = [...n, ...m];
    if (o)
      return e.jsx("div", {
        className:
          "flex flex-row overflow-x-scroll scrollbar-hide justify-between gap-x-4 space-y-2 py-2 px-4",
        children: x.map((s, b) =>
          e.jsx(
            j,
            {
              to: s.path,
              onClick: d,
              className:
                "text-white text-nowrap text-[0.9rem] font-[400]  py-2 hover:bg-[#003d52] rounded-lg transition-colors",
              children: s.name,
            },
            b
          )
        ),
      });
    const l = (s) => {
      r && i(s);
    };
    return e.jsx("div", {
      style: { boxShadow: "0px 4px 4px 0px #00000040" },
      className:
        "absolute bg-white -bottom-[6.1rem] w-[35rem] h-[4rem] rounded-bl-xl rounded-br-xl flex justify-between items-center px-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500",
      children: x.map((s, b) =>
        e.jsx(
          "p",
          {
            onClick: () => l(s.path),
            className: `cursor-pointer hover:text-[#FFC400] ${
              b !== x.length - 1
                ? a.language === "en"
                  ? "border-r border-[#959595] pr-4"
                  : "border-l border-[#959595] pl-8"
                : ""
            }`,
            children: s.name,
          },
          b
        )
      ),
    });
  },
  de = ({
    contactData: r,
    footerData: d,
    companyData: o,
    extraPagesData: u,
  }) => {
    var M, R, Y, G;
    const c = I(),
      h = V(),
      { lang: i } = L(),
      { setLanguage: n } = N.useContext(q),
      m = localStorage.getItem("language") || "en",
      [x, l] = N.useState(m),
      [w, s] = N.useState(m),
      [b, y] = N.useState(!1),
      [$, k] = N.useState(null),
      [f, C] = N.useState(!1);
    N.useEffect(() => {
      document.body.style.overflow = f ? "hidden" : "auto";
    }, [f]),
      N.useEffect(() => {
        i &&
          i !== x &&
          (l(i),
          n(i),
          a.changeLanguage(i),
          localStorage.setItem("language", i));
      }, [i, x, n]);
    const g =
        (R = (M = o == null ? void 0 : o.data) == null ? void 0 : M[0]) == null
          ? void 0
          : R.link,
      A = g && h.pathname.includes(`/${g}/category`),
      t = (v = "") => {
        const S = i || x;
        return g ? `/${S}/${g}${v ? `/${v}` : ""}` : `/${S}${v ? `/${v}` : ""}`;
      },
      p = ({ title: v, Component: S }) =>
        e.jsxs("div", {
          className:
            "relative flex items-center gap-x-4 group font-[400] text-[1.2rem]",
          children: [
            e.jsx("p", { className: "text-white text-[1.1rem]", children: v }),
            e.jsx("span", {
              className: `text-[1.5rem] text-white cursor-pointer transform transition-transform duration-500 ${
                a.language === "en"
                  ? "group-hover:-rotate-90"
                  : "group-hover:rotate-90"
              }`,
              children: a.language === "en" ? e.jsx(_, {}) : e.jsx(D, {}),
            }),
            S && e.jsx(S, {}),
          ],
        }),
      F = (v) => {
        localStorage.setItem("language", v), l(v), n(v), a.changeLanguage(v);
        const z = h.pathname.replace(/^\/[a-z]{2}/, "");
        c(`/${v}${z}`),
          setTimeout(() => {
            window.location.reload();
          }, 100);
      },
      H = () =>
        e.jsxs("div", {
          className: "flex items-center gap-x-4 justify-center",
          children: [
            e.jsx("p", {
              onClick: () => F("en"),
              className: `cursor-pointer text-[1rem] font-[700] ${
                x === "en" ? "text-[#FFC400]" : "text-white"
              }`,
              children: "EN",
            }),
            e.jsx("img", {
              className: "w-[0.1rem] h-4 filter invert brightness-0",
              src: ee,
              alt: "divider",
            }),
            e.jsx("p", {
              onClick: () => F("ar"),
              className: `cursor-pointer text-[1rem] font-[700] ${
                x === "ar" ? "text-[#FFC400]" : "text-white"
              }`,
              children: "AR",
            }),
            e.jsx("img", {
              className: "w-[1.5rem] h-[1.5rem] cursor-pointer",
              src: ae,
              onClick: () => C(!f),
              alt: "menu",
            }),
            e.jsx("a", {
              href: "https://www.in-group.iq",
              target: "_blank",
              rel: "noopener noreferrer",
              children: e.jsx("img", {
                className: "w-[2rem] cursor-pointer",
                src: U,
                alt: "Navigate",
              }),
            }),
          ],
        });
    return e.jsxs("div", {
      className: "relative",
      children: [
        e.jsx("div", {
          className: `w-full top-0 z-10 flex items-center transition-colors duration-300 ${
            A ? "relative" : "absolute"
          }`,
          style: {
            height: "7rem",
            background: A
              ? "linear-gradient(90deg, #131A3D 0%, #3345A3 100%)"
              : "transparent",
          },
          children: e.jsxs("div", {
            className: "container mx-auto flex justify-between items-center",
            children: [
              ((Y = o == null ? void 0 : o.data) == null ? void 0 : Y[0]) &&
                e.jsx(j, {
                  to: t(),
                  children: e.jsx("img", {
                    className: "w-[14rem]",
                    src: O,
                    alt: "logo",
                  }),
                }),
              e.jsxs("div", {
                className: "flex items-center gap-x-12",
                children: [
                  ((G = o == null ? void 0 : o.data) == null ? void 0 : G[0]) &&
                    e.jsx(j, {
                      to: t(),
                      children: e.jsx("p", {
                        className: "text-white text-[1.1rem] font-[400]",
                        children: a.t("Home"),
                      }),
                    }),
                  e.jsx(p, {
                    title: a.t("about_us"),
                    Component: () =>
                      e.jsx(T, {
                        companyLink: g,
                        extraPagesData: u,
                        currentLang: i || x,
                      }),
                  }),
                  e.jsx(p, {
                    title: a.t("products"),
                    Component: () =>
                      e.jsx(B, { companyLink: g, currentLang: i || x }),
                  }),
                  g &&
                    e.jsx(j, {
                      to: t("sales"),
                      children: e.jsx("p", {
                        className: "text-white text-[1.1rem] font-[400]",
                        children: a.t("sales"),
                      }),
                    }),
                  g &&
                    e.jsx(p, {
                      title: a.t("media"),
                      Component: () =>
                        e.jsx(Q, { companyLink: g, currentLang: i || x }),
                    }),
                  g &&
                    e.jsx(j, {
                      to: t("suppliers"),
                      className: "text-white text-[1.1rem] font-[400]",
                      children: a.t("suppliers"),
                    }),
                  g &&
                    e.jsx(j, {
                      to: t("contact"),
                      className: "text-white text-[1.1rem] font-[400]",
                      children: a.t("contact_us"),
                    }),
                ],
              }),
              e.jsx(H, {}),
            ],
          }),
        }),
        e.jsx("div", {
          className: `fixed top-0 ${
            w === "en" ? "right-0" : "left-0"
          } h-full w-[25rem] bg-white shadow-lg z-50 transform transition-transform duration-300 ${
            f
              ? "translate-x-0"
              : w === "en"
              ? "translate-x-full"
              : "-translate-x-full"
          }`,
          children: e.jsx(J, {
            footerData: d,
            contactData: r,
            currentLang: i || x,
            companyLink: g,
          }),
        }),
        f &&
          e.jsx("div", {
            onClick: () => C(!1),
            className: "fixed inset-0 bg-black opacity-45 z-40",
          }),
      ],
    });
  },
  xe = ({ companyData: r, extraPagesData: d }) => {
    var g, A;
    const o = I(),
      u = V(),
      { lang: c } = L(),
      { language: h, setLanguage: i } = N.useContext(q),
      n = c || h,
      [m, x] = N.useState(!1),
      [l, w] = N.useState(null),
      s =
        (A = (g = r == null ? void 0 : r.data) == null ? void 0 : g[0]) == null
          ? void 0
          : A.link,
      b = s && u.pathname.includes(`/${n}/${s}/category`),
      y = () => {
        x((t) => !t), w(null);
      },
      $ = (t) => {
        w(l === t ? null : t);
      },
      k = (t) => {
        const F = window.location.pathname.replace(`/${n}`, `/${t}`);
        o(F),
          i(t),
          a.changeLanguage(t),
          localStorage.setItem("language", t),
          x(!1),
          setTimeout(() => {
            window.location.reload();
          }, 100);
      },
      f = () => {
        x(!1), w(null);
      },
      C = ({ title: t, dropdownKey: p, children: F }) =>
        e.jsxs("div", {
          className: "w-full",
          children: [
            e.jsxs("button", {
              onClick: () => $(p),
              className:
                "flex justify-between items-center w-full text-white text-[1.3rem] font-[400] py-2 px-4 text-left",
              children: [
                t,
                e.jsx("span", {
                  className: "text-[1.5rem]",
                  children: l === p ? e.jsx(re, {}) : e.jsx(le, {}),
                }),
              ],
            }),
            l === p &&
              e.jsx("div", {
                className: "bg-[#004a63] w-full mt-2 rounded-lg",
                children: F,
              }),
          ],
        });
    return e.jsxs("div", {
      className: "relative",
      children: [
        e.jsx("div", {
          className: `w-full top-0 z-50 flex items-center transition-colors duration-300 ${
            b ? "relative" : "absolute"
          }`,
          style: {
            height: "5rem",
            background: b
              ? "linear-gradient(90deg, #131A3D 0%, #3345A3 100%)"
              : "transparent",
          },
          children: e.jsxs("div", {
            className: "flex justify-between items-center w-full py-4 px-4",
            children: [
              e.jsx(j, {
                to: `/${n}/${s}`,
                children: e.jsx("img", {
                  src: O,
                  alt: "Logo",
                  className: "h-[2.5rem] w-auto object-cover",
                }),
              }),
              e.jsxs("div", {
                className: `flex items-center gap-4 absolute ${
                  n === "en" ? "right-14" : "left-14"
                }`,
                children: [
                  e.jsxs("div", {
                    className: "flex items-center gap-x-2",
                    children: [
                      e.jsx("button", {
                        onClick: () => k("en"),
                        className: `cursor-pointer text-[1rem] font-[700] ${
                          n === "en" ? "text-[#FFC400]" : "text-white"
                        }`,
                        children: "EN",
                      }),
                      e.jsx("span", { className: "text-white", children: "|" }),
                      e.jsx("button", {
                        onClick: () => k("ar"),
                        className: `cursor-pointer text-[1rem] font-[700] ${
                          n === "ar" ? "text-[#FFC400]" : "text-white"
                        }`,
                        children: "AR",
                      }),
                    ],
                  }),
                  e.jsx("a", {
                    href: "https://www.in-group.iq",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: e.jsx("img", {
                      src: U,
                      className: "w-[1.5rem] h-[1.5rem]",
                      alt: "ING",
                    }),
                  }),
                  e.jsx("button", {
                    onClick: y,
                    className: `text-3xl text-white fixed ${
                      n === "en" ? "right-2" : "left-2"
                    }`,
                    children: m ? e.jsx(te, {}) : e.jsx(se, {}),
                  }),
                ],
              }),
            ],
          }),
        }),
        m &&
          e.jsx("div", {
            className: "fixed inset-0 bg-black bg-opacity-50 z-30",
            onClick: y,
          }),
        e.jsx("div", {
          className: `fixed top-0 ${
            n === "en" ? "right-0" : "left-0"
          } h-full w-[100%] bg-[#005774] z-40 transform transition-transform duration-300 ease-in-out ${
            m
              ? "translate-x-0"
              : n === "en"
              ? "translate-x-full"
              : "-translate-x-full"
          }`,
          style: { maxHeight: "100%", overflowY: "auto" },
          children: e.jsxs("div", {
            className: "flex flex-col p-6 space-y-4 mt-16",
            children: [
              s &&
                e.jsx(j, {
                  to: `/${n}/${s}`,
                  onClick: f,
                  className:
                    "text-white text-[1.3rem] font-[400] py-2 px-4 hover:bg-[#004a63] rounded-lg transition-colors",
                  children: a.t("Home"),
                }),
              e.jsx(C, {
                title: a.t("about_us"),
                dropdownKey: "about",
                children: e.jsx(T, {
                  extraPagesData: d,
                  companyLink: s,
                  currentLang: n,
                  onItemClick: f,
                  mobile: !0,
                }),
              }),
              e.jsx(C, {
                title: a.t("products"),
                dropdownKey: "products",
                children: e.jsx(B, {
                  companyLink: s,
                  currentLang: n,
                  onItemClick: f,
                  mobile: !0,
                }),
              }),
              s &&
                e.jsx(j, {
                  to: `/${n}/${s}/sales`,
                  onClick: f,
                  className:
                    "text-white text-[1.3rem] font-[400] py-2 px-4 hover:bg-[#004a63] rounded-lg transition-colors",
                  children: a.t("sales"),
                }),
              s &&
                e.jsx(C, {
                  title: a.t("media"),
                  dropdownKey: "media",
                  children: e.jsx(Q, {
                    companyLink: s,
                    currentLang: n,
                    onItemClick: f,
                    mobile: !0,
                  }),
                }),
              s &&
                e.jsx(j, {
                  to: `/${n}/${s}/suppliers`,
                  onClick: f,
                  className:
                    "text-white text-[1.3rem] font-[400] py-2 px-4 hover:bg-[#004a63] rounded-lg transition-colors",
                  children: a.t("suppliers"),
                }),
              s &&
                e.jsx(j, {
                  to: `/${n}/${s}/contact`,
                  onClick: f,
                  className:
                    "text-white text-[1.3rem] font-[400] py-2 px-4 hover:bg-[#004a63] rounded-lg transition-colors",
                  children: a.t("contact_us"),
                }),
            ],
          }),
        }),
      ],
    });
  },
  me = async () => (await K.get("/food-industry/footer")).data || [],
  ue = () => P({ queryKey: ["footer"], queryFn: me }),
  he = "assets/footerImage-CP50PVUR.png",
  ge = ({
    footerData: r,
    contactData: d,
    companyData: o,
    extraPagesData: u = [],
  }) => {
    var s, b, y, $, k, f, C, g, A;
    const { t: c } = E(),
      { lang: h } = L(),
      i =
        (b = (s = o == null ? void 0 : o.data) == null ? void 0 : s[0]) == null
          ? void 0
          : b.link,
      n = [
        {
          title: c("phone"),
          desc: (y = d == null ? void 0 : d.data) == null ? void 0 : y.phone,
        },
        {
          title: c("email"),
          desc: ($ = d == null ? void 0 : d.data) == null ? void 0 : $.email,
        },
        {
          title: c("address"),
          desc: (k = d == null ? void 0 : d.data) == null ? void 0 : k.address,
        },
      ],
      m = (t = "") => {
        const p = h || "en";
        return i ? `/${p}/${i}${t ? `/${t}` : ""}` : `/${p}${t ? `/${t}` : ""}`;
      },
      x = [
        { title: c("Home"), path: m() },
        { title: c("our_vision"), path: m("vission") },
        { title: c("our_mission"), path: m("mission") },
        { title: c("sales"), path: m("sales") },
        { title: c("video"), path: m("video") },
        { title: c("picture"), path: m("picture") },
        { title: c("suppliers"), path: m("suppliers") },
        { title: c("contact_us"), path: m("contact") },
      ],
      l =
        ((f = u == null ? void 0 : u.data) == null
          ? void 0
          : f.map((t) => ({
              title: t.title,
              path: m(`extra-page/${t.id}`),
            }))) || [],
      w = [...x, ...l];
    return e.jsxs("div", {
      className: "w-full lg:h-[35rem] mt-[4rem] py-[5rem] relative",
      style: { background: "linear-gradient(90deg, #131A3D 0%, #3345A3 100%)" },
      children: [
        e.jsxs("div", {
          className: "container1 mx-auto",
          children: [
            e.jsxs("div", {
              className: "grid lg:grid-cols-12 grid-cols-1",
              children: [
                e.jsx("div", {
                  className: "lg:col-span-8 col-span-full",
                  children: e.jsxs("div", {
                    className: "grid lg:grid-cols-12",
                    children: [
                      e.jsxs("div", {
                        className: "lg:col-span-6 col-span-full",
                        children: [
                          e.jsx(j, {
                            to: m(),
                            children: e.jsx("img", {
                              className: "w-[16rem]",
                              src:
                                (C = r == null ? void 0 : r.data) == null
                                  ? void 0
                                  : C.logo,
                              alt: "logo",
                            }),
                          }),
                          e.jsxs("div", {
                            className:
                              "mt-[1rem] text-[1.1rem] space-y-4 text-white",
                            children: [
                              e.jsx("p", {
                                className: "leading-7 lg:w-[65%] w-[100%]",
                                children:
                                  (g = r == null ? void 0 : r.data) == null
                                    ? void 0
                                    : g.description,
                              }),
                              n.map((t, p) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className:
                                      "flex gap-x-4 lg:w-[80%] w-[100%]",
                                    children: [
                                      e.jsx("p", { children: t.title }),
                                      e.jsx("p", { children: t.desc }),
                                    ],
                                  },
                                  p
                                )
                              ),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "lg:col-span-6 col-span-full",
                        children: [
                          e.jsx("p", {
                            className:
                              "text-white font-[700] text-[1.4rem] lg:mt-0 mt-[2rem]",
                            children: a.t("quick_links"),
                          }),
                          e.jsxs("div", {
                            className: "grid grid-cols-2 mt-[1.5rem]",
                            children: [
                              e.jsx("div", {
                                className: "space-y-4",
                                children: w
                                  .slice(0, Math.ceil(w.length / 2))
                                  .map((t, p) =>
                                    e.jsxs(
                                      j,
                                      {
                                        to: t.path,
                                        className:
                                          "flex gap-x-2 items-center text-white text-[1.1rem] hover:text-[#FFC400] transition-colors duration-300",
                                        children: [
                                          e.jsx("div", {
                                            className:
                                              "w-[0.4rem] h-[0.4rem] rounded-full bg-[#B2A175]",
                                          }),
                                          e.jsx("p", { children: t.title }),
                                        ],
                                      },
                                      p
                                    )
                                  ),
                              }),
                              e.jsx("div", {
                                className: "space-y-4",
                                children: w
                                  .slice(Math.ceil(w.length / 2))
                                  .map((t, p) =>
                                    e.jsxs(
                                      j,
                                      {
                                        to: t.path,
                                        className:
                                          "flex gap-x-2 items-center text-white text-[1.1rem] hover:text-[#FFC400] transition-colors duration-300",
                                        children: [
                                          e.jsx("div", {
                                            className:
                                              "w-[0.4rem] h-[0.4rem] rounded-full bg-[#B2A175]",
                                          }),
                                          e.jsx("p", { children: t.title }),
                                        ],
                                      },
                                      p
                                    )
                                  ),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                e.jsx("div", { className: "col-span-4" }),
              ],
            }),
            e.jsxs("div", {
              className:
                "lg:flex lg:flex-row flex-col lg:space-y-0 space-y-8 justify-between mt-[3.5rem]",
              children: [
                e.jsx("p", {
                  className: "text-white text-[1.1rem]",
                  children:
                    (A = r == null ? void 0 : r.data) == null
                      ? void 0
                      : A.copyright,
                }),
                e.jsx("div", {
                  className: "z-10",
                  children: e.jsx(ne, { contactData: d, color: "white" }),
                }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className: "absolute right-0 lg:bottom-8 bottom-4 lg:top-4",
          children: e.jsx("img", {
            className: "w-[19rem] lg:block md:block hidden",
            src: he,
            alt: "Footer decoration",
          }),
        }),
      ],
    });
  };
function be() {
  const { data: r } = ue(),
    { data: d } = ie(),
    { data: o } = W(),
    { data: u } = X();
  return e.jsxs("div", {
    className: "size-full relative",
    children: [
      e.jsxs(e.Fragment, {
        children: [
          e.jsx("div", {
            className: "hidden lg:block",
            children: e.jsx(de, {
              footerData: r,
              contactData: d,
              companyData: o,
              extraPagesData: u,
            }),
          }),
          e.jsx("div", {
            className: "lg:hidden md:block",
            children: e.jsx(xe, { companyData: o, extraPagesData: u }),
          }),
        ],
      }),
      e.jsx(Z, {}),
      e.jsx(ge, { companyData: o, footerData: r, contactData: d }),
    ],
  });
}
export { be as default };
