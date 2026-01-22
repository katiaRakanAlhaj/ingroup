var A = (s) => {
  throw TypeError(s);
};
var M = (s, e, r) => e.has(s) || A("Cannot " + r);
var l = (s, e, r) => (
    M(s, e, "read from private field"), r ? r.call(s) : e.get(s)
  ),
  v = (s, e, r) =>
    e.has(s)
      ? A("Cannot add the same private member more than once")
      : e instanceof WeakSet
      ? e.add(s)
      : e.set(s, r),
  j = (s, e, r, i) => (
    M(s, e, "write to private field"), i ? i.call(s, r) : e.set(s, r), r
  ),
  y = (s, e, r) => (M(s, e, "access private method"), r);
import {
  m as $,
  s as k,
  n as q,
  o as I,
  p as K,
  q as Z,
  r as w,
  t as G,
  v as T,
  G as P,
  j as t,
  i as N,
  c as Q,
  M as W,
} from "./index-CROdhhLY.js";
import { u as H, F as J, z as U } from "./index-Dm05mDbn.js";
import { p as V, g as _, l as X } from "./useFetchContact-DcZH3y_r.js";
import { u as Y } from "./useTranslation-vIs21dnd.js";
var m,
  x,
  n,
  u,
  h,
  C,
  O,
  B,
  D =
    ((B = class extends $ {
      constructor(e, r) {
        super();
        v(this, h);
        v(this, m);
        v(this, x);
        v(this, n);
        v(this, u);
        j(this, m, e),
          this.setOptions(r),
          this.bindMethods(),
          y(this, h, C).call(this);
      }
      bindMethods() {
        (this.mutate = this.mutate.bind(this)),
          (this.reset = this.reset.bind(this));
      }
      setOptions(e) {
        var i;
        const r = this.options;
        (this.options = l(this, m).defaultMutationOptions(e)),
          k(this.options, r) ||
            l(this, m)
              .getMutationCache()
              .notify({
                type: "observerOptionsUpdated",
                mutation: l(this, n),
                observer: this,
              }),
          r != null &&
          r.mutationKey &&
          this.options.mutationKey &&
          q(r.mutationKey) !== q(this.options.mutationKey)
            ? this.reset()
            : ((i = l(this, n)) == null ? void 0 : i.state.status) ===
                "pending" && l(this, n).setOptions(this.options);
      }
      onUnsubscribe() {
        var e;
        this.hasListeners() ||
          (e = l(this, n)) == null ||
          e.removeObserver(this);
      }
      onMutationUpdate(e) {
        y(this, h, C).call(this), y(this, h, O).call(this, e);
      }
      getCurrentResult() {
        return l(this, x);
      }
      reset() {
        var e;
        (e = l(this, n)) == null || e.removeObserver(this),
          j(this, n, void 0),
          y(this, h, C).call(this),
          y(this, h, O).call(this);
      }
      mutate(e, r) {
        var i;
        return (
          j(this, u, r),
          (i = l(this, n)) == null || i.removeObserver(this),
          j(
            this,
            n,
            l(this, m).getMutationCache().build(l(this, m), this.options)
          ),
          l(this, n).addObserver(this),
          l(this, n).execute(e)
        );
      }
    }),
    (m = new WeakMap()),
    (x = new WeakMap()),
    (n = new WeakMap()),
    (u = new WeakMap()),
    (h = new WeakSet()),
    (C = function () {
      var r;
      const e = ((r = l(this, n)) == null ? void 0 : r.state) ?? I();
      j(this, x, {
        ...e,
        isPending: e.status === "pending",
        isSuccess: e.status === "success",
        isError: e.status === "error",
        isIdle: e.status === "idle",
        mutate: this.mutate,
        reset: this.reset,
      });
    }),
    (O = function (e) {
      K.batch(() => {
        var r, i, o, g, a, f, b, S;
        if (l(this, u) && this.hasListeners()) {
          const d = l(this, x).variables,
            p = l(this, x).context;
          (e == null ? void 0 : e.type) === "success"
            ? ((i = (r = l(this, u)).onSuccess) == null ||
                i.call(r, e.data, d, p),
              (g = (o = l(this, u)).onSettled) == null ||
                g.call(o, e.data, null, d, p))
            : (e == null ? void 0 : e.type) === "error" &&
              ((f = (a = l(this, u)).onError) == null ||
                f.call(a, e.error, d, p),
              (S = (b = l(this, u)).onSettled) == null ||
                S.call(b, void 0, e.error, d, p));
        }
        this.listeners.forEach((d) => {
          d(l(this, x));
        });
      });
    }),
    B);
function ee(s, e) {
  const r = Z(),
    [i] = w.useState(() => new D(r, s));
  w.useEffect(() => {
    i.setOptions(s);
  }, [i, s]);
  const o = w.useSyncExternalStore(
      w.useCallback((a) => i.subscribe(K.batchCalls(a)), [i]),
      () => i.getCurrentResult(),
      () => i.getCurrentResult()
    ),
    g = w.useCallback(
      (a, f) => {
        i.mutate(a, f).catch(G);
      },
      [i]
    );
  if (o.error && T(i.options.throwOnError, [o.error])) throw o.error;
  return { ...o, mutate: g, mutateAsync: o.mutate };
}
function se(s) {
  return P({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 73.4-73.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-128 128z",
        },
        child: [],
      },
    ],
  })(s);
}
function te(s) {
  return P({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-128-128c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l128-128z",
        },
        child: [],
      },
    ],
  })(s);
}
const re = ({ title: s, textTranslate: e }) =>
    t.jsx("div", {
      children: t.jsxs("button", {
        className:
          "relative cursor-pointer lg:w-[13rem] w-[10rem] lg:h-[3.5rem] h-[3rem] overflow-hidden rounded-tr-xl rounded-bl-xl px-6 flex justify-between items-center text-[1rem] group bg-[#FFC400]",
        children: [
          t.jsx("span", {
            className: `relative z-10 text-[1.2rem] font-[700] transition-all duration-500 ${
              N.language == "en" ? `group-hover:${e}` : `group-hover:-${e}`
            } text-[#333333] group-hover:text-white`,
            style: { minWidth: "max-content" },
            children: s,
          }),
          N.language == "en"
            ? t.jsx("span", {
                className:
                  "relative z-10 flex items-center transition-transform duration-500 group-hover:translate-x-32 text-[1.5rem] text-[#333333]",
                children: t.jsx(te, {}),
              })
            : t.jsx("span", {
                className:
                  "relative z-10 flex items-center transition-transform duration-500 group-hover:-translate-x-32 text-[1.5rem] text-[#333333]",
                children: t.jsx(se, {}),
              }),
          t.jsx("span", {
            className:
              "absolute inset-0 z-0 pointer-events-none w-0 transition-all duration-700 group-hover:w-full",
            style: { background: "#007BA2", left: 0 },
          }),
        ],
      }),
    }),
  ie = async (s) => await Q.post("/contact", s),
  le = () => ee({ mutationFn: ie }),
  he = ({ contactData: s }) => {
    var d, p, E, F, z, L;
    const e = [
        {
          image: V,
          text: (d = s == null ? void 0 : s.data) == null ? void 0 : d.phone,
        },
        {
          image: _,
          text: (p = s == null ? void 0 : s.data) == null ? void 0 : p.website,
        },
        {
          image: X,
          text: (E = s == null ? void 0 : s.data) == null ? void 0 : E.address,
        },
      ],
      { contactRef: r } = w.useContext(W),
      { t: i } = Y(),
      {
        register: o,
        handleSubmit: g,
        formState: { errors: a },
        reset: f,
      } = H(),
      b = le(),
      S = (c) => {
        b.mutate(c, {
          onSuccess: () => {
            f(), U.success(i("Message sent successfully!"));
          },
          onError: (R) => {
            U.error(i("Failed to send message. Please try again"));
          },
        });
      };
    return t.jsxs("div", {
      id: "contact",
      ref: r,
      className:
        "grid lg:grid-cols-12 gap-y-4 container1 mx-auto gap-x-8 lg:mt-[10rem] mt-[3rem]",
      children: [
        t.jsxs("div", {
          style: { boxShadow: "0px 0px 11px 0px #00000040" },
          className:
            "w-full p-[2rem] h-[100%] rounded-3xl lg:col-span-5 col-span-full",
          children: [
            t.jsx("h1", {
              className: "font-[700] text-[#000000] text-[1.6rem]",
              children:
                (F = s == null ? void 0 : s.data) == null ? void 0 : F.title,
            }),
            t.jsx("p", {
              className: "text-[1rem] font-[400] text-[#b62f2f]",
              children:
                (z = s == null ? void 0 : s.data) == null
                  ? void 0
                  : z.description,
            }),
            t.jsx(J, { position: "top-center", reverseOrder: !1 }),
            t.jsxs("form", {
              className: "flex flex-col space-y-4 mt-4",
              onSubmit: g(S),
              children: [
                t.jsxs("div", {
                  children: [
                    t.jsx("input", {
                      placeholder: N.t("name"),
                      style: { boxShadow: "0px 0px 4px 0px #00000040" },
                      className:
                        "w-full h-[4rem] px-[1rem] placeholder-[#959595] rounded-tr-xl rounded-bl-xl",
                      ...o("name", { required: i("name_validation") }),
                    }),
                    a.name &&
                      t.jsx("p", {
                        className: "text-red-500 text-sm mt-1",
                        children: a.name.message,
                      }),
                  ],
                }),
                t.jsxs("div", {
                  children: [
                    t.jsx("input", {
                      placeholder: N.t("email"),
                      style: { boxShadow: "0px 0px 4px 0px #00000040" },
                      className:
                        "w-full h-[4rem] px-[1rem] placeholder-[#959595] rounded-tr-xl rounded-bl-xl",
                      ...o("email", {
                        required: i("email_validation"),
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: i("Invalid email address"),
                        },
                      }),
                    }),
                    a.email &&
                      t.jsx("p", {
                        className: "text-red-500 text-sm mt-1",
                        children: a.email.message,
                      }),
                  ],
                }),
                t.jsxs("div", {
                  children: [
                    t.jsx("textarea", {
                      placeholder: N.t("message"),
                      style: { boxShadow: "0px 0px 4px 0px #00000040" },
                      className:
                        "w-full h-[10rem] p-[1rem] placeholder-[#959595] rounded-tr-xl rounded-bl-xl",
                      ...o("message", {
                        required: i("message_validation"),
                        minLength: {
                          value: 10,
                          message: i("Message must be at least 10 characters"),
                        },
                      }),
                    }),
                    a.message &&
                      t.jsx("p", {
                        className: "text-red-500 text-sm mt-1",
                        children: a.message.message,
                      }),
                  ],
                }),
                t.jsx("div", {
                  className: "flex justify-end",
                  children: t.jsx(re, {
                    textTranslate: "translate-x-26",
                    title: b.isPending ? i("Sending...") : N.t("send_it"),
                    type: "submit",
                    disabled: b.isPending,
                  }),
                }),
              ],
            }),
          ],
        }),
        t.jsxs("div", {
          className: "lg:col-span-7 col-span-full h-[35rem] relative",
          children: [
            t.jsx("iframe", {
              className: "w-full h-full",
              src:
                (L = s == null ? void 0 : s.data) == null ? void 0 : L.location,
              style: { border: 0 },
              allowFullScreen: "",
              loading: "lazy",
              referrerPolicy: "no-referrer-when-downgrade",
            }),
            t.jsx("div", {
              style: { boxShadow: "0px 0px 4px 0px #00000040" },
              className:
                "absolute p-4 w-[15rem] h-[10rem] bg-white rounded-tr-2xl rounded-bl-2xl left-1/2 top-1/4 -translate-x-1/2 ",
              children: t.jsx("div", {
                className: "flex flex-col space-y-3 mt-3",
                children: e.map((c, R) =>
                  t.jsxs(
                    "div",
                    {
                      className: "flex gap-x-2 items-center",
                      children: [
                        t.jsx("img", {
                          className:
                            "w-[0.8rem] h-[0.8rem] invert-[0] brightness-[0]",
                          src: c.image,
                        }),
                        c.image === _
                          ? t.jsx("a", {
                              href: `//${c.text}`,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className:
                                "text-[0.9rem] text-[#333333] underline",
                              children: c.text,
                            })
                          : t.jsx("p", {
                              className: "text-[0.9rem] text-[#333333]",
                              children: c.text,
                            }),
                      ],
                    },
                    R
                  )
                ),
              }),
            }),
          ],
        }),
      ],
    });
  };
export { re as B, he as C };
