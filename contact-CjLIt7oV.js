import {
  j as d,
  i as A,
  D as pe,
  w as on,
  g as sn,
  E as cn,
  S as un,
  h as an,
} from "./index-CROdhhLY.js";
import {
  g as re,
  s as ne,
  a as Ne,
  u as ln,
  F as dn,
  z as me,
} from "./index-Dm05mDbn.js";
import { g as fn } from "./global-CIkbgJg4.js";
import { S as hn } from "./socialIcons-DeV0OrHb.js";
import { u as pn } from "./useTranslation-vIs21dnd.js";
import { u as mn } from "./useFetchContact-BSV34DZO.js";
const ge = (e, n, t) => {
    if (e && "reportValidity" in e) {
      const r = re(t, n);
      e.setCustomValidity((r && r.message) || ""), e.reportValidity();
    }
  },
  oe = (e, n) => {
    for (const t in n.fields) {
      const r = n.fields[t];
      r && r.ref && "reportValidity" in r.ref
        ? ge(r.ref, t, e)
        : r && r.refs && r.refs.forEach((o) => ge(o, t, e));
    }
  },
  _e = (e, n) => {
    n.shouldUseNativeValidation && oe(e, n);
    const t = {};
    for (const r in e) {
      const o = re(n.fields, r),
        i = Object.assign(e[r] || {}, { ref: o && o.ref });
      if (gn(n.names || Object.keys(e), r)) {
        const s = Object.assign({}, re(t, r));
        ne(s, "root", i), ne(t, r, s);
      } else ne(t, r, i);
    }
    return t;
  },
  gn = (e, n) => {
    const t = ve(n);
    return e.some((r) => ve(r).match(`^${t}\\.\\d+`));
  };
function ve(e) {
  return e.replace(/\]|\[/g, "");
}
function u(e, n, t) {
  function r(c, a) {
    var l;
    Object.defineProperty(c, "_zod", { value: c._zod ?? {}, enumerable: !1 }),
      (l = c._zod).traits ?? (l.traits = new Set()),
      c._zod.traits.add(e),
      n(c, a);
    for (const f in s.prototype)
      f in c || Object.defineProperty(c, f, { value: s.prototype[f].bind(c) });
    (c._zod.constr = s), (c._zod.def = a);
  }
  const o = (t == null ? void 0 : t.Parent) ?? Object;
  class i extends o {}
  Object.defineProperty(i, "name", { value: e });
  function s(c) {
    var a;
    const l = t != null && t.Parent ? new i() : this;
    r(l, c), (a = l._zod).deferred ?? (a.deferred = []);
    for (const f of l._zod.deferred) f();
    return l;
  }
  return (
    Object.defineProperty(s, "init", { value: r }),
    Object.defineProperty(s, Symbol.hasInstance, {
      value: (c) => {
        var a, l;
        return t != null && t.Parent && c instanceof t.Parent
          ? !0
          : (l =
              (a = c == null ? void 0 : c._zod) == null ? void 0 : a.traits) ==
            null
          ? void 0
          : l.has(e);
      },
    }),
    Object.defineProperty(s, "name", { value: e }),
    s
  );
}
class R extends Error {
  constructor() {
    super(
      "Encountered Promise during synchronous parse. Use .parseAsync() instead."
    );
  }
}
class Fe extends Error {
  constructor(n) {
    super(`Encountered unidirectional transform during encode: ${n}`),
      (this.name = "ZodEncodeError");
  }
}
const De = {};
function P(e) {
  return De;
}
function _n(e) {
  const n = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e)
    .filter(([r, o]) => n.indexOf(+r) === -1)
    .map(([r, o]) => o);
}
function se(e, n) {
  return typeof n == "bigint" ? n.toString() : n;
}
function ue(e) {
  return {
    get value() {
      {
        const n = e();
        return Object.defineProperty(this, "value", { value: n }), n;
      }
    },
  };
}
function ae(e) {
  return e == null;
}
function le(e) {
  const n = e.startsWith("^") ? 1 : 0,
    t = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(n, t);
}
const we = Symbol("evaluating");
function m(e, n, t) {
  let r;
  Object.defineProperty(e, n, {
    get() {
      if (r !== we) return r === void 0 && ((r = we), (r = t())), r;
    },
    set(o) {
      Object.defineProperty(e, n, { value: o });
    },
    configurable: !0,
  });
}
function O(e, n, t) {
  Object.defineProperty(e, n, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function T(...e) {
  const n = {};
  for (const t of e) {
    const r = Object.getOwnPropertyDescriptors(t);
    Object.assign(n, r);
  }
  return Object.defineProperties({}, n);
}
function ze(e) {
  return JSON.stringify(e);
}
const Le =
  "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function V(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const vn = ue(() => {
  var e;
  if (
    typeof navigator < "u" &&
    (e = navigator == null ? void 0 : navigator.userAgent) != null &&
    e.includes("Cloudflare")
  )
    return !1;
  try {
    const n = Function;
    return new n(""), !0;
  } catch {
    return !1;
  }
});
function N(e) {
  if (V(e) === !1) return !1;
  const n = e.constructor;
  if (n === void 0) return !0;
  const t = n.prototype;
  return !(
    V(t) === !1 ||
    Object.prototype.hasOwnProperty.call(t, "isPrototypeOf") === !1
  );
}
function Be(e) {
  return N(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
const wn = new Set(["string", "number", "symbol"]);
function q(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function E(e, n, t) {
  const r = new e._zod.constr(n ?? e._zod.def);
  return (!n || (t != null && t.parent)) && (r._zod.parent = e), r;
}
function h(e) {
  const n = e;
  if (!n) return {};
  if (typeof n == "string") return { error: () => n };
  if ((n == null ? void 0 : n.message) !== void 0) {
    if ((n == null ? void 0 : n.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    n.error = n.message;
  }
  return (
    delete n.message,
    typeof n.error == "string" ? { ...n, error: () => n.error } : n
  );
}
function zn(e) {
  return Object.keys(e).filter(
    (n) => e[n]._zod.optin === "optional" && e[n]._zod.optout === "optional"
  );
}
function bn(e, n) {
  const t = e._zod.def,
    r = T(e._zod.def, {
      get shape() {
        const o = {};
        for (const i in n) {
          if (!(i in t.shape)) throw new Error(`Unrecognized key: "${i}"`);
          n[i] && (o[i] = t.shape[i]);
        }
        return O(this, "shape", o), o;
      },
      checks: [],
    });
  return E(e, r);
}
function kn(e, n) {
  const t = e._zod.def,
    r = T(e._zod.def, {
      get shape() {
        const o = { ...e._zod.def.shape };
        for (const i in n) {
          if (!(i in t.shape)) throw new Error(`Unrecognized key: "${i}"`);
          n[i] && delete o[i];
        }
        return O(this, "shape", o), o;
      },
      checks: [],
    });
  return E(e, r);
}
function Zn(e, n) {
  if (!N(n))
    throw new Error("Invalid input to extend: expected a plain object");
  const t = e._zod.def.checks;
  if (t && t.length > 0)
    throw new Error(
      "Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead."
    );
  const o = T(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape, ...n };
      return O(this, "shape", i), i;
    },
    checks: [],
  });
  return E(e, o);
}
function yn(e, n) {
  if (!N(n))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const t = {
    ...e._zod.def,
    get shape() {
      const r = { ...e._zod.def.shape, ...n };
      return O(this, "shape", r), r;
    },
    checks: e._zod.def.checks,
  };
  return E(e, t);
}
function An(e, n) {
  const t = T(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...n._zod.def.shape };
      return O(this, "shape", r), r;
    },
    get catchall() {
      return n._zod.def.catchall;
    },
    checks: [],
  });
  return E(e, t);
}
function $n(e, n, t) {
  const r = T(n._zod.def, {
    get shape() {
      const o = n._zod.def.shape,
        i = { ...o };
      if (t)
        for (const s in t) {
          if (!(s in o)) throw new Error(`Unrecognized key: "${s}"`);
          t[s] &&
            (i[s] = e ? new e({ type: "optional", innerType: o[s] }) : o[s]);
        }
      else
        for (const s in o)
          i[s] = e ? new e({ type: "optional", innerType: o[s] }) : o[s];
      return O(this, "shape", i), i;
    },
    checks: [],
  });
  return E(n, r);
}
function jn(e, n, t) {
  const r = T(n._zod.def, {
    get shape() {
      const o = n._zod.def.shape,
        i = { ...o };
      if (t)
        for (const s in t) {
          if (!(s in i)) throw new Error(`Unrecognized key: "${s}"`);
          t[s] && (i[s] = new e({ type: "nonoptional", innerType: o[s] }));
        }
      else
        for (const s in o)
          i[s] = new e({ type: "nonoptional", innerType: o[s] });
      return O(this, "shape", i), i;
    },
    checks: [],
  });
  return E(n, r);
}
function C(e, n = 0) {
  var t;
  if (e.aborted === !0) return !0;
  for (let r = n; r < e.issues.length; r++)
    if (((t = e.issues[r]) == null ? void 0 : t.continue) !== !0) return !0;
  return !1;
}
function Me(e, n) {
  return n.map((t) => {
    var r;
    return (r = t).path ?? (r.path = []), t.path.unshift(e), t;
  });
}
function L(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.message;
}
function S(e, n, t) {
  var o, i, s, c, a, l;
  const r = { ...e, path: e.path ?? [] };
  if (!e.message) {
    const f =
      L(
        (s =
          (i = (o = e.inst) == null ? void 0 : o._zod.def) == null
            ? void 0
            : i.error) == null
          ? void 0
          : s.call(i, e)
      ) ??
      L((c = n == null ? void 0 : n.error) == null ? void 0 : c.call(n, e)) ??
      L((a = t.customError) == null ? void 0 : a.call(t, e)) ??
      L((l = t.localeError) == null ? void 0 : l.call(t, e)) ??
      "Invalid input";
    r.message = f;
  }
  return (
    delete r.inst,
    delete r.continue,
    (n != null && n.reportInput) || delete r.input,
    r
  );
}
function de(e) {
  return Array.isArray(e)
    ? "array"
    : typeof e == "string"
    ? "string"
    : "unknown";
}
function F(...e) {
  const [n, t, r] = e;
  return typeof n == "string"
    ? { message: n, code: "custom", input: t, inst: r }
    : { ...n };
}
const We = (e, n) => {
    (e.name = "$ZodError"),
      Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
      Object.defineProperty(e, "issues", { value: n, enumerable: !1 }),
      (e.message = JSON.stringify(n, se, 2)),
      Object.defineProperty(e, "toString", {
        value: () => e.message,
        enumerable: !1,
      });
  },
  fe = u("$ZodError", We),
  G = u("$ZodError", We, { Parent: Error });
function xn(e, n = (t) => t.message) {
  const t = {},
    r = [];
  for (const o of e.issues)
    o.path.length > 0
      ? ((t[o.path[0]] = t[o.path[0]] || []), t[o.path[0]].push(n(o)))
      : r.push(n(o));
  return { formErrors: r, fieldErrors: t };
}
function En(e, n) {
  const t =
      n ||
      function (i) {
        return i.message;
      },
    r = { _errors: [] },
    o = (i) => {
      for (const s of i.issues)
        if (s.code === "invalid_union" && s.errors.length)
          s.errors.map((c) => o({ issues: c }));
        else if (s.code === "invalid_key") o({ issues: s.issues });
        else if (s.code === "invalid_element") o({ issues: s.issues });
        else if (s.path.length === 0) r._errors.push(t(s));
        else {
          let c = r,
            a = 0;
          for (; a < s.path.length; ) {
            const l = s.path[a];
            a === s.path.length - 1
              ? ((c[l] = c[l] || { _errors: [] }), c[l]._errors.push(t(s)))
              : (c[l] = c[l] || { _errors: [] }),
              (c = c[l]),
              a++;
          }
        }
    };
  return o(e), r;
}
const Q = (e) => (n, t, r, o) => {
    const i = r ? Object.assign(r, { async: !1 }) : { async: !1 },
      s = n._zod.run({ value: t, issues: [] }, i);
    if (s instanceof Promise) throw new R();
    if (s.issues.length) {
      const c = new ((o == null ? void 0 : o.Err) ?? e)(
        s.issues.map((a) => S(a, i, P()))
      );
      throw (Le(c, o == null ? void 0 : o.callee), c);
    }
    return s.value;
  },
  In = Q(G),
  H = (e) => async (n, t, r, o) => {
    const i = r ? Object.assign(r, { async: !0 }) : { async: !0 };
    let s = n._zod.run({ value: t, issues: [] }, i);
    if ((s instanceof Promise && (s = await s), s.issues.length)) {
      const c = new ((o == null ? void 0 : o.Err) ?? e)(
        s.issues.map((a) => S(a, i, P()))
      );
      throw (Le(c, o == null ? void 0 : o.callee), c);
    }
    return s.value;
  },
  Pn = H(G),
  Y = (e) => (n, t, r) => {
    const o = r ? { ...r, async: !1 } : { async: !1 },
      i = n._zod.run({ value: t, issues: [] }, o);
    if (i instanceof Promise) throw new R();
    return i.issues.length
      ? { success: !1, error: new (e ?? fe)(i.issues.map((s) => S(s, o, P()))) }
      : { success: !0, data: i.value };
  },
  Sn = Y(G),
  X = (e) => async (n, t, r) => {
    const o = r ? Object.assign(r, { async: !0 }) : { async: !0 };
    let i = n._zod.run({ value: t, issues: [] }, o);
    return (
      i instanceof Promise && (i = await i),
      i.issues.length
        ? { success: !1, error: new e(i.issues.map((s) => S(s, o, P()))) }
        : { success: !0, data: i.value }
    );
  },
  On = X(G),
  Tn = (e) => (n, t, r) => {
    const o = r
      ? Object.assign(r, { direction: "backward" })
      : { direction: "backward" };
    return Q(e)(n, t, o);
  },
  Cn = (e) => (n, t, r) => Q(e)(n, t, r),
  Rn = (e) => async (n, t, r) => {
    const o = r
      ? Object.assign(r, { direction: "backward" })
      : { direction: "backward" };
    return H(e)(n, t, o);
  },
  Un = (e) => async (n, t, r) => H(e)(n, t, r),
  Nn = (e) => (n, t, r) => {
    const o = r
      ? Object.assign(r, { direction: "backward" })
      : { direction: "backward" };
    return Y(e)(n, t, o);
  },
  Fn = (e) => (n, t, r) => Y(e)(n, t, r),
  Dn = (e) => async (n, t, r) => {
    const o = r
      ? Object.assign(r, { direction: "backward" })
      : { direction: "backward" };
    return X(e)(n, t, o);
  },
  Ln = (e) => async (n, t, r) => X(e)(n, t, r),
  Bn = /^[cC][^\s-]{8,}$/,
  Mn = /^[0-9a-z]+$/,
  Wn = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  Vn = /^[0-9a-vA-V]{20}$/,
  Jn = /^[A-Za-z0-9]{27}$/,
  Kn = /^[a-zA-Z0-9_-]{21}$/,
  qn =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  Gn =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  be = (e) =>
    e
      ? new RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Qn =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Hn = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Yn() {
  return new RegExp(Hn, "u");
}
const Xn =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  et =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  nt =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  tt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  rt =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  Ve = /^[A-Za-z0-9_-]*$/,
  ot =
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  st = /^\+(?:[0-9]){6,14}[0-9]$/,
  Je =
    "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
  it = new RegExp(`^${Je}$`);
function Ke(e) {
  const n = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number"
    ? e.precision === -1
      ? `${n}`
      : e.precision === 0
      ? `${n}:[0-5]\\d`
      : `${n}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${n}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ct(e) {
  return new RegExp(`^${Ke(e)}$`);
}
function ut(e) {
  const n = Ke({ precision: e.precision }),
    t = ["Z"];
  e.local && t.push(""),
    e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${n}(?:${t.join("|")})`;
  return new RegExp(`^${Je}T(?:${r})$`);
}
const at = (e) => {
    const n = e
      ? `[\\s\\S]{${(e == null ? void 0 : e.minimum) ?? 0},${
          (e == null ? void 0 : e.maximum) ?? ""
        }}`
      : "[\\s\\S]*";
    return new RegExp(`^${n}$`);
  },
  lt = /^[^A-Z]*$/,
  dt = /^[^a-z]*$/,
  j = u("$ZodCheck", (e, n) => {
    var t;
    e._zod ?? (e._zod = {}),
      (e._zod.def = n),
      (t = e._zod).onattach ?? (t.onattach = []);
  }),
  ft = u("$ZodCheckMaxLength", (e, n) => {
    var t;
    j.init(e, n),
      (t = e._zod.def).when ??
        (t.when = (r) => {
          const o = r.value;
          return !ae(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((r) => {
        const o = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
        n.maximum < o && (r._zod.bag.maximum = n.maximum);
      }),
      (e._zod.check = (r) => {
        const o = r.value;
        if (o.length <= n.maximum) return;
        const s = de(o);
        r.issues.push({
          origin: s,
          code: "too_big",
          maximum: n.maximum,
          inclusive: !0,
          input: o,
          inst: e,
          continue: !n.abort,
        });
      });
  }),
  ht = u("$ZodCheckMinLength", (e, n) => {
    var t;
    j.init(e, n),
      (t = e._zod.def).when ??
        (t.when = (r) => {
          const o = r.value;
          return !ae(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((r) => {
        const o = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
        n.minimum > o && (r._zod.bag.minimum = n.minimum);
      }),
      (e._zod.check = (r) => {
        const o = r.value;
        if (o.length >= n.minimum) return;
        const s = de(o);
        r.issues.push({
          origin: s,
          code: "too_small",
          minimum: n.minimum,
          inclusive: !0,
          input: o,
          inst: e,
          continue: !n.abort,
        });
      });
  }),
  pt = u("$ZodCheckLengthEquals", (e, n) => {
    var t;
    j.init(e, n),
      (t = e._zod.def).when ??
        (t.when = (r) => {
          const o = r.value;
          return !ae(o) && o.length !== void 0;
        }),
      e._zod.onattach.push((r) => {
        const o = r._zod.bag;
        (o.minimum = n.length), (o.maximum = n.length), (o.length = n.length);
      }),
      (e._zod.check = (r) => {
        const o = r.value,
          i = o.length;
        if (i === n.length) return;
        const s = de(o),
          c = i > n.length;
        r.issues.push({
          origin: s,
          ...(c
            ? { code: "too_big", maximum: n.length }
            : { code: "too_small", minimum: n.length }),
          inclusive: !0,
          exact: !0,
          input: r.value,
          inst: e,
          continue: !n.abort,
        });
      });
  }),
  ee = u("$ZodCheckStringFormat", (e, n) => {
    var t, r;
    j.init(e, n),
      e._zod.onattach.push((o) => {
        const i = o._zod.bag;
        (i.format = n.format),
          n.pattern &&
            (i.patterns ?? (i.patterns = new Set()), i.patterns.add(n.pattern));
      }),
      n.pattern
        ? (t = e._zod).check ??
          (t.check = (o) => {
            (n.pattern.lastIndex = 0),
              !n.pattern.test(o.value) &&
                o.issues.push({
                  origin: "string",
                  code: "invalid_format",
                  format: n.format,
                  input: o.value,
                  ...(n.pattern ? { pattern: n.pattern.toString() } : {}),
                  inst: e,
                  continue: !n.abort,
                });
          })
        : (r = e._zod).check ?? (r.check = () => {});
  }),
  mt = u("$ZodCheckRegex", (e, n) => {
    ee.init(e, n),
      (e._zod.check = (t) => {
        (n.pattern.lastIndex = 0),
          !n.pattern.test(t.value) &&
            t.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "regex",
              input: t.value,
              pattern: n.pattern.toString(),
              inst: e,
              continue: !n.abort,
            });
      });
  }),
  gt = u("$ZodCheckLowerCase", (e, n) => {
    n.pattern ?? (n.pattern = lt), ee.init(e, n);
  }),
  _t = u("$ZodCheckUpperCase", (e, n) => {
    n.pattern ?? (n.pattern = dt), ee.init(e, n);
  }),
  vt = u("$ZodCheckIncludes", (e, n) => {
    j.init(e, n);
    const t = q(n.includes),
      r = new RegExp(
        typeof n.position == "number" ? `^.{${n.position}}${t}` : t
      );
    (n.pattern = r),
      e._zod.onattach.push((o) => {
        const i = o._zod.bag;
        i.patterns ?? (i.patterns = new Set()), i.patterns.add(r);
      }),
      (e._zod.check = (o) => {
        o.value.includes(n.includes, n.position) ||
          o.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: n.includes,
            input: o.value,
            inst: e,
            continue: !n.abort,
          });
      });
  }),
  wt = u("$ZodCheckStartsWith", (e, n) => {
    j.init(e, n);
    const t = new RegExp(`^${q(n.prefix)}.*`);
    n.pattern ?? (n.pattern = t),
      e._zod.onattach.push((r) => {
        const o = r._zod.bag;
        o.patterns ?? (o.patterns = new Set()), o.patterns.add(t);
      }),
      (e._zod.check = (r) => {
        r.value.startsWith(n.prefix) ||
          r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: n.prefix,
            input: r.value,
            inst: e,
            continue: !n.abort,
          });
      });
  }),
  zt = u("$ZodCheckEndsWith", (e, n) => {
    j.init(e, n);
    const t = new RegExp(`.*${q(n.suffix)}$`);
    n.pattern ?? (n.pattern = t),
      e._zod.onattach.push((r) => {
        const o = r._zod.bag;
        o.patterns ?? (o.patterns = new Set()), o.patterns.add(t);
      }),
      (e._zod.check = (r) => {
        r.value.endsWith(n.suffix) ||
          r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: n.suffix,
            input: r.value,
            inst: e,
            continue: !n.abort,
          });
      });
  }),
  bt = u("$ZodCheckOverwrite", (e, n) => {
    j.init(e, n),
      (e._zod.check = (t) => {
        t.value = n.tx(t.value);
      });
  });
class kt {
  constructor(n = []) {
    (this.content = []), (this.indent = 0), this && (this.args = n);
  }
  indented(n) {
    (this.indent += 1), n(this), (this.indent -= 1);
  }
  write(n) {
    if (typeof n == "function") {
      n(this, { execution: "sync" }), n(this, { execution: "async" });
      return;
    }
    const r = n
        .split(
          `
`
        )
        .filter((s) => s),
      o = Math.min(...r.map((s) => s.length - s.trimStart().length)),
      i = r.map((s) => s.slice(o)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of i) this.content.push(s);
  }
  compile() {
    const n = Function,
      t = this == null ? void 0 : this.args,
      o = [
        ...((this == null ? void 0 : this.content) ?? [""]).map(
          (i) => `  ${i}`
        ),
      ];
    return new n(
      ...t,
      o.join(`
`)
    );
  }
}
const Zt = { major: 4, minor: 1, patch: 11 },
  b = u("$ZodType", (e, n) => {
    var o;
    var t;
    e ?? (e = {}),
      (e._zod.def = n),
      (e._zod.bag = e._zod.bag || {}),
      (e._zod.version = Zt);
    const r = [...(e._zod.def.checks ?? [])];
    e._zod.traits.has("$ZodCheck") && r.unshift(e);
    for (const i of r) for (const s of i._zod.onattach) s(e);
    if (r.length === 0)
      (t = e._zod).deferred ?? (t.deferred = []),
        (o = e._zod.deferred) == null ||
          o.push(() => {
            e._zod.run = e._zod.parse;
          });
    else {
      const i = (c, a, l) => {
          let f = C(c),
            p;
          for (const g of a) {
            if (g._zod.def.when) {
              if (!g._zod.def.when(c)) continue;
            } else if (f) continue;
            const _ = c.issues.length,
              Z = g._zod.check(c);
            if (Z instanceof Promise && (l == null ? void 0 : l.async) === !1)
              throw new R();
            if (p || Z instanceof Promise)
              p = (p ?? Promise.resolve()).then(async () => {
                await Z, c.issues.length !== _ && (f || (f = C(c, _)));
              });
            else {
              if (c.issues.length === _) continue;
              f || (f = C(c, _));
            }
          }
          return p ? p.then(() => c) : c;
        },
        s = (c, a, l) => {
          if (C(c)) return (c.aborted = !0), c;
          const f = i(a, r, l);
          if (f instanceof Promise) {
            if (l.async === !1) throw new R();
            return f.then((p) => e._zod.parse(p, l));
          }
          return e._zod.parse(f, l);
        };
      e._zod.run = (c, a) => {
        if (a.skipChecks) return e._zod.parse(c, a);
        if (a.direction === "backward") {
          const f = e._zod.parse(
            { value: c.value, issues: [] },
            { ...a, skipChecks: !0 }
          );
          return f instanceof Promise ? f.then((p) => s(p, c, a)) : s(f, c, a);
        }
        const l = e._zod.parse(c, a);
        if (l instanceof Promise) {
          if (a.async === !1) throw new R();
          return l.then((f) => i(f, r, a));
        }
        return i(l, r, a);
      };
    }
    e["~standard"] = {
      validate: (i) => {
        var s;
        try {
          const c = Sn(e, i);
          return c.success
            ? { value: c.data }
            : { issues: (s = c.error) == null ? void 0 : s.issues };
        } catch {
          return On(e, i).then((a) => {
            var l;
            return a.success
              ? { value: a.data }
              : { issues: (l = a.error) == null ? void 0 : l.issues };
          });
        }
      },
      vendor: "zod",
      version: 1,
    };
  }),
  he = u("$ZodString", (e, n) => {
    var t;
    b.init(e, n),
      (e._zod.pattern =
        [
          ...(((t = e == null ? void 0 : e._zod.bag) == null
            ? void 0
            : t.patterns) ?? []),
        ].pop() ?? at(e._zod.bag)),
      (e._zod.parse = (r, o) => {
        if (n.coerce)
          try {
            r.value = String(r.value);
          } catch {}
        return (
          typeof r.value == "string" ||
            r.issues.push({
              expected: "string",
              code: "invalid_type",
              input: r.value,
              inst: e,
            }),
          r
        );
      });
  }),
  v = u("$ZodStringFormat", (e, n) => {
    ee.init(e, n), he.init(e, n);
  }),
  yt = u("$ZodGUID", (e, n) => {
    n.pattern ?? (n.pattern = Gn), v.init(e, n);
  }),
  At = u("$ZodUUID", (e, n) => {
    if (n.version) {
      const r = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        n.version
      ];
      if (r === void 0) throw new Error(`Invalid UUID version: "${n.version}"`);
      n.pattern ?? (n.pattern = be(r));
    } else n.pattern ?? (n.pattern = be());
    v.init(e, n);
  }),
  $t = u("$ZodEmail", (e, n) => {
    n.pattern ?? (n.pattern = Qn), v.init(e, n);
  }),
  jt = u("$ZodURL", (e, n) => {
    v.init(e, n),
      (e._zod.check = (t) => {
        try {
          const r = t.value.trim(),
            o = new URL(r);
          n.hostname &&
            ((n.hostname.lastIndex = 0),
            n.hostname.test(o.hostname) ||
              t.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid hostname",
                pattern: ot.source,
                input: t.value,
                inst: e,
                continue: !n.abort,
              })),
            n.protocol &&
              ((n.protocol.lastIndex = 0),
              n.protocol.test(
                o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol
              ) ||
                t.issues.push({
                  code: "invalid_format",
                  format: "url",
                  note: "Invalid protocol",
                  pattern: n.protocol.source,
                  input: t.value,
                  inst: e,
                  continue: !n.abort,
                })),
            n.normalize ? (t.value = o.href) : (t.value = r);
          return;
        } catch {
          t.issues.push({
            code: "invalid_format",
            format: "url",
            input: t.value,
            inst: e,
            continue: !n.abort,
          });
        }
      });
  }),
  xt = u("$ZodEmoji", (e, n) => {
    n.pattern ?? (n.pattern = Yn()), v.init(e, n);
  }),
  Et = u("$ZodNanoID", (e, n) => {
    n.pattern ?? (n.pattern = Kn), v.init(e, n);
  }),
  It = u("$ZodCUID", (e, n) => {
    n.pattern ?? (n.pattern = Bn), v.init(e, n);
  }),
  Pt = u("$ZodCUID2", (e, n) => {
    n.pattern ?? (n.pattern = Mn), v.init(e, n);
  }),
  St = u("$ZodULID", (e, n) => {
    n.pattern ?? (n.pattern = Wn), v.init(e, n);
  }),
  Ot = u("$ZodXID", (e, n) => {
    n.pattern ?? (n.pattern = Vn), v.init(e, n);
  }),
  Tt = u("$ZodKSUID", (e, n) => {
    n.pattern ?? (n.pattern = Jn), v.init(e, n);
  }),
  Ct = u("$ZodISODateTime", (e, n) => {
    n.pattern ?? (n.pattern = ut(n)), v.init(e, n);
  }),
  Rt = u("$ZodISODate", (e, n) => {
    n.pattern ?? (n.pattern = it), v.init(e, n);
  }),
  Ut = u("$ZodISOTime", (e, n) => {
    n.pattern ?? (n.pattern = ct(n)), v.init(e, n);
  }),
  Nt = u("$ZodISODuration", (e, n) => {
    n.pattern ?? (n.pattern = qn), v.init(e, n);
  }),
  Ft = u("$ZodIPv4", (e, n) => {
    n.pattern ?? (n.pattern = Xn),
      v.init(e, n),
      e._zod.onattach.push((t) => {
        const r = t._zod.bag;
        r.format = "ipv4";
      });
  }),
  Dt = u("$ZodIPv6", (e, n) => {
    n.pattern ?? (n.pattern = et),
      v.init(e, n),
      e._zod.onattach.push((t) => {
        const r = t._zod.bag;
        r.format = "ipv6";
      }),
      (e._zod.check = (t) => {
        try {
          new URL(`http://[${t.value}]`);
        } catch {
          t.issues.push({
            code: "invalid_format",
            format: "ipv6",
            input: t.value,
            inst: e,
            continue: !n.abort,
          });
        }
      });
  }),
  Lt = u("$ZodCIDRv4", (e, n) => {
    n.pattern ?? (n.pattern = nt), v.init(e, n);
  }),
  Bt = u("$ZodCIDRv6", (e, n) => {
    n.pattern ?? (n.pattern = tt),
      v.init(e, n),
      (e._zod.check = (t) => {
        const r = t.value.split("/");
        try {
          if (r.length !== 2) throw new Error();
          const [o, i] = r;
          if (!i) throw new Error();
          const s = Number(i);
          if (`${s}` !== i) throw new Error();
          if (s < 0 || s > 128) throw new Error();
          new URL(`http://[${o}]`);
        } catch {
          t.issues.push({
            code: "invalid_format",
            format: "cidrv6",
            input: t.value,
            inst: e,
            continue: !n.abort,
          });
        }
      });
  });
function qe(e) {
  if (e === "") return !0;
  if (e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Mt = u("$ZodBase64", (e, n) => {
  n.pattern ?? (n.pattern = rt),
    v.init(e, n),
    e._zod.onattach.push((t) => {
      t._zod.bag.contentEncoding = "base64";
    }),
    (e._zod.check = (t) => {
      qe(t.value) ||
        t.issues.push({
          code: "invalid_format",
          format: "base64",
          input: t.value,
          inst: e,
          continue: !n.abort,
        });
    });
});
function Wt(e) {
  if (!Ve.test(e)) return !1;
  const n = e.replace(/[-_]/g, (r) => (r === "-" ? "+" : "/")),
    t = n.padEnd(Math.ceil(n.length / 4) * 4, "=");
  return qe(t);
}
const Vt = u("$ZodBase64URL", (e, n) => {
    n.pattern ?? (n.pattern = Ve),
      v.init(e, n),
      e._zod.onattach.push((t) => {
        t._zod.bag.contentEncoding = "base64url";
      }),
      (e._zod.check = (t) => {
        Wt(t.value) ||
          t.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: t.value,
            inst: e,
            continue: !n.abort,
          });
      });
  }),
  Jt = u("$ZodE164", (e, n) => {
    n.pattern ?? (n.pattern = st), v.init(e, n);
  });
function Kt(e, n = null) {
  try {
    const t = e.split(".");
    if (t.length !== 3) return !1;
    const [r] = t;
    if (!r) return !1;
    const o = JSON.parse(atob(r));
    return !(
      ("typ" in o && (o == null ? void 0 : o.typ) !== "JWT") ||
      !o.alg ||
      (n && (!("alg" in o) || o.alg !== n))
    );
  } catch {
    return !1;
  }
}
const qt = u("$ZodJWT", (e, n) => {
    v.init(e, n),
      (e._zod.check = (t) => {
        Kt(t.value, n.alg) ||
          t.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: t.value,
            inst: e,
            continue: !n.abort,
          });
      });
  }),
  Gt = u("$ZodUnknown", (e, n) => {
    b.init(e, n), (e._zod.parse = (t) => t);
  }),
  Qt = u("$ZodNever", (e, n) => {
    b.init(e, n),
      (e._zod.parse = (t, r) => (
        t.issues.push({
          expected: "never",
          code: "invalid_type",
          input: t.value,
          inst: e,
        }),
        t
      ));
  });
function ke(e, n, t) {
  e.issues.length && n.issues.push(...Me(t, e.issues)), (n.value[t] = e.value);
}
const Ht = u("$ZodArray", (e, n) => {
  b.init(e, n),
    (e._zod.parse = (t, r) => {
      const o = t.value;
      if (!Array.isArray(o))
        return (
          t.issues.push({
            expected: "array",
            code: "invalid_type",
            input: o,
            inst: e,
          }),
          t
        );
      t.value = Array(o.length);
      const i = [];
      for (let s = 0; s < o.length; s++) {
        const c = o[s],
          a = n.element._zod.run({ value: c, issues: [] }, r);
        a instanceof Promise ? i.push(a.then((l) => ke(l, t, s))) : ke(a, t, s);
      }
      return i.length ? Promise.all(i).then(() => t) : t;
    });
});
function J(e, n, t, r) {
  e.issues.length && n.issues.push(...Me(t, e.issues)),
    e.value === void 0
      ? t in r && (n.value[t] = void 0)
      : (n.value[t] = e.value);
}
function Ge(e) {
  var r, o, i, s;
  const n = Object.keys(e.shape);
  for (const c of n)
    if (
      !(
        (s =
          (i =
            (o = (r = e.shape) == null ? void 0 : r[c]) == null
              ? void 0
              : o._zod) == null
            ? void 0
            : i.traits) != null && s.has("$ZodType")
      )
    )
      throw new Error(`Invalid element at key "${c}": expected a Zod schema`);
  const t = zn(e.shape);
  return {
    ...e,
    keys: n,
    keySet: new Set(n),
    numKeys: n.length,
    optionalKeys: new Set(t),
  };
}
function Qe(e, n, t, r, o, i) {
  const s = [],
    c = o.keySet,
    a = o.catchall._zod,
    l = a.def.type;
  for (const f of Object.keys(n)) {
    if (c.has(f)) continue;
    if (l === "never") {
      s.push(f);
      continue;
    }
    const p = a.run({ value: n[f], issues: [] }, r);
    p instanceof Promise ? e.push(p.then((g) => J(g, t, f, n))) : J(p, t, f, n);
  }
  return (
    s.length &&
      t.issues.push({ code: "unrecognized_keys", keys: s, input: n, inst: i }),
    e.length ? Promise.all(e).then(() => t) : t
  );
}
const Yt = u("$ZodObject", (e, n) => {
    b.init(e, n);
    const t = Object.getOwnPropertyDescriptor(n, "shape");
    if (!(t != null && t.get)) {
      const c = n.shape;
      Object.defineProperty(n, "shape", {
        get: () => {
          const a = { ...c };
          return Object.defineProperty(n, "shape", { value: a }), a;
        },
      });
    }
    const r = ue(() => Ge(n));
    m(e._zod, "propValues", () => {
      const c = n.shape,
        a = {};
      for (const l in c) {
        const f = c[l]._zod;
        if (f.values) {
          a[l] ?? (a[l] = new Set());
          for (const p of f.values) a[l].add(p);
        }
      }
      return a;
    });
    const o = V,
      i = n.catchall;
    let s;
    e._zod.parse = (c, a) => {
      s ?? (s = r.value);
      const l = c.value;
      if (!o(l))
        return (
          c.issues.push({
            expected: "object",
            code: "invalid_type",
            input: l,
            inst: e,
          }),
          c
        );
      c.value = {};
      const f = [],
        p = s.shape;
      for (const g of s.keys) {
        const Z = p[g]._zod.run({ value: l[g], issues: [] }, a);
        Z instanceof Promise
          ? f.push(Z.then((z) => J(z, c, g, l)))
          : J(Z, c, g, l);
      }
      return i
        ? Qe(f, l, c, a, r.value, e)
        : f.length
        ? Promise.all(f).then(() => c)
        : c;
    };
  }),
  Xt = u("$ZodObjectJIT", (e, n) => {
    Yt.init(e, n);
    const t = e._zod.parse,
      r = ue(() => Ge(n)),
      o = (g) => {
        const _ = new kt(["shape", "payload", "ctx"]),
          Z = r.value,
          z = (x) => {
            const $ = ze(x);
            return `shape[${$}]._zod.run({ value: input[${$}], issues: [] }, ctx)`;
          };
        _.write("const input = payload.value;");
        const I = Object.create(null);
        let tn = 0;
        for (const x of Z.keys) I[x] = `key_${tn++}`;
        _.write("const newResult = {};");
        for (const x of Z.keys) {
          const $ = I[x],
            U = ze(x);
          _.write(`const ${$} = ${z(x)};`),
            _.write(`
        if (${$}.issues.length) {
          payload.issues = payload.issues.concat(${$}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${U}, ...iss.path] : [${U}]
          })));
        }
        
        
        if (${$}.value === undefined) {
          if (${U} in input) {
            newResult[${U}] = undefined;
          }
        } else {
          newResult[${U}] = ${$}.value;
        }
        
      `);
        }
        _.write("payload.value = newResult;"), _.write("return payload;");
        const rn = _.compile();
        return (x, $) => rn(g, x, $);
      };
    let i;
    const s = V,
      c = !De.jitless,
      l = c && vn.value,
      f = n.catchall;
    let p;
    e._zod.parse = (g, _) => {
      p ?? (p = r.value);
      const Z = g.value;
      return s(Z)
        ? c && l && (_ == null ? void 0 : _.async) === !1 && _.jitless !== !0
          ? (i || (i = o(n.shape)),
            (g = i(g, _)),
            f ? Qe([], Z, g, _, p, e) : g)
          : t(g, _)
        : (g.issues.push({
            expected: "object",
            code: "invalid_type",
            input: Z,
            inst: e,
          }),
          g);
    };
  });
function Ze(e, n, t, r) {
  for (const i of e) if (i.issues.length === 0) return (n.value = i.value), n;
  const o = e.filter((i) => !C(i));
  return o.length === 1
    ? ((n.value = o[0].value), o[0])
    : (n.issues.push({
        code: "invalid_union",
        input: n.value,
        inst: t,
        errors: e.map((i) => i.issues.map((s) => S(s, r, P()))),
      }),
      n);
}
const er = u("$ZodUnion", (e, n) => {
    b.init(e, n),
      m(e._zod, "optin", () =>
        n.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0
      ),
      m(e._zod, "optout", () =>
        n.options.some((o) => o._zod.optout === "optional")
          ? "optional"
          : void 0
      ),
      m(e._zod, "values", () => {
        if (n.options.every((o) => o._zod.values))
          return new Set(n.options.flatMap((o) => Array.from(o._zod.values)));
      }),
      m(e._zod, "pattern", () => {
        if (n.options.every((o) => o._zod.pattern)) {
          const o = n.options.map((i) => i._zod.pattern);
          return new RegExp(`^(${o.map((i) => le(i.source)).join("|")})$`);
        }
      });
    const t = n.options.length === 1,
      r = n.options[0]._zod.run;
    e._zod.parse = (o, i) => {
      if (t) return r(o, i);
      let s = !1;
      const c = [];
      for (const a of n.options) {
        const l = a._zod.run({ value: o.value, issues: [] }, i);
        if (l instanceof Promise) c.push(l), (s = !0);
        else {
          if (l.issues.length === 0) return l;
          c.push(l);
        }
      }
      return s ? Promise.all(c).then((a) => Ze(a, o, e, i)) : Ze(c, o, e, i);
    };
  }),
  nr = u("$ZodIntersection", (e, n) => {
    b.init(e, n),
      (e._zod.parse = (t, r) => {
        const o = t.value,
          i = n.left._zod.run({ value: o, issues: [] }, r),
          s = n.right._zod.run({ value: o, issues: [] }, r);
        return i instanceof Promise || s instanceof Promise
          ? Promise.all([i, s]).then(([a, l]) => ye(t, a, l))
          : ye(t, i, s);
      });
  });
function ie(e, n) {
  if (e === n) return { valid: !0, data: e };
  if (e instanceof Date && n instanceof Date && +e == +n)
    return { valid: !0, data: e };
  if (N(e) && N(n)) {
    const t = Object.keys(n),
      r = Object.keys(e).filter((i) => t.indexOf(i) !== -1),
      o = { ...e, ...n };
    for (const i of r) {
      const s = ie(e[i], n[i]);
      if (!s.valid)
        return { valid: !1, mergeErrorPath: [i, ...s.mergeErrorPath] };
      o[i] = s.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(n)) {
    if (e.length !== n.length) return { valid: !1, mergeErrorPath: [] };
    const t = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r],
        i = n[r],
        s = ie(o, i);
      if (!s.valid)
        return { valid: !1, mergeErrorPath: [r, ...s.mergeErrorPath] };
      t.push(s.data);
    }
    return { valid: !0, data: t };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function ye(e, n, t) {
  if (
    (n.issues.length && e.issues.push(...n.issues),
    t.issues.length && e.issues.push(...t.issues),
    C(e))
  )
    return e;
  const r = ie(n.value, t.value);
  if (!r.valid)
    throw new Error(
      `Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`
    );
  return (e.value = r.data), e;
}
const tr = u("$ZodEnum", (e, n) => {
    b.init(e, n);
    const t = _n(n.entries),
      r = new Set(t);
    (e._zod.values = r),
      (e._zod.pattern = new RegExp(
        `^(${t
          .filter((o) => wn.has(typeof o))
          .map((o) => (typeof o == "string" ? q(o) : o.toString()))
          .join("|")})$`
      )),
      (e._zod.parse = (o, i) => {
        const s = o.value;
        return (
          r.has(s) ||
            o.issues.push({
              code: "invalid_value",
              values: t,
              input: s,
              inst: e,
            }),
          o
        );
      });
  }),
  rr = u("$ZodTransform", (e, n) => {
    b.init(e, n),
      (e._zod.parse = (t, r) => {
        if (r.direction === "backward") throw new Fe(e.constructor.name);
        const o = n.transform(t.value, t);
        if (r.async)
          return (o instanceof Promise ? o : Promise.resolve(o)).then(
            (s) => ((t.value = s), t)
          );
        if (o instanceof Promise) throw new R();
        return (t.value = o), t;
      });
  });
function Ae(e, n) {
  return e.issues.length && n === void 0 ? { issues: [], value: void 0 } : e;
}
const or = u("$ZodOptional", (e, n) => {
    b.init(e, n),
      (e._zod.optin = "optional"),
      (e._zod.optout = "optional"),
      m(e._zod, "values", () =>
        n.innerType._zod.values
          ? new Set([...n.innerType._zod.values, void 0])
          : void 0
      ),
      m(e._zod, "pattern", () => {
        const t = n.innerType._zod.pattern;
        return t ? new RegExp(`^(${le(t.source)})?$`) : void 0;
      }),
      (e._zod.parse = (t, r) => {
        if (n.innerType._zod.optin === "optional") {
          const o = n.innerType._zod.run(t, r);
          return o instanceof Promise
            ? o.then((i) => Ae(i, t.value))
            : Ae(o, t.value);
        }
        return t.value === void 0 ? t : n.innerType._zod.run(t, r);
      });
  }),
  sr = u("$ZodNullable", (e, n) => {
    b.init(e, n),
      m(e._zod, "optin", () => n.innerType._zod.optin),
      m(e._zod, "optout", () => n.innerType._zod.optout),
      m(e._zod, "pattern", () => {
        const t = n.innerType._zod.pattern;
        return t ? new RegExp(`^(${le(t.source)}|null)$`) : void 0;
      }),
      m(e._zod, "values", () =>
        n.innerType._zod.values
          ? new Set([...n.innerType._zod.values, null])
          : void 0
      ),
      (e._zod.parse = (t, r) =>
        t.value === null ? t : n.innerType._zod.run(t, r));
  }),
  ir = u("$ZodDefault", (e, n) => {
    b.init(e, n),
      (e._zod.optin = "optional"),
      m(e._zod, "values", () => n.innerType._zod.values),
      (e._zod.parse = (t, r) => {
        if (r.direction === "backward") return n.innerType._zod.run(t, r);
        if (t.value === void 0) return (t.value = n.defaultValue), t;
        const o = n.innerType._zod.run(t, r);
        return o instanceof Promise ? o.then((i) => $e(i, n)) : $e(o, n);
      });
  });
function $e(e, n) {
  return e.value === void 0 && (e.value = n.defaultValue), e;
}
const cr = u("$ZodPrefault", (e, n) => {
    b.init(e, n),
      (e._zod.optin = "optional"),
      m(e._zod, "values", () => n.innerType._zod.values),
      (e._zod.parse = (t, r) => (
        r.direction === "backward" ||
          (t.value === void 0 && (t.value = n.defaultValue)),
        n.innerType._zod.run(t, r)
      ));
  }),
  ur = u("$ZodNonOptional", (e, n) => {
    b.init(e, n),
      m(e._zod, "values", () => {
        const t = n.innerType._zod.values;
        return t ? new Set([...t].filter((r) => r !== void 0)) : void 0;
      }),
      (e._zod.parse = (t, r) => {
        const o = n.innerType._zod.run(t, r);
        return o instanceof Promise ? o.then((i) => je(i, e)) : je(o, e);
      });
  });
function je(e, n) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: n,
      }),
    e
  );
}
const ar = u("$ZodCatch", (e, n) => {
    b.init(e, n),
      m(e._zod, "optin", () => n.innerType._zod.optin),
      m(e._zod, "optout", () => n.innerType._zod.optout),
      m(e._zod, "values", () => n.innerType._zod.values),
      (e._zod.parse = (t, r) => {
        if (r.direction === "backward") return n.innerType._zod.run(t, r);
        const o = n.innerType._zod.run(t, r);
        return o instanceof Promise
          ? o.then(
              (i) => (
                (t.value = i.value),
                i.issues.length &&
                  ((t.value = n.catchValue({
                    ...t,
                    error: { issues: i.issues.map((s) => S(s, r, P())) },
                    input: t.value,
                  })),
                  (t.issues = [])),
                t
              )
            )
          : ((t.value = o.value),
            o.issues.length &&
              ((t.value = n.catchValue({
                ...t,
                error: { issues: o.issues.map((i) => S(i, r, P())) },
                input: t.value,
              })),
              (t.issues = [])),
            t);
      });
  }),
  lr = u("$ZodPipe", (e, n) => {
    b.init(e, n),
      m(e._zod, "values", () => n.in._zod.values),
      m(e._zod, "optin", () => n.in._zod.optin),
      m(e._zod, "optout", () => n.out._zod.optout),
      m(e._zod, "propValues", () => n.in._zod.propValues),
      (e._zod.parse = (t, r) => {
        if (r.direction === "backward") {
          const i = n.out._zod.run(t, r);
          return i instanceof Promise
            ? i.then((s) => B(s, n.in, r))
            : B(i, n.in, r);
        }
        const o = n.in._zod.run(t, r);
        return o instanceof Promise
          ? o.then((i) => B(i, n.out, r))
          : B(o, n.out, r);
      });
  });
function B(e, n, t) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : n._zod.run({ value: e.value, issues: e.issues }, t);
}
const dr = u("$ZodReadonly", (e, n) => {
  b.init(e, n),
    m(e._zod, "propValues", () => n.innerType._zod.propValues),
    m(e._zod, "values", () => n.innerType._zod.values),
    m(e._zod, "optin", () => n.innerType._zod.optin),
    m(e._zod, "optout", () => n.innerType._zod.optout),
    (e._zod.parse = (t, r) => {
      if (r.direction === "backward") return n.innerType._zod.run(t, r);
      const o = n.innerType._zod.run(t, r);
      return o instanceof Promise ? o.then(xe) : xe(o);
    });
});
function xe(e) {
  return (e.value = Object.freeze(e.value)), e;
}
const fr = u("$ZodCustom", (e, n) => {
  j.init(e, n),
    b.init(e, n),
    (e._zod.parse = (t, r) => t),
    (e._zod.check = (t) => {
      const r = t.value,
        o = n.fn(r);
      if (o instanceof Promise) return o.then((i) => Ee(i, t, r, e));
      Ee(o, t, r, e);
    });
});
function Ee(e, n, t, r) {
  if (!e) {
    const o = {
      code: "custom",
      input: t,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    r._zod.def.params && (o.params = r._zod.def.params), n.issues.push(F(o));
  }
}
class hr {
  constructor() {
    (this._map = new WeakMap()), (this._idmap = new Map());
  }
  add(n, ...t) {
    const r = t[0];
    if ((this._map.set(n, r), r && typeof r == "object" && "id" in r)) {
      if (this._idmap.has(r.id))
        throw new Error(`ID ${r.id} already exists in the registry`);
      this._idmap.set(r.id, n);
    }
    return this;
  }
  clear() {
    return (this._map = new WeakMap()), (this._idmap = new Map()), this;
  }
  remove(n) {
    const t = this._map.get(n);
    return (
      t && typeof t == "object" && "id" in t && this._idmap.delete(t.id),
      this._map.delete(n),
      this
    );
  }
  get(n) {
    const t = n._zod.parent;
    if (t) {
      const r = { ...(this.get(t) ?? {}) };
      delete r.id;
      const o = { ...r, ...this._map.get(n) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(n);
  }
  has(n) {
    return this._map.has(n);
  }
}
function pr() {
  return new hr();
}
const M = pr();
function mr(e, n) {
  return new e({ type: "string", ...h(n) });
}
function gr(e, n) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Ie(e, n) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function _r(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function vr(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...h(n),
  });
}
function wr(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...h(n),
  });
}
function zr(e, n) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...h(n),
  });
}
function br(e, n) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function kr(e, n) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Zr(e, n) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function yr(e, n) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Ar(e, n) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function $r(e, n) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function jr(e, n) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function xr(e, n) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Er(e, n) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Ir(e, n) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Pr(e, n) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Sr(e, n) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Or(e, n) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Tr(e, n) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Cr(e, n) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Rr(e, n) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...h(n),
  });
}
function Ur(e, n) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...h(n),
  });
}
function Nr(e, n) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...h(n),
  });
}
function Fr(e, n) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...h(n),
  });
}
function Dr(e, n) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...h(n),
  });
}
function Lr(e) {
  return new e({ type: "unknown" });
}
function Br(e, n) {
  return new e({ type: "never", ...h(n) });
}
function He(e, n) {
  return new ft({ check: "max_length", ...h(n), maximum: e });
}
function K(e, n) {
  return new ht({ check: "min_length", ...h(n), minimum: e });
}
function Ye(e, n) {
  return new pt({ check: "length_equals", ...h(n), length: e });
}
function Mr(e, n) {
  return new mt({
    check: "string_format",
    format: "regex",
    ...h(n),
    pattern: e,
  });
}
function Wr(e) {
  return new gt({ check: "string_format", format: "lowercase", ...h(e) });
}
function Vr(e) {
  return new _t({ check: "string_format", format: "uppercase", ...h(e) });
}
function Jr(e, n) {
  return new vt({
    check: "string_format",
    format: "includes",
    ...h(n),
    includes: e,
  });
}
function Kr(e, n) {
  return new wt({
    check: "string_format",
    format: "starts_with",
    ...h(n),
    prefix: e,
  });
}
function qr(e, n) {
  return new zt({
    check: "string_format",
    format: "ends_with",
    ...h(n),
    suffix: e,
  });
}
function D(e) {
  return new bt({ check: "overwrite", tx: e });
}
function Gr(e) {
  return D((n) => n.normalize(e));
}
function Qr() {
  return D((e) => e.trim());
}
function Hr() {
  return D((e) => e.toLowerCase());
}
function Yr() {
  return D((e) => e.toUpperCase());
}
function Xr(e, n, t) {
  return new e({ type: "array", element: n, ...h(t) });
}
function eo(e, n, t) {
  return new e({ type: "custom", check: "custom", fn: n, ...h(t) });
}
function no(e) {
  const n = to(
    (t) => (
      (t.addIssue = (r) => {
        if (typeof r == "string") t.issues.push(F(r, t.value, n._zod.def));
        else {
          const o = r;
          o.fatal && (o.continue = !1),
            o.code ?? (o.code = "custom"),
            o.input ?? (o.input = t.value),
            o.inst ?? (o.inst = n),
            o.continue ?? (o.continue = !n._zod.def.abort),
            t.issues.push(F(o));
        }
      }),
      e(t.value, t)
    )
  );
  return n;
}
function to(e, n) {
  const t = new j({ check: "custom", ...h(n) });
  return (t._zod.check = e), t;
}
function Pe(e, n) {
  try {
    var t = e();
  } catch (r) {
    return n(r);
  }
  return t && t.then ? t.then(void 0, n) : t;
}
function ro(e, n) {
  for (var t = {}; e.length; ) {
    var r = e[0],
      o = r.code,
      i = r.message,
      s = r.path.join(".");
    if (!t[s])
      if ("unionErrors" in r) {
        var c = r.unionErrors[0].errors[0];
        t[s] = { message: c.message, type: c.code };
      } else t[s] = { message: i, type: o };
    if (
      ("unionErrors" in r &&
        r.unionErrors.forEach(function (f) {
          return f.errors.forEach(function (p) {
            return e.push(p);
          });
        }),
      n)
    ) {
      var a = t[s].types,
        l = a && a[r.code];
      t[s] = Ne(s, n, t, o, l ? [].concat(l, r.message) : r.message);
    }
    e.shift();
  }
  return t;
}
function oo(e, n) {
  for (var t = {}; e.length; ) {
    var r = e[0],
      o = r.code,
      i = r.message,
      s = r.path.join(".");
    if (!t[s])
      if (r.code === "invalid_union" && r.errors.length > 0) {
        var c = r.errors[0][0];
        t[s] = { message: c.message, type: c.code };
      } else t[s] = { message: i, type: o };
    if (
      (r.code === "invalid_union" &&
        r.errors.forEach(function (f) {
          return f.forEach(function (p) {
            return e.push(p);
          });
        }),
      n)
    ) {
      var a = t[s].types,
        l = a && a[r.code];
      t[s] = Ne(s, n, t, o, l ? [].concat(l, r.message) : r.message);
    }
    e.shift();
  }
  return t;
}
function so(e, n, t) {
  if (
    (t === void 0 && (t = {}),
    (function (r) {
      return "_def" in r && typeof r._def == "object" && "typeName" in r._def;
    })(e))
  )
    return function (r, o, i) {
      try {
        return Promise.resolve(
          Pe(
            function () {
              return Promise.resolve(
                e[t.mode === "sync" ? "parse" : "parseAsync"](r, n)
              ).then(function (s) {
                return (
                  i.shouldUseNativeValidation && oe({}, i),
                  { errors: {}, values: t.raw ? Object.assign({}, r) : s }
                );
              });
            },
            function (s) {
              if (
                (function (c) {
                  return Array.isArray(c == null ? void 0 : c.issues);
                })(s)
              )
                return {
                  values: {},
                  errors: _e(
                    ro(
                      s.errors,
                      !i.shouldUseNativeValidation && i.criteriaMode === "all"
                    ),
                    i
                  ),
                };
              throw s;
            }
          )
        );
      } catch (s) {
        return Promise.reject(s);
      }
    };
  if (
    (function (r) {
      return "_zod" in r && typeof r._zod == "object";
    })(e)
  )
    return function (r, o, i) {
      try {
        return Promise.resolve(
          Pe(
            function () {
              return Promise.resolve(
                (t.mode === "sync" ? In : Pn)(e, r, n)
              ).then(function (s) {
                return (
                  i.shouldUseNativeValidation && oe({}, i),
                  { errors: {}, values: t.raw ? Object.assign({}, r) : s }
                );
              });
            },
            function (s) {
              if (
                (function (c) {
                  return c instanceof fe;
                })(s)
              )
                return {
                  values: {},
                  errors: _e(
                    oo(
                      s.issues,
                      !i.shouldUseNativeValidation && i.criteriaMode === "all"
                    ),
                    i
                  ),
                };
              throw s;
            }
          )
        );
      } catch (s) {
        return Promise.reject(s);
      }
    };
  throw new Error("Invalid input: not a Zod schema");
}
const io = u("ZodISODateTime", (e, n) => {
  Ct.init(e, n), w.init(e, n);
});
function co(e) {
  return Ur(io, e);
}
const uo = u("ZodISODate", (e, n) => {
  Rt.init(e, n), w.init(e, n);
});
function ao(e) {
  return Nr(uo, e);
}
const lo = u("ZodISOTime", (e, n) => {
  Ut.init(e, n), w.init(e, n);
});
function fo(e) {
  return Fr(lo, e);
}
const ho = u("ZodISODuration", (e, n) => {
  Nt.init(e, n), w.init(e, n);
});
function po(e) {
  return Dr(ho, e);
}
const mo = (e, n) => {
    fe.init(e, n),
      (e.name = "ZodError"),
      Object.defineProperties(e, {
        format: { value: (t) => En(e, t) },
        flatten: { value: (t) => xn(e, t) },
        addIssue: {
          value: (t) => {
            e.issues.push(t), (e.message = JSON.stringify(e.issues, se, 2));
          },
        },
        addIssues: {
          value: (t) => {
            e.issues.push(...t), (e.message = JSON.stringify(e.issues, se, 2));
          },
        },
        isEmpty: {
          get() {
            return e.issues.length === 0;
          },
        },
      });
  },
  y = u("ZodError", mo, { Parent: Error }),
  go = Q(y),
  _o = H(y),
  vo = Y(y),
  wo = X(y),
  zo = Tn(y),
  bo = Cn(y),
  ko = Rn(y),
  Zo = Un(y),
  yo = Nn(y),
  Ao = Fn(y),
  $o = Dn(y),
  jo = Ln(y),
  k = u(
    "ZodType",
    (e, n) => (
      b.init(e, n),
      (e.def = n),
      (e.type = n.type),
      Object.defineProperty(e, "_def", { value: n }),
      (e.check = (...t) =>
        e.clone(
          T(n, {
            checks: [
              ...(n.checks ?? []),
              ...t.map((r) =>
                typeof r == "function"
                  ? {
                      _zod: {
                        check: r,
                        def: { check: "custom" },
                        onattach: [],
                      },
                    }
                  : r
              ),
            ],
          })
        )),
      (e.clone = (t, r) => E(e, t, r)),
      (e.brand = () => e),
      (e.register = (t, r) => (t.add(e, r), e)),
      (e.parse = (t, r) => go(e, t, r, { callee: e.parse })),
      (e.safeParse = (t, r) => vo(e, t, r)),
      (e.parseAsync = async (t, r) => _o(e, t, r, { callee: e.parseAsync })),
      (e.safeParseAsync = async (t, r) => wo(e, t, r)),
      (e.spa = e.safeParseAsync),
      (e.encode = (t, r) => zo(e, t, r)),
      (e.decode = (t, r) => bo(e, t, r)),
      (e.encodeAsync = async (t, r) => ko(e, t, r)),
      (e.decodeAsync = async (t, r) => Zo(e, t, r)),
      (e.safeEncode = (t, r) => yo(e, t, r)),
      (e.safeDecode = (t, r) => Ao(e, t, r)),
      (e.safeEncodeAsync = async (t, r) => $o(e, t, r)),
      (e.safeDecodeAsync = async (t, r) => jo(e, t, r)),
      (e.refine = (t, r) => e.check(vs(t, r))),
      (e.superRefine = (t) => e.check(ws(t))),
      (e.overwrite = (t) => e.check(D(t))),
      (e.optional = () => Te(e)),
      (e.nullable = () => Ce(e)),
      (e.nullish = () => Te(Ce(e))),
      (e.nonoptional = (t) => ds(e, t)),
      (e.array = () => Qo(e)),
      (e.or = (t) => es([e, t])),
      (e.and = (t) => ts(e, t)),
      (e.transform = (t) => Re(e, ss(t))),
      (e.default = (t) => us(e, t)),
      (e.prefault = (t) => ls(e, t)),
      (e.catch = (t) => hs(e, t)),
      (e.pipe = (t) => Re(e, t)),
      (e.readonly = () => gs(e)),
      (e.describe = (t) => {
        const r = e.clone();
        return M.add(r, { description: t }), r;
      }),
      Object.defineProperty(e, "description", {
        get() {
          var t;
          return (t = M.get(e)) == null ? void 0 : t.description;
        },
        configurable: !0,
      }),
      (e.meta = (...t) => {
        if (t.length === 0) return M.get(e);
        const r = e.clone();
        return M.add(r, t[0]), r;
      }),
      (e.isOptional = () => e.safeParse(void 0).success),
      (e.isNullable = () => e.safeParse(null).success),
      e
    )
  ),
  Xe = u("_ZodString", (e, n) => {
    he.init(e, n), k.init(e, n);
    const t = e._zod.bag;
    (e.format = t.format ?? null),
      (e.minLength = t.minimum ?? null),
      (e.maxLength = t.maximum ?? null),
      (e.regex = (...r) => e.check(Mr(...r))),
      (e.includes = (...r) => e.check(Jr(...r))),
      (e.startsWith = (...r) => e.check(Kr(...r))),
      (e.endsWith = (...r) => e.check(qr(...r))),
      (e.min = (...r) => e.check(K(...r))),
      (e.max = (...r) => e.check(He(...r))),
      (e.length = (...r) => e.check(Ye(...r))),
      (e.nonempty = (...r) => e.check(K(1, ...r))),
      (e.lowercase = (r) => e.check(Wr(r))),
      (e.uppercase = (r) => e.check(Vr(r))),
      (e.trim = () => e.check(Qr())),
      (e.normalize = (...r) => e.check(Gr(...r))),
      (e.toLowerCase = () => e.check(Hr())),
      (e.toUpperCase = () => e.check(Yr()));
  }),
  xo = u("ZodString", (e, n) => {
    he.init(e, n),
      Xe.init(e, n),
      (e.email = (t) => e.check(gr(Eo, t))),
      (e.url = (t) => e.check(br(Io, t))),
      (e.jwt = (t) => e.check(Rr(Vo, t))),
      (e.emoji = (t) => e.check(kr(Po, t))),
      (e.guid = (t) => e.check(Ie(Se, t))),
      (e.uuid = (t) => e.check(_r(W, t))),
      (e.uuidv4 = (t) => e.check(vr(W, t))),
      (e.uuidv6 = (t) => e.check(wr(W, t))),
      (e.uuidv7 = (t) => e.check(zr(W, t))),
      (e.nanoid = (t) => e.check(Zr(So, t))),
      (e.guid = (t) => e.check(Ie(Se, t))),
      (e.cuid = (t) => e.check(yr(Oo, t))),
      (e.cuid2 = (t) => e.check(Ar(To, t))),
      (e.ulid = (t) => e.check($r(Co, t))),
      (e.base64 = (t) => e.check(Or(Bo, t))),
      (e.base64url = (t) => e.check(Tr(Mo, t))),
      (e.xid = (t) => e.check(jr(Ro, t))),
      (e.ksuid = (t) => e.check(xr(Uo, t))),
      (e.ipv4 = (t) => e.check(Er(No, t))),
      (e.ipv6 = (t) => e.check(Ir(Fo, t))),
      (e.cidrv4 = (t) => e.check(Pr(Do, t))),
      (e.cidrv6 = (t) => e.check(Sr(Lo, t))),
      (e.e164 = (t) => e.check(Cr(Wo, t))),
      (e.datetime = (t) => e.check(co(t))),
      (e.date = (t) => e.check(ao(t))),
      (e.time = (t) => e.check(fo(t))),
      (e.duration = (t) => e.check(po(t)));
  });
function te(e) {
  return mr(xo, e);
}
const w = u("ZodStringFormat", (e, n) => {
    v.init(e, n), Xe.init(e, n);
  }),
  Eo = u("ZodEmail", (e, n) => {
    $t.init(e, n), w.init(e, n);
  }),
  Se = u("ZodGUID", (e, n) => {
    yt.init(e, n), w.init(e, n);
  }),
  W = u("ZodUUID", (e, n) => {
    At.init(e, n), w.init(e, n);
  }),
  Io = u("ZodURL", (e, n) => {
    jt.init(e, n), w.init(e, n);
  }),
  Po = u("ZodEmoji", (e, n) => {
    xt.init(e, n), w.init(e, n);
  }),
  So = u("ZodNanoID", (e, n) => {
    Et.init(e, n), w.init(e, n);
  }),
  Oo = u("ZodCUID", (e, n) => {
    It.init(e, n), w.init(e, n);
  }),
  To = u("ZodCUID2", (e, n) => {
    Pt.init(e, n), w.init(e, n);
  }),
  Co = u("ZodULID", (e, n) => {
    St.init(e, n), w.init(e, n);
  }),
  Ro = u("ZodXID", (e, n) => {
    Ot.init(e, n), w.init(e, n);
  }),
  Uo = u("ZodKSUID", (e, n) => {
    Tt.init(e, n), w.init(e, n);
  }),
  No = u("ZodIPv4", (e, n) => {
    Ft.init(e, n), w.init(e, n);
  }),
  Fo = u("ZodIPv6", (e, n) => {
    Dt.init(e, n), w.init(e, n);
  }),
  Do = u("ZodCIDRv4", (e, n) => {
    Lt.init(e, n), w.init(e, n);
  }),
  Lo = u("ZodCIDRv6", (e, n) => {
    Bt.init(e, n), w.init(e, n);
  }),
  Bo = u("ZodBase64", (e, n) => {
    Mt.init(e, n), w.init(e, n);
  }),
  Mo = u("ZodBase64URL", (e, n) => {
    Vt.init(e, n), w.init(e, n);
  }),
  Wo = u("ZodE164", (e, n) => {
    Jt.init(e, n), w.init(e, n);
  }),
  Vo = u("ZodJWT", (e, n) => {
    qt.init(e, n), w.init(e, n);
  }),
  Jo = u("ZodUnknown", (e, n) => {
    Gt.init(e, n), k.init(e, n);
  });
function Oe() {
  return Lr(Jo);
}
const Ko = u("ZodNever", (e, n) => {
  Qt.init(e, n), k.init(e, n);
});
function qo(e) {
  return Br(Ko, e);
}
const Go = u("ZodArray", (e, n) => {
  Ht.init(e, n),
    k.init(e, n),
    (e.element = n.element),
    (e.min = (t, r) => e.check(K(t, r))),
    (e.nonempty = (t) => e.check(K(1, t))),
    (e.max = (t, r) => e.check(He(t, r))),
    (e.length = (t, r) => e.check(Ye(t, r))),
    (e.unwrap = () => e.element);
});
function Qo(e, n) {
  return Xr(Go, e, n);
}
const Ho = u("ZodObject", (e, n) => {
  Xt.init(e, n),
    k.init(e, n),
    m(e, "shape", () => n.shape),
    (e.keyof = () => rs(Object.keys(e._zod.def.shape))),
    (e.catchall = (t) => e.clone({ ...e._zod.def, catchall: t })),
    (e.passthrough = () => e.clone({ ...e._zod.def, catchall: Oe() })),
    (e.loose = () => e.clone({ ...e._zod.def, catchall: Oe() })),
    (e.strict = () => e.clone({ ...e._zod.def, catchall: qo() })),
    (e.strip = () => e.clone({ ...e._zod.def, catchall: void 0 })),
    (e.extend = (t) => Zn(e, t)),
    (e.safeExtend = (t) => yn(e, t)),
    (e.merge = (t) => An(e, t)),
    (e.pick = (t) => bn(e, t)),
    (e.omit = (t) => kn(e, t)),
    (e.partial = (...t) => $n(en, e, t[0])),
    (e.required = (...t) => jn(nn, e, t[0]));
});
function Yo(e, n) {
  const t = { type: "object", shape: e ?? {}, ...h(n) };
  return new Ho(t);
}
const Xo = u("ZodUnion", (e, n) => {
  er.init(e, n), k.init(e, n), (e.options = n.options);
});
function es(e, n) {
  return new Xo({ type: "union", options: e, ...h(n) });
}
const ns = u("ZodIntersection", (e, n) => {
  nr.init(e, n), k.init(e, n);
});
function ts(e, n) {
  return new ns({ type: "intersection", left: e, right: n });
}
const ce = u("ZodEnum", (e, n) => {
  tr.init(e, n),
    k.init(e, n),
    (e.enum = n.entries),
    (e.options = Object.values(n.entries));
  const t = new Set(Object.keys(n.entries));
  (e.extract = (r, o) => {
    const i = {};
    for (const s of r)
      if (t.has(s)) i[s] = n.entries[s];
      else throw new Error(`Key ${s} not found in enum`);
    return new ce({ ...n, checks: [], ...h(o), entries: i });
  }),
    (e.exclude = (r, o) => {
      const i = { ...n.entries };
      for (const s of r)
        if (t.has(s)) delete i[s];
        else throw new Error(`Key ${s} not found in enum`);
      return new ce({ ...n, checks: [], ...h(o), entries: i });
    });
});
function rs(e, n) {
  const t = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new ce({ type: "enum", entries: t, ...h(n) });
}
const os = u("ZodTransform", (e, n) => {
  rr.init(e, n),
    k.init(e, n),
    (e._zod.parse = (t, r) => {
      if (r.direction === "backward") throw new Fe(e.constructor.name);
      t.addIssue = (i) => {
        if (typeof i == "string") t.issues.push(F(i, t.value, n));
        else {
          const s = i;
          s.fatal && (s.continue = !1),
            s.code ?? (s.code = "custom"),
            s.input ?? (s.input = t.value),
            s.inst ?? (s.inst = e),
            t.issues.push(F(s));
        }
      };
      const o = n.transform(t.value, t);
      return o instanceof Promise
        ? o.then((i) => ((t.value = i), t))
        : ((t.value = o), t);
    });
});
function ss(e) {
  return new os({ type: "transform", transform: e });
}
const en = u("ZodOptional", (e, n) => {
  or.init(e, n), k.init(e, n), (e.unwrap = () => e._zod.def.innerType);
});
function Te(e) {
  return new en({ type: "optional", innerType: e });
}
const is = u("ZodNullable", (e, n) => {
  sr.init(e, n), k.init(e, n), (e.unwrap = () => e._zod.def.innerType);
});
function Ce(e) {
  return new is({ type: "nullable", innerType: e });
}
const cs = u("ZodDefault", (e, n) => {
  ir.init(e, n),
    k.init(e, n),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap);
});
function us(e, n) {
  return new cs({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : Be(n);
    },
  });
}
const as = u("ZodPrefault", (e, n) => {
  cr.init(e, n), k.init(e, n), (e.unwrap = () => e._zod.def.innerType);
});
function ls(e, n) {
  return new as({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof n == "function" ? n() : Be(n);
    },
  });
}
const nn = u("ZodNonOptional", (e, n) => {
  ur.init(e, n), k.init(e, n), (e.unwrap = () => e._zod.def.innerType);
});
function ds(e, n) {
  return new nn({ type: "nonoptional", innerType: e, ...h(n) });
}
const fs = u("ZodCatch", (e, n) => {
  ar.init(e, n),
    k.init(e, n),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap);
});
function hs(e, n) {
  return new fs({
    type: "catch",
    innerType: e,
    catchValue: typeof n == "function" ? n : () => n,
  });
}
const ps = u("ZodPipe", (e, n) => {
  lr.init(e, n), k.init(e, n), (e.in = n.in), (e.out = n.out);
});
function Re(e, n) {
  return new ps({ type: "pipe", in: e, out: n });
}
const ms = u("ZodReadonly", (e, n) => {
  dr.init(e, n), k.init(e, n), (e.unwrap = () => e._zod.def.innerType);
});
function gs(e) {
  return new ms({ type: "readonly", innerType: e });
}
const _s = u("ZodCustom", (e, n) => {
  fr.init(e, n), k.init(e, n);
});
function vs(e, n = {}) {
  return eo(_s, e, n);
}
function ws(e) {
  return no(e);
}
const zs =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAjCAYAAADxG9hnAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAF1SURBVHgBzZeBbcIwEEV/mIBuwAiMkG5AJ2g2KBvABu0GtBOUDcIGqBOEDcIGv99ykKrSxOc0NjzpBEJn7vv8k1yAe4RkqagVLT07xRw5UcEN/2aLXHSd6KPN1hUVajjMGqlRkRXD1EhNZ0gLJRIyUyyNuSskpHBbNeaei6J4QCJmEblzabZ2b5SQc0R+ustYuzwazXpEQlxHvgx5J8UTEuKEHAx5jzLqCSlRy50JW97yZiZm2qkz6wfuAe16ETDqArlQsbdbH89FSMgrG+RCxdYcpkQu6EfFPtpsfqE37tARNTnFlIEjMovpNvbZdbpCLFq0DYhxXQvOKLweQ5toQRy+pC+8sme41u8vHO5qBStKfg9ruf5Thr12YedyC6sYfTwbUk+Kffe9gn1+OcAKbcc0GsTAsIHH0iIWLaoYfiGLZY8x0Bux5nRU+A+cpjsNpoC+O9uRgqZ/dnWCYjpUM/UzSwWW9COFK/bzdaWhvw2Uv9d8A1sXUdILhx/XAAAAAElFTkSuQmCC",
  Ue =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAjCAYAAADxG9hnAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAHPSURBVHgBzZfhccIwDIUVrv/LBnUnKJ2gjMAIGSEbQCcoTEA7AWxAN0g7QegEgQlepca9hpwdK4nD9bvTBZAtv9iybIj+CQl1BMCcH09s8jTWhBPbh7VNkiRHGgMRwHaAHmlrKCYc8AX9WdJQOMgU3WYBLbMzpb5w5x3isaM+cMcl4pP5xks8Igw/CoqP7KxH14668XTQJJgE3bN92e8PbItAH8mTzFo7qBI0xAGOrSm/IZzcJTSJy40WgUBFQ3Rq+5ja73kgRqoRsg4EMTXBZeNNZ9Y3D8RYa4S0bdm81q5w+MuA/5d9c9yJQ0vb+p3sIIb+zpiLvuy7s5+PLXFuSSHkRH6mijZnCnPWCPkkP7IrplwHRMibw/9qfcKsJc47hVAk2qrWVhI7t/mwgt2WCFflGWlAuBbMB7xITlq4cYYw2/qboSpmmutC6hrTd9bIFEvh6n90uzlyDt27HK5kJZtwG4qPN6b3zjrCrHhnQ5j4HCPMyjP1BdWhVmA4w+82CG9HDSnFAMMu0FuKBaoaUXbX8NPHUEygK3JNMhoDdPynR2MB/RIViL0kDjGaJUrpGqD9Xruma4Gq0Llu6vojPqIYg8uqO35eKMQchor4Bvc7C41oAPygAAAAAElFTkSuQmCC",
  bs = "assets/halflemon-BCTlaGfo.png",
  ks = ({ desc: e }) =>
    d.jsx("div", {
      children: d.jsx("button", {
        className: `w-[10rem] cursor-pointer flex items-center gap-x-2 h-[2.7rem] px-2 rounded-full border border-white bg-[#A5882F33] mt-[0.7rem]\r
        hover:bg-[#2F43A533] transition-all duration-500 ease-in-out group overflow-hidden`,
        children:
          A.language === "en"
            ? d.jsxs(d.Fragment, {
                children: [
                  d.jsx("div", {
                    className: `w-[2rem] h-[2rem] rounded-full flex justify-center items-center transform transition-all duration-500 ease-in-out group-hover:translate-x-[7rem]\r
              bg-[radial-gradient(99.01%_95%_at_50%_50%,rgba(165,136,47,0.8)_42.75%,rgba(63,52,18,0.8)_100%)]\r
              group-hover:bg-[radial-gradient(99.01%_95%_at_50%_50%,rgba(47,116,165,0.8)_15.58%,rgba(18,20,63,0.8)_100%)]`,
                    children: d.jsx(pe, {
                      className: "text-white text-[1.7rem]",
                    }),
                  }),
                  d.jsx("p", {
                    className:
                      "text-white font-[700] transform transition-all duration-500 ease-in-out group-hover:-translate-x-[2rem]",
                    children: e,
                  }),
                ],
              })
            : d.jsxs(d.Fragment, {
                children: [
                  d.jsx("p", {
                    className:
                      "text-white font-[700] transform transition-all duration-500 ease-in-out group-hover:-translate-x-[6rem]",
                    children: e,
                  }),
                  d.jsx("div", {
                    className: `w-[2rem] h-[2rem] rounded-full flex justify-center items-center transform transition-all duration-500 ease-in-out group-hover:translate-x-[3rem]\r
              bg-[radial-gradient(99.01%_95%_at_50%_50%,rgba(165,136,47,0.8)_42.75%,rgba(63,52,18,0.8)_100%)]\r
              group-hover:bg-[radial-gradient(99.01%_95%_at_50%_50%,rgba(47,116,165,0.8)_15.58%,rgba(18,20,63,0.8)_100%)]`,
                    children: d.jsx(pe, {
                      className: "text-white text-[1.7rem] rotate-180",
                    }),
                  }),
                ],
              }),
      }),
    }),
  Zs = async (e) => await on.post("/food-industry/contact", e),
  ys = ({ contactData: e }) => {
    var f, p, g, _, Z;
    const { t: n } = pn(),
      t = Yo({
        name: te().min(1, { message: n("name_validation") }),
        email: te()
          .min(1, { message: n("email_validation") })
          .email({ message: n("Invalid email address") }),
        message: te().min(1, { message: n("message_validation") }),
      }),
      r = [
        {
          image: zs,
          desc: (f = e == null ? void 0 : e.data) == null ? void 0 : f.phone,
        },
        {
          image: Ue,
          desc: (p = e == null ? void 0 : e.data) == null ? void 0 : p.website,
        },
        {
          image: fn,
          desc: (g = e == null ? void 0 : e.data) == null ? void 0 : g.address,
        },
      ],
      {
        register: o,
        handleSubmit: i,
        formState: { errors: s, isSubmitting: c },
        reset: a,
      } = ln({ resolver: so(t) }),
      l = async (z) => {
        try {
          await Zs(z), me.success(n("Message sent successfully!")), a();
        } catch {
          me.error("Failed to send message. Please try again");
        }
      };
    return d.jsxs("div", {
      className:
        "w-full mb-[-5rem] lg:h-[130vh] h-[60rem] relative lg:py-[13rem] py-[6rem]",
      style: {
        background: " linear-gradient(90deg, #131A3D 0%, #3345A3 100%)",
      },
      children: [
        d.jsx("div", {
          className: "container1 mx-auto",
          children: d.jsxs("div", {
            className: "grid lg:grid-cols-2",
            children: [
              d.jsxs("div", {
                children: [
                  d.jsx("h1", {
                    className: "text-white text-[2rem] font-[700]",
                    children: A.t("contact_us"),
                  }),
                  d.jsx("p", {
                    className: "text-white text-[1.1rem] w-[90%]",
                    children:
                      (Z =
                        (_ = e == null ? void 0 : e.data) == null
                          ? void 0
                          : _.description) == null
                        ? void 0
                        : Z.split(
                            `
`
                          ).map((z, I) =>
                            d.jsxs(
                              "span",
                              { children: [z, d.jsx("br", {})] },
                              I
                            )
                          ),
                  }),
                  d.jsx(dn, { position: "top-center", reverseOrder: !1 }),
                  d.jsxs("form", {
                    onSubmit: i(l),
                    className: "w-[90%] mt-4 flex flex-col space-y-4",
                    children: [
                      d.jsxs("div", {
                        children: [
                          d.jsx("input", {
                            placeholder: A.t("name"),
                            ...o("name"),
                            className:
                              "w-full h-[3.5rem] outline-0 px-4 placeholder-[#FAFAFA] text-[1.1rem] rounded-lg border border-white/30",
                            type: "text",
                          }),
                          s.name &&
                            d.jsx("p", {
                              className: "text-red-600 text-lg mt-1",
                              children: s.name.message,
                            }),
                        ],
                      }),
                      d.jsxs("div", {
                        children: [
                          d.jsx("input", {
                            placeholder: A.t("email"),
                            ...o("email"),
                            className:
                              "w-full h-[3.5rem] outline-0 px-4 placeholder-[#FAFAFA] text-[1.1rem] rounded-lg border border-white/30",
                            type: "text",
                          }),
                          s.email &&
                            d.jsx("p", {
                              className: "text-red-600 text-lg mt-1",
                              children: s.email.message,
                            }),
                        ],
                      }),
                      d.jsxs("div", {
                        children: [
                          d.jsx("textarea", {
                            placeholder: A.t("message"),
                            ...o("message"),
                            className:
                              "w-full h-[10rem] text-white outline-0 p-4 placeholder-[#FAFAFA] text-[1.1rem] rounded-lg border border-white/30",
                          }),
                          s.message &&
                            d.jsx("p", {
                              className: "text-red-600 text-lg mt-1",
                              children: s.message.message,
                            }),
                        ],
                      }),
                      d.jsx("div", {
                        className: "flex justify-end",
                        children: d.jsx("button", {
                          type: "submit",
                          disabled: c,
                          children: d.jsx(ks, {
                            desc: c ? A.t("Sending...") : A.t("send_it"),
                          }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              d.jsxs("div", {
                className: "flex flex-col mt-[2.8rem] relative",
                children: [
                  d.jsx("h1", {
                    className: "text-[2rem] text-white font-[700]",
                    children: A.t("get_in_touch"),
                  }),
                  d.jsx("div", {
                    className: "flex flex-col space-y-2",
                    children:
                      r == null
                        ? void 0
                        : r.map((z, I) =>
                            d.jsxs(
                              "div",
                              {
                                className: "flex gap-x-2 items-center mt-4",
                                children: [
                                  d.jsx("img", {
                                    className: "w-[1rem] h-[1rem]",
                                    src: z.image,
                                  }),
                                  z.image === Ue && z.desc
                                    ? d.jsx("a", {
                                        href: z.desc.startsWith("http")
                                          ? z.desc
                                          : `https://${z.desc}`,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className:
                                          "text-white text-[1.1rem] underline",
                                        children: z.desc,
                                      })
                                    : d.jsx("p", {
                                        className: "text-white text-[1.1rem]",
                                        children: z.desc,
                                      }),
                                ],
                              },
                              I
                            )
                          ),
                  }),
                  d.jsxs("div", {
                    className:
                      " absolute lg:left-1/12 lg:top-3/5 bototm-0 -bottom-[8rem] flex flex-col items-center",
                    children: [
                      d.jsx("h1", {
                        className: "text-white text-[1.5rem] font-[700]",
                        children: A.t("follow_us"),
                      }),
                      d.jsx("p", {
                        className: "text-[1rem] text-white mb-3",
                        children: A.t("stay_connected"),
                      }),
                      d.jsx(hn, { color: "white", contactData: e }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        d.jsx("img", {
          className: `w-[20rem] hidden lg:block absolute top-1/2 ${
            A.language == "en" ? "right-0" : "left-0 rotate-180"
          }`,
          src: bs,
          style: { filter: "blur(5px)" },
        }),
      ],
    });
  },
  Ps = () => {
    var r, o;
    const { data: e, isLoading: n, error: t } = mn();
    return n
      ? d.jsx(sn, {})
      : t
      ? d.jsx(cn, {})
      : d.jsxs("div", {
          children: [
            d.jsx(un, {}),
            d.jsx(an, {
              title:
                (r = e == null ? void 0 : e.data) == null
                  ? void 0
                  : r.meta_title,
              description:
                (o = e == null ? void 0 : e.data) == null
                  ? void 0
                  : o.meta_description,
            }),
            d.jsx(ys, { contactData: e }),
          ],
        });
  };
export { Ps as default };
