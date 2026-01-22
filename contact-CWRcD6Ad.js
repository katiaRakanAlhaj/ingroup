import {
  j as s,
  i as t,
  B as x,
  g as n,
  E as d,
  h as m,
  S as j,
} from "./index-CROdhhLY.js";
import { S as p } from "./socialIcons-DeV0OrHb.js";
import { C as f } from "./contactSection-B4Loxty3.js";
import { u } from "./useFetchContact-DcZH3y_r.js";
import "./index-Dm05mDbn.js";
import "./useTranslation-vIs21dnd.js";
const a = ({ contactData: e }) =>
    s.jsxs("div", {
      className:
        "flex flex-col justify-center items-center mt-[5rem] space-y-2",
      children: [
        s.jsx("p", {
          className: "font-[700] text-[2rem] text-[#333333]",
          children: t.t("follow_us"),
        }),
        s.jsx("p", {
          className: "text-[1rem] font-[400] text-[#333333]",
          children: t.t("stay_connected"),
        }),
        s.jsx("div", {
          className: "flex gap-x-8 flex-row",
          children: s.jsx(p, { contactData: e, color: "#333333" }),
        }),
      ],
    }),
  h = ({ contactData: e }) => {
    var i, o, r;
    return s.jsx("div", {
      children: s.jsx(x, {
        image: (i = e == null ? void 0 : e.data) == null ? void 0 : i.banner,
        title: (o = e == null ? void 0 : e.data) == null ? void 0 : o.title,
        description:
          (r = e == null ? void 0 : e.data) == null ? void 0 : r.description,
      }),
    });
  },
  w = () => {
    var r, l;
    const { data: e, isLoading: i, error: o } = u();
    return i
      ? s.jsx(n, {})
      : o
      ? s.jsx(d, {})
      : s.jsxs("div", {
          children: [
            s.jsx(m, {
              title:
                (r = e == null ? void 0 : e.data) == null
                  ? void 0
                  : r.meta_title,
              description:
                (l = e == null ? void 0 : e.data) == null
                  ? void 0
                  : l.meta_description,
            }),
            s.jsx(j, {}),
            s.jsx(h, { contactData: e }),
            s.jsx(f, { contactData: e }),
            s.jsx(a, { contactData: e }),
          ],
        });
  };
export { w as default };
