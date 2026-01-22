import {
  w as o,
  d as c,
  r as y,
  j as r,
  g as m,
  E as C,
  h as j,
  S as l,
} from "./index-CROdhhLY.js";
import { C as E, a as h } from "./certificateImage-DJ7FHyRm.js";
const G = async () =>
    (await o.get("/food-industry/our-certificate-page")).data || [],
  L = async (e = 1) =>
    (await o.get(`/food-industry/our-certificate?page=${e}`)).data || [],
  q = () => c({ queryKey: ["certificate"], queryFn: G }),
  w = (e) =>
    c({
      queryKey: ["certificates", e],
      queryFn: () => L(e),
      keepPreviousData: !0,
    }),
  k = () => {
    var s, i;
    const [e, a] = y.useState(1),
      { data: t, isLoading: n, error: d } = q(),
      { data: u, isLoading: f, error: p } = w(e),
      g = f || n,
      x = d || p;
    return g
      ? r.jsx(m, {})
      : x
      ? r.jsx(C, {})
      : r.jsxs("div", {
          children: [
            r.jsx(j, {
              description:
                (s = t == null ? void 0 : t.data) == null
                  ? void 0
                  : s.meta_description,
              title:
                (i = t == null ? void 0 : t.data) == null
                  ? void 0
                  : i.meta_title,
            }),
            r.jsx(l, {}),
            r.jsx(E, { dataCertificate: t }),
            r.jsx(h, {
              page: e,
              setPage: a,
              dataCertificate: t,
              dataCertificateGrid: u,
            }),
          ],
        });
  };
export { k as default };
