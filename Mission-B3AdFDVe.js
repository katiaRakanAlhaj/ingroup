import {
  j as r,
  B as g,
  c as j,
  d as l,
  g as a,
  E as f,
  h,
  S as M,
  F as S,
  k as y,
  T as E,
} from "./index-CROdhhLY.js";
const T = ({ missionData: e }) => {
    var d, c, t;
    return r.jsx(g, {
      title: (d = e == null ? void 0 : e.data) == null ? void 0 : d.title,
      image: (c = e == null ? void 0 : e.data) == null ? void 0 : c.banner,
      description:
        (t = e == null ? void 0 : e.data) == null ? void 0 : t.description,
    });
  },
  F = async () => (await j.get("/our-mission")).data || [],
  L = () => l({ queryKey: ["mission"], queryFn: F }),
  q = () => {
    var t, n, o, s, p, i, u, x, _;
    const { data: e, isLoading: d, error: c } = L();
    return d
      ? r.jsx(a, {})
      : c
      ? r.jsx(f, {})
      : r.jsxs("div", {
          children: [
            r.jsx(h, {
              title:
                (t = e == null ? void 0 : e.data) == null
                  ? void 0
                  : t.meta_title,
              description:
                (n = e == null ? void 0 : e.data) == null
                  ? void 0
                  : n.meta_description,
            }),
            r.jsx(M, {}),
            r.jsx(T, { missionData: e }),
            r.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                r.jsx(S, {
                  image:
                    (o = e == null ? void 0 : e.data) == null
                      ? void 0
                      : o.first_section_image,
                  title:
                    (s = e == null ? void 0 : e.data) == null
                      ? void 0
                      : s.title,
                  description:
                    (p = e == null ? void 0 : e.data) == null
                      ? void 0
                      : p.first_section_description,
                }),
                r.jsx(y, {
                  image:
                    (i = e == null ? void 0 : e.data) == null
                      ? void 0
                      : i.second_section_image,
                  description:
                    (u = e == null ? void 0 : e.data) == null
                      ? void 0
                      : u.second_section_description,
                }),
                r.jsx(E, {
                  image:
                    (x = e == null ? void 0 : e.data) == null
                      ? void 0
                      : x.third_section_image,
                  description:
                    (_ = e == null ? void 0 : e.data) == null
                      ? void 0
                      : _.third_section_description,
                }),
              ],
            }),
          ],
        });
  };
export { q as default };
