import { j as s, K as g, P as b, B as u } from "./index-CROdhhLY.js";
const v = ({
    dataCertificate: l,
    dataCertificateGrid: m,
    page: o,
    setPage: r,
  }) => {
    var j, c, h;
    const p = (m == null ? void 0 : m.data) || [],
      x = m == null ? void 0 : m.meta;
    return s.jsxs("div", {
      className: "container4 mx-auto mt-[3rem]",
      children: [
        s.jsxs("div", {
          className: "flex items-center gap-x-4",
          children: [
            s.jsx("div", {
              className: "w-[4rem] h-[0.3rem] bg-[#FFC400] rounded-full",
            }),
            s.jsx("p", {
              className: "text-[2.3rem] font-[700] text-[#333333]",
              children:
                (j = l == null ? void 0 : l.data) == null ? void 0 : j.title,
            }),
          ],
        }),
        s.jsx("div", {
          className: "mt-[1.5rem]",
          children: s.jsx("p", {
            className: "text-[#333333] text-[1.1rem] font-[400]",
            children:
              (h =
                (c = l == null ? void 0 : l.data) == null
                  ? void 0
                  : c.content) == null
                ? void 0
                : h
                    .split(
                      `
`
                    )
                    .map((n, e) =>
                      s.jsxs("span", { children: [n, s.jsx("br", {})] }, e)
                    ),
          }),
        }),
        s.jsx("div", {
          className:
            "grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-6 mt-[2rem]",
          children: p.map((n, e) =>
            s.jsx(
              "img",
              {
                className: "w-full h-[24rem] object-cover",
                src: n.image,
                alt: `Certificate ${e + 1}`,
              },
              e
            )
          ),
        }),
        (x == null ? void 0 : x.last_page) > 1 &&
          s.jsxs("div", {
            className: "flex justify-center gap-x-4 items-center mt-[2rem]",
            children: [
              s.jsx("button", {
                disabled: o === 1,
                onClick: () => r((n) => n - 1),
                children: s.jsx(g, {
                  className: `text-[3rem] ${
                    o === 1 ? "text-gray-300" : "text-[#959595]"
                  }`,
                }),
              }),
              Array.from(
                { length: (x == null ? void 0 : x.last_page) || 1 },
                (n, e) => e + 1
              ).map((n) =>
                s.jsx(
                  "div",
                  {
                    onClick: () => r(n),
                    className: `w-[2.2rem] h-[2.2rem] flex items-center justify-center rounded cursor-pointer ${
                      o === n ? "bg-[#007BA2]" : ""
                    }`,
                    children: s.jsx("p", {
                      className: `font-[700] text-[2rem] ${
                        o === n ? "text-white" : "text-[#333333]"
                      }`,
                      children: n,
                    }),
                  },
                  n
                )
              ),
              s.jsx("button", {
                disabled: o === (x == null ? void 0 : x.last_page),
                onClick: () => r((n) => n + 1),
                children: s.jsx(b, {
                  className: `text-[3rem] ${
                    o === (x == null ? void 0 : x.last_page)
                      ? "text-gray-300"
                      : "text-[#005774]"
                  }`,
                }),
              }),
            ],
          }),
      ],
    });
  },
  w = ({ dataCertificate: l }) => {
    var m, o, r;
    return s.jsx(u, {
      title: (m = l == null ? void 0 : l.data) == null ? void 0 : m.title,
      image: (o = l == null ? void 0 : l.data) == null ? void 0 : o.banner,
      description:
        (r = l == null ? void 0 : l.data) == null ? void 0 : r.description,
    });
  };
export { w as C, v as a };
