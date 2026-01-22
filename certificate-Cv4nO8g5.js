import {
  c as i,
  d as c,
  r as d,
  j as t,
  g as f,
  h as p,
  S as x,
} from "./index-CROdhhLY.js";
import { C as g, a as m } from "./certificateImage-DJ7FHyRm.js";
const y = async () => (await i.get("/our-certificate-page")).data || [],
  j = async (e = 1) => (await i.get(`/our-certificate?page=${e}`)).data || [],
  l = () => c({ queryKey: ["certificate"], queryFn: y }),
  C = (e) =>
    c({
      queryKey: ["certificates", e],
      queryFn: () => j(e),
      keepPreviousData: !0,
    }),
  G = () => {
    var r, s;
    const { data: e } = l(),
      [a, o] = d.useState(1),
      { data: n, isLoading: u } = C(a);
    return u
      ? t.jsx(f, {})
      : t.jsxs("div", {
          children: [
            t.jsx(p, {
              title:
                (r = e == null ? void 0 : e.data) == null
                  ? void 0
                  : r.meta_title,
              description:
                (s = e == null ? void 0 : e.data) == null
                  ? void 0
                  : s.meta_description,
            }),
            t.jsx(x, {}),
            t.jsx(g, { dataCertificate: e }),
            t.jsx(m, {
              page: a,
              setPage: o,
              dataCertificate: e,
              dataCertificateGrid: n,
            }),
          ],
        });
  };
export { G as default };
