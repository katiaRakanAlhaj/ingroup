import { G as i, I as f, j as l, l as v } from "./index-CROdhhLY.js";
import { T as w, a as b } from "./socialIcons-DeV0OrHb.js";
import { u as M } from "./useTranslation-vIs21dnd.js";
function L(e) {
  return i({
    attr: { viewBox: "0 0 24 24" },
    child: [
      { tag: "path", attr: { fill: "none", d: "M0 0h24v24H0V0z" }, child: [] },
      {
        tag: "path",
        attr: { d: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" },
        child: [],
      },
    ],
  })(e);
}
function N(e) {
  return i({
    attr: { viewBox: "0 0 24 24" },
    child: [
      { tag: "path", attr: { fill: "none", d: "M0 0h24v24H0V0z" }, child: [] },
      {
        tag: "path",
        attr: { d: "M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" },
        child: [],
      },
    ],
  })(e);
}
function C(e) {
  return i({
    attr: { viewBox: "0 0 24 24" },
    child: [
      { tag: "path", attr: { fill: "none", d: "M0 0h24v24H0V0z" }, child: [] },
      {
        tag: "path",
        attr: { d: "M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" },
        child: [],
      },
    ],
  })(e);
}
function I(e) {
  return i({
    attr: { viewBox: "0 0 24 24" },
    child: [
      { tag: "path", attr: { fill: "none", d: "M0 0h24v24H0V0z" }, child: [] },
      {
        tag: "path",
        attr: { d: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z" },
        child: [],
      },
    ],
  })(e);
}
const k =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAA9CAYAAACOcRgmAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAA1SURBVHgB7cmhEQAgDEPRBlXZUXpZEEbHEImvSFT+PcQbyQNgq1d8ZjAYDIbpAJ3ursws9QXnLQLZ4Nkl6QAAAABJRU5ErkJggg==",
  E = ({ footerData: e, contactData: r }) => {
    var d, n, A, m, h, o;
    const { t: s } = M(),
      a = [
        {
          Component: w,
          url: (d = r == null ? void 0 : r.data) == null ? void 0 : d.facebook,
          name: s("Facebook"),
          color: "#1877F2",
          size: 24,
        },
        {
          Component: b,
          url: (n = r == null ? void 0 : r.data) == null ? void 0 : n.linkedin,
          name: s("Linkedin"),
          color: "#0A66C2",
          size: 24,
        },
        {
          Component: f,
          url: (A = r == null ? void 0 : r.data) == null ? void 0 : A.instagram,
          name: s("Instagram"),
          color: "#E4405F",
          size: 24,
        },
      ];
    return l.jsxs("div", {
      className: "flex flex-col justify-between p-8",
      children: [
        l.jsx("img", { className: "w-[15rem]", src: v, alt: "logo" }),
        l.jsx("p", {
          className: "font-[400] text-[#333333] text-[1rem] mt-[0.9rem]",
          children:
            (m = e == null ? void 0 : e.data) == null ? void 0 : m.description,
        }),
        l.jsx("div", {
          className: "mt-[3.5rem]",
          children: a.map(
            ({ Component: p, url: t, name: c, color: g, size: x }, u) =>
              t &&
              l.jsxs(
                "a",
                {
                  href: t,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex gap-x-4 items-center mb-[1rem]",
                  children: [
                    l.jsx(p, {
                      size: x,
                      color: g,
                      className: "cursor-pointer",
                    }),
                    l.jsx("p", {
                      className: "text-[#000000] font-[400] text-[1.5rem]",
                      children: c,
                    }),
                  ],
                },
                u
              )
          ),
        }),
        l.jsxs("div", {
          className: "mt-[3.5rem]",
          children: [
            l.jsx("p", {
              className: "text-[#005774] font-[700] text-[1.5rem]",
              children:
                (h = r == null ? void 0 : r.data) == null ? void 0 : h.phone,
            }),
            l.jsx("p", {
              children:
                (o = r == null ? void 0 : r.data) == null ? void 0 : o.email,
            }),
          ],
        }),
      ],
    });
  };
function H(e) {
  return i({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z",
        },
        child: [],
      },
    ],
  })(e);
}
function Q(e) {
  return i({
    attr: { viewBox: "0 0 352 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z",
        },
        child: [],
      },
    ],
  })(e);
}
export { Q as F, C as M, E as S, N as a, H as b, I as c, L as d, k as l };
