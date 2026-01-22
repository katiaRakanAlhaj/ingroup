const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/wrapper-DD_kglGq.js",
      "assets/index-EIbs3F5L.js",
      "assets/socialIcons-DeV0OrHb.js",
      "assets/useTranslation-vIs21dnd.js",
      "assets/useFetchContact-DcZH3y_r.js",
      "assets/home-D7cYx0dv.js",
      "assets/contactSection-B4Loxty3.js",
      "assets/index-Dm05mDbn.js",
      "assets/pagination-BfrBtqqu.js",
      "assets/pagination-BwXjGcf2.css",
      "assets/home-CteQybwo.css",
      "assets/certificate-Cv4nO8g5.js",
      "assets/certificateImage-DJ7FHyRm.js",
      "assets/contact-CWRcD6Ad.js",
      "assets/wrapper-BmBLUzLw.js",
      "assets/useFetchContact-BSV34DZO.js",
      "assets/home-DZyrNMdb.js",
      "assets/contact-CjLIt7oV.js",
      "assets/events-D0GFIvfN.js",
      "assets/global-CIkbgJg4.js",
      "assets/sales-Mlbe3-IC.js",
      "assets/certificate-B7TloRqu.js",
    ])
) => i.map((i) => d[i]);
var Jg = (a) => {
  throw TypeError(a);
};
var ed = (a, n, i) => n.has(a) || Jg("Cannot " + i);
var C = (a, n, i) => (
  ed(a, n, "read from private field"), i ? i.call(a) : n.get(a)
),
  Ee = (a, n, i) =>
    n.has(a)
      ? Jg("Cannot add the same private member more than once")
      : n instanceof WeakSet
        ? n.add(a)
        : n.set(a, i),
  se = (a, n, i, s) => (
    ed(a, n, "write to private field"), s ? s.call(a, i) : n.set(a, i), i
  ),
  Be = (a, n, i) => (ed(a, n, "access private method"), i);
var so = (a, n, i, s) => ({
  set _(u) {
    se(a, n, u, i);
  },
  get _() {
    return C(a, n, s);
  },
});
(function () {
  const n = document.createElement("link").relList;
  if (n && n.supports && n.supports("modulepreload")) return;
  for (const u of document.querySelectorAll('link[rel="modulepreload"]')) s(u);
  new MutationObserver((u) => {
    for (const c of u)
      if (c.type === "childList")
        for (const d of c.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && s(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function i(u) {
    const c = {};
    return (
      u.integrity && (c.integrity = u.integrity),
      u.referrerPolicy && (c.referrerPolicy = u.referrerPolicy),
      u.crossOrigin === "use-credentials"
        ? (c.credentials = "include")
        : u.crossOrigin === "anonymous"
          ? (c.credentials = "omit")
          : (c.credentials = "same-origin"),
      c
    );
  }
  function s(u) {
    if (u.ep) return;
    u.ep = !0;
    const c = i(u);
    fetch(u.href, c);
  }
})();
function Ls(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default")
    ? a.default
    : a;
}
var td = { exports: {} },
  us = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Wg;
function aS() {
  if (Wg) return us;
  Wg = 1;
  var a = Symbol.for("react.transitional.element"),
    n = Symbol.for("react.fragment");
  function i(s, u, c) {
    var d = null;
    if (
      (c !== void 0 && (d = "" + c),
        u.key !== void 0 && (d = "" + u.key),
        "key" in u)
    ) {
      c = {};
      for (var h in u) h !== "key" && (c[h] = u[h]);
    } else c = u;
    return (
      (u = c.ref),
      { $$typeof: a, type: s, key: d, ref: u !== void 0 ? u : null, props: c }
    );
  }
  return (us.Fragment = n), (us.jsx = i), (us.jsxs = i), us;
}
var Ig;
function rS() {
  return Ig || ((Ig = 1), (td.exports = aS())), td.exports;
}
var x = rS(),
  nd = { exports: {} },
  os = {},
  ad = { exports: {} },
  rd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ey;
function iS() {
  return (
    ey ||
    ((ey = 1),
      (function (a) {
        function n(q, W) {
          var re = q.length;
          q.push(W);
          e: for (; 0 < re;) {
            var Te = (re - 1) >>> 1,
              O = q[Te];
            if (0 < u(O, W)) (q[Te] = W), (q[re] = O), (re = Te);
            else break e;
          }
        }
        function i(q) {
          return q.length === 0 ? null : q[0];
        }
        function s(q) {
          if (q.length === 0) return null;
          var W = q[0],
            re = q.pop();
          if (re !== W) {
            q[0] = re;
            e: for (var Te = 0, O = q.length, P = O >>> 1; Te < P;) {
              var ne = 2 * (Te + 1) - 1,
                I = q[ne],
                ce = ne + 1,
                Ue = q[ce];
              if (0 > u(I, re))
                ce < O && 0 > u(Ue, I)
                  ? ((q[Te] = Ue), (q[ce] = re), (Te = ce))
                  : ((q[Te] = I), (q[ne] = re), (Te = ne));
              else if (ce < O && 0 > u(Ue, re))
                (q[Te] = Ue), (q[ce] = re), (Te = ce);
              else break e;
            }
          }
          return W;
        }
        function u(q, W) {
          var re = q.sortIndex - W.sortIndex;
          return re !== 0 ? re : q.id - W.id;
        }
        if (
          ((a.unstable_now = void 0),
            typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var c = performance;
          a.unstable_now = function () {
            return c.now();
          };
        } else {
          var d = Date,
            h = d.now();
          a.unstable_now = function () {
            return d.now() - h;
          };
        }
        var p = [],
          m = [],
          g = 1,
          v = null,
          S = 3,
          E = !1,
          T = !1,
          j = !1,
          A = !1,
          U = typeof setTimeout == "function" ? setTimeout : null,
          Q = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        function $(q) {
          for (var W = i(m); W !== null;) {
            if (W.callback === null) s(m);
            else if (W.startTime <= q)
              s(m), (W.sortIndex = W.expirationTime), n(p, W);
            else break;
            W = i(m);
          }
        }
        function X(q) {
          if (((j = !1), $(q), !T))
            if (i(p) !== null) (T = !0), L || ((L = !0), Pe());
            else {
              var W = i(m);
              W !== null && Le(X, W.startTime - q);
            }
        }
        var L = !1,
          ae = -1,
          le = 5,
          te = -1;
        function ie() {
          return A ? !0 : !(a.unstable_now() - te < le);
        }
        function Ye() {
          if (((A = !1), L)) {
            var q = a.unstable_now();
            te = q;
            var W = !0;
            try {
              e: {
                (T = !1), j && ((j = !1), Q(ae), (ae = -1)), (E = !0);
                var re = S;
                try {
                  t: {
                    for (
                      $(q), v = i(p);
                      v !== null && !(v.expirationTime > q && ie());

                    ) {
                      var Te = v.callback;
                      if (typeof Te == "function") {
                        (v.callback = null), (S = v.priorityLevel);
                        var O = Te(v.expirationTime <= q);
                        if (((q = a.unstable_now()), typeof O == "function")) {
                          (v.callback = O), $(q), (W = !0);
                          break t;
                        }
                        v === i(p) && s(p), $(q);
                      } else s(p);
                      v = i(p);
                    }
                    if (v !== null) W = !0;
                    else {
                      var P = i(m);
                      P !== null && Le(X, P.startTime - q), (W = !1);
                    }
                  }
                  break e;
                } finally {
                  (v = null), (S = re), (E = !1);
                }
                W = void 0;
              }
            } finally {
              W ? Pe() : (L = !1);
            }
          }
        }
        var Pe;
        if (typeof G == "function")
          Pe = function () {
            G(Ye);
          };
        else if (typeof MessageChannel < "u") {
          var Ke = new MessageChannel(),
            Oe = Ke.port2;
          (Ke.port1.onmessage = Ye),
            (Pe = function () {
              Oe.postMessage(null);
            });
        } else
          Pe = function () {
            U(Ye, 0);
          };
        function Le(q, W) {
          ae = U(function () {
            q(a.unstable_now());
          }, W);
        }
        (a.unstable_IdlePriority = 5),
          (a.unstable_ImmediatePriority = 1),
          (a.unstable_LowPriority = 4),
          (a.unstable_NormalPriority = 3),
          (a.unstable_Profiling = null),
          (a.unstable_UserBlockingPriority = 2),
          (a.unstable_cancelCallback = function (q) {
            q.callback = null;
          }),
          (a.unstable_forceFrameRate = function (q) {
            0 > q || 125 < q
              ? console.error(
                "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
              )
              : (le = 0 < q ? Math.floor(1e3 / q) : 5);
          }),
          (a.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (a.unstable_next = function (q) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var W = 3;
                break;
              default:
                W = S;
            }
            var re = S;
            S = W;
            try {
              return q();
            } finally {
              S = re;
            }
          }),
          (a.unstable_requestPaint = function () {
            A = !0;
          }),
          (a.unstable_runWithPriority = function (q, W) {
            switch (q) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                q = 3;
            }
            var re = S;
            S = q;
            try {
              return W();
            } finally {
              S = re;
            }
          }),
          (a.unstable_scheduleCallback = function (q, W, re) {
            var Te = a.unstable_now();
            switch (
            (typeof re == "object" && re !== null
              ? ((re = re.delay),
                (re = typeof re == "number" && 0 < re ? Te + re : Te))
              : (re = Te),
              q)
            ) {
              case 1:
                var O = -1;
                break;
              case 2:
                O = 250;
                break;
              case 5:
                O = 1073741823;
                break;
              case 4:
                O = 1e4;
                break;
              default:
                O = 5e3;
            }
            return (
              (O = re + O),
              (q = {
                id: g++,
                callback: W,
                priorityLevel: q,
                startTime: re,
                expirationTime: O,
                sortIndex: -1,
              }),
              re > Te
                ? ((q.sortIndex = re),
                  n(m, q),
                  i(p) === null &&
                  q === i(m) &&
                  (j ? (Q(ae), (ae = -1)) : (j = !0), Le(X, re - Te)))
                : ((q.sortIndex = O),
                  n(p, q),
                  T || E || ((T = !0), L || ((L = !0), Pe()))),
              q
            );
          }),
          (a.unstable_shouldYield = ie),
          (a.unstable_wrapCallback = function (q) {
            var W = S;
            return function () {
              var re = S;
              S = W;
              try {
                return q.apply(this, arguments);
              } finally {
                S = re;
              }
            };
          });
      })(rd)),
    rd
  );
}
var ty;
function lS() {
  return ty || ((ty = 1), (ad.exports = iS())), ad.exports;
}
var id = { exports: {} },
  Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ny;
function sS() {
  if (ny) return Me;
  ny = 1;
  var a = Symbol.for("react.transitional.element"),
    n = Symbol.for("react.portal"),
    i = Symbol.for("react.fragment"),
    s = Symbol.for("react.strict_mode"),
    u = Symbol.for("react.profiler"),
    c = Symbol.for("react.consumer"),
    d = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    v = Symbol.iterator;
  function S(O) {
    return O === null || typeof O != "object"
      ? null
      : ((O = (v && O[v]) || O["@@iterator"]),
        typeof O == "function" ? O : null);
  }
  var E = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () { },
    enqueueReplaceState: function () { },
    enqueueSetState: function () { },
  },
    T = Object.assign,
    j = {};
  function A(O, P, ne) {
    (this.props = O),
      (this.context = P),
      (this.refs = j),
      (this.updater = ne || E);
  }
  (A.prototype.isReactComponent = {}),
    (A.prototype.setState = function (O, P) {
      if (typeof O != "object" && typeof O != "function" && O != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, O, P, "setState");
    }),
    (A.prototype.forceUpdate = function (O) {
      this.updater.enqueueForceUpdate(this, O, "forceUpdate");
    });
  function U() { }
  U.prototype = A.prototype;
  function Q(O, P, ne) {
    (this.props = O),
      (this.context = P),
      (this.refs = j),
      (this.updater = ne || E);
  }
  var G = (Q.prototype = new U());
  (G.constructor = Q), T(G, A.prototype), (G.isPureReactComponent = !0);
  var $ = Array.isArray,
    X = { H: null, A: null, T: null, S: null, V: null },
    L = Object.prototype.hasOwnProperty;
  function ae(O, P, ne, I, ce, Ue) {
    return (
      (ne = Ue.ref),
      {
        $$typeof: a,
        type: O,
        key: P,
        ref: ne !== void 0 ? ne : null,
        props: Ue,
      }
    );
  }
  function le(O, P) {
    return ae(O.type, P, void 0, void 0, void 0, O.props);
  }
  function te(O) {
    return typeof O == "object" && O !== null && O.$$typeof === a;
  }
  function ie(O) {
    var P = { "=": "=0", ":": "=2" };
    return (
      "$" +
      O.replace(/[=:]/g, function (ne) {
        return P[ne];
      })
    );
  }
  var Ye = /\/+/g;
  function Pe(O, P) {
    return typeof O == "object" && O !== null && O.key != null
      ? ie("" + O.key)
      : P.toString(36);
  }
  function Ke() { }
  function Oe(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (
        (typeof O.status == "string"
          ? O.then(Ke, Ke)
          : ((O.status = "pending"),
            O.then(
              function (P) {
                O.status === "pending" &&
                  ((O.status = "fulfilled"), (O.value = P));
              },
              function (P) {
                O.status === "pending" &&
                  ((O.status = "rejected"), (O.reason = P));
              }
            )),
          O.status)
        ) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function Le(O, P, ne, I, ce) {
    var Ue = typeof O;
    (Ue === "undefined" || Ue === "boolean") && (O = null);
    var ye = !1;
    if (O === null) ye = !0;
    else
      switch (Ue) {
        case "bigint":
        case "string":
        case "number":
          ye = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case a:
            case n:
              ye = !0;
              break;
            case g:
              return (ye = O._init), Le(ye(O._payload), P, ne, I, ce);
          }
      }
    if (ye)
      return (
        (ce = ce(O)),
        (ye = I === "" ? "." + Pe(O, 0) : I),
        $(ce)
          ? ((ne = ""),
            ye != null && (ne = ye.replace(Ye, "$&/") + "/"),
            Le(ce, P, ne, "", function (Yn) {
              return Yn;
            }))
          : ce != null &&
          (te(ce) &&
            (ce = le(
              ce,
              ne +
              (ce.key == null || (O && O.key === ce.key)
                ? ""
                : ("" + ce.key).replace(Ye, "$&/") + "/") +
              ye
            )),
            P.push(ce)),
        1
      );
    ye = 0;
    var Ft = I === "" ? "." : I + ":";
    if ($(O))
      for (var at = 0; at < O.length; at++)
        (I = O[at]), (Ue = Ft + Pe(I, at)), (ye += Le(I, P, ne, Ue, ce));
    else if (((at = S(O)), typeof at == "function"))
      for (O = at.call(O), at = 0; !(I = O.next()).done;)
        (I = I.value), (Ue = Ft + Pe(I, at++)), (ye += Le(I, P, ne, Ue, ce));
    else if (Ue === "object") {
      if (typeof O.then == "function") return Le(Oe(O), P, ne, I, ce);
      throw (
        ((P = String(O)),
          Error(
            "Objects are not valid as a React child (found: " +
            (P === "[object Object]"
              ? "object with keys {" + Object.keys(O).join(", ") + "}"
              : P) +
            "). If you meant to render a collection of children, use an array instead."
          ))
      );
    }
    return ye;
  }
  function q(O, P, ne) {
    if (O == null) return O;
    var I = [],
      ce = 0;
    return (
      Le(O, I, "", "", function (Ue) {
        return P.call(ne, Ue, ce++);
      }),
      I
    );
  }
  function W(O) {
    if (O._status === -1) {
      var P = O._result;
      (P = P()),
        P.then(
          function (ne) {
            (O._status === 0 || O._status === -1) &&
              ((O._status = 1), (O._result = ne));
          },
          function (ne) {
            (O._status === 0 || O._status === -1) &&
              ((O._status = 2), (O._result = ne));
          }
        ),
        O._status === -1 && ((O._status = 0), (O._result = P));
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var re =
    typeof reportError == "function"
      ? reportError
      : function (O) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var P = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof O == "object" &&
                O !== null &&
                typeof O.message == "string"
                ? String(O.message)
                : String(O),
            error: O,
          });
          if (!window.dispatchEvent(P)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", O);
          return;
        }
        console.error(O);
      };
  function Te() { }
  return (
    (Me.Children = {
      map: q,
      forEach: function (O, P, ne) {
        q(
          O,
          function () {
            P.apply(this, arguments);
          },
          ne
        );
      },
      count: function (O) {
        var P = 0;
        return (
          q(O, function () {
            P++;
          }),
          P
        );
      },
      toArray: function (O) {
        return (
          q(O, function (P) {
            return P;
          }) || []
        );
      },
      only: function (O) {
        if (!te(O))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return O;
      },
    }),
    (Me.Component = A),
    (Me.Fragment = i),
    (Me.Profiler = u),
    (Me.PureComponent = Q),
    (Me.StrictMode = s),
    (Me.Suspense = p),
    (Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X),
    (Me.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (O) {
        return X.H.useMemoCache(O);
      },
    }),
    (Me.cache = function (O) {
      return function () {
        return O.apply(null, arguments);
      };
    }),
    (Me.cloneElement = function (O, P, ne) {
      if (O == null)
        throw Error(
          "The argument must be a React element, but you passed " + O + "."
        );
      var I = T({}, O.props),
        ce = O.key,
        Ue = void 0;
      if (P != null)
        for (ye in (P.ref !== void 0 && (Ue = void 0),
          P.key !== void 0 && (ce = "" + P.key),
          P))
          !L.call(P, ye) ||
            ye === "key" ||
            ye === "__self" ||
            ye === "__source" ||
            (ye === "ref" && P.ref === void 0) ||
            (I[ye] = P[ye]);
      var ye = arguments.length - 2;
      if (ye === 1) I.children = ne;
      else if (1 < ye) {
        for (var Ft = Array(ye), at = 0; at < ye; at++)
          Ft[at] = arguments[at + 2];
        I.children = Ft;
      }
      return ae(O.type, ce, void 0, void 0, Ue, I);
    }),
    (Me.createContext = function (O) {
      return (
        (O = {
          $$typeof: d,
          _currentValue: O,
          _currentValue2: O,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (O.Provider = O),
        (O.Consumer = { $$typeof: c, _context: O }),
        O
      );
    }),
    (Me.createElement = function (O, P, ne) {
      var I,
        ce = {},
        Ue = null;
      if (P != null)
        for (I in (P.key !== void 0 && (Ue = "" + P.key), P))
          L.call(P, I) &&
            I !== "key" &&
            I !== "__self" &&
            I !== "__source" &&
            (ce[I] = P[I]);
      var ye = arguments.length - 2;
      if (ye === 1) ce.children = ne;
      else if (1 < ye) {
        for (var Ft = Array(ye), at = 0; at < ye; at++)
          Ft[at] = arguments[at + 2];
        ce.children = Ft;
      }
      if (O && O.defaultProps)
        for (I in ((ye = O.defaultProps), ye))
          ce[I] === void 0 && (ce[I] = ye[I]);
      return ae(O, Ue, void 0, void 0, null, ce);
    }),
    (Me.createRef = function () {
      return { current: null };
    }),
    (Me.forwardRef = function (O) {
      return { $$typeof: h, render: O };
    }),
    (Me.isValidElement = te),
    (Me.lazy = function (O) {
      return { $$typeof: g, _payload: { _status: -1, _result: O }, _init: W };
    }),
    (Me.memo = function (O, P) {
      return { $$typeof: m, type: O, compare: P === void 0 ? null : P };
    }),
    (Me.startTransition = function (O) {
      var P = X.T,
        ne = {};
      X.T = ne;
      try {
        var I = O(),
          ce = X.S;
        ce !== null && ce(ne, I),
          typeof I == "object" &&
          I !== null &&
          typeof I.then == "function" &&
          I.then(Te, re);
      } catch (Ue) {
        re(Ue);
      } finally {
        X.T = P;
      }
    }),
    (Me.unstable_useCacheRefresh = function () {
      return X.H.useCacheRefresh();
    }),
    (Me.use = function (O) {
      return X.H.use(O);
    }),
    (Me.useActionState = function (O, P, ne) {
      return X.H.useActionState(O, P, ne);
    }),
    (Me.useCallback = function (O, P) {
      return X.H.useCallback(O, P);
    }),
    (Me.useContext = function (O) {
      return X.H.useContext(O);
    }),
    (Me.useDebugValue = function () { }),
    (Me.useDeferredValue = function (O, P) {
      return X.H.useDeferredValue(O, P);
    }),
    (Me.useEffect = function (O, P, ne) {
      var I = X.H;
      if (typeof ne == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React."
        );
      return I.useEffect(O, P);
    }),
    (Me.useId = function () {
      return X.H.useId();
    }),
    (Me.useImperativeHandle = function (O, P, ne) {
      return X.H.useImperativeHandle(O, P, ne);
    }),
    (Me.useInsertionEffect = function (O, P) {
      return X.H.useInsertionEffect(O, P);
    }),
    (Me.useLayoutEffect = function (O, P) {
      return X.H.useLayoutEffect(O, P);
    }),
    (Me.useMemo = function (O, P) {
      return X.H.useMemo(O, P);
    }),
    (Me.useOptimistic = function (O, P) {
      return X.H.useOptimistic(O, P);
    }),
    (Me.useReducer = function (O, P, ne) {
      return X.H.useReducer(O, P, ne);
    }),
    (Me.useRef = function (O) {
      return X.H.useRef(O);
    }),
    (Me.useState = function (O) {
      return X.H.useState(O);
    }),
    (Me.useSyncExternalStore = function (O, P, ne) {
      return X.H.useSyncExternalStore(O, P, ne);
    }),
    (Me.useTransition = function () {
      return X.H.useTransition();
    }),
    (Me.version = "19.1.1"),
    Me
  );
}
var ay;
function Uo() {
  return ay || ((ay = 1), (id.exports = sS())), id.exports;
}
var ld = { exports: {} },
  qt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ry;
function uS() {
  if (ry) return qt;
  ry = 1;
  var a = Uo();
  function n(p) {
    var m = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var g = 2; g < arguments.length; g++)
        m += "&args[]=" + encodeURIComponent(arguments[g]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function i() { }
  var s = {
    d: {
      f: i,
      r: function () {
        throw Error(n(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i,
    },
    p: 0,
    findDOMNode: null,
  },
    u = Symbol.for("react.portal");
  function c(p, m, g) {
    var v =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: v == null ? null : "" + v,
      children: p,
      containerInfo: m,
      implementation: g,
    };
  }
  var d = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(p, m) {
    if (p === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s),
    (qt.createPortal = function (p, m) {
      var g =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(n(299));
      return c(p, m, null, g);
    }),
    (qt.flushSync = function (p) {
      var m = d.T,
        g = s.p;
      try {
        if (((d.T = null), (s.p = 2), p)) return p();
      } finally {
        (d.T = m), (s.p = g), s.d.f();
      }
    }),
    (qt.preconnect = function (p, m) {
      typeof p == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
          s.d.C(p, m));
    }),
    (qt.prefetchDNS = function (p) {
      typeof p == "string" && s.d.D(p);
    }),
    (qt.preinit = function (p, m) {
      if (typeof p == "string" && m && typeof m.as == "string") {
        var g = m.as,
          v = h(g, m.crossOrigin),
          S = typeof m.integrity == "string" ? m.integrity : void 0,
          E = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        g === "style"
          ? s.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
            crossOrigin: v,
            integrity: S,
            fetchPriority: E,
          })
          : g === "script" &&
          s.d.X(p, {
            crossOrigin: v,
            integrity: S,
            fetchPriority: E,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          });
      }
    }),
    (qt.preinitModule = function (p, m) {
      if (typeof p == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var g = h(m.as, m.crossOrigin);
            s.d.M(p, {
              crossOrigin: g,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && s.d.M(p);
    }),
    (qt.preload = function (p, m) {
      if (
        typeof p == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var g = m.as,
          v = h(g, m.crossOrigin);
        s.d.L(p, g, {
          crossOrigin: v,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (qt.preloadModule = function (p, m) {
      if (typeof p == "string")
        if (m) {
          var g = h(m.as, m.crossOrigin);
          s.d.m(p, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: g,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else s.d.m(p);
    }),
    (qt.requestFormReset = function (p) {
      s.d.r(p);
    }),
    (qt.unstable_batchedUpdates = function (p, m) {
      return p(m);
    }),
    (qt.useFormState = function (p, m, g) {
      return d.H.useFormState(p, m, g);
    }),
    (qt.useFormStatus = function () {
      return d.H.useHostTransitionStatus();
    }),
    (qt.version = "19.1.1"),
    qt
  );
}
var iy;
function Dv() {
  if (iy) return ld.exports;
  iy = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (n) {
        console.error(n);
      }
  }
  return a(), (ld.exports = uS()), ld.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ly;
function oS() {
  if (ly) return os;
  ly = 1;
  var a = lS(),
    n = Uo(),
    i = Dv();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var r = 2; r < arguments.length; r++)
        t += "&args[]=" + encodeURIComponent(arguments[r]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function u(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function c(e) {
    var t = e,
      r = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (r = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? r : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (c(e) !== e) throw Error(s(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = c(e)), t === null)) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var r = e, l = t; ;) {
      var o = r.return;
      if (o === null) break;
      var f = o.alternate;
      if (f === null) {
        if (((l = o.return), l !== null)) {
          r = l;
          continue;
        }
        break;
      }
      if (o.child === f.child) {
        for (f = o.child; f;) {
          if (f === r) return h(o), e;
          if (f === l) return h(o), t;
          f = f.sibling;
        }
        throw Error(s(188));
      }
      if (r.return !== l.return) (r = o), (l = f);
      else {
        for (var y = !1, b = o.child; b;) {
          if (b === r) {
            (y = !0), (r = o), (l = f);
            break;
          }
          if (b === l) {
            (y = !0), (l = o), (r = f);
            break;
          }
          b = b.sibling;
        }
        if (!y) {
          for (b = f.child; b;) {
            if (b === r) {
              (y = !0), (r = f), (l = o);
              break;
            }
            if (b === l) {
              (y = !0), (l = f), (r = o);
              break;
            }
            b = b.sibling;
          }
          if (!y) throw Error(s(189));
        }
      }
      if (r.alternate !== l) throw Error(s(190));
    }
    if (r.tag !== 3) throw Error(s(188));
    return r.stateNode.current === r ? e : t;
  }
  function m(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = m(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var g = Object.assign,
    v = Symbol.for("react.element"),
    S = Symbol.for("react.transitional.element"),
    E = Symbol.for("react.portal"),
    T = Symbol.for("react.fragment"),
    j = Symbol.for("react.strict_mode"),
    A = Symbol.for("react.profiler"),
    U = Symbol.for("react.provider"),
    Q = Symbol.for("react.consumer"),
    G = Symbol.for("react.context"),
    $ = Symbol.for("react.forward_ref"),
    X = Symbol.for("react.suspense"),
    L = Symbol.for("react.suspense_list"),
    ae = Symbol.for("react.memo"),
    le = Symbol.for("react.lazy"),
    te = Symbol.for("react.activity"),
    ie = Symbol.for("react.memo_cache_sentinel"),
    Ye = Symbol.iterator;
  function Pe(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Ye && e[Ye]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Ke = Symbol.for("react.client.reference");
  function Oe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ke ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case T:
        return "Fragment";
      case A:
        return "Profiler";
      case j:
        return "StrictMode";
      case X:
        return "Suspense";
      case L:
        return "SuspenseList";
      case te:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case E:
          return "Portal";
        case G:
          return (e.displayName || "Context") + ".Provider";
        case Q:
          return (e._context.displayName || "Context") + ".Consumer";
        case $:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
            ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case ae:
          return (
            (t = e.displayName || null), t !== null ? t : Oe(e.type) || "Memo"
          );
        case le:
          (t = e._payload), (e = e._init);
          try {
            return Oe(e(t));
          } catch { }
      }
    return null;
  }
  var Le = Array.isArray,
    q = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    re = { pending: !1, data: null, method: null, action: null },
    Te = [],
    O = -1;
  function P(e) {
    return { current: e };
  }
  function ne(e) {
    0 > O || ((e.current = Te[O]), (Te[O] = null), O--);
  }
  function I(e, t) {
    O++, (Te[O] = e.current), (e.current = t);
  }
  var ce = P(null),
    Ue = P(null),
    ye = P(null),
    Ft = P(null);
  function at(e, t) {
    switch ((I(ye, t), I(Ue, e), I(ce, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Og(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          (t = Og(t)), (e = wg(t, e));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    ne(ce), I(ce, e);
  }
  function Yn() {
    ne(ce), ne(Ue), ne(ye);
  }
  function Et(e) {
    e.memoizedState !== null && I(Ft, e);
    var t = ce.current,
      r = wg(t, e.type);
    t !== r && (I(Ue, e), I(ce, r));
  }
  function Mn(e) {
    Ue.current === e && (ne(ce), ne(Ue)),
      Ft.current === e && (ne(Ft), (as._currentValue = re));
  }
  var li = Object.prototype.hasOwnProperty,
    dl = a.unstable_scheduleCallback,
    Nn = a.unstable_cancelCallback,
    Ko = a.unstable_shouldYield,
    $o = a.unstable_requestPaint,
    an = a.unstable_now,
    Xo = a.unstable_getCurrentPriorityLevel,
    Ps = a.unstable_ImmediatePriority,
    Gs = a.unstable_UserBlockingPriority,
    si = a.unstable_NormalPriority,
    la = a.unstable_LowPriority,
    La = a.unstable_IdlePriority,
    Ks = a.log,
    hl = a.unstable_setDisableYieldValue,
    Gt = null,
    ct = null;
  function Ln(e) {
    if (
      (typeof Ks == "function" && hl(e),
        ct && typeof ct.setStrictMode == "function")
    )
      try {
        ct.setStrictMode(Gt, e);
      } catch { }
  }
  var Mt = Math.clz32 ? Math.clz32 : $s,
    ko = Math.log,
    Pn = Math.LN2;
  function $s(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((ko(e) / Pn) | 0)) | 0;
  }
  var Sr = 256,
    Er = 4194304;
  function sa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function xr(e, t, r) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var o = 0,
      f = e.suspendedLanes,
      y = e.pingedLanes;
    e = e.warmLanes;
    var b = l & 134217727;
    return (
      b !== 0
        ? ((l = b & ~f),
          l !== 0
            ? (o = sa(l))
            : ((y &= b),
              y !== 0
                ? (o = sa(y))
                : r || ((r = b & ~e), r !== 0 && (o = sa(r)))))
        : ((b = l & ~f),
          b !== 0
            ? (o = sa(b))
            : y !== 0
              ? (o = sa(y))
              : r || ((r = l & ~e), r !== 0 && (o = sa(r)))),
      o === 0
        ? 0
        : t !== 0 &&
          t !== o &&
          (t & f) === 0 &&
          ((f = o & -o),
            (r = t & -t),
            f >= r || (f === 32 && (r & 4194048) !== 0))
          ? t
          : o
    );
  }
  function Gn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Xs(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ui() {
    var e = Sr;
    return (Sr <<= 1), (Sr & 4194048) === 0 && (Sr = 256), e;
  }
  function ks() {
    var e = Er;
    return (Er <<= 1), (Er & 62914560) === 0 && (Er = 4194304), e;
  }
  function oi(e) {
    for (var t = [], r = 0; 31 > r; r++) t.push(e);
    return t;
  }
  function Tr(e, t) {
    (e.pendingLanes |= t),
      t !== 268435456 &&
      ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
  }
  function Zs(e, t, r, l, o, f) {
    var y = e.pendingLanes;
    (e.pendingLanes = r),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= r),
      (e.entangledLanes &= r),
      (e.errorRecoveryDisabledLanes &= r),
      (e.shellSuspendCounter = 0);
    var b = e.entanglements,
      R = e.expirationTimes,
      H = e.hiddenUpdates;
    for (r = y & ~r; 0 < r;) {
      var K = 31 - Mt(r),
        Z = 1 << K;
      (b[K] = 0), (R[K] = -1);
      var B = H[K];
      if (B !== null)
        for (H[K] = null, K = 0; K < B.length; K++) {
          var F = B[K];
          F !== null && (F.lane &= -536870913);
        }
      r &= ~Z;
    }
    l !== 0 && Rr(e, l, 0),
      f !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(y & ~t));
  }
  function Rr(e, t, r) {
    (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
    var l = 31 - Mt(t);
    (e.entangledLanes |= t),
      (e.entanglements[l] = e.entanglements[l] | 1073741824 | (r & 4194090));
  }
  function Or(e, t) {
    var r = (e.entangledLanes |= t);
    for (e = e.entanglements; r;) {
      var l = 31 - Mt(r),
        o = 1 << l;
      (o & t) | (e[l] & t) && (e[l] |= t), (r &= ~o);
    }
  }
  function ml(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function pl(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function w() {
    var e = W.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Gg(e.type));
  }
  function D(e, t) {
    var r = W.p;
    try {
      return (W.p = e), t();
    } finally {
      W.p = r;
    }
  }
  var V = Math.random().toString(36).slice(2),
    J = "__reactFiber$" + V,
    ee = "__reactProps$" + V,
    oe = "__reactContainer$" + V,
    he = "__reactEvents$" + V,
    fe = "__reactListeners$" + V,
    pe = "__reactHandles$" + V,
    ve = "__reactResources$" + V,
    ge = "__reactMarker$" + V;
  function de(e) {
    delete e[J], delete e[ee], delete e[he], delete e[fe], delete e[pe];
  }
  function xe(e) {
    var t = e[J];
    if (t) return t;
    for (var r = e.parentNode; r;) {
      if ((t = r[oe] || r[J])) {
        if (
          ((r = t.alternate),
            t.child !== null || (r !== null && r.child !== null))
        )
          for (e = jg(e); e !== null;) {
            if ((r = e[J])) return r;
            e = jg(e);
          }
        return t;
      }
      (e = r), (r = e.parentNode);
    }
    return null;
  }
  function Ge(e) {
    if ((e = e[J] || e[oe])) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function lt(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function ht(e) {
    var t = e[ve];
    return (
      t ||
      (t = e[ve] =
        { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function _e(e) {
    e[ge] = !0;
  }
  var We = new Set(),
    Kn = {};
  function rn(e, t) {
    Vt(e, t), Vt(e + "Capture", t);
  }
  function Vt(e, t) {
    for (Kn[e] = t, e = 0; e < t.length; e++) We.add(t[e]);
  }
  var mn = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ),
    ci = {},
    Ua = {};
  function ua(e) {
    return li.call(Ua, e)
      ? !0
      : li.call(ci, e)
        ? !1
        : mn.test(e)
          ? (Ua[e] = !0)
          : ((ci[e] = !0), !1);
  }
  function oa(e, t, r) {
    if (ua(t))
      if (r === null) e.removeAttribute(t);
      else {
        switch (typeof r) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + r);
      }
  }
  function ca(e, t, r) {
    if (r === null) e.removeAttribute(t);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + r);
    }
  }
  function Ce(e, t, r, l) {
    if (l === null) e.removeAttribute(r);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(r);
          return;
      }
      e.setAttributeNS(t, r, "" + l);
    }
  }
  var xt, fa;
  function Kt(e) {
    if (xt === void 0)
      try {
        throw Error();
      } catch (r) {
        var t = r.stack.trim().match(/\n( *(at )?)/);
        (xt = (t && t[1]) || ""),
          (fa =
            -1 <
              r.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < r.stack.indexOf("@")
                ? "@unknown:0:0"
                : "");
      }
    return (
      `
` +
      xt +
      e +
      fa
    );
  }
  var ft = !1;
  function Da(e, t) {
    if (!e || ft) return "";
    ft = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var Z = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(Z.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                  typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(Z, []);
                } catch (F) {
                  var B = F;
                }
                Reflect.construct(e, [], Z);
              } else {
                try {
                  Z.call();
                } catch (F) {
                  B = F;
                }
                e.call(Z.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (F) {
                B = F;
              }
              (Z = e()) &&
                typeof Z.catch == "function" &&
                Z.catch(function () { });
            }
          } catch (F) {
            if (F && B && typeof F.stack == "string") return [F.stack, B.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      o &&
        o.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var f = l.DetermineComponentFrameRoot(),
        y = f[0],
        b = f[1];
      if (y && b) {
        var R = y.split(`
`),
          H = b.split(`
`);
        for (
          o = l = 0;
          l < R.length && !R[l].includes("DetermineComponentFrameRoot");

        )
          l++;
        for (; o < H.length && !H[o].includes("DetermineComponentFrameRoot");)
          o++;
        if (l === R.length || o === H.length)
          for (
            l = R.length - 1, o = H.length - 1;
            1 <= l && 0 <= o && R[l] !== H[o];

          )
            o--;
        for (; 1 <= l && 0 <= o; l--, o--)
          if (R[l] !== H[o]) {
            if (l !== 1 || o !== 1)
              do
                if ((l--, o--, 0 > o || R[l] !== H[o])) {
                  var K =
                    `
` + R[l].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                    K.includes("<anonymous>") &&
                    (K = K.replace("<anonymous>", e.displayName)),
                    K
                  );
                }
              while (1 <= l && 0 <= o);
            break;
          }
      }
    } finally {
      (ft = !1), (Error.prepareStackTrace = r);
    }
    return (r = e ? e.displayName || e.name : "") ? Kt(r) : "";
  }
  function Js(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Kt(e.type);
      case 16:
        return Kt("Lazy");
      case 13:
        return Kt("Suspense");
      case 19:
        return Kt("SuspenseList");
      case 0:
      case 15:
        return Da(e.type, !1);
      case 11:
        return Da(e.type.render, !1);
      case 1:
        return Da(e.type, !0);
      case 31:
        return Kt("Activity");
      default:
        return "";
    }
  }
  function Ws(e) {
    try {
      var t = "";
      do (t += Js(e)), (e = e.return);
      while (e);
      return t;
    } catch (r) {
      return (
        `
Error generating stack: ` +
        r.message +
        `
` +
        r.stack
      );
    }
  }
  function pn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Sh(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function W0(e) {
    var t = Sh(e) ? "checked" : "value",
      r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      l = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof r < "u" &&
      typeof r.get == "function" &&
      typeof r.set == "function"
    ) {
      var o = r.get,
        f = r.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return o.call(this);
          },
          set: function (y) {
            (l = "" + y), f.call(this, y);
          },
        }),
        Object.defineProperty(e, t, { enumerable: r.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (y) {
            l = "" + y;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function Is(e) {
    e._valueTracker || (e._valueTracker = W0(e));
  }
  function Eh(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var r = t.getValue(),
      l = "";
    return (
      e && (l = Sh(e) ? (e.checked ? "true" : "false") : e.value),
      (e = l),
      e !== r ? (t.setValue(e), !0) : !1
    );
  }
  function eu(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var I0 = /[\n"\\]/g;
  function gn(e) {
    return e.replace(I0, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Zo(e, t, r, l, o, f, y, b) {
    (e.name = ""),
      y != null &&
        typeof y != "function" &&
        typeof y != "symbol" &&
        typeof y != "boolean"
        ? (e.type = y)
        : e.removeAttribute("type"),
      t != null
        ? y === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
          (e.value = "" + pn(t))
          : e.value !== "" + pn(t) && (e.value = "" + pn(t))
        : (y !== "submit" && y !== "reset") || e.removeAttribute("value"),
      t != null
        ? Jo(e, y, pn(t))
        : r != null
          ? Jo(e, y, pn(r))
          : l != null && e.removeAttribute("value"),
      o == null && f != null && (e.defaultChecked = !!f),
      o != null &&
      (e.checked = o && typeof o != "function" && typeof o != "symbol"),
      b != null &&
        typeof b != "function" &&
        typeof b != "symbol" &&
        typeof b != "boolean"
        ? (e.name = "" + pn(b))
        : e.removeAttribute("name");
  }
  function xh(e, t, r, l, o, f, y, b) {
    if (
      (f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (e.type = f),
        t != null || r != null)
    ) {
      if (!((f !== "submit" && f !== "reset") || t != null)) return;
      (r = r != null ? "" + pn(r) : ""),
        (t = t != null ? "" + pn(t) : r),
        b || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (l = l ?? o),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (e.checked = b ? e.checked : !!l),
      (e.defaultChecked = !!l),
      y != null &&
      typeof y != "function" &&
      typeof y != "symbol" &&
      typeof y != "boolean" &&
      (e.name = y);
  }
  function Jo(e, t, r) {
    (t === "number" && eu(e.ownerDocument) === e) ||
      e.defaultValue === "" + r ||
      (e.defaultValue = "" + r);
  }
  function fi(e, t, r, l) {
    if (((e = e.options), t)) {
      t = {};
      for (var o = 0; o < r.length; o++) t["$" + r[o]] = !0;
      for (r = 0; r < e.length; r++)
        (o = t.hasOwnProperty("$" + e[r].value)),
          e[r].selected !== o && (e[r].selected = o),
          o && l && (e[r].defaultSelected = !0);
    } else {
      for (r = "" + pn(r), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === r) {
          (e[o].selected = !0), l && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Th(e, t, r) {
    if (
      t != null &&
      ((t = "" + pn(t)), t !== e.value && (e.value = t), r == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = r != null ? "" + pn(r) : "";
  }
  function Rh(e, t, r, l) {
    if (t == null) {
      if (l != null) {
        if (r != null) throw Error(s(92));
        if (Le(l)) {
          if (1 < l.length) throw Error(s(93));
          l = l[0];
        }
        r = l;
      }
      r == null && (r = ""), (t = r);
    }
    (r = pn(t)),
      (e.defaultValue = r),
      (l = e.textContent),
      l === r && l !== "" && l !== null && (e.value = l);
  }
  function di(e, t) {
    if (t) {
      var r = e.firstChild;
      if (r && r === e.lastChild && r.nodeType === 3) {
        r.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var eb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Oh(e, t, r) {
    var l = t.indexOf("--") === 0;
    r == null || typeof r == "boolean" || r === ""
      ? l
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : l
        ? e.setProperty(t, r)
        : typeof r != "number" || r === 0 || eb.has(t)
          ? t === "float"
            ? (e.cssFloat = r)
            : (e[t] = ("" + r).trim())
          : (e[t] = r + "px");
  }
  function wh(e, t, r) {
    if (t != null && typeof t != "object") throw Error(s(62));
    if (((e = e.style), r != null)) {
      for (var l in r)
        !r.hasOwnProperty(l) ||
          (t != null && t.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? e.setProperty(l, "")
            : l === "float"
              ? (e.cssFloat = "")
              : (e[l] = ""));
      for (var o in t)
        (l = t[o]), t.hasOwnProperty(o) && r[o] !== l && Oh(e, o, l);
    } else for (var f in t) t.hasOwnProperty(f) && Oh(e, f, t[f]);
  }
  function Wo(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var tb = new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"],
  ]),
    nb =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function tu(e) {
    return nb.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  var Io = null;
  function ec(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var hi = null,
    mi = null;
  function Ah(e) {
    var t = Ge(e);
    if (t && (e = t.stateNode)) {
      var r = e[ee] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Zo(
              e,
              r.value,
              r.defaultValue,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name
            ),
              (t = r.name),
              r.type === "radio" && t != null)
          ) {
            for (r = e; r.parentNode;) r = r.parentNode;
            for (
              r = r.querySelectorAll(
                'input[name="' + gn("" + t) + '"][type="radio"]'
              ),
              t = 0;
              t < r.length;
              t++
            ) {
              var l = r[t];
              if (l !== e && l.form === e.form) {
                var o = l[ee] || null;
                if (!o) throw Error(s(90));
                Zo(
                  l,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (t = 0; t < r.length; t++)
              (l = r[t]), l.form === e.form && Eh(l);
          }
          break e;
        case "textarea":
          Th(e, r.value, r.defaultValue);
          break e;
        case "select":
          (t = r.value), t != null && fi(e, !!r.multiple, t, !1);
      }
    }
  }
  var tc = !1;
  function _h(e, t, r) {
    if (tc) return e(t, r);
    tc = !0;
    try {
      var l = e(t);
      return l;
    } finally {
      if (
        ((tc = !1),
          (hi !== null || mi !== null) &&
          (Fu(), hi && ((t = hi), (e = mi), (mi = hi = null), Ah(t), e)))
      )
        for (t = 0; t < e.length; t++) Ah(e[t]);
    }
  }
  function gl(e, t) {
    var r = e.stateNode;
    if (r === null) return null;
    var l = r[ee] || null;
    if (l === null) return null;
    r = l[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) ||
          ((e = e.type),
            (l = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
          (e = !l);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (r && typeof r != "function") throw Error(s(231, t, typeof r));
    return r;
  }
  var da = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
    nc = !1;
  if (da)
    try {
      var yl = {};
      Object.defineProperty(yl, "passive", {
        get: function () {
          nc = !0;
        },
      }),
        window.addEventListener("test", yl, yl),
        window.removeEventListener("test", yl, yl);
    } catch {
      nc = !1;
    }
  var za = null,
    ac = null,
    nu = null;
  function Ch() {
    if (nu) return nu;
    var e,
      t = ac,
      r = t.length,
      l,
      o = "value" in za ? za.value : za.textContent,
      f = o.length;
    for (e = 0; e < r && t[e] === o[e]; e++);
    var y = r - e;
    for (l = 1; l <= y && t[r - l] === o[f - l]; l++);
    return (nu = o.slice(e, 1 < l ? 1 - l : void 0));
  }
  function au(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function ru() {
    return !0;
  }
  function jh() {
    return !1;
  }
  function $t(e) {
    function t(r, l, o, f, y) {
      (this._reactName = r),
        (this._targetInst = o),
        (this.type = l),
        (this.nativeEvent = f),
        (this.target = y),
        (this.currentTarget = null);
      for (var b in e)
        e.hasOwnProperty(b) && ((r = e[b]), (this[b] = r ? r(f) : f[b]));
      return (
        (this.isDefaultPrevented = (
          f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1
        )
          ? ru
          : jh),
        (this.isPropagationStopped = jh),
        this
      );
    }
    return (
      g(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var r = this.nativeEvent;
          r &&
            (r.preventDefault
              ? r.preventDefault()
              : typeof r.returnValue != "unknown" && (r.returnValue = !1),
              (this.isDefaultPrevented = ru));
        },
        stopPropagation: function () {
          var r = this.nativeEvent;
          r &&
            (r.stopPropagation
              ? r.stopPropagation()
              : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0),
              (this.isPropagationStopped = ru));
        },
        persist: function () { },
        isPersistent: ru,
      }),
      t
    );
  }
  var wr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
    iu = $t(wr),
    vl = g({}, wr, { view: 0, detail: 0 }),
    ab = $t(vl),
    rc,
    ic,
    bl,
    lu = g({}, vl, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: sc,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== bl &&
            (bl && e.type === "mousemove"
              ? ((rc = e.screenX - bl.screenX), (ic = e.screenY - bl.screenY))
              : (ic = rc = 0),
              (bl = e)),
            rc);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : ic;
      },
    }),
    Mh = $t(lu),
    rb = g({}, lu, { dataTransfer: 0 }),
    ib = $t(rb),
    lb = g({}, vl, { relatedTarget: 0 }),
    lc = $t(lb),
    sb = g({}, wr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ub = $t(sb),
    ob = g({}, wr, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    cb = $t(ob),
    fb = g({}, wr, { data: 0 }),
    Nh = $t(fb),
    db = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    hb = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    mb = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function pb(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = mb[e])
        ? !!t[e]
        : !1;
  }
  function sc() {
    return pb;
  }
  var gb = g({}, vl, {
    key: function (e) {
      if (e.key) {
        var t = db[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = au(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? hb[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: sc,
    charCode: function (e) {
      return e.type === "keypress" ? au(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? au(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
    yb = $t(gb),
    vb = g({}, lu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Lh = $t(vb),
    bb = g({}, vl, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: sc,
    }),
    Sb = $t(bb),
    Eb = g({}, wr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    xb = $t(Eb),
    Tb = g({}, lu, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Rb = $t(Tb),
    Ob = g({}, wr, { newState: 0, oldState: 0 }),
    wb = $t(Ob),
    Ab = [9, 13, 27, 32],
    uc = da && "CompositionEvent" in window,
    Sl = null;
  da && "documentMode" in document && (Sl = document.documentMode);
  var _b = da && "TextEvent" in window && !Sl,
    Uh = da && (!uc || (Sl && 8 < Sl && 11 >= Sl)),
    Dh = " ",
    zh = !1;
  function Hh(e, t) {
    switch (e) {
      case "keyup":
        return Ab.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qh(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var pi = !1;
  function Cb(e, t) {
    switch (e) {
      case "compositionend":
        return qh(t);
      case "keypress":
        return t.which !== 32 ? null : ((zh = !0), Dh);
      case "textInput":
        return (e = t.data), e === Dh && zh ? null : e;
      default:
        return null;
    }
  }
  function jb(e, t) {
    if (pi)
      return e === "compositionend" || (!uc && Hh(e, t))
        ? ((e = Ch()), (nu = ac = za = null), (pi = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Uh && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Mb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Bh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Mb[e.type] : t === "textarea";
  }
  function Fh(e, t, r, l) {
    hi ? (mi ? mi.push(l) : (mi = [l])) : (hi = l),
      (t = Ku(t, "onChange")),
      0 < t.length &&
      ((r = new iu("onChange", "change", null, r, l)),
        e.push({ event: r, listeners: t }));
  }
  var El = null,
    xl = null;
  function Nb(e) {
    Sg(e, 0);
  }
  function su(e) {
    var t = lt(e);
    if (Eh(t)) return e;
  }
  function Vh(e, t) {
    if (e === "change") return t;
  }
  var Qh = !1;
  if (da) {
    var oc;
    if (da) {
      var cc = "oninput" in document;
      if (!cc) {
        var Yh = document.createElement("div");
        Yh.setAttribute("oninput", "return;"),
          (cc = typeof Yh.oninput == "function");
      }
      oc = cc;
    } else oc = !1;
    Qh = oc && (!document.documentMode || 9 < document.documentMode);
  }
  function Ph() {
    El && (El.detachEvent("onpropertychange", Gh), (xl = El = null));
  }
  function Gh(e) {
    if (e.propertyName === "value" && su(xl)) {
      var t = [];
      Fh(t, xl, e, ec(e)), _h(Nb, t);
    }
  }
  function Lb(e, t, r) {
    e === "focusin"
      ? (Ph(), (El = t), (xl = r), El.attachEvent("onpropertychange", Gh))
      : e === "focusout" && Ph();
  }
  function Ub(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return su(xl);
  }
  function Db(e, t) {
    if (e === "click") return su(t);
  }
  function zb(e, t) {
    if (e === "input" || e === "change") return su(t);
  }
  function Hb(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ln = typeof Object.is == "function" ? Object.is : Hb;
  function Tl(e, t) {
    if (ln(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var r = Object.keys(e),
      l = Object.keys(t);
    if (r.length !== l.length) return !1;
    for (l = 0; l < r.length; l++) {
      var o = r[l];
      if (!li.call(t, o) || !ln(e[o], t[o])) return !1;
    }
    return !0;
  }
  function Kh(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function $h(e, t) {
    var r = Kh(e);
    e = 0;
    for (var l; r;) {
      if (r.nodeType === 3) {
        if (((l = e + r.textContent.length), e <= t && l >= t))
          return { node: r, offset: t - e };
        e = l;
      }
      e: {
        for (; r;) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = Kh(r);
    }
  }
  function Xh(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Xh(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function kh(e) {
    e =
      e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = eu(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var r = typeof t.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) e = t.contentWindow;
      else break;
      t = eu(e.document);
    }
    return t;
  }
  function fc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var qb = da && "documentMode" in document && 11 >= document.documentMode,
    gi = null,
    dc = null,
    Rl = null,
    hc = !1;
  function Zh(e, t, r) {
    var l =
      r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    hc ||
      gi == null ||
      gi !== eu(l) ||
      ((l = gi),
        "selectionStart" in l && fc(l)
          ? (l = { start: l.selectionStart, end: l.selectionEnd })
          : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
            (l = {
              anchorNode: l.anchorNode,
              anchorOffset: l.anchorOffset,
              focusNode: l.focusNode,
              focusOffset: l.focusOffset,
            })),
        (Rl && Tl(Rl, l)) ||
        ((Rl = l),
          (l = Ku(dc, "onSelect")),
          0 < l.length &&
          ((t = new iu("onSelect", "select", null, t, r)),
            e.push({ event: t, listeners: l }),
            (t.target = gi))));
  }
  function Ar(e, t) {
    var r = {};
    return (
      (r[e.toLowerCase()] = t.toLowerCase()),
      (r["Webkit" + e] = "webkit" + t),
      (r["Moz" + e] = "moz" + t),
      r
    );
  }
  var yi = {
    animationend: Ar("Animation", "AnimationEnd"),
    animationiteration: Ar("Animation", "AnimationIteration"),
    animationstart: Ar("Animation", "AnimationStart"),
    transitionrun: Ar("Transition", "TransitionRun"),
    transitionstart: Ar("Transition", "TransitionStart"),
    transitioncancel: Ar("Transition", "TransitionCancel"),
    transitionend: Ar("Transition", "TransitionEnd"),
  },
    mc = {},
    Jh = {};
  da &&
    ((Jh = document.createElement("div").style),
      "AnimationEvent" in window ||
      (delete yi.animationend.animation,
        delete yi.animationiteration.animation,
        delete yi.animationstart.animation),
      "TransitionEvent" in window || delete yi.transitionend.transition);
  function _r(e) {
    if (mc[e]) return mc[e];
    if (!yi[e]) return e;
    var t = yi[e],
      r;
    for (r in t) if (t.hasOwnProperty(r) && r in Jh) return (mc[e] = t[r]);
    return e;
  }
  var Wh = _r("animationend"),
    Ih = _r("animationiteration"),
    em = _r("animationstart"),
    Bb = _r("transitionrun"),
    Fb = _r("transitionstart"),
    Vb = _r("transitioncancel"),
    tm = _r("transitionend"),
    nm = new Map(),
    pc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  pc.push("scrollEnd");
  function Un(e, t) {
    nm.set(e, t), rn(t, [e]);
  }
  var am = new WeakMap();
  function yn(e, t) {
    if (typeof e == "object" && e !== null) {
      var r = am.get(e);
      return r !== void 0
        ? r
        : ((t = { value: e, source: t, stack: Ws(t) }), am.set(e, t), t);
    }
    return { value: e, source: t, stack: Ws(t) };
  }
  var vn = [],
    vi = 0,
    gc = 0;
  function uu() {
    for (var e = vi, t = (gc = vi = 0); t < e;) {
      var r = vn[t];
      vn[t++] = null;
      var l = vn[t];
      vn[t++] = null;
      var o = vn[t];
      vn[t++] = null;
      var f = vn[t];
      if (((vn[t++] = null), l !== null && o !== null)) {
        var y = l.pending;
        y === null ? (o.next = o) : ((o.next = y.next), (y.next = o)),
          (l.pending = o);
      }
      f !== 0 && rm(r, o, f);
    }
  }
  function ou(e, t, r, l) {
    (vn[vi++] = e),
      (vn[vi++] = t),
      (vn[vi++] = r),
      (vn[vi++] = l),
      (gc |= l),
      (e.lanes |= l),
      (e = e.alternate),
      e !== null && (e.lanes |= l);
  }
  function yc(e, t, r, l) {
    return ou(e, t, r, l), cu(e);
  }
  function bi(e, t) {
    return ou(e, null, null, t), cu(e);
  }
  function rm(e, t, r) {
    e.lanes |= r;
    var l = e.alternate;
    l !== null && (l.lanes |= r);
    for (var o = !1, f = e.return; f !== null;)
      (f.childLanes |= r),
        (l = f.alternate),
        l !== null && (l.childLanes |= r),
        f.tag === 22 &&
        ((e = f.stateNode), e === null || e._visibility & 1 || (o = !0)),
        (e = f),
        (f = f.return);
    return e.tag === 3
      ? ((f = e.stateNode),
        o &&
        t !== null &&
        ((o = 31 - Mt(r)),
          (e = f.hiddenUpdates),
          (l = e[o]),
          l === null ? (e[o] = [t]) : l.push(t),
          (t.lane = r | 536870912)),
        f)
      : null;
  }
  function cu(e) {
    if (50 < kl) throw ((kl = 0), (Rf = null), Error(s(185)));
    for (var t = e.return; t !== null;) (e = t), (t = e.return);
    return e.tag === 3 ? e.stateNode : null;
  }
  var Si = {};
  function Qb(e, t, r, l) {
    (this.tag = e),
      (this.key = r),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
        null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
        null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function sn(e, t, r, l) {
    return new Qb(e, t, r, l);
  }
  function vc(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function ha(e, t) {
    var r = e.alternate;
    return (
      r === null
        ? ((r = sn(e.tag, t, e.key, e.mode)),
          (r.elementType = e.elementType),
          (r.type = e.type),
          (r.stateNode = e.stateNode),
          (r.alternate = e),
          (e.alternate = r))
        : ((r.pendingProps = t),
          (r.type = e.type),
          (r.flags = 0),
          (r.subtreeFlags = 0),
          (r.deletions = null)),
      (r.flags = e.flags & 65011712),
      (r.childLanes = e.childLanes),
      (r.lanes = e.lanes),
      (r.child = e.child),
      (r.memoizedProps = e.memoizedProps),
      (r.memoizedState = e.memoizedState),
      (r.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (r.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (r.sibling = e.sibling),
      (r.index = e.index),
      (r.ref = e.ref),
      (r.refCleanup = e.refCleanup),
      r
    );
  }
  function im(e, t) {
    e.flags &= 65011714;
    var r = e.alternate;
    return (
      r === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = r.childLanes),
          (e.lanes = r.lanes),
          (e.child = r.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = r.memoizedProps),
          (e.memoizedState = r.memoizedState),
          (e.updateQueue = r.updateQueue),
          (e.type = r.type),
          (t = r.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function fu(e, t, r, l, o, f) {
    var y = 0;
    if (((l = e), typeof e == "function")) vc(e) && (y = 1);
    else if (typeof e == "string")
      y = P1(e, r, ce.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case te:
          return (e = sn(31, r, t, o)), (e.elementType = te), (e.lanes = f), e;
        case T:
          return Cr(r.children, o, f, t);
        case j:
          (y = 8), (o |= 24);
          break;
        case A:
          return (
            (e = sn(12, r, t, o | 2)), (e.elementType = A), (e.lanes = f), e
          );
        case X:
          return (e = sn(13, r, t, o)), (e.elementType = X), (e.lanes = f), e;
        case L:
          return (e = sn(19, r, t, o)), (e.elementType = L), (e.lanes = f), e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case U:
              case G:
                y = 10;
                break e;
              case Q:
                y = 9;
                break e;
              case $:
                y = 11;
                break e;
              case ae:
                y = 14;
                break e;
              case le:
                (y = 16), (l = null);
                break e;
            }
          (y = 29),
            (r = Error(s(130, e === null ? "null" : typeof e, ""))),
            (l = null);
      }
    return (
      (t = sn(y, r, t, o)), (t.elementType = e), (t.type = l), (t.lanes = f), t
    );
  }
  function Cr(e, t, r, l) {
    return (e = sn(7, e, l, t)), (e.lanes = r), e;
  }
  function bc(e, t, r) {
    return (e = sn(6, e, null, t)), (e.lanes = r), e;
  }
  function Sc(e, t, r) {
    return (
      (t = sn(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = r),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Ei = [],
    xi = 0,
    du = null,
    hu = 0,
    bn = [],
    Sn = 0,
    jr = null,
    ma = 1,
    pa = "";
  function Mr(e, t) {
    (Ei[xi++] = hu), (Ei[xi++] = du), (du = e), (hu = t);
  }
  function lm(e, t, r) {
    (bn[Sn++] = ma), (bn[Sn++] = pa), (bn[Sn++] = jr), (jr = e);
    var l = ma;
    e = pa;
    var o = 32 - Mt(l) - 1;
    (l &= ~(1 << o)), (r += 1);
    var f = 32 - Mt(t) + o;
    if (30 < f) {
      var y = o - (o % 5);
      (f = (l & ((1 << y) - 1)).toString(32)),
        (l >>= y),
        (o -= y),
        (ma = (1 << (32 - Mt(t) + o)) | (r << o) | l),
        (pa = f + e);
    } else (ma = (1 << f) | (r << o) | l), (pa = e);
  }
  function Ec(e) {
    e.return !== null && (Mr(e, 1), lm(e, 1, 0));
  }
  function xc(e) {
    for (; e === du;)
      (du = Ei[--xi]), (Ei[xi] = null), (hu = Ei[--xi]), (Ei[xi] = null);
    for (; e === jr;)
      (jr = bn[--Sn]),
        (bn[Sn] = null),
        (pa = bn[--Sn]),
        (bn[Sn] = null),
        (ma = bn[--Sn]),
        (bn[Sn] = null);
  }
  var Qt = null,
    mt = null,
    Xe = !1,
    Nr = null,
    $n = !1,
    Tc = Error(s(519));
  function Lr(e) {
    var t = Error(s(418, ""));
    throw (Al(yn(t, e)), Tc);
  }
  function sm(e) {
    var t = e.stateNode,
      r = e.type,
      l = e.memoizedProps;
    switch (((t[J] = e), (t[ee] = l), r)) {
      case "dialog":
        qe("cancel", t), qe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        qe("load", t);
        break;
      case "video":
      case "audio":
        for (r = 0; r < Jl.length; r++) qe(Jl[r], t);
        break;
      case "source":
        qe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        qe("error", t), qe("load", t);
        break;
      case "details":
        qe("toggle", t);
        break;
      case "input":
        qe("invalid", t),
          xh(
            t,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0
          ),
          Is(t);
        break;
      case "select":
        qe("invalid", t);
        break;
      case "textarea":
        qe("invalid", t), Rh(t, l.value, l.defaultValue, l.children), Is(t);
    }
    (r = l.children),
      (typeof r != "string" && typeof r != "number" && typeof r != "bigint") ||
        t.textContent === "" + r ||
        l.suppressHydrationWarning === !0 ||
        Rg(t.textContent, r)
        ? (l.popover != null && (qe("beforetoggle", t), qe("toggle", t)),
          l.onScroll != null && qe("scroll", t),
          l.onScrollEnd != null && qe("scrollend", t),
          l.onClick != null && (t.onclick = $u),
          (t = !0))
        : (t = !1),
      t || Lr(e);
  }
  function um(e) {
    for (Qt = e.return; Qt;)
      switch (Qt.tag) {
        case 5:
        case 13:
          $n = !1;
          return;
        case 27:
        case 3:
          $n = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function Ol(e) {
    if (e !== Qt) return !1;
    if (!Xe) return um(e), (Xe = !0), !1;
    var t = e.tag,
      r;
    if (
      ((r = t !== 3 && t !== 27) &&
        ((r = t === 5) &&
          ((r = e.type),
            (r =
              !(r !== "form" && r !== "button") || Ff(e.type, e.memoizedProps))),
          (r = !r)),
        r && mt && Lr(e),
        um(e),
        t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e;) {
          if (e.nodeType === 8)
            if (((r = e.data), r === "/$")) {
              if (t === 0) {
                mt = zn(e.nextSibling);
                break e;
              }
              t--;
            } else (r !== "$" && r !== "$!" && r !== "$?") || t++;
          e = e.nextSibling;
        }
        mt = null;
      }
    } else
      t === 27
        ? ((t = mt), Wa(e.type) ? ((e = Pf), (Pf = null), (mt = e)) : (mt = t))
        : (mt = Qt ? zn(e.stateNode.nextSibling) : null);
    return !0;
  }
  function wl() {
    (mt = Qt = null), (Xe = !1);
  }
  function om() {
    var e = Nr;
    return (
      e !== null &&
      (Zt === null ? (Zt = e) : Zt.push.apply(Zt, e), (Nr = null)),
      e
    );
  }
  function Al(e) {
    Nr === null ? (Nr = [e]) : Nr.push(e);
  }
  var Rc = P(null),
    Ur = null,
    ga = null;
  function Ha(e, t, r) {
    I(Rc, t._currentValue), (t._currentValue = r);
  }
  function ya(e) {
    (e._currentValue = Rc.current), ne(Rc);
  }
  function Oc(e, t, r) {
    for (; e !== null;) {
      var l = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), l !== null && (l.childLanes |= t))
          : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t),
          e === r)
      )
        break;
      e = e.return;
    }
  }
  function wc(e, t, r, l) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null;) {
      var f = o.dependencies;
      if (f !== null) {
        var y = o.child;
        f = f.firstContext;
        e: for (; f !== null;) {
          var b = f;
          f = o;
          for (var R = 0; R < t.length; R++)
            if (b.context === t[R]) {
              (f.lanes |= r),
                (b = f.alternate),
                b !== null && (b.lanes |= r),
                Oc(f.return, r, e),
                l || (y = null);
              break e;
            }
          f = b.next;
        }
      } else if (o.tag === 18) {
        if (((y = o.return), y === null)) throw Error(s(341));
        (y.lanes |= r),
          (f = y.alternate),
          f !== null && (f.lanes |= r),
          Oc(y, r, e),
          (y = null);
      } else y = o.child;
      if (y !== null) y.return = o;
      else
        for (y = o; y !== null;) {
          if (y === e) {
            y = null;
            break;
          }
          if (((o = y.sibling), o !== null)) {
            (o.return = y.return), (y = o);
            break;
          }
          y = y.return;
        }
      o = y;
    }
  }
  function _l(e, t, r, l) {
    e = null;
    for (var o = t, f = !1; o !== null;) {
      if (!f) {
        if ((o.flags & 524288) !== 0) f = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var y = o.alternate;
        if (y === null) throw Error(s(387));
        if (((y = y.memoizedProps), y !== null)) {
          var b = o.type;
          ln(o.pendingProps.value, y.value) ||
            (e !== null ? e.push(b) : (e = [b]));
        }
      } else if (o === Ft.current) {
        if (((y = o.alternate), y === null)) throw Error(s(387));
        y.memoizedState.memoizedState !== o.memoizedState.memoizedState &&
          (e !== null ? e.push(as) : (e = [as]));
      }
      o = o.return;
    }
    e !== null && wc(t, e, r, l), (t.flags |= 262144);
  }
  function mu(e) {
    for (e = e.firstContext; e !== null;) {
      if (!ln(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Dr(e) {
    (Ur = e),
      (ga = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null);
  }
  function Ht(e) {
    return cm(Ur, e);
  }
  function pu(e, t) {
    return Ur === null && Dr(e), cm(e, t);
  }
  function cm(e, t) {
    var r = t._currentValue;
    if (((t = { context: t, memoizedValue: r, next: null }), ga === null)) {
      if (e === null) throw Error(s(308));
      (ga = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288);
    } else ga = ga.next = t;
    return r;
  }
  var Yb =
    typeof AbortController < "u"
      ? AbortController
      : function () {
        var e = [],
          t = (this.signal = {
            aborted: !1,
            addEventListener: function (r, l) {
              e.push(l);
            },
          });
        this.abort = function () {
          (t.aborted = !0),
            e.forEach(function (r) {
              return r();
            });
        };
      },
    Pb = a.unstable_scheduleCallback,
    Gb = a.unstable_NormalPriority,
    Ot = {
      $$typeof: G,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Ac() {
    return { controller: new Yb(), data: new Map(), refCount: 0 };
  }
  function Cl(e) {
    e.refCount--,
      e.refCount === 0 &&
      Pb(Gb, function () {
        e.controller.abort();
      });
  }
  var jl = null,
    _c = 0,
    Ti = 0,
    Ri = null;
  function Kb(e, t) {
    if (jl === null) {
      var r = (jl = []);
      (_c = 0),
        (Ti = Mf()),
        (Ri = {
          status: "pending",
          value: void 0,
          then: function (l) {
            r.push(l);
          },
        });
    }
    return _c++, t.then(fm, fm), t;
  }
  function fm() {
    if (--_c === 0 && jl !== null) {
      Ri !== null && (Ri.status = "fulfilled");
      var e = jl;
      (jl = null), (Ti = 0), (Ri = null);
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function $b(e, t) {
    var r = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (o) {
          r.push(o);
        },
      };
    return (
      e.then(
        function () {
          (l.status = "fulfilled"), (l.value = t);
          for (var o = 0; o < r.length; o++) (0, r[o])(t);
        },
        function (o) {
          for (l.status = "rejected", l.reason = o, o = 0; o < r.length; o++)
            (0, r[o])(void 0);
        }
      ),
      l
    );
  }
  var dm = q.S;
  q.S = function (e, t) {
    typeof t == "object" &&
      t !== null &&
      typeof t.then == "function" &&
      Kb(e, t),
      dm !== null && dm(e, t);
  };
  var zr = P(null);
  function Cc() {
    var e = zr.current;
    return e !== null ? e : rt.pooledCache;
  }
  function gu(e, t) {
    t === null ? I(zr, zr.current) : I(zr, t.pool);
  }
  function hm() {
    var e = Cc();
    return e === null ? null : { parent: Ot._currentValue, pool: e };
  }
  var Ml = Error(s(460)),
    mm = Error(s(474)),
    yu = Error(s(542)),
    jc = { then: function () { } };
  function pm(e) {
    return (e = e.status), e === "fulfilled" || e === "rejected";
  }
  function vu() { }
  function gm(e, t, r) {
    switch (
    ((r = e[r]),
      r === void 0 ? e.push(t) : r !== t && (t.then(vu, vu), (t = r)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), vm(e), e);
      default:
        if (typeof t.status == "string") t.then(vu, vu);
        else {
          if (((e = rt), e !== null && 100 < e.shellSuspendCounter))
            throw Error(s(482));
          (e = t),
            (e.status = "pending"),
            e.then(
              function (l) {
                if (t.status === "pending") {
                  var o = t;
                  (o.status = "fulfilled"), (o.value = l);
                }
              },
              function (l) {
                if (t.status === "pending") {
                  var o = t;
                  (o.status = "rejected"), (o.reason = l);
                }
              }
            );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), vm(e), e);
        }
        throw ((Nl = t), Ml);
    }
  }
  var Nl = null;
  function ym() {
    if (Nl === null) throw Error(s(459));
    var e = Nl;
    return (Nl = null), e;
  }
  function vm(e) {
    if (e === Ml || e === yu) throw Error(s(483));
  }
  var qa = !1;
  function Mc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Nc(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null,
      });
  }
  function Ba(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Fa(e, t, r) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (Ze & 2) !== 0)) {
      var o = l.pending;
      return (
        o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
        (l.pending = t),
        (t = cu(e)),
        rm(e, null, r),
        t
      );
    }
    return ou(e, l, t, r), cu(e);
  }
  function Ll(e, t, r) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (r & 4194048) !== 0))
    ) {
      var l = t.lanes;
      (l &= e.pendingLanes), (r |= l), (t.lanes = r), Or(e, r);
    }
  }
  function Lc(e, t) {
    var r = e.updateQueue,
      l = e.alternate;
    if (l !== null && ((l = l.updateQueue), r === l)) {
      var o = null,
        f = null;
      if (((r = r.firstBaseUpdate), r !== null)) {
        do {
          var y = {
            lane: r.lane,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null,
          };
          f === null ? (o = f = y) : (f = f.next = y), (r = r.next);
        } while (r !== null);
        f === null ? (o = f = t) : (f = f.next = t);
      } else o = f = t;
      (r = {
        baseState: l.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: f,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (e.updateQueue = r);
      return;
    }
    (e = r.lastBaseUpdate),
      e === null ? (r.firstBaseUpdate = t) : (e.next = t),
      (r.lastBaseUpdate = t);
  }
  var Uc = !1;
  function Ul() {
    if (Uc) {
      var e = Ri;
      if (e !== null) throw e;
    }
  }
  function Dl(e, t, r, l) {
    Uc = !1;
    var o = e.updateQueue;
    qa = !1;
    var f = o.firstBaseUpdate,
      y = o.lastBaseUpdate,
      b = o.shared.pending;
    if (b !== null) {
      o.shared.pending = null;
      var R = b,
        H = R.next;
      (R.next = null), y === null ? (f = H) : (y.next = H), (y = R);
      var K = e.alternate;
      K !== null &&
        ((K = K.updateQueue),
          (b = K.lastBaseUpdate),
          b !== y &&
          (b === null ? (K.firstBaseUpdate = H) : (b.next = H),
            (K.lastBaseUpdate = R)));
    }
    if (f !== null) {
      var Z = o.baseState;
      (y = 0), (K = H = R = null), (b = f);
      do {
        var B = b.lane & -536870913,
          F = B !== b.lane;
        if (F ? (Ve & B) === B : (l & B) === B) {
          B !== 0 && B === Ti && (Uc = !0),
            K !== null &&
            (K = K.next =
            {
              lane: 0,
              tag: b.tag,
              payload: b.payload,
              callback: null,
              next: null,
            });
          e: {
            var Re = e,
              be = b;
            B = t;
            var tt = r;
            switch (be.tag) {
              case 1:
                if (((Re = be.payload), typeof Re == "function")) {
                  Z = Re.call(tt, Z, B);
                  break e;
                }
                Z = Re;
                break e;
              case 3:
                Re.flags = (Re.flags & -65537) | 128;
              case 0:
                if (
                  ((Re = be.payload),
                    (B = typeof Re == "function" ? Re.call(tt, Z, B) : Re),
                    B == null)
                )
                  break e;
                Z = g({}, Z, B);
                break e;
              case 2:
                qa = !0;
            }
          }
          (B = b.callback),
            B !== null &&
            ((e.flags |= 64),
              F && (e.flags |= 8192),
              (F = o.callbacks),
              F === null ? (o.callbacks = [B]) : F.push(B));
        } else
          (F = {
            lane: B,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null,
          }),
            K === null ? ((H = K = F), (R = Z)) : (K = K.next = F),
            (y |= B);
        if (((b = b.next), b === null)) {
          if (((b = o.shared.pending), b === null)) break;
          (F = b),
            (b = F.next),
            (F.next = null),
            (o.lastBaseUpdate = F),
            (o.shared.pending = null);
        }
      } while (!0);
      K === null && (R = Z),
        (o.baseState = R),
        (o.firstBaseUpdate = H),
        (o.lastBaseUpdate = K),
        f === null && (o.shared.lanes = 0),
        (Xa |= y),
        (e.lanes = y),
        (e.memoizedState = Z);
    }
  }
  function bm(e, t) {
    if (typeof e != "function") throw Error(s(191, e));
    e.call(t);
  }
  function Sm(e, t) {
    var r = e.callbacks;
    if (r !== null)
      for (e.callbacks = null, e = 0; e < r.length; e++) bm(r[e], t);
  }
  var Oi = P(null),
    bu = P(0);
  function Em(e, t) {
    (e = Ra), I(bu, e), I(Oi, t), (Ra = e | t.baseLanes);
  }
  function Dc() {
    I(bu, Ra), I(Oi, Oi.current);
  }
  function zc() {
    (Ra = bu.current), ne(Oi), ne(bu);
  }
  var Va = 0,
    De = null,
    Ie = null,
    Tt = null,
    Su = !1,
    wi = !1,
    Hr = !1,
    Eu = 0,
    zl = 0,
    Ai = null,
    Xb = 0;
  function vt() {
    throw Error(s(321));
  }
  function Hc(e, t) {
    if (t === null) return !1;
    for (var r = 0; r < t.length && r < e.length; r++)
      if (!ln(e[r], t[r])) return !1;
    return !0;
  }
  function qc(e, t, r, l, o, f) {
    return (
      (Va = f),
      (De = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (q.H = e === null || e.memoizedState === null ? rp : ip),
      (Hr = !1),
      (f = r(l, o)),
      (Hr = !1),
      wi && (f = Tm(t, r, l, o)),
      xm(e),
      f
    );
  }
  function xm(e) {
    q.H = Au;
    var t = Ie !== null && Ie.next !== null;
    if (((Va = 0), (Tt = Ie = De = null), (Su = !1), (zl = 0), (Ai = null), t))
      throw Error(s(300));
    e === null ||
      At ||
      ((e = e.dependencies), e !== null && mu(e) && (At = !0));
  }
  function Tm(e, t, r, l) {
    De = e;
    var o = 0;
    do {
      if ((wi && (Ai = null), (zl = 0), (wi = !1), 25 <= o))
        throw Error(s(301));
      if (((o += 1), (Tt = Ie = null), e.updateQueue != null)) {
        var f = e.updateQueue;
        (f.lastEffect = null),
          (f.events = null),
          (f.stores = null),
          f.memoCache != null && (f.memoCache.index = 0);
      }
      (q.H = t1), (f = t(r, l));
    } while (wi);
    return f;
  }
  function kb() {
    var e = q.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? Hl(t) : t),
      (e = e.useState()[0]),
      (Ie !== null ? Ie.memoizedState : null) !== e && (De.flags |= 1024),
      t
    );
  }
  function Bc() {
    var e = Eu !== 0;
    return (Eu = 0), e;
  }
  function Fc(e, t, r) {
    (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~r);
  }
  function Vc(e) {
    if (Su) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        t !== null && (t.pending = null), (e = e.next);
      }
      Su = !1;
    }
    (Va = 0), (Tt = Ie = De = null), (wi = !1), (zl = Eu = 0), (Ai = null);
  }
  function Xt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Tt === null ? (De.memoizedState = Tt = e) : (Tt = Tt.next = e), Tt;
  }
  function Rt() {
    if (Ie === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ie.next;
    var t = Tt === null ? De.memoizedState : Tt.next;
    if (t !== null) (Tt = t), (Ie = e);
    else {
      if (e === null)
        throw De.alternate === null ? Error(s(467)) : Error(s(310));
      (Ie = e),
        (e = {
          memoizedState: Ie.memoizedState,
          baseState: Ie.baseState,
          baseQueue: Ie.baseQueue,
          queue: Ie.queue,
          next: null,
        }),
        Tt === null ? (De.memoizedState = Tt = e) : (Tt = Tt.next = e);
    }
    return Tt;
  }
  function Qc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hl(e) {
    var t = zl;
    return (
      (zl += 1),
      Ai === null && (Ai = []),
      (e = gm(Ai, e, t)),
      (t = De),
      (Tt === null ? t.memoizedState : Tt.next) === null &&
      ((t = t.alternate),
        (q.H = t === null || t.memoizedState === null ? rp : ip)),
      e
    );
  }
  function xu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Hl(e);
      if (e.$$typeof === G) return Ht(e);
    }
    throw Error(s(438, String(e)));
  }
  function Yc(e) {
    var t = null,
      r = De.updateQueue;
    if ((r !== null && (t = r.memoCache), t == null)) {
      var l = De.alternate;
      l !== null &&
        ((l = l.updateQueue),
          l !== null &&
          ((l = l.memoCache),
            l != null &&
            (t = {
              data: l.data.map(function (o) {
                return o.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
        r === null && ((r = Qc()), (De.updateQueue = r)),
        (r.memoCache = t),
        (r = t.data[t.index]),
        r === void 0)
    )
      for (r = t.data[t.index] = Array(e), l = 0; l < e; l++) r[l] = ie;
    return t.index++, r;
  }
  function va(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Tu(e) {
    var t = Rt();
    return Pc(t, Ie, e);
  }
  function Pc(e, t, r) {
    var l = e.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = r;
    var o = e.baseQueue,
      f = l.pending;
    if (f !== null) {
      if (o !== null) {
        var y = o.next;
        (o.next = f.next), (f.next = y);
      }
      (t.baseQueue = o = f), (l.pending = null);
    }
    if (((f = e.baseState), o === null)) e.memoizedState = f;
    else {
      t = o.next;
      var b = (y = null),
        R = null,
        H = t,
        K = !1;
      do {
        var Z = H.lane & -536870913;
        if (Z !== H.lane ? (Ve & Z) === Z : (Va & Z) === Z) {
          var B = H.revertLane;
          if (B === 0)
            R !== null &&
              (R = R.next =
              {
                lane: 0,
                revertLane: 0,
                action: H.action,
                hasEagerState: H.hasEagerState,
                eagerState: H.eagerState,
                next: null,
              }),
              Z === Ti && (K = !0);
          else if ((Va & B) === B) {
            (H = H.next), B === Ti && (K = !0);
            continue;
          } else
            (Z = {
              lane: 0,
              revertLane: H.revertLane,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null,
            }),
              R === null ? ((b = R = Z), (y = f)) : (R = R.next = Z),
              (De.lanes |= B),
              (Xa |= B);
          (Z = H.action),
            Hr && r(f, Z),
            (f = H.hasEagerState ? H.eagerState : r(f, Z));
        } else
          (B = {
            lane: Z,
            revertLane: H.revertLane,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null,
          }),
            R === null ? ((b = R = B), (y = f)) : (R = R.next = B),
            (De.lanes |= Z),
            (Xa |= Z);
        H = H.next;
      } while (H !== null && H !== t);
      if (
        (R === null ? (y = f) : (R.next = b),
          !ln(f, e.memoizedState) && ((At = !0), K && ((r = Ri), r !== null)))
      )
        throw r;
      (e.memoizedState = f),
        (e.baseState = y),
        (e.baseQueue = R),
        (l.lastRenderedState = f);
    }
    return o === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
  }
  function Gc(e) {
    var t = Rt(),
      r = t.queue;
    if (r === null) throw Error(s(311));
    r.lastRenderedReducer = e;
    var l = r.dispatch,
      o = r.pending,
      f = t.memoizedState;
    if (o !== null) {
      r.pending = null;
      var y = (o = o.next);
      do (f = e(f, y.action)), (y = y.next);
      while (y !== o);
      ln(f, t.memoizedState) || (At = !0),
        (t.memoizedState = f),
        t.baseQueue === null && (t.baseState = f),
        (r.lastRenderedState = f);
    }
    return [f, l];
  }
  function Rm(e, t, r) {
    var l = De,
      o = Rt(),
      f = Xe;
    if (f) {
      if (r === void 0) throw Error(s(407));
      r = r();
    } else r = t();
    var y = !ln((Ie || o).memoizedState, r);
    y && ((o.memoizedState = r), (At = !0)), (o = o.queue);
    var b = Am.bind(null, l, o, e);
    if (
      (ql(2048, 8, b, [e]),
        o.getSnapshot !== t || y || (Tt !== null && Tt.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
          _i(9, Ru(), wm.bind(null, l, o, r, t), null),
          rt === null)
      )
        throw Error(s(349));
      f || (Va & 124) !== 0 || Om(l, t, r);
    }
    return r;
  }
  function Om(e, t, r) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: r }),
      (t = De.updateQueue),
      t === null
        ? ((t = Qc()), (De.updateQueue = t), (t.stores = [e]))
        : ((r = t.stores), r === null ? (t.stores = [e]) : r.push(e));
  }
  function wm(e, t, r, l) {
    (t.value = r), (t.getSnapshot = l), _m(t) && Cm(e);
  }
  function Am(e, t, r) {
    return r(function () {
      _m(t) && Cm(e);
    });
  }
  function _m(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var r = t();
      return !ln(e, r);
    } catch {
      return !0;
    }
  }
  function Cm(e) {
    var t = bi(e, 2);
    t !== null && dn(t, e, 2);
  }
  function Kc(e) {
    var t = Xt();
    if (typeof e == "function") {
      var r = e;
      if (((e = r()), Hr)) {
        Ln(!0);
        try {
          r();
        } finally {
          Ln(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: va,
        lastRenderedState: e,
      }),
      t
    );
  }
  function jm(e, t, r, l) {
    return (e.baseState = r), Pc(e, Ie, typeof l == "function" ? l : va);
  }
  function Zb(e, t, r, l, o) {
    if (wu(e)) throw Error(s(485));
    if (((e = t.action), e !== null)) {
      var f = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (y) {
          f.listeners.push(y);
        },
      };
      q.T !== null ? r(!0) : (f.isTransition = !1),
        l(f),
        (r = t.pending),
        r === null
          ? ((f.next = t.pending = f), Mm(t, f))
          : ((f.next = r.next), (t.pending = r.next = f));
    }
  }
  function Mm(e, t) {
    var r = t.action,
      l = t.payload,
      o = e.state;
    if (t.isTransition) {
      var f = q.T,
        y = {};
      q.T = y;
      try {
        var b = r(o, l),
          R = q.S;
        R !== null && R(y, b), Nm(e, t, b);
      } catch (H) {
        $c(e, t, H);
      } finally {
        q.T = f;
      }
    } else
      try {
        (f = r(o, l)), Nm(e, t, f);
      } catch (H) {
        $c(e, t, H);
      }
  }
  function Nm(e, t, r) {
    r !== null && typeof r == "object" && typeof r.then == "function"
      ? r.then(
        function (l) {
          Lm(e, t, l);
        },
        function (l) {
          return $c(e, t, l);
        }
      )
      : Lm(e, t, r);
  }
  function Lm(e, t, r) {
    (t.status = "fulfilled"),
      (t.value = r),
      Um(t),
      (e.state = r),
      (t = e.pending),
      t !== null &&
      ((r = t.next),
        r === t ? (e.pending = null) : ((r = r.next), (t.next = r), Mm(e, r)));
  }
  function $c(e, t, r) {
    var l = e.pending;
    if (((e.pending = null), l !== null)) {
      l = l.next;
      do (t.status = "rejected"), (t.reason = r), Um(t), (t = t.next);
      while (t !== l);
    }
    e.action = null;
  }
  function Um(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Dm(e, t) {
    return t;
  }
  function zm(e, t) {
    if (Xe) {
      var r = rt.formState;
      if (r !== null) {
        e: {
          var l = De;
          if (Xe) {
            if (mt) {
              t: {
                for (var o = mt, f = $n; o.nodeType !== 8;) {
                  if (!f) {
                    o = null;
                    break t;
                  }
                  if (((o = zn(o.nextSibling)), o === null)) {
                    o = null;
                    break t;
                  }
                }
                (f = o.data), (o = f === "F!" || f === "F" ? o : null);
              }
              if (o) {
                (mt = zn(o.nextSibling)), (l = o.data === "F!");
                break e;
              }
            }
            Lr(l);
          }
          l = !1;
        }
        l && (t = r[0]);
      }
    }
    return (
      (r = Xt()),
      (r.memoizedState = r.baseState = t),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Dm,
        lastRenderedState: t,
      }),
      (r.queue = l),
      (r = tp.bind(null, De, l)),
      (l.dispatch = r),
      (l = Kc(!1)),
      (f = Wc.bind(null, De, !1, l.queue)),
      (l = Xt()),
      (o = { state: t, dispatch: null, action: e, pending: null }),
      (l.queue = o),
      (r = Zb.bind(null, De, o, f, r)),
      (o.dispatch = r),
      (l.memoizedState = e),
      [t, r, !1]
    );
  }
  function Hm(e) {
    var t = Rt();
    return qm(t, Ie, e);
  }
  function qm(e, t, r) {
    if (
      ((t = Pc(e, t, Dm)[0]),
        (e = Tu(va)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var l = Hl(t);
      } catch (y) {
        throw y === Ml ? yu : y;
      }
    else l = t;
    t = Rt();
    var o = t.queue,
      f = o.dispatch;
    return (
      r !== t.memoizedState &&
      ((De.flags |= 2048), _i(9, Ru(), Jb.bind(null, o, r), null)),
      [l, f, e]
    );
  }
  function Jb(e, t) {
    e.action = t;
  }
  function Bm(e) {
    var t = Rt(),
      r = Ie;
    if (r !== null) return qm(t, r, e);
    Rt(), (t = t.memoizedState), (r = Rt());
    var l = r.queue.dispatch;
    return (r.memoizedState = e), [t, l, !1];
  }
  function _i(e, t, r, l) {
    return (
      (e = { tag: e, create: r, deps: l, inst: t, next: null }),
      (t = De.updateQueue),
      t === null && ((t = Qc()), (De.updateQueue = t)),
      (r = t.lastEffect),
      r === null
        ? (t.lastEffect = e.next = e)
        : ((l = r.next), (r.next = e), (e.next = l), (t.lastEffect = e)),
      e
    );
  }
  function Ru() {
    return { destroy: void 0, resource: void 0 };
  }
  function Fm() {
    return Rt().memoizedState;
  }
  function Ou(e, t, r, l) {
    var o = Xt();
    (l = l === void 0 ? null : l),
      (De.flags |= e),
      (o.memoizedState = _i(1 | t, Ru(), r, l));
  }
  function ql(e, t, r, l) {
    var o = Rt();
    l = l === void 0 ? null : l;
    var f = o.memoizedState.inst;
    Ie !== null && l !== null && Hc(l, Ie.memoizedState.deps)
      ? (o.memoizedState = _i(t, f, r, l))
      : ((De.flags |= e), (o.memoizedState = _i(1 | t, f, r, l)));
  }
  function Vm(e, t) {
    Ou(8390656, 8, e, t);
  }
  function Qm(e, t) {
    ql(2048, 8, e, t);
  }
  function Ym(e, t) {
    return ql(4, 2, e, t);
  }
  function Pm(e, t) {
    return ql(4, 4, e, t);
  }
  function Gm(e, t) {
    if (typeof t == "function") {
      e = e();
      var r = t(e);
      return function () {
        typeof r == "function" ? r() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Km(e, t, r) {
    (r = r != null ? r.concat([e]) : null), ql(4, 4, Gm.bind(null, t, e), r);
  }
  function Xc() { }
  function $m(e, t) {
    var r = Rt();
    t = t === void 0 ? null : t;
    var l = r.memoizedState;
    return t !== null && Hc(t, l[1]) ? l[0] : ((r.memoizedState = [e, t]), e);
  }
  function Xm(e, t) {
    var r = Rt();
    t = t === void 0 ? null : t;
    var l = r.memoizedState;
    if (t !== null && Hc(t, l[1])) return l[0];
    if (((l = e()), Hr)) {
      Ln(!0);
      try {
        e();
      } finally {
        Ln(!1);
      }
    }
    return (r.memoizedState = [l, t]), l;
  }
  function kc(e, t, r) {
    return r === void 0 || (Va & 1073741824) !== 0
      ? (e.memoizedState = t)
      : ((e.memoizedState = r), (e = Jp()), (De.lanes |= e), (Xa |= e), r);
  }
  function km(e, t, r, l) {
    return ln(r, t)
      ? r
      : Oi.current !== null
        ? ((e = kc(e, r, l)), ln(e, t) || (At = !0), e)
        : (Va & 42) === 0
          ? ((At = !0), (e.memoizedState = r))
          : ((e = Jp()), (De.lanes |= e), (Xa |= e), t);
  }
  function Zm(e, t, r, l, o) {
    var f = W.p;
    W.p = f !== 0 && 8 > f ? f : 8;
    var y = q.T,
      b = {};
    (q.T = b), Wc(e, !1, t, r);
    try {
      var R = o(),
        H = q.S;
      if (
        (H !== null && H(b, R),
          R !== null && typeof R == "object" && typeof R.then == "function")
      ) {
        var K = $b(R, l);
        Bl(e, t, K, fn(e));
      } else Bl(e, t, l, fn(e));
    } catch (Z) {
      Bl(e, t, { then: function () { }, status: "rejected", reason: Z }, fn());
    } finally {
      (W.p = f), (q.T = y);
    }
  }
  function Wb() { }
  function Zc(e, t, r, l) {
    if (e.tag !== 5) throw Error(s(476));
    var o = Jm(e).queue;
    Zm(
      e,
      o,
      t,
      re,
      r === null
        ? Wb
        : function () {
          return Wm(e), r(l);
        }
    );
  }
  function Jm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: re,
      baseState: re,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: va,
        lastRenderedState: re,
      },
      next: null,
    };
    var r = {};
    return (
      (t.next = {
        memoizedState: r,
        baseState: r,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: va,
          lastRenderedState: r,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Wm(e) {
    var t = Jm(e).next.queue;
    Bl(e, t, {}, fn());
  }
  function Jc() {
    return Ht(as);
  }
  function Im() {
    return Rt().memoizedState;
  }
  function ep() {
    return Rt().memoizedState;
  }
  function Ib(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var r = fn();
          e = Ba(r);
          var l = Fa(t, e, r);
          l !== null && (dn(l, t, r), Ll(l, t, r)),
            (t = { cache: Ac() }),
            (e.payload = t);
          return;
      }
      t = t.return;
    }
  }
  function e1(e, t, r) {
    var l = fn();
    (r = {
      lane: l,
      revertLane: 0,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      wu(e)
        ? np(t, r)
        : ((r = yc(e, t, r, l)), r !== null && (dn(r, e, l), ap(r, t, l)));
  }
  function tp(e, t, r) {
    var l = fn();
    Bl(e, t, r, l);
  }
  function Bl(e, t, r, l) {
    var o = {
      lane: l,
      revertLane: 0,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (wu(e)) np(t, o);
    else {
      var f = e.alternate;
      if (
        e.lanes === 0 &&
        (f === null || f.lanes === 0) &&
        ((f = t.lastRenderedReducer), f !== null)
      )
        try {
          var y = t.lastRenderedState,
            b = f(y, r);
          if (((o.hasEagerState = !0), (o.eagerState = b), ln(b, y)))
            return ou(e, t, o, 0), rt === null && uu(), !1;
        } catch {
        } finally {
        }
      if (((r = yc(e, t, o, l)), r !== null))
        return dn(r, e, l), ap(r, t, l), !0;
    }
    return !1;
  }
  function Wc(e, t, r, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: Mf(),
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        wu(e))
    ) {
      if (t) throw Error(s(479));
    } else (t = yc(e, r, l, 2)), t !== null && dn(t, e, 2);
  }
  function wu(e) {
    var t = e.alternate;
    return e === De || (t !== null && t === De);
  }
  function np(e, t) {
    wi = Su = !0;
    var r = e.pending;
    r === null ? (t.next = t) : ((t.next = r.next), (r.next = t)),
      (e.pending = t);
  }
  function ap(e, t, r) {
    if ((r & 4194048) !== 0) {
      var l = t.lanes;
      (l &= e.pendingLanes), (r |= l), (t.lanes = r), Or(e, r);
    }
  }
  var Au = {
    readContext: Ht,
    use: xu,
    useCallback: vt,
    useContext: vt,
    useEffect: vt,
    useImperativeHandle: vt,
    useLayoutEffect: vt,
    useInsertionEffect: vt,
    useMemo: vt,
    useReducer: vt,
    useRef: vt,
    useState: vt,
    useDebugValue: vt,
    useDeferredValue: vt,
    useTransition: vt,
    useSyncExternalStore: vt,
    useId: vt,
    useHostTransitionStatus: vt,
    useFormState: vt,
    useActionState: vt,
    useOptimistic: vt,
    useMemoCache: vt,
    useCacheRefresh: vt,
  },
    rp = {
      readContext: Ht,
      use: xu,
      useCallback: function (e, t) {
        return (Xt().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: Ht,
      useEffect: Vm,
      useImperativeHandle: function (e, t, r) {
        (r = r != null ? r.concat([e]) : null),
          Ou(4194308, 4, Gm.bind(null, t, e), r);
      },
      useLayoutEffect: function (e, t) {
        return Ou(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Ou(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var r = Xt();
        t = t === void 0 ? null : t;
        var l = e();
        if (Hr) {
          Ln(!0);
          try {
            e();
          } finally {
            Ln(!1);
          }
        }
        return (r.memoizedState = [l, t]), l;
      },
      useReducer: function (e, t, r) {
        var l = Xt();
        if (r !== void 0) {
          var o = r(t);
          if (Hr) {
            Ln(!0);
            try {
              r(t);
            } finally {
              Ln(!1);
            }
          }
        } else o = t;
        return (
          (l.memoizedState = l.baseState = o),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: o,
          }),
          (l.queue = e),
          (e = e.dispatch = e1.bind(null, De, e)),
          [l.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Xt();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: function (e) {
        e = Kc(e);
        var t = e.queue,
          r = tp.bind(null, De, t);
        return (t.dispatch = r), [e.memoizedState, r];
      },
      useDebugValue: Xc,
      useDeferredValue: function (e, t) {
        var r = Xt();
        return kc(r, e, t);
      },
      useTransition: function () {
        var e = Kc(!1);
        return (
          (e = Zm.bind(null, De, e.queue, !0, !1)),
          (Xt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, r) {
        var l = De,
          o = Xt();
        if (Xe) {
          if (r === void 0) throw Error(s(407));
          r = r();
        } else {
          if (((r = t()), rt === null)) throw Error(s(349));
          (Ve & 124) !== 0 || Om(l, t, r);
        }
        o.memoizedState = r;
        var f = { value: r, getSnapshot: t };
        return (
          (o.queue = f),
          Vm(Am.bind(null, l, f, e), [e]),
          (l.flags |= 2048),
          _i(9, Ru(), wm.bind(null, l, f, r, t), null),
          r
        );
      },
      useId: function () {
        var e = Xt(),
          t = rt.identifierPrefix;
        if (Xe) {
          var r = pa,
            l = ma;
          (r = (l & ~(1 << (32 - Mt(l) - 1))).toString(32) + r),
            (t = "«" + t + "R" + r),
            (r = Eu++),
            0 < r && (t += "H" + r.toString(32)),
            (t += "»");
        } else (r = Xb++), (t = "«" + t + "r" + r.toString(32) + "»");
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Jc,
      useFormState: zm,
      useActionState: zm,
      useOptimistic: function (e) {
        var t = Xt();
        t.memoizedState = t.baseState = e;
        var r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = r),
          (t = Wc.bind(null, De, !0, r)),
          (r.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Yc,
      useCacheRefresh: function () {
        return (Xt().memoizedState = Ib.bind(null, De));
      },
    },
    ip = {
      readContext: Ht,
      use: xu,
      useCallback: $m,
      useContext: Ht,
      useEffect: Qm,
      useImperativeHandle: Km,
      useInsertionEffect: Ym,
      useLayoutEffect: Pm,
      useMemo: Xm,
      useReducer: Tu,
      useRef: Fm,
      useState: function () {
        return Tu(va);
      },
      useDebugValue: Xc,
      useDeferredValue: function (e, t) {
        var r = Rt();
        return km(r, Ie.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Tu(va)[0],
          t = Rt().memoizedState;
        return [typeof e == "boolean" ? e : Hl(e), t];
      },
      useSyncExternalStore: Rm,
      useId: Im,
      useHostTransitionStatus: Jc,
      useFormState: Hm,
      useActionState: Hm,
      useOptimistic: function (e, t) {
        var r = Rt();
        return jm(r, Ie, e, t);
      },
      useMemoCache: Yc,
      useCacheRefresh: ep,
    },
    t1 = {
      readContext: Ht,
      use: xu,
      useCallback: $m,
      useContext: Ht,
      useEffect: Qm,
      useImperativeHandle: Km,
      useInsertionEffect: Ym,
      useLayoutEffect: Pm,
      useMemo: Xm,
      useReducer: Gc,
      useRef: Fm,
      useState: function () {
        return Gc(va);
      },
      useDebugValue: Xc,
      useDeferredValue: function (e, t) {
        var r = Rt();
        return Ie === null ? kc(r, e, t) : km(r, Ie.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Gc(va)[0],
          t = Rt().memoizedState;
        return [typeof e == "boolean" ? e : Hl(e), t];
      },
      useSyncExternalStore: Rm,
      useId: Im,
      useHostTransitionStatus: Jc,
      useFormState: Bm,
      useActionState: Bm,
      useOptimistic: function (e, t) {
        var r = Rt();
        return Ie !== null
          ? jm(r, Ie, e, t)
          : ((r.baseState = e), [e, r.queue.dispatch]);
      },
      useMemoCache: Yc,
      useCacheRefresh: ep,
    },
    Ci = null,
    Fl = 0;
  function _u(e) {
    var t = Fl;
    return (Fl += 1), Ci === null && (Ci = []), gm(Ci, e, t);
  }
  function Vl(e, t) {
    (t = t.props.ref), (e.ref = t !== void 0 ? t : null);
  }
  function Cu(e, t) {
    throw t.$$typeof === v
      ? Error(s(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          s(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e
          )
        ));
  }
  function lp(e) {
    var t = e._init;
    return t(e._payload);
  }
  function sp(e) {
    function t(M, _) {
      if (e) {
        var z = M.deletions;
        z === null ? ((M.deletions = [_]), (M.flags |= 16)) : z.push(_);
      }
    }
    function r(M, _) {
      if (!e) return null;
      for (; _ !== null;) t(M, _), (_ = _.sibling);
      return null;
    }
    function l(M) {
      for (var _ = new Map(); M !== null;)
        M.key !== null ? _.set(M.key, M) : _.set(M.index, M), (M = M.sibling);
      return _;
    }
    function o(M, _) {
      return (M = ha(M, _)), (M.index = 0), (M.sibling = null), M;
    }
    function f(M, _, z) {
      return (
        (M.index = z),
        e
          ? ((z = M.alternate),
            z !== null
              ? ((z = z.index), z < _ ? ((M.flags |= 67108866), _) : z)
              : ((M.flags |= 67108866), _))
          : ((M.flags |= 1048576), _)
      );
    }
    function y(M) {
      return e && M.alternate === null && (M.flags |= 67108866), M;
    }
    function b(M, _, z, k) {
      return _ === null || _.tag !== 6
        ? ((_ = bc(z, M.mode, k)), (_.return = M), _)
        : ((_ = o(_, z)), (_.return = M), _);
    }
    function R(M, _, z, k) {
      var ue = z.type;
      return ue === T
        ? K(M, _, z.props.children, k, z.key)
        : _ !== null &&
          (_.elementType === ue ||
            (typeof ue == "object" &&
              ue !== null &&
              ue.$$typeof === le &&
              lp(ue) === _.type))
          ? ((_ = o(_, z.props)), Vl(_, z), (_.return = M), _)
          : ((_ = fu(z.type, z.key, z.props, null, M.mode, k)),
            Vl(_, z),
            (_.return = M),
            _);
    }
    function H(M, _, z, k) {
      return _ === null ||
        _.tag !== 4 ||
        _.stateNode.containerInfo !== z.containerInfo ||
        _.stateNode.implementation !== z.implementation
        ? ((_ = Sc(z, M.mode, k)), (_.return = M), _)
        : ((_ = o(_, z.children || [])), (_.return = M), _);
    }
    function K(M, _, z, k, ue) {
      return _ === null || _.tag !== 7
        ? ((_ = Cr(z, M.mode, k, ue)), (_.return = M), _)
        : ((_ = o(_, z)), (_.return = M), _);
    }
    function Z(M, _, z) {
      if (
        (typeof _ == "string" && _ !== "") ||
        typeof _ == "number" ||
        typeof _ == "bigint"
      )
        return (_ = bc("" + _, M.mode, z)), (_.return = M), _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case S:
            return (
              (z = fu(_.type, _.key, _.props, null, M.mode, z)),
              Vl(z, _),
              (z.return = M),
              z
            );
          case E:
            return (_ = Sc(_, M.mode, z)), (_.return = M), _;
          case le:
            var k = _._init;
            return (_ = k(_._payload)), Z(M, _, z);
        }
        if (Le(_) || Pe(_))
          return (_ = Cr(_, M.mode, z, null)), (_.return = M), _;
        if (typeof _.then == "function") return Z(M, _u(_), z);
        if (_.$$typeof === G) return Z(M, pu(M, _), z);
        Cu(M, _);
      }
      return null;
    }
    function B(M, _, z, k) {
      var ue = _ !== null ? _.key : null;
      if (
        (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
      )
        return ue !== null ? null : b(M, _, "" + z, k);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case S:
            return z.key === ue ? R(M, _, z, k) : null;
          case E:
            return z.key === ue ? H(M, _, z, k) : null;
          case le:
            return (ue = z._init), (z = ue(z._payload)), B(M, _, z, k);
        }
        if (Le(z) || Pe(z)) return ue !== null ? null : K(M, _, z, k, null);
        if (typeof z.then == "function") return B(M, _, _u(z), k);
        if (z.$$typeof === G) return B(M, _, pu(M, z), k);
        Cu(M, z);
      }
      return null;
    }
    function F(M, _, z, k, ue) {
      if (
        (typeof k == "string" && k !== "") ||
        typeof k == "number" ||
        typeof k == "bigint"
      )
        return (M = M.get(z) || null), b(_, M, "" + k, ue);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case S:
            return (
              (M = M.get(k.key === null ? z : k.key) || null), R(_, M, k, ue)
            );
          case E:
            return (
              (M = M.get(k.key === null ? z : k.key) || null), H(_, M, k, ue)
            );
          case le:
            var ze = k._init;
            return (k = ze(k._payload)), F(M, _, z, k, ue);
        }
        if (Le(k) || Pe(k)) return (M = M.get(z) || null), K(_, M, k, ue, null);
        if (typeof k.then == "function") return F(M, _, z, _u(k), ue);
        if (k.$$typeof === G) return F(M, _, z, pu(_, k), ue);
        Cu(_, k);
      }
      return null;
    }
    function Re(M, _, z, k) {
      for (
        var ue = null, ze = null, me = _, Se = (_ = 0), Ct = null;
        me !== null && Se < z.length;
        Se++
      ) {
        me.index > Se ? ((Ct = me), (me = null)) : (Ct = me.sibling);
        var $e = B(M, me, z[Se], k);
        if ($e === null) {
          me === null && (me = Ct);
          break;
        }
        e && me && $e.alternate === null && t(M, me),
          (_ = f($e, _, Se)),
          ze === null ? (ue = $e) : (ze.sibling = $e),
          (ze = $e),
          (me = Ct);
      }
      if (Se === z.length) return r(M, me), Xe && Mr(M, Se), ue;
      if (me === null) {
        for (; Se < z.length; Se++)
          (me = Z(M, z[Se], k)),
            me !== null &&
            ((_ = f(me, _, Se)),
              ze === null ? (ue = me) : (ze.sibling = me),
              (ze = me));
        return Xe && Mr(M, Se), ue;
      }
      for (me = l(me); Se < z.length; Se++)
        (Ct = F(me, M, Se, z[Se], k)),
          Ct !== null &&
          (e &&
            Ct.alternate !== null &&
            me.delete(Ct.key === null ? Se : Ct.key),
            (_ = f(Ct, _, Se)),
            ze === null ? (ue = Ct) : (ze.sibling = Ct),
            (ze = Ct));
      return (
        e &&
        me.forEach(function (ar) {
          return t(M, ar);
        }),
        Xe && Mr(M, Se),
        ue
      );
    }
    function be(M, _, z, k) {
      if (z == null) throw Error(s(151));
      for (
        var ue = null,
        ze = null,
        me = _,
        Se = (_ = 0),
        Ct = null,
        $e = z.next();
        me !== null && !$e.done;
        Se++, $e = z.next()
      ) {
        me.index > Se ? ((Ct = me), (me = null)) : (Ct = me.sibling);
        var ar = B(M, me, $e.value, k);
        if (ar === null) {
          me === null && (me = Ct);
          break;
        }
        e && me && ar.alternate === null && t(M, me),
          (_ = f(ar, _, Se)),
          ze === null ? (ue = ar) : (ze.sibling = ar),
          (ze = ar),
          (me = Ct);
      }
      if ($e.done) return r(M, me), Xe && Mr(M, Se), ue;
      if (me === null) {
        for (; !$e.done; Se++, $e = z.next())
          ($e = Z(M, $e.value, k)),
            $e !== null &&
            ((_ = f($e, _, Se)),
              ze === null ? (ue = $e) : (ze.sibling = $e),
              (ze = $e));
        return Xe && Mr(M, Se), ue;
      }
      for (me = l(me); !$e.done; Se++, $e = z.next())
        ($e = F(me, M, Se, $e.value, k)),
          $e !== null &&
          (e &&
            $e.alternate !== null &&
            me.delete($e.key === null ? Se : $e.key),
            (_ = f($e, _, Se)),
            ze === null ? (ue = $e) : (ze.sibling = $e),
            (ze = $e));
      return (
        e &&
        me.forEach(function (nS) {
          return t(M, nS);
        }),
        Xe && Mr(M, Se),
        ue
      );
    }
    function tt(M, _, z, k) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === T &&
          z.key === null &&
          (z = z.props.children),
          typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case S:
            e: {
              for (var ue = z.key; _ !== null;) {
                if (_.key === ue) {
                  if (((ue = z.type), ue === T)) {
                    if (_.tag === 7) {
                      r(M, _.sibling),
                        (k = o(_, z.props.children)),
                        (k.return = M),
                        (M = k);
                      break e;
                    }
                  } else if (
                    _.elementType === ue ||
                    (typeof ue == "object" &&
                      ue !== null &&
                      ue.$$typeof === le &&
                      lp(ue) === _.type)
                  ) {
                    r(M, _.sibling),
                      (k = o(_, z.props)),
                      Vl(k, z),
                      (k.return = M),
                      (M = k);
                    break e;
                  }
                  r(M, _);
                  break;
                } else t(M, _);
                _ = _.sibling;
              }
              z.type === T
                ? ((k = Cr(z.props.children, M.mode, k, z.key)),
                  (k.return = M),
                  (M = k))
                : ((k = fu(z.type, z.key, z.props, null, M.mode, k)),
                  Vl(k, z),
                  (k.return = M),
                  (M = k));
            }
            return y(M);
          case E:
            e: {
              for (ue = z.key; _ !== null;) {
                if (_.key === ue)
                  if (
                    _.tag === 4 &&
                    _.stateNode.containerInfo === z.containerInfo &&
                    _.stateNode.implementation === z.implementation
                  ) {
                    r(M, _.sibling),
                      (k = o(_, z.children || [])),
                      (k.return = M),
                      (M = k);
                    break e;
                  } else {
                    r(M, _);
                    break;
                  }
                else t(M, _);
                _ = _.sibling;
              }
              (k = Sc(z, M.mode, k)), (k.return = M), (M = k);
            }
            return y(M);
          case le:
            return (ue = z._init), (z = ue(z._payload)), tt(M, _, z, k);
        }
        if (Le(z)) return Re(M, _, z, k);
        if (Pe(z)) {
          if (((ue = Pe(z)), typeof ue != "function")) throw Error(s(150));
          return (z = ue.call(z)), be(M, _, z, k);
        }
        if (typeof z.then == "function") return tt(M, _, _u(z), k);
        if (z.$$typeof === G) return tt(M, _, pu(M, z), k);
        Cu(M, z);
      }
      return (typeof z == "string" && z !== "") ||
        typeof z == "number" ||
        typeof z == "bigint"
        ? ((z = "" + z),
          _ !== null && _.tag === 6
            ? (r(M, _.sibling), (k = o(_, z)), (k.return = M), (M = k))
            : (r(M, _), (k = bc(z, M.mode, k)), (k.return = M), (M = k)),
          y(M))
        : r(M, _);
    }
    return function (M, _, z, k) {
      try {
        Fl = 0;
        var ue = tt(M, _, z, k);
        return (Ci = null), ue;
      } catch (me) {
        if (me === Ml || me === yu) throw me;
        var ze = sn(29, me, null, M.mode);
        return (ze.lanes = k), (ze.return = M), ze;
      } finally {
      }
    };
  }
  var ji = sp(!0),
    up = sp(!1),
    En = P(null),
    Xn = null;
  function Qa(e) {
    var t = e.alternate;
    I(wt, wt.current & 1),
      I(En, e),
      Xn === null &&
      (t === null || Oi.current !== null || t.memoizedState !== null) &&
      (Xn = e);
  }
  function op(e) {
    if (e.tag === 22) {
      if ((I(wt, wt.current), I(En, e), Xn === null)) {
        var t = e.alternate;
        t !== null && t.memoizedState !== null && (Xn = e);
      }
    } else Ya();
  }
  function Ya() {
    I(wt, wt.current), I(En, En.current);
  }
  function ba(e) {
    ne(En), Xn === e && (Xn = null), ne(wt);
  }
  var wt = P(0);
  function ju(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var r = t.memoizedState;
        if (
          r !== null &&
          ((r = r.dehydrated), r === null || r.data === "$?" || Yf(r))
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  function Ic(e, t, r, l) {
    (t = e.memoizedState),
      (r = r(l, t)),
      (r = r == null ? t : g({}, t, r)),
      (e.memoizedState = r),
      e.lanes === 0 && (e.updateQueue.baseState = r);
  }
  var ef = {
    enqueueSetState: function (e, t, r) {
      e = e._reactInternals;
      var l = fn(),
        o = Ba(l);
      (o.payload = t),
        r != null && (o.callback = r),
        (t = Fa(e, o, l)),
        t !== null && (dn(t, e, l), Ll(t, e, l));
    },
    enqueueReplaceState: function (e, t, r) {
      e = e._reactInternals;
      var l = fn(),
        o = Ba(l);
      (o.tag = 1),
        (o.payload = t),
        r != null && (o.callback = r),
        (t = Fa(e, o, l)),
        t !== null && (dn(t, e, l), Ll(t, e, l));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var r = fn(),
        l = Ba(r);
      (l.tag = 2),
        t != null && (l.callback = t),
        (t = Fa(e, l, r)),
        t !== null && (dn(t, e, r), Ll(t, e, r));
    },
  };
  function cp(e, t, r, l, o, f, y) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(l, f, y)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Tl(r, l) || !Tl(o, f)
          : !0
    );
  }
  function fp(e, t, r, l) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(r, l),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(r, l),
      t.state !== e && ef.enqueueReplaceState(t, t.state, null);
  }
  function qr(e, t) {
    var r = t;
    if ("ref" in t) {
      r = {};
      for (var l in t) l !== "ref" && (r[l] = t[l]);
    }
    if ((e = e.defaultProps)) {
      r === t && (r = g({}, r));
      for (var o in e) r[o] === void 0 && (r[o] = e[o]);
    }
    return r;
  }
  var Mu =
    typeof reportError == "function"
      ? reportError
      : function (e) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var t = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                ? String(e.message)
                : String(e),
            error: e,
          });
          if (!window.dispatchEvent(t)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", e);
          return;
        }
        console.error(e);
      };
  function dp(e) {
    Mu(e);
  }
  function hp(e) {
    console.error(e);
  }
  function mp(e) {
    Mu(e);
  }
  function Nu(e, t) {
    try {
      var r = e.onUncaughtError;
      r(t.value, { componentStack: t.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function pp(e, t, r) {
    try {
      var l = e.onCaughtError;
      l(r.value, {
        componentStack: r.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (o) {
      setTimeout(function () {
        throw o;
      });
    }
  }
  function tf(e, t, r) {
    return (
      (r = Ba(r)),
      (r.tag = 3),
      (r.payload = { element: null }),
      (r.callback = function () {
        Nu(e, t);
      }),
      r
    );
  }
  function gp(e) {
    return (e = Ba(e)), (e.tag = 3), e;
  }
  function yp(e, t, r, l) {
    var o = r.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var f = l.value;
      (e.payload = function () {
        return o(f);
      }),
        (e.callback = function () {
          pp(t, r, l);
        });
    }
    var y = r.stateNode;
    y !== null &&
      typeof y.componentDidCatch == "function" &&
      (e.callback = function () {
        pp(t, r, l),
          typeof o != "function" &&
          (ka === null ? (ka = new Set([this])) : ka.add(this));
        var b = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: b !== null ? b : "",
        });
      });
  }
  function n1(e, t, r, l, o) {
    if (
      ((r.flags |= 32768),
        l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((t = r.alternate),
          t !== null && _l(t, r, o, !0),
          (r = En.current),
          r !== null)
      ) {
        switch (r.tag) {
          case 13:
            return (
              Xn === null ? wf() : r.alternate === null && pt === 0 && (pt = 3),
              (r.flags &= -257),
              (r.flags |= 65536),
              (r.lanes = o),
              l === jc
                ? (r.flags |= 16384)
                : ((t = r.updateQueue),
                  t === null ? (r.updateQueue = new Set([l])) : t.add(l),
                  _f(e, l, o)),
              !1
            );
          case 22:
            return (
              (r.flags |= 65536),
              l === jc
                ? (r.flags |= 16384)
                : ((t = r.updateQueue),
                  t === null
                    ? ((t = {
                      transitions: null,
                      markerInstances: null,
                      retryQueue: new Set([l]),
                    }),
                      (r.updateQueue = t))
                    : ((r = t.retryQueue),
                      r === null ? (t.retryQueue = new Set([l])) : r.add(l)),
                  _f(e, l, o)),
              !1
            );
        }
        throw Error(s(435, r.tag));
      }
      return _f(e, l, o), wf(), !1;
    }
    if (Xe)
      return (
        (t = En.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = o),
            l !== Tc && ((e = Error(s(422), { cause: l })), Al(yn(e, r))))
          : (l !== Tc && ((t = Error(s(423), { cause: l })), Al(yn(t, r))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (o &= -o),
            (e.lanes |= o),
            (l = yn(l, r)),
            (o = tf(e.stateNode, l, o)),
            Lc(e, o),
            pt !== 4 && (pt = 2)),
        !1
      );
    var f = Error(s(520), { cause: l });
    if (
      ((f = yn(f, r)),
        Xl === null ? (Xl = [f]) : Xl.push(f),
        pt !== 4 && (pt = 2),
        t === null)
    )
      return !0;
    (l = yn(l, r)), (r = t);
    do {
      switch (r.tag) {
        case 3:
          return (
            (r.flags |= 65536),
            (e = o & -o),
            (r.lanes |= e),
            (e = tf(r.stateNode, l, e)),
            Lc(r, e),
            !1
          );
        case 1:
          if (
            ((t = r.type),
              (f = r.stateNode),
              (r.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (f !== null &&
                  typeof f.componentDidCatch == "function" &&
                  (ka === null || !ka.has(f)))))
          )
            return (
              (r.flags |= 65536),
              (o &= -o),
              (r.lanes |= o),
              (o = gp(o)),
              yp(o, e, r, l),
              Lc(r, o),
              !1
            );
      }
      r = r.return;
    } while (r !== null);
    return !1;
  }
  var vp = Error(s(461)),
    At = !1;
  function Nt(e, t, r, l) {
    t.child = e === null ? up(t, null, r, l) : ji(t, e.child, r, l);
  }
  function bp(e, t, r, l, o) {
    r = r.render;
    var f = t.ref;
    if ("ref" in l) {
      var y = {};
      for (var b in l) b !== "ref" && (y[b] = l[b]);
    } else y = l;
    return (
      Dr(t),
      (l = qc(e, t, r, y, f, o)),
      (b = Bc()),
      e !== null && !At
        ? (Fc(e, t, o), Sa(e, t, o))
        : (Xe && b && Ec(t), (t.flags |= 1), Nt(e, t, l, o), t.child)
    );
  }
  function Sp(e, t, r, l, o) {
    if (e === null) {
      var f = r.type;
      return typeof f == "function" &&
        !vc(f) &&
        f.defaultProps === void 0 &&
        r.compare === null
        ? ((t.tag = 15), (t.type = f), Ep(e, t, f, l, o))
        : ((e = fu(r.type, null, l, t, t.mode, o)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((f = e.child), !cf(e, o))) {
      var y = f.memoizedProps;
      if (
        ((r = r.compare), (r = r !== null ? r : Tl), r(y, l) && e.ref === t.ref)
      )
        return Sa(e, t, o);
    }
    return (
      (t.flags |= 1),
      (e = ha(f, l)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Ep(e, t, r, l, o) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Tl(f, l) && e.ref === t.ref)
        if (((At = !1), (t.pendingProps = l = f), cf(e, o)))
          (e.flags & 131072) !== 0 && (At = !0);
        else return (t.lanes = e.lanes), Sa(e, t, o);
    }
    return nf(e, t, r, l, o);
  }
  function xp(e, t, r) {
    var l = t.pendingProps,
      o = l.children,
      f = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (((l = f !== null ? f.baseLanes | r : r), e !== null)) {
          for (o = t.child = e.child, f = 0; o !== null;)
            (f = f | o.lanes | o.childLanes), (o = o.sibling);
          t.childLanes = f & ~l;
        } else (t.childLanes = 0), (t.child = null);
        return Tp(e, t, l, r);
      }
      if ((r & 536870912) !== 0)
        (t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && gu(t, f !== null ? f.cachePool : null),
          f !== null ? Em(t, f) : Dc(),
          op(t);
      else
        return (
          (t.lanes = t.childLanes = 536870912),
          Tp(e, t, f !== null ? f.baseLanes | r : r, r)
        );
    } else
      f !== null
        ? (gu(t, f.cachePool), Em(t, f), Ya(), (t.memoizedState = null))
        : (e !== null && gu(t, null), Dc(), Ya());
    return Nt(e, t, o, r), t.child;
  }
  function Tp(e, t, r, l) {
    var o = Cc();
    return (
      (o = o === null ? null : { parent: Ot._currentValue, pool: o }),
      (t.memoizedState = { baseLanes: r, cachePool: o }),
      e !== null && gu(t, null),
      Dc(),
      op(t),
      e !== null && _l(e, t, l, !0),
      null
    );
  }
  function Lu(e, t) {
    var r = t.ref;
    if (r === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof r != "function" && typeof r != "object") throw Error(s(284));
      (e === null || e.ref !== r) && (t.flags |= 4194816);
    }
  }
  function nf(e, t, r, l, o) {
    return (
      Dr(t),
      (r = qc(e, t, r, l, void 0, o)),
      (l = Bc()),
      e !== null && !At
        ? (Fc(e, t, o), Sa(e, t, o))
        : (Xe && l && Ec(t), (t.flags |= 1), Nt(e, t, r, o), t.child)
    );
  }
  function Rp(e, t, r, l, o, f) {
    return (
      Dr(t),
      (t.updateQueue = null),
      (r = Tm(t, l, r, o)),
      xm(e),
      (l = Bc()),
      e !== null && !At
        ? (Fc(e, t, f), Sa(e, t, f))
        : (Xe && l && Ec(t), (t.flags |= 1), Nt(e, t, r, f), t.child)
    );
  }
  function Op(e, t, r, l, o) {
    if ((Dr(t), t.stateNode === null)) {
      var f = Si,
        y = r.contextType;
      typeof y == "object" && y !== null && (f = Ht(y)),
        (f = new r(l, f)),
        (t.memoizedState =
          f.state !== null && f.state !== void 0 ? f.state : null),
        (f.updater = ef),
        (t.stateNode = f),
        (f._reactInternals = t),
        (f = t.stateNode),
        (f.props = l),
        (f.state = t.memoizedState),
        (f.refs = {}),
        Mc(t),
        (y = r.contextType),
        (f.context = typeof y == "object" && y !== null ? Ht(y) : Si),
        (f.state = t.memoizedState),
        (y = r.getDerivedStateFromProps),
        typeof y == "function" && (Ic(t, r, y, l), (f.state = t.memoizedState)),
        typeof r.getDerivedStateFromProps == "function" ||
        typeof f.getSnapshotBeforeUpdate == "function" ||
        (typeof f.UNSAFE_componentWillMount != "function" &&
          typeof f.componentWillMount != "function") ||
        ((y = f.state),
          typeof f.componentWillMount == "function" && f.componentWillMount(),
          typeof f.UNSAFE_componentWillMount == "function" &&
          f.UNSAFE_componentWillMount(),
          y !== f.state && ef.enqueueReplaceState(f, f.state, null),
          Dl(t, l, f, o),
          Ul(),
          (f.state = t.memoizedState)),
        typeof f.componentDidMount == "function" && (t.flags |= 4194308),
        (l = !0);
    } else if (e === null) {
      f = t.stateNode;
      var b = t.memoizedProps,
        R = qr(r, b);
      f.props = R;
      var H = f.context,
        K = r.contextType;
      (y = Si), typeof K == "object" && K !== null && (y = Ht(K));
      var Z = r.getDerivedStateFromProps;
      (K =
        typeof Z == "function" ||
        typeof f.getSnapshotBeforeUpdate == "function"),
        (b = t.pendingProps !== b),
        K ||
        (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
          typeof f.componentWillReceiveProps != "function") ||
        ((b || H !== y) && fp(t, f, l, y)),
        (qa = !1);
      var B = t.memoizedState;
      (f.state = B),
        Dl(t, l, f, o),
        Ul(),
        (H = t.memoizedState),
        b || B !== H || qa
          ? (typeof Z == "function" && (Ic(t, r, Z, l), (H = t.memoizedState)),
            (R = qa || cp(t, r, R, l, B, H, y))
              ? (K ||
                (typeof f.UNSAFE_componentWillMount != "function" &&
                  typeof f.componentWillMount != "function") ||
                (typeof f.componentWillMount == "function" &&
                  f.componentWillMount(),
                  typeof f.UNSAFE_componentWillMount == "function" &&
                  f.UNSAFE_componentWillMount()),
                typeof f.componentDidMount == "function" &&
                (t.flags |= 4194308))
              : (typeof f.componentDidMount == "function" &&
                (t.flags |= 4194308),
                (t.memoizedProps = l),
                (t.memoizedState = H)),
            (f.props = l),
            (f.state = H),
            (f.context = y),
            (l = R))
          : (typeof f.componentDidMount == "function" && (t.flags |= 4194308),
            (l = !1));
    } else {
      (f = t.stateNode),
        Nc(e, t),
        (y = t.memoizedProps),
        (K = qr(r, y)),
        (f.props = K),
        (Z = t.pendingProps),
        (B = f.context),
        (H = r.contextType),
        (R = Si),
        typeof H == "object" && H !== null && (R = Ht(H)),
        (b = r.getDerivedStateFromProps),
        (H =
          typeof b == "function" ||
          typeof f.getSnapshotBeforeUpdate == "function") ||
        (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
          typeof f.componentWillReceiveProps != "function") ||
        ((y !== Z || B !== R) && fp(t, f, l, R)),
        (qa = !1),
        (B = t.memoizedState),
        (f.state = B),
        Dl(t, l, f, o),
        Ul();
      var F = t.memoizedState;
      y !== Z ||
        B !== F ||
        qa ||
        (e !== null && e.dependencies !== null && mu(e.dependencies))
        ? (typeof b == "function" && (Ic(t, r, b, l), (F = t.memoizedState)),
          (K =
            qa ||
            cp(t, r, K, l, B, F, R) ||
            (e !== null && e.dependencies !== null && mu(e.dependencies)))
            ? (H ||
              (typeof f.UNSAFE_componentWillUpdate != "function" &&
                typeof f.componentWillUpdate != "function") ||
              (typeof f.componentWillUpdate == "function" &&
                f.componentWillUpdate(l, F, R),
                typeof f.UNSAFE_componentWillUpdate == "function" &&
                f.UNSAFE_componentWillUpdate(l, F, R)),
              typeof f.componentDidUpdate == "function" && (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate == "function" &&
              (t.flags |= 1024))
            : (typeof f.componentDidUpdate != "function" ||
              (y === e.memoizedProps && B === e.memoizedState) ||
              (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate != "function" ||
              (y === e.memoizedProps && B === e.memoizedState) ||
              (t.flags |= 1024),
              (t.memoizedProps = l),
              (t.memoizedState = F)),
          (f.props = l),
          (f.state = F),
          (f.context = R),
          (l = K))
        : (typeof f.componentDidUpdate != "function" ||
          (y === e.memoizedProps && B === e.memoizedState) ||
          (t.flags |= 4),
          typeof f.getSnapshotBeforeUpdate != "function" ||
          (y === e.memoizedProps && B === e.memoizedState) ||
          (t.flags |= 1024),
          (l = !1));
    }
    return (
      (f = l),
      Lu(e, t),
      (l = (t.flags & 128) !== 0),
      f || l
        ? ((f = t.stateNode),
          (r =
            l && typeof r.getDerivedStateFromError != "function"
              ? null
              : f.render()),
          (t.flags |= 1),
          e !== null && l
            ? ((t.child = ji(t, e.child, null, o)),
              (t.child = ji(t, null, r, o)))
            : Nt(e, t, r, o),
          (t.memoizedState = f.state),
          (e = t.child))
        : (e = Sa(e, t, o)),
      e
    );
  }
  function wp(e, t, r, l) {
    return wl(), (t.flags |= 256), Nt(e, t, r, l), t.child;
  }
  var af = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function rf(e) {
    return { baseLanes: e, cachePool: hm() };
  }
  function lf(e, t, r) {
    return (e = e !== null ? e.childLanes & ~r : 0), t && (e |= xn), e;
  }
  function Ap(e, t, r) {
    var l = t.pendingProps,
      o = !1,
      f = (t.flags & 128) !== 0,
      y;
    if (
      ((y = f) ||
        (y =
          e !== null && e.memoizedState === null ? !1 : (wt.current & 2) !== 0),
        y && ((o = !0), (t.flags &= -129)),
        (y = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
    ) {
      if (Xe) {
        if ((o ? Qa(t) : Ya(), Xe)) {
          var b = mt,
            R;
          if ((R = b)) {
            e: {
              for (R = b, b = $n; R.nodeType !== 8;) {
                if (!b) {
                  b = null;
                  break e;
                }
                if (((R = zn(R.nextSibling)), R === null)) {
                  b = null;
                  break e;
                }
              }
              b = R;
            }
            b !== null
              ? ((t.memoizedState = {
                dehydrated: b,
                treeContext: jr !== null ? { id: ma, overflow: pa } : null,
                retryLane: 536870912,
                hydrationErrors: null,
              }),
                (R = sn(18, null, null, 0)),
                (R.stateNode = b),
                (R.return = t),
                (t.child = R),
                (Qt = t),
                (mt = null),
                (R = !0))
              : (R = !1);
          }
          R || Lr(t);
        }
        if (
          ((b = t.memoizedState),
            b !== null && ((b = b.dehydrated), b !== null))
        )
          return Yf(b) ? (t.lanes = 32) : (t.lanes = 536870912), null;
        ba(t);
      }
      return (
        (b = l.children),
        (l = l.fallback),
        o
          ? (Ya(),
            (o = t.mode),
            (b = Uu({ mode: "hidden", children: b }, o)),
            (l = Cr(l, o, r, null)),
            (b.return = t),
            (l.return = t),
            (b.sibling = l),
            (t.child = b),
            (o = t.child),
            (o.memoizedState = rf(r)),
            (o.childLanes = lf(e, y, r)),
            (t.memoizedState = af),
            l)
          : (Qa(t), sf(t, b))
      );
    }
    if (
      ((R = e.memoizedState), R !== null && ((b = R.dehydrated), b !== null))
    ) {
      if (f)
        t.flags & 256
          ? (Qa(t), (t.flags &= -257), (t = uf(e, t, r)))
          : t.memoizedState !== null
            ? (Ya(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (Ya(),
              (o = l.fallback),
              (b = t.mode),
              (l = Uu({ mode: "visible", children: l.children }, b)),
              (o = Cr(o, b, r, null)),
              (o.flags |= 2),
              (l.return = t),
              (o.return = t),
              (l.sibling = o),
              (t.child = l),
              ji(t, e.child, null, r),
              (l = t.child),
              (l.memoizedState = rf(r)),
              (l.childLanes = lf(e, y, r)),
              (t.memoizedState = af),
              (t = o));
      else if ((Qa(t), Yf(b))) {
        if (((y = b.nextSibling && b.nextSibling.dataset), y)) var H = y.dgst;
        (y = H),
          (l = Error(s(419))),
          (l.stack = ""),
          (l.digest = y),
          Al({ value: l, source: null, stack: null }),
          (t = uf(e, t, r));
      } else if (
        (At || _l(e, t, r, !1), (y = (r & e.childLanes) !== 0), At || y)
      ) {
        if (
          ((y = rt),
            y !== null &&
            ((l = r & -r),
              (l = (l & 42) !== 0 ? 1 : ml(l)),
              (l = (l & (y.suspendedLanes | r)) !== 0 ? 0 : l),
              l !== 0 && l !== R.retryLane))
        )
          throw ((R.retryLane = l), bi(e, l), dn(y, e, l), vp);
        b.data === "$?" || wf(), (t = uf(e, t, r));
      } else
        b.data === "$?"
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = R.treeContext),
            (mt = zn(b.nextSibling)),
            (Qt = t),
            (Xe = !0),
            (Nr = null),
            ($n = !1),
            e !== null &&
            ((bn[Sn++] = ma),
              (bn[Sn++] = pa),
              (bn[Sn++] = jr),
              (ma = e.id),
              (pa = e.overflow),
              (jr = t)),
            (t = sf(t, l.children)),
            (t.flags |= 4096));
      return t;
    }
    return o
      ? (Ya(),
        (o = l.fallback),
        (b = t.mode),
        (R = e.child),
        (H = R.sibling),
        (l = ha(R, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = R.subtreeFlags & 65011712),
        H !== null ? (o = ha(H, o)) : ((o = Cr(o, b, r, null)), (o.flags |= 2)),
        (o.return = t),
        (l.return = t),
        (l.sibling = o),
        (t.child = l),
        (l = o),
        (o = t.child),
        (b = e.child.memoizedState),
        b === null
          ? (b = rf(r))
          : ((R = b.cachePool),
            R !== null
              ? ((H = Ot._currentValue),
                (R = R.parent !== H ? { parent: H, pool: H } : R))
              : (R = hm()),
            (b = { baseLanes: b.baseLanes | r, cachePool: R })),
        (o.memoizedState = b),
        (o.childLanes = lf(e, y, r)),
        (t.memoizedState = af),
        l)
      : (Qa(t),
        (r = e.child),
        (e = r.sibling),
        (r = ha(r, { mode: "visible", children: l.children })),
        (r.return = t),
        (r.sibling = null),
        e !== null &&
        ((y = t.deletions),
          y === null ? ((t.deletions = [e]), (t.flags |= 16)) : y.push(e)),
        (t.child = r),
        (t.memoizedState = null),
        r);
  }
  function sf(e, t) {
    return (
      (t = Uu({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Uu(e, t) {
    return (
      (e = sn(22, e, null, t)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    );
  }
  function uf(e, t, r) {
    return (
      ji(t, e.child, null, r),
      (e = sf(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function _p(e, t, r) {
    e.lanes |= t;
    var l = e.alternate;
    l !== null && (l.lanes |= t), Oc(e.return, t, r);
  }
  function of(e, t, r, l, o) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: r,
        tailMode: o,
      })
      : ((f.isBackwards = t),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = l),
        (f.tail = r),
        (f.tailMode = o));
  }
  function Cp(e, t, r) {
    var l = t.pendingProps,
      o = l.revealOrder,
      f = l.tail;
    if ((Nt(e, t, l.children, r), (l = wt.current), (l & 2) !== 0))
      (l = (l & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && _p(e, r, t);
          else if (e.tag === 19) _p(e, r, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      l &= 1;
    }
    switch ((I(wt, l), o)) {
      case "forwards":
        for (r = t.child, o = null; r !== null;)
          (e = r.alternate),
            e !== null && ju(e) === null && (o = r),
            (r = r.sibling);
        (r = o),
          r === null
            ? ((o = t.child), (t.child = null))
            : ((o = r.sibling), (r.sibling = null)),
          of(t, !1, o, r, f);
        break;
      case "backwards":
        for (r = null, o = t.child, t.child = null; o !== null;) {
          if (((e = o.alternate), e !== null && ju(e) === null)) {
            t.child = o;
            break;
          }
          (e = o.sibling), (o.sibling = r), (r = o), (o = e);
        }
        of(t, !0, r, null, f);
        break;
      case "together":
        of(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Sa(e, t, r) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
        (Xa |= t.lanes),
        (r & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((_l(e, t, r, !1), (r & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (
        e = t.child, r = ha(e, e.pendingProps), t.child = r, r.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (r = r.sibling = ha(e, e.pendingProps)),
          (r.return = t);
      r.sibling = null;
    }
    return t.child;
  }
  function cf(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && mu(e)));
  }
  function a1(e, t, r) {
    switch (t.tag) {
      case 3:
        at(t, t.stateNode.containerInfo),
          Ha(t, Ot, e.memoizedState.cache),
          wl();
        break;
      case 27:
      case 5:
        Et(t);
        break;
      case 4:
        at(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ha(t, t.type, t.memoizedProps.value);
        break;
      case 13:
        var l = t.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (Qa(t), (t.flags |= 128), null)
            : (r & t.child.childLanes) !== 0
              ? Ap(e, t, r)
              : (Qa(t), (e = Sa(e, t, r)), e !== null ? e.sibling : null);
        Qa(t);
        break;
      case 19:
        var o = (e.flags & 128) !== 0;
        if (
          ((l = (r & t.childLanes) !== 0),
            l || (_l(e, t, r, !1), (l = (r & t.childLanes) !== 0)),
            o)
        ) {
          if (l) return Cp(e, t, r);
          t.flags |= 128;
        }
        if (
          ((o = t.memoizedState),
            o !== null &&
            ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
            I(wt, wt.current),
            l)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), xp(e, t, r);
      case 24:
        Ha(t, Ot, e.memoizedState.cache);
    }
    return Sa(e, t, r);
  }
  function jp(e, t, r) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) At = !0;
      else {
        if (!cf(e, r) && (t.flags & 128) === 0) return (At = !1), a1(e, t, r);
        At = (e.flags & 131072) !== 0;
      }
    else (At = !1), Xe && (t.flags & 1048576) !== 0 && lm(t, hu, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          e = t.pendingProps;
          var l = t.elementType,
            o = l._init;
          if (((l = o(l._payload)), (t.type = l), typeof l == "function"))
            vc(l)
              ? ((e = qr(l, e)), (t.tag = 1), (t = Op(null, t, l, e, r)))
              : ((t.tag = 0), (t = nf(null, t, l, e, r)));
          else {
            if (l != null) {
              if (((o = l.$$typeof), o === $)) {
                (t.tag = 11), (t = bp(null, t, l, e, r));
                break e;
              } else if (o === ae) {
                (t.tag = 14), (t = Sp(null, t, l, e, r));
                break e;
              }
            }
            throw ((t = Oe(l) || l), Error(s(306, t, "")));
          }
        }
        return t;
      case 0:
        return nf(e, t, t.type, t.pendingProps, r);
      case 1:
        return (l = t.type), (o = qr(l, t.pendingProps)), Op(e, t, l, o, r);
      case 3:
        e: {
          if ((at(t, t.stateNode.containerInfo), e === null))
            throw Error(s(387));
          l = t.pendingProps;
          var f = t.memoizedState;
          (o = f.element), Nc(e, t), Dl(t, l, null, r);
          var y = t.memoizedState;
          if (
            ((l = y.cache),
              Ha(t, Ot, l),
              l !== f.cache && wc(t, [Ot], r, !0),
              Ul(),
              (l = y.element),
              f.isDehydrated)
          )
            if (
              ((f = { element: l, isDehydrated: !1, cache: y.cache }),
                (t.updateQueue.baseState = f),
                (t.memoizedState = f),
                t.flags & 256)
            ) {
              t = wp(e, t, l, r);
              break e;
            } else if (l !== o) {
              (o = yn(Error(s(424)), t)), Al(o), (t = wp(e, t, l, r));
              break e;
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                mt = zn(e.firstChild),
                Qt = t,
                Xe = !0,
                Nr = null,
                $n = !0,
                r = up(t, null, l, r),
                t.child = r;
                r;

              )
                (r.flags = (r.flags & -3) | 4096), (r = r.sibling);
            }
          else {
            if ((wl(), l === o)) {
              t = Sa(e, t, r);
              break e;
            }
            Nt(e, t, l, r);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Lu(e, t),
          e === null
            ? (r = Ug(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = r)
              : Xe ||
              ((r = t.type),
                (e = t.pendingProps),
                (l = Xu(ye.current).createElement(r)),
                (l[J] = t),
                (l[ee] = e),
                Ut(l, r, e),
                _e(l),
                (t.stateNode = l))
            : (t.memoizedState = Ug(
              t.type,
              e.memoizedProps,
              t.pendingProps,
              e.memoizedState
            )),
          null
        );
      case 27:
        return (
          Et(t),
          e === null &&
          Xe &&
          ((l = t.stateNode = Mg(t.type, t.pendingProps, ye.current)),
            (Qt = t),
            ($n = !0),
            (o = mt),
            Wa(t.type) ? ((Pf = o), (mt = zn(l.firstChild))) : (mt = o)),
          Nt(e, t, t.pendingProps.children, r),
          Lu(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
          Xe &&
          ((o = l = mt) &&
            ((l = M1(l, t.type, t.pendingProps, $n)),
              l !== null
                ? ((t.stateNode = l),
                  (Qt = t),
                  (mt = zn(l.firstChild)),
                  ($n = !1),
                  (o = !0))
                : (o = !1)),
            o || Lr(t)),
          Et(t),
          (o = t.type),
          (f = t.pendingProps),
          (y = e !== null ? e.memoizedProps : null),
          (l = f.children),
          Ff(o, f) ? (l = null) : y !== null && Ff(o, y) && (t.flags |= 32),
          t.memoizedState !== null &&
          ((o = qc(e, t, kb, null, null, r)), (as._currentValue = o)),
          Lu(e, t),
          Nt(e, t, l, r),
          t.child
        );
      case 6:
        return (
          e === null &&
          Xe &&
          ((e = r = mt) &&
            ((r = N1(r, t.pendingProps, $n)),
              r !== null
                ? ((t.stateNode = r), (Qt = t), (mt = null), (e = !0))
                : (e = !1)),
            e || Lr(t)),
          null
        );
      case 13:
        return Ap(e, t, r);
      case 4:
        return (
          at(t, t.stateNode.containerInfo),
          (l = t.pendingProps),
          e === null ? (t.child = ji(t, null, l, r)) : Nt(e, t, l, r),
          t.child
        );
      case 11:
        return bp(e, t, t.type, t.pendingProps, r);
      case 7:
        return Nt(e, t, t.pendingProps, r), t.child;
      case 8:
        return Nt(e, t, t.pendingProps.children, r), t.child;
      case 12:
        return Nt(e, t, t.pendingProps.children, r), t.child;
      case 10:
        return (
          (l = t.pendingProps),
          Ha(t, t.type, l.value),
          Nt(e, t, l.children, r),
          t.child
        );
      case 9:
        return (
          (o = t.type._context),
          (l = t.pendingProps.children),
          Dr(t),
          (o = Ht(o)),
          (l = l(o)),
          (t.flags |= 1),
          Nt(e, t, l, r),
          t.child
        );
      case 14:
        return Sp(e, t, t.type, t.pendingProps, r);
      case 15:
        return Ep(e, t, t.type, t.pendingProps, r);
      case 19:
        return Cp(e, t, r);
      case 31:
        return (
          (l = t.pendingProps),
          (r = t.mode),
          (l = { mode: l.mode, children: l.children }),
          e === null
            ? ((r = Uu(l, r)),
              (r.ref = t.ref),
              (t.child = r),
              (r.return = t),
              (t = r))
            : ((r = ha(e.child, l)),
              (r.ref = t.ref),
              (t.child = r),
              (r.return = t),
              (t = r)),
          t
        );
      case 22:
        return xp(e, t, r);
      case 24:
        return (
          Dr(t),
          (l = Ht(Ot)),
          e === null
            ? ((o = Cc()),
              o === null &&
              ((o = rt),
                (f = Ac()),
                (o.pooledCache = f),
                f.refCount++,
                f !== null && (o.pooledCacheLanes |= r),
                (o = f)),
              (t.memoizedState = { parent: l, cache: o }),
              Mc(t),
              Ha(t, Ot, o))
            : ((e.lanes & r) !== 0 && (Nc(e, t), Dl(t, null, null, r), Ul()),
              (o = e.memoizedState),
              (f = t.memoizedState),
              o.parent !== l
                ? ((o = { parent: l, cache: l }),
                  (t.memoizedState = o),
                  t.lanes === 0 &&
                  (t.memoizedState = t.updateQueue.baseState = o),
                  Ha(t, Ot, l))
                : ((l = f.cache),
                  Ha(t, Ot, l),
                  l !== o.cache && wc(t, [Ot], r, !0))),
          Nt(e, t, t.pendingProps.children, r),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function Ea(e) {
    e.flags |= 4;
  }
  function Mp(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Bg(t))) {
      if (
        ((t = En.current),
          t !== null &&
          ((Ve & 4194048) === Ve
            ? Xn !== null
            : ((Ve & 62914560) !== Ve && (Ve & 536870912) === 0) || t !== Xn))
      )
        throw ((Nl = jc), mm);
      e.flags |= 8192;
    }
  }
  function Du(e, t) {
    t !== null && (e.flags |= 4),
      e.flags & 16384 &&
      ((t = e.tag !== 22 ? ks() : 536870912), (e.lanes |= t), (Ui |= t));
  }
  function Ql(e, t) {
    if (!Xe)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var r = null; t !== null;)
            t.alternate !== null && (r = t), (t = t.sibling);
          r === null ? (e.tail = null) : (r.sibling = null);
          break;
        case "collapsed":
          r = e.tail;
          for (var l = null; r !== null;)
            r.alternate !== null && (l = r), (r = r.sibling);
          l === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      r = 0,
      l = 0;
    if (t)
      for (var o = e.child; o !== null;)
        (r |= o.lanes | o.childLanes),
          (l |= o.subtreeFlags & 65011712),
          (l |= o.flags & 65011712),
          (o.return = e),
          (o = o.sibling);
    else
      for (o = e.child; o !== null;)
        (r |= o.lanes | o.childLanes),
          (l |= o.subtreeFlags),
          (l |= o.flags),
          (o.return = e),
          (o = o.sibling);
    return (e.subtreeFlags |= l), (e.childLanes = r), t;
  }
  function r1(e, t, r) {
    var l = t.pendingProps;
    switch ((xc(t), t.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return dt(t), null;
      case 1:
        return dt(t), null;
      case 3:
        return (
          (r = t.stateNode),
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          ya(Ot),
          Yn(),
          r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
          (Ol(t)
            ? Ea(t)
            : e === null ||
            (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
            ((t.flags |= 1024), om())),
          dt(t),
          null
        );
      case 26:
        return (
          (r = t.memoizedState),
          e === null
            ? (Ea(t),
              r !== null ? (dt(t), Mp(t, r)) : (dt(t), (t.flags &= -16777217)))
            : r
              ? r !== e.memoizedState
                ? (Ea(t), dt(t), Mp(t, r))
                : (dt(t), (t.flags &= -16777217))
              : (e.memoizedProps !== l && Ea(t), dt(t), (t.flags &= -16777217)),
          null
        );
      case 27:
        Mn(t), (r = ye.current);
        var o = t.type;
        if (e !== null && t.stateNode != null) e.memoizedProps !== l && Ea(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(s(166));
            return dt(t), null;
          }
          (e = ce.current),
            Ol(t) ? sm(t) : ((e = Mg(o, l, r)), (t.stateNode = e), Ea(t));
        }
        return dt(t), null;
      case 5:
        if ((Mn(t), (r = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== l && Ea(t);
        else {
          if (!l) {
            if (t.stateNode === null) throw Error(s(166));
            return dt(t), null;
          }
          if (((e = ce.current), Ol(t))) sm(t);
          else {
            switch (((o = Xu(ye.current)), e)) {
              case 1:
                e = o.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                e = o.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    e = o.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    e = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    (e = o.createElement("div")),
                      (e.innerHTML = "<script></script>"),
                      (e = e.removeChild(e.firstChild));
                    break;
                  case "select":
                    (e =
                      typeof l.is == "string"
                        ? o.createElement("select", { is: l.is })
                        : o.createElement("select")),
                      l.multiple
                        ? (e.multiple = !0)
                        : l.size && (e.size = l.size);
                    break;
                  default:
                    e =
                      typeof l.is == "string"
                        ? o.createElement(r, { is: l.is })
                        : o.createElement(r);
                }
            }
            (e[J] = t), (e[ee] = l);
            e: for (o = t.child; o !== null;) {
              if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                (o.child.return = o), (o = o.child);
                continue;
              }
              if (o === t) break e;
              for (; o.sibling === null;) {
                if (o.return === null || o.return === t) break e;
                o = o.return;
              }
              (o.sibling.return = o.return), (o = o.sibling);
            }
            t.stateNode = e;
            e: switch ((Ut(e, r, l), r)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!l.autoFocus;
                break e;
              case "img":
                e = !0;
                break e;
              default:
                e = !1;
            }
            e && Ea(t);
          }
        }
        return dt(t), (t.flags &= -16777217), null;
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== l && Ea(t);
        else {
          if (typeof l != "string" && t.stateNode === null) throw Error(s(166));
          if (((e = ye.current), Ol(t))) {
            if (
              ((e = t.stateNode),
                (r = t.memoizedProps),
                (l = null),
                (o = Qt),
                o !== null)
            )
              switch (o.tag) {
                case 27:
                case 5:
                  l = o.memoizedProps;
              }
            (e[J] = t),
              (e = !!(
                e.nodeValue === r ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                Rg(e.nodeValue, r)
              )),
              e || Lr(t);
          } else (e = Xu(e).createTextNode(l)), (e[J] = t), (t.stateNode = e);
        }
        return dt(t), null;
      case 13:
        if (
          ((l = t.memoizedState),
            e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((o = Ol(t)), l !== null && l.dehydrated !== null)) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (
                ((o = t.memoizedState),
                  (o = o !== null ? o.dehydrated : null),
                  !o)
              )
                throw Error(s(317));
              o[J] = t;
            } else
              wl(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            dt(t), (o = !1);
          } else
            (o = om()),
              e !== null &&
              e.memoizedState !== null &&
              (e.memoizedState.hydrationErrors = o),
              (o = !0);
          if (!o) return t.flags & 256 ? (ba(t), t) : (ba(t), null);
        }
        if ((ba(t), (t.flags & 128) !== 0)) return (t.lanes = r), t;
        if (
          ((r = l !== null), (e = e !== null && e.memoizedState !== null), r)
        ) {
          (l = t.child),
            (o = null),
            l.alternate !== null &&
            l.alternate.memoizedState !== null &&
            l.alternate.memoizedState.cachePool !== null &&
            (o = l.alternate.memoizedState.cachePool.pool);
          var f = null;
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (f = l.memoizedState.cachePool.pool),
            f !== o && (l.flags |= 2048);
        }
        return (
          r !== e && r && (t.child.flags |= 8192),
          Du(t, t.updateQueue),
          dt(t),
          null
        );
      case 4:
        return Yn(), e === null && Df(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return ya(t.type), dt(t), null;
      case 19:
        if ((ne(wt), (o = t.memoizedState), o === null)) return dt(t), null;
        if (((l = (t.flags & 128) !== 0), (f = o.rendering), f === null))
          if (l) Ql(o, !1);
          else {
            if (pt !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((f = ju(e)), f !== null)) {
                  for (
                    t.flags |= 128,
                    Ql(o, !1),
                    e = f.updateQueue,
                    t.updateQueue = e,
                    Du(t, e),
                    t.subtreeFlags = 0,
                    e = r,
                    r = t.child;
                    r !== null;

                  )
                    im(r, e), (r = r.sibling);
                  return I(wt, (wt.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null &&
              an() > qu &&
              ((t.flags |= 128), (l = !0), Ql(o, !1), (t.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = ju(f)), e !== null)) {
              if (
                ((t.flags |= 128),
                  (l = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Du(t, e),
                  Ql(o, !0),
                  o.tail === null &&
                  o.tailMode === "hidden" &&
                  !f.alternate &&
                  !Xe)
              )
                return dt(t), null;
            } else
              2 * an() - o.renderingStartTime > qu &&
                r !== 536870912 &&
                ((t.flags |= 128), (l = !0), Ql(o, !1), (t.lanes = 4194304));
          o.isBackwards
            ? ((f.sibling = t.child), (t.child = f))
            : ((e = o.last),
              e !== null ? (e.sibling = f) : (t.child = f),
              (o.last = f));
        }
        return o.tail !== null
          ? ((t = o.tail),
            (o.rendering = t),
            (o.tail = t.sibling),
            (o.renderingStartTime = an()),
            (t.sibling = null),
            (e = wt.current),
            I(wt, l ? (e & 1) | 2 : e & 1),
            t)
          : (dt(t), null);
      case 22:
      case 23:
        return (
          ba(t),
          zc(),
          (l = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== l && (t.flags |= 8192)
            : l && (t.flags |= 8192),
          l
            ? (r & 536870912) !== 0 &&
            (t.flags & 128) === 0 &&
            (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : dt(t),
          (r = t.updateQueue),
          r !== null && Du(t, r.retryQueue),
          (r = null),
          e !== null &&
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (r = e.memoizedState.cachePool.pool),
          (l = null),
          t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (l = t.memoizedState.cachePool.pool),
          l !== r && (t.flags |= 2048),
          e !== null && ne(zr),
          null
        );
      case 24:
        return (
          (r = null),
          e !== null && (r = e.memoizedState.cache),
          t.memoizedState.cache !== r && (t.flags |= 2048),
          ya(Ot),
          dt(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function i1(e, t) {
    switch ((xc(t), t.tag)) {
      case 1:
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          ya(Ot),
          Yn(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return Mn(t), null;
      case 13:
        if (
          (ba(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(s(340));
          wl();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return ne(wt), null;
      case 4:
        return Yn(), null;
      case 10:
        return ya(t.type), null;
      case 22:
      case 23:
        return (
          ba(t),
          zc(),
          e !== null && ne(zr),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return ya(Ot), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Np(e, t) {
    switch ((xc(t), t.tag)) {
      case 3:
        ya(Ot), Yn();
        break;
      case 26:
      case 27:
      case 5:
        Mn(t);
        break;
      case 4:
        Yn();
        break;
      case 13:
        ba(t);
        break;
      case 19:
        ne(wt);
        break;
      case 10:
        ya(t.type);
        break;
      case 22:
      case 23:
        ba(t), zc(), e !== null && ne(zr);
        break;
      case 24:
        ya(Ot);
    }
  }
  function Yl(e, t) {
    try {
      var r = t.updateQueue,
        l = r !== null ? r.lastEffect : null;
      if (l !== null) {
        var o = l.next;
        r = o;
        do {
          if ((r.tag & e) === e) {
            l = void 0;
            var f = r.create,
              y = r.inst;
            (l = f()), (y.destroy = l);
          }
          r = r.next;
        } while (r !== o);
      }
    } catch (b) {
      nt(t, t.return, b);
    }
  }
  function Pa(e, t, r) {
    try {
      var l = t.updateQueue,
        o = l !== null ? l.lastEffect : null;
      if (o !== null) {
        var f = o.next;
        l = f;
        do {
          if ((l.tag & e) === e) {
            var y = l.inst,
              b = y.destroy;
            if (b !== void 0) {
              (y.destroy = void 0), (o = t);
              var R = r,
                H = b;
              try {
                H();
              } catch (K) {
                nt(o, R, K);
              }
            }
          }
          l = l.next;
        } while (l !== f);
      }
    } catch (K) {
      nt(t, t.return, K);
    }
  }
  function Lp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var r = e.stateNode;
      try {
        Sm(t, r);
      } catch (l) {
        nt(e, e.return, l);
      }
    }
  }
  function Up(e, t, r) {
    (r.props = qr(e.type, e.memoizedProps)), (r.state = e.memoizedState);
    try {
      r.componentWillUnmount();
    } catch (l) {
      nt(e, t, l);
    }
  }
  function Pl(e, t) {
    try {
      var r = e.ref;
      if (r !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof r == "function" ? (e.refCleanup = r(l)) : (r.current = l);
      }
    } catch (o) {
      nt(e, t, o);
    }
  }
  function kn(e, t) {
    var r = e.ref,
      l = e.refCleanup;
    if (r !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (o) {
          nt(e, t, o);
        } finally {
          (e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null);
        }
      else if (typeof r == "function")
        try {
          r(null);
        } catch (o) {
          nt(e, t, o);
        }
      else r.current = null;
  }
  function Dp(e) {
    var t = e.type,
      r = e.memoizedProps,
      l = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          r.autoFocus && l.focus();
          break e;
        case "img":
          r.src ? (l.src = r.src) : r.srcSet && (l.srcset = r.srcSet);
      }
    } catch (o) {
      nt(e, e.return, o);
    }
  }
  function ff(e, t, r) {
    try {
      var l = e.stateNode;
      w1(l, e.type, r, t), (l[ee] = t);
    } catch (o) {
      nt(e, e.return, o);
    }
  }
  function zp(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Wa(e.type)) ||
      e.tag === 4
    );
  }
  function df(e) {
    e: for (; ;) {
      for (; e.sibling === null;) {
        if (e.return === null || zp(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && Wa(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function hf(e, t, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      (e = e.stateNode),
        t
          ? (r.nodeType === 9
            ? r.body
            : r.nodeName === "HTML"
              ? r.ownerDocument.body
              : r
          ).insertBefore(e, t)
          : ((t =
            r.nodeType === 9
              ? r.body
              : r.nodeName === "HTML"
                ? r.ownerDocument.body
                : r),
            t.appendChild(e),
            (r = r._reactRootContainer),
            r != null || t.onclick !== null || (t.onclick = $u));
    else if (
      l !== 4 &&
      (l === 27 && Wa(e.type) && ((r = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
    )
      for (hf(e, t, r), e = e.sibling; e !== null;)
        hf(e, t, r), (e = e.sibling);
  }
  function zu(e, t, r) {
    var l = e.tag;
    if (l === 5 || l === 6)
      (e = e.stateNode), t ? r.insertBefore(e, t) : r.appendChild(e);
    else if (
      l !== 4 &&
      (l === 27 && Wa(e.type) && (r = e.stateNode), (e = e.child), e !== null)
    )
      for (zu(e, t, r), e = e.sibling; e !== null;)
        zu(e, t, r), (e = e.sibling);
  }
  function Hp(e) {
    var t = e.stateNode,
      r = e.memoizedProps;
    try {
      for (var l = e.type, o = t.attributes; o.length;)
        t.removeAttributeNode(o[0]);
      Ut(t, l, r), (t[J] = e), (t[ee] = r);
    } catch (f) {
      nt(e, e.return, f);
    }
  }
  var xa = !1,
    bt = !1,
    mf = !1,
    qp = typeof WeakSet == "function" ? WeakSet : Set,
    _t = null;
  function l1(e, t) {
    if (((e = e.containerInfo), (qf = eo), (e = kh(e)), fc(e))) {
      if ("selectionStart" in e)
        var r = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          r = ((r = e.ownerDocument) && r.defaultView) || window;
          var l = r.getSelection && r.getSelection();
          if (l && l.rangeCount !== 0) {
            r = l.anchorNode;
            var o = l.anchorOffset,
              f = l.focusNode;
            l = l.focusOffset;
            try {
              r.nodeType, f.nodeType;
            } catch {
              r = null;
              break e;
            }
            var y = 0,
              b = -1,
              R = -1,
              H = 0,
              K = 0,
              Z = e,
              B = null;
            t: for (; ;) {
              for (
                var F;
                Z !== r || (o !== 0 && Z.nodeType !== 3) || (b = y + o),
                Z !== f || (l !== 0 && Z.nodeType !== 3) || (R = y + l),
                Z.nodeType === 3 && (y += Z.nodeValue.length),
                (F = Z.firstChild) !== null;

              )
                (B = Z), (Z = F);
              for (; ;) {
                if (Z === e) break t;
                if (
                  (B === r && ++H === o && (b = y),
                    B === f && ++K === l && (R = y),
                    (F = Z.nextSibling) !== null)
                )
                  break;
                (Z = B), (B = Z.parentNode);
              }
              Z = F;
            }
            r = b === -1 || R === -1 ? null : { start: b, end: R };
          } else r = null;
        }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (
      Bf = { focusedElem: e, selectionRange: r }, eo = !1, _t = t;
      _t !== null;

    )
      if (
        ((t = _t), (e = t.child), (t.subtreeFlags & 1024) !== 0 && e !== null)
      )
        (e.return = t), (_t = e);
      else
        for (; _t !== null;) {
          switch (((t = _t), (f = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && f !== null) {
                (e = void 0),
                  (r = t),
                  (o = f.memoizedProps),
                  (f = f.memoizedState),
                  (l = r.stateNode);
                try {
                  var Re = qr(r.type, o, r.elementType === r.type);
                  (e = l.getSnapshotBeforeUpdate(Re, f)),
                    (l.__reactInternalSnapshotBeforeUpdate = e);
                } catch (be) {
                  nt(r, r.return, be);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (r = e.nodeType), r === 9)
                )
                  Qf(e);
                else if (r === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Qf(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(s(163));
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (_t = e);
            break;
          }
          _t = t.return;
        }
  }
  function Bp(e, t, r) {
    var l = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 15:
        Ga(e, r), l & 4 && Yl(5, r);
        break;
      case 1:
        if ((Ga(e, r), l & 4))
          if (((e = r.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (y) {
              nt(r, r.return, y);
            }
          else {
            var o = qr(r.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(o, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (y) {
              nt(r, r.return, y);
            }
          }
        l & 64 && Lp(r), l & 512 && Pl(r, r.return);
        break;
      case 3:
        if ((Ga(e, r), l & 64 && ((e = r.updateQueue), e !== null))) {
          if (((t = null), r.child !== null))
            switch (r.child.tag) {
              case 27:
              case 5:
                t = r.child.stateNode;
                break;
              case 1:
                t = r.child.stateNode;
            }
          try {
            Sm(e, t);
          } catch (y) {
            nt(r, r.return, y);
          }
        }
        break;
      case 27:
        t === null && l & 4 && Hp(r);
      case 26:
      case 5:
        Ga(e, r), t === null && l & 4 && Dp(r), l & 512 && Pl(r, r.return);
        break;
      case 12:
        Ga(e, r);
        break;
      case 13:
        Ga(e, r),
          l & 4 && Qp(e, r),
          l & 64 &&
          ((e = r.memoizedState),
            e !== null &&
            ((e = e.dehydrated),
              e !== null && ((r = p1.bind(null, r)), L1(e, r))));
        break;
      case 22:
        if (((l = r.memoizedState !== null || xa), !l)) {
          (t = (t !== null && t.memoizedState !== null) || bt), (o = xa);
          var f = bt;
          (xa = l),
            (bt = t) && !f ? Ka(e, r, (r.subtreeFlags & 8772) !== 0) : Ga(e, r),
            (xa = o),
            (bt = f);
        }
        break;
      case 30:
        break;
      default:
        Ga(e, r);
    }
  }
  function Fp(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), Fp(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && de(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  var st = null,
    kt = !1;
  function Ta(e, t, r) {
    for (r = r.child; r !== null;) Vp(e, t, r), (r = r.sibling);
  }
  function Vp(e, t, r) {
    if (ct && typeof ct.onCommitFiberUnmount == "function")
      try {
        ct.onCommitFiberUnmount(Gt, r);
      } catch { }
    switch (r.tag) {
      case 26:
        bt || kn(r, t),
          Ta(e, t, r),
          r.memoizedState
            ? r.memoizedState.count--
            : r.stateNode && ((r = r.stateNode), r.parentNode.removeChild(r));
        break;
      case 27:
        bt || kn(r, t);
        var l = st,
          o = kt;
        Wa(r.type) && ((st = r.stateNode), (kt = !1)),
          Ta(e, t, r),
          Il(r.stateNode),
          (st = l),
          (kt = o);
        break;
      case 5:
        bt || kn(r, t);
      case 6:
        if (
          ((l = st),
            (o = kt),
            (st = null),
            Ta(e, t, r),
            (st = l),
            (kt = o),
            st !== null)
        )
          if (kt)
            try {
              (st.nodeType === 9
                ? st.body
                : st.nodeName === "HTML"
                  ? st.ownerDocument.body
                  : st
              ).removeChild(r.stateNode);
            } catch (f) {
              nt(r, t, f);
            }
          else
            try {
              st.removeChild(r.stateNode);
            } catch (f) {
              nt(r, t, f);
            }
        break;
      case 18:
        st !== null &&
          (kt
            ? ((e = st),
              Cg(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                r.stateNode
              ),
              ss(e))
            : Cg(st, r.stateNode));
        break;
      case 4:
        (l = st),
          (o = kt),
          (st = r.stateNode.containerInfo),
          (kt = !0),
          Ta(e, t, r),
          (st = l),
          (kt = o);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        bt || Pa(2, r, t), bt || Pa(4, r, t), Ta(e, t, r);
        break;
      case 1:
        bt ||
          (kn(r, t),
            (l = r.stateNode),
            typeof l.componentWillUnmount == "function" && Up(r, t, l)),
          Ta(e, t, r);
        break;
      case 21:
        Ta(e, t, r);
        break;
      case 22:
        (bt = (l = bt) || r.memoizedState !== null), Ta(e, t, r), (bt = l);
        break;
      default:
        Ta(e, t, r);
    }
  }
  function Qp(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
        e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        ss(e);
      } catch (r) {
        nt(t, t.return, r);
      }
  }
  function s1(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new qp()), t;
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new qp()),
          t
        );
      default:
        throw Error(s(435, e.tag));
    }
  }
  function pf(e, t) {
    var r = s1(e);
    t.forEach(function (l) {
      var o = g1.bind(null, e, l);
      r.has(l) || (r.add(l), l.then(o, o));
    });
  }
  function un(e, t) {
    var r = t.deletions;
    if (r !== null)
      for (var l = 0; l < r.length; l++) {
        var o = r[l],
          f = e,
          y = t,
          b = y;
        e: for (; b !== null;) {
          switch (b.tag) {
            case 27:
              if (Wa(b.type)) {
                (st = b.stateNode), (kt = !1);
                break e;
              }
              break;
            case 5:
              (st = b.stateNode), (kt = !1);
              break e;
            case 3:
            case 4:
              (st = b.stateNode.containerInfo), (kt = !0);
              break e;
          }
          b = b.return;
        }
        if (st === null) throw Error(s(160));
        Vp(f, y, o),
          (st = null),
          (kt = !1),
          (f = o.alternate),
          f !== null && (f.return = null),
          (o.return = null);
      }
    if (t.subtreeFlags & 13878)
      for (t = t.child; t !== null;) Yp(t, e), (t = t.sibling);
  }
  var Dn = null;
  function Yp(e, t) {
    var r = e.alternate,
      l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        un(t, e),
          on(e),
          l & 4 && (Pa(3, e, e.return), Yl(3, e), Pa(5, e, e.return));
        break;
      case 1:
        un(t, e),
          on(e),
          l & 512 && (bt || r === null || kn(r, r.return)),
          l & 64 &&
          xa &&
          ((e = e.updateQueue),
            e !== null &&
            ((l = e.callbacks),
              l !== null &&
              ((r = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = r === null ? l : r.concat(l)))));
        break;
      case 26:
        var o = Dn;
        if (
          (un(t, e),
            on(e),
            l & 512 && (bt || r === null || kn(r, r.return)),
            l & 4)
        ) {
          var f = r !== null ? r.memoizedState : null;
          if (((l = e.memoizedState), r === null))
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  (l = e.type),
                    (r = e.memoizedProps),
                    (o = o.ownerDocument || o);
                  t: switch (l) {
                    case "title":
                      (f = o.getElementsByTagName("title")[0]),
                        (!f ||
                          f[ge] ||
                          f[J] ||
                          f.namespaceURI === "http://www.w3.org/2000/svg" ||
                          f.hasAttribute("itemprop")) &&
                        ((f = o.createElement(l)),
                          o.head.insertBefore(
                            f,
                            o.querySelector("head > title")
                          )),
                        Ut(f, l, r),
                        (f[J] = e),
                        _e(f),
                        (l = f);
                      break e;
                    case "link":
                      var y = Hg("link", "href", o).get(l + (r.href || ""));
                      if (y) {
                        for (var b = 0; b < y.length; b++)
                          if (
                            ((f = y[b]),
                              f.getAttribute("href") ===
                              (r.href == null || r.href === ""
                                ? null
                                : r.href) &&
                              f.getAttribute("rel") ===
                              (r.rel == null ? null : r.rel) &&
                              f.getAttribute("title") ===
                              (r.title == null ? null : r.title) &&
                              f.getAttribute("crossorigin") ===
                              (r.crossOrigin == null ? null : r.crossOrigin))
                          ) {
                            y.splice(b, 1);
                            break t;
                          }
                      }
                      (f = o.createElement(l)),
                        Ut(f, l, r),
                        o.head.appendChild(f);
                      break;
                    case "meta":
                      if (
                        (y = Hg("meta", "content", o).get(
                          l + (r.content || "")
                        ))
                      ) {
                        for (b = 0; b < y.length; b++)
                          if (
                            ((f = y[b]),
                              f.getAttribute("content") ===
                              (r.content == null ? null : "" + r.content) &&
                              f.getAttribute("name") ===
                              (r.name == null ? null : r.name) &&
                              f.getAttribute("property") ===
                              (r.property == null ? null : r.property) &&
                              f.getAttribute("http-equiv") ===
                              (r.httpEquiv == null ? null : r.httpEquiv) &&
                              f.getAttribute("charset") ===
                              (r.charSet == null ? null : r.charSet))
                          ) {
                            y.splice(b, 1);
                            break t;
                          }
                      }
                      (f = o.createElement(l)),
                        Ut(f, l, r),
                        o.head.appendChild(f);
                      break;
                    default:
                      throw Error(s(468, l));
                  }
                  (f[J] = e), _e(f), (l = f);
                }
                e.stateNode = l;
              } else qg(o, e.type, e.stateNode);
            else e.stateNode = zg(o, l, e.memoizedProps);
          else
            f !== l
              ? (f === null
                ? r.stateNode !== null &&
                ((r = r.stateNode), r.parentNode.removeChild(r))
                : f.count--,
                l === null
                  ? qg(o, e.type, e.stateNode)
                  : zg(o, l, e.memoizedProps))
              : l === null &&
              e.stateNode !== null &&
              ff(e, e.memoizedProps, r.memoizedProps);
        }
        break;
      case 27:
        un(t, e),
          on(e),
          l & 512 && (bt || r === null || kn(r, r.return)),
          r !== null && l & 4 && ff(e, e.memoizedProps, r.memoizedProps);
        break;
      case 5:
        if (
          (un(t, e),
            on(e),
            l & 512 && (bt || r === null || kn(r, r.return)),
            e.flags & 32)
        ) {
          o = e.stateNode;
          try {
            di(o, "");
          } catch (F) {
            nt(e, e.return, F);
          }
        }
        l & 4 &&
          e.stateNode != null &&
          ((o = e.memoizedProps), ff(e, o, r !== null ? r.memoizedProps : o)),
          l & 1024 && (mf = !0);
        break;
      case 6:
        if ((un(t, e), on(e), l & 4)) {
          if (e.stateNode === null) throw Error(s(162));
          (l = e.memoizedProps), (r = e.stateNode);
          try {
            r.nodeValue = l;
          } catch (F) {
            nt(e, e.return, F);
          }
        }
        break;
      case 3:
        if (
          ((Ju = null),
            (o = Dn),
            (Dn = ku(t.containerInfo)),
            un(t, e),
            (Dn = o),
            on(e),
            l & 4 && r !== null && r.memoizedState.isDehydrated)
        )
          try {
            ss(t.containerInfo);
          } catch (F) {
            nt(e, e.return, F);
          }
        mf && ((mf = !1), Pp(e));
        break;
      case 4:
        (l = Dn),
          (Dn = ku(e.stateNode.containerInfo)),
          un(t, e),
          on(e),
          (Dn = l);
        break;
      case 12:
        un(t, e), on(e);
        break;
      case 13:
        un(t, e),
          on(e),
          e.child.flags & 8192 &&
          (e.memoizedState !== null) !=
          (r !== null && r.memoizedState !== null) &&
          (Ef = an()),
          l & 4 &&
          ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), pf(e, l)));
        break;
      case 22:
        o = e.memoizedState !== null;
        var R = r !== null && r.memoizedState !== null,
          H = xa,
          K = bt;
        if (
          ((xa = H || o),
            (bt = K || R),
            un(t, e),
            (bt = K),
            (xa = H),
            on(e),
            l & 8192)
        )
          e: for (
            t = e.stateNode,
            t._visibility = o ? t._visibility & -2 : t._visibility | 1,
            o && (r === null || R || xa || bt || Br(e)),
            r = null,
            t = e;
            ;

          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (r === null) {
                R = r = t;
                try {
                  if (((f = R.stateNode), o))
                    (y = f.style),
                      typeof y.setProperty == "function"
                        ? y.setProperty("display", "none", "important")
                        : (y.display = "none");
                  else {
                    b = R.stateNode;
                    var Z = R.memoizedProps.style,
                      B =
                        Z != null && Z.hasOwnProperty("display")
                          ? Z.display
                          : null;
                    b.style.display =
                      B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (F) {
                  nt(R, R.return, F);
                }
              }
            } else if (t.tag === 6) {
              if (r === null) {
                R = t;
                try {
                  R.stateNode.nodeValue = o ? "" : R.memoizedProps;
                } catch (F) {
                  nt(R, R.return, F);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              (t.child.return = t), (t = t.child);
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              r === t && (r = null), (t = t.return);
            }
            r === t && (r = null),
              (t.sibling.return = t.return),
              (t = t.sibling);
          }
        l & 4 &&
          ((l = e.updateQueue),
            l !== null &&
            ((r = l.retryQueue),
              r !== null && ((l.retryQueue = null), pf(e, r))));
        break;
      case 19:
        un(t, e),
          on(e),
          l & 4 &&
          ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), pf(e, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        un(t, e), on(e);
    }
  }
  function on(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var r, l = e.return; l !== null;) {
          if (zp(l)) {
            r = l;
            break;
          }
          l = l.return;
        }
        if (r == null) throw Error(s(160));
        switch (r.tag) {
          case 27:
            var o = r.stateNode,
              f = df(e);
            zu(e, f, o);
            break;
          case 5:
            var y = r.stateNode;
            r.flags & 32 && (di(y, ""), (r.flags &= -33));
            var b = df(e);
            zu(e, b, y);
            break;
          case 3:
          case 4:
            var R = r.stateNode.containerInfo,
              H = df(e);
            hf(e, H, R);
            break;
          default:
            throw Error(s(161));
        }
      } catch (K) {
        nt(e, e.return, K);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Pp(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        Pp(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling);
      }
  }
  function Ga(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) Bp(e, t.alternate, t), (t = t.sibling);
  }
  function Br(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Pa(4, t, t.return), Br(t);
          break;
        case 1:
          kn(t, t.return);
          var r = t.stateNode;
          typeof r.componentWillUnmount == "function" && Up(t, t.return, r),
            Br(t);
          break;
        case 27:
          Il(t.stateNode);
        case 26:
        case 5:
          kn(t, t.return), Br(t);
          break;
        case 22:
          t.memoizedState === null && Br(t);
          break;
        case 30:
          Br(t);
          break;
        default:
          Br(t);
      }
      e = e.sibling;
    }
  }
  function Ka(e, t, r) {
    for (r = r && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var l = t.alternate,
        o = e,
        f = t,
        y = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ka(o, f, r), Yl(4, f);
          break;
        case 1:
          if (
            (Ka(o, f, r),
              (l = f),
              (o = l.stateNode),
              typeof o.componentDidMount == "function")
          )
            try {
              o.componentDidMount();
            } catch (H) {
              nt(l, l.return, H);
            }
          if (((l = f), (o = l.updateQueue), o !== null)) {
            var b = l.stateNode;
            try {
              var R = o.shared.hiddenCallbacks;
              if (R !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < R.length; o++)
                  bm(R[o], b);
            } catch (H) {
              nt(l, l.return, H);
            }
          }
          r && y & 64 && Lp(f), Pl(f, f.return);
          break;
        case 27:
          Hp(f);
        case 26:
        case 5:
          Ka(o, f, r), r && l === null && y & 4 && Dp(f), Pl(f, f.return);
          break;
        case 12:
          Ka(o, f, r);
          break;
        case 13:
          Ka(o, f, r), r && y & 4 && Qp(o, f);
          break;
        case 22:
          f.memoizedState === null && Ka(o, f, r), Pl(f, f.return);
          break;
        case 30:
          break;
        default:
          Ka(o, f, r);
      }
      t = t.sibling;
    }
  }
  function gf(e, t) {
    var r = null;
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (r = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (e = t.memoizedState.cachePool.pool),
      e !== r && (e != null && e.refCount++, r != null && Cl(r));
  }
  function yf(e, t) {
    (e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Cl(e));
  }
  function Zn(e, t, r, l) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) Gp(e, t, r, l), (t = t.sibling);
  }
  function Gp(e, t, r, l) {
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Zn(e, t, r, l), o & 2048 && Yl(9, t);
        break;
      case 1:
        Zn(e, t, r, l);
        break;
      case 3:
        Zn(e, t, r, l),
          o & 2048 &&
          ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && Cl(e)));
        break;
      case 12:
        if (o & 2048) {
          Zn(e, t, r, l), (e = t.stateNode);
          try {
            var f = t.memoizedProps,
              y = f.id,
              b = f.onPostCommit;
            typeof b == "function" &&
              b(
                y,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
          } catch (R) {
            nt(t, t.return, R);
          }
        } else Zn(e, t, r, l);
        break;
      case 13:
        Zn(e, t, r, l);
        break;
      case 23:
        break;
      case 22:
        (f = t.stateNode),
          (y = t.alternate),
          t.memoizedState !== null
            ? f._visibility & 2
              ? Zn(e, t, r, l)
              : Gl(e, t)
            : f._visibility & 2
              ? Zn(e, t, r, l)
              : ((f._visibility |= 2),
                Mi(e, t, r, l, (t.subtreeFlags & 10256) !== 0)),
          o & 2048 && gf(y, t);
        break;
      case 24:
        Zn(e, t, r, l), o & 2048 && yf(t.alternate, t);
        break;
      default:
        Zn(e, t, r, l);
    }
  }
  function Mi(e, t, r, l, o) {
    for (o = o && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null;) {
      var f = e,
        y = t,
        b = r,
        R = l,
        H = y.flags;
      switch (y.tag) {
        case 0:
        case 11:
        case 15:
          Mi(f, y, b, R, o), Yl(8, y);
          break;
        case 23:
          break;
        case 22:
          var K = y.stateNode;
          y.memoizedState !== null
            ? K._visibility & 2
              ? Mi(f, y, b, R, o)
              : Gl(f, y)
            : ((K._visibility |= 2), Mi(f, y, b, R, o)),
            o && H & 2048 && gf(y.alternate, y);
          break;
        case 24:
          Mi(f, y, b, R, o), o && H & 2048 && yf(y.alternate, y);
          break;
        default:
          Mi(f, y, b, R, o);
      }
      t = t.sibling;
    }
  }
  function Gl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var r = e,
          l = t,
          o = l.flags;
        switch (l.tag) {
          case 22:
            Gl(r, l), o & 2048 && gf(l.alternate, l);
            break;
          case 24:
            Gl(r, l), o & 2048 && yf(l.alternate, l);
            break;
          default:
            Gl(r, l);
        }
        t = t.sibling;
      }
  }
  var Kl = 8192;
  function Ni(e) {
    if (e.subtreeFlags & Kl)
      for (e = e.child; e !== null;) Kp(e), (e = e.sibling);
  }
  function Kp(e) {
    switch (e.tag) {
      case 26:
        Ni(e),
          e.flags & Kl &&
          e.memoizedState !== null &&
          K1(Dn, e.memoizedState, e.memoizedProps);
        break;
      case 5:
        Ni(e);
        break;
      case 3:
      case 4:
        var t = Dn;
        (Dn = ku(e.stateNode.containerInfo)), Ni(e), (Dn = t);
        break;
      case 22:
        e.memoizedState === null &&
          ((t = e.alternate),
            t !== null && t.memoizedState !== null
              ? ((t = Kl), (Kl = 16777216), Ni(e), (Kl = t))
              : Ni(e));
        break;
      default:
        Ni(e);
    }
  }
  function $p(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do (t = e.sibling), (e.sibling = null), (e = t);
      while (e !== null);
    }
  }
  function $l(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var r = 0; r < t.length; r++) {
          var l = t[r];
          (_t = l), kp(l, e);
        }
      $p(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) Xp(e), (e = e.sibling);
  }
  function Xp(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        $l(e), e.flags & 2048 && Pa(9, e, e.return);
        break;
      case 3:
        $l(e);
        break;
      case 12:
        $l(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Hu(e))
          : $l(e);
        break;
      default:
        $l(e);
    }
  }
  function Hu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var r = 0; r < t.length; r++) {
          var l = t[r];
          (_t = l), kp(l, e);
        }
      $p(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          Pa(8, t, t.return), Hu(t);
          break;
        case 22:
          (r = t.stateNode),
            r._visibility & 2 && ((r._visibility &= -3), Hu(t));
          break;
        default:
          Hu(t);
      }
      e = e.sibling;
    }
  }
  function kp(e, t) {
    for (; _t !== null;) {
      var r = _t;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          Pa(8, r, t);
          break;
        case 23:
        case 22:
          if (r.memoizedState !== null && r.memoizedState.cachePool !== null) {
            var l = r.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Cl(r.memoizedState.cache);
      }
      if (((l = r.child), l !== null)) (l.return = r), (_t = l);
      else
        e: for (r = e; _t !== null;) {
          l = _t;
          var o = l.sibling,
            f = l.return;
          if ((Fp(l), l === r)) {
            _t = null;
            break e;
          }
          if (o !== null) {
            (o.return = f), (_t = o);
            break e;
          }
          _t = f;
        }
    }
  }
  var u1 = {
    getCacheForType: function (e) {
      var t = Ht(Ot),
        r = t.data.get(e);
      return r === void 0 && ((r = e()), t.data.set(e, r)), r;
    },
  },
    o1 = typeof WeakMap == "function" ? WeakMap : Map,
    Ze = 0,
    rt = null,
    He = null,
    Ve = 0,
    Je = 0,
    cn = null,
    $a = !1,
    Li = !1,
    vf = !1,
    Ra = 0,
    pt = 0,
    Xa = 0,
    Fr = 0,
    bf = 0,
    xn = 0,
    Ui = 0,
    Xl = null,
    Zt = null,
    Sf = !1,
    Ef = 0,
    qu = 1 / 0,
    Bu = null,
    ka = null,
    Lt = 0,
    Za = null,
    Di = null,
    zi = 0,
    xf = 0,
    Tf = null,
    Zp = null,
    kl = 0,
    Rf = null;
  function fn() {
    if ((Ze & 2) !== 0 && Ve !== 0) return Ve & -Ve;
    if (q.T !== null) {
      var e = Ti;
      return e !== 0 ? e : Mf();
    }
    return w();
  }
  function Jp() {
    xn === 0 && (xn = (Ve & 536870912) === 0 || Xe ? ui() : 536870912);
    var e = En.current;
    return e !== null && (e.flags |= 32), xn;
  }
  function dn(e, t, r) {
    ((e === rt && (Je === 2 || Je === 9)) || e.cancelPendingCommit !== null) &&
      (Hi(e, 0), Ja(e, Ve, xn, !1)),
      Tr(e, r),
      ((Ze & 2) === 0 || e !== rt) &&
      (e === rt &&
        ((Ze & 2) === 0 && (Fr |= r), pt === 4 && Ja(e, Ve, xn, !1)),
        Jn(e));
  }
  function Wp(e, t, r) {
    if ((Ze & 6) !== 0) throw Error(s(327));
    var l = (!r && (t & 124) === 0 && (t & e.expiredLanes) === 0) || Gn(e, t),
      o = l ? d1(e, t) : Af(e, t, !0),
      f = l;
    do {
      if (o === 0) {
        Li && !l && Ja(e, t, 0, !1);
        break;
      } else {
        if (((r = e.current.alternate), f && !c1(r))) {
          (o = Af(e, t, !1)), (f = !1);
          continue;
        }
        if (o === 2) {
          if (((f = t), e.errorRecoveryDisabledLanes & f)) var y = 0;
          else
            (y = e.pendingLanes & -536870913),
              (y = y !== 0 ? y : y & 536870912 ? 536870912 : 0);
          if (y !== 0) {
            t = y;
            e: {
              var b = e;
              o = Xl;
              var R = b.current.memoizedState.isDehydrated;
              if ((R && (Hi(b, y).flags |= 256), (y = Af(b, y, !1)), y !== 2)) {
                if (vf && !R) {
                  (b.errorRecoveryDisabledLanes |= f), (Fr |= f), (o = 4);
                  break e;
                }
                (f = Zt),
                  (Zt = o),
                  f !== null && (Zt === null ? (Zt = f) : Zt.push.apply(Zt, f));
              }
              o = y;
            }
            if (((f = !1), o !== 2)) continue;
          }
        }
        if (o === 1) {
          Hi(e, 0), Ja(e, t, 0, !0);
          break;
        }
        e: {
          switch (((l = e), (f = o), f)) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ja(l, t, xn, !$a);
              break e;
            case 2:
              Zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && ((o = Ef + 300 - an()), 10 < o)) {
            if ((Ja(l, t, xn, !$a), xr(l, 0, !0) !== 0)) break e;
            l.timeoutHandle = Ag(
              Ip.bind(null, l, r, Zt, Bu, Sf, t, xn, Fr, Ui, $a, f, 2, -0, 0),
              o
            );
            break e;
          }
          Ip(l, r, Zt, Bu, Sf, t, xn, Fr, Ui, $a, f, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    Jn(e);
  }
  function Ip(e, t, r, l, o, f, y, b, R, H, K, Z, B, F) {
    if (
      ((e.timeoutHandle = -1),
        (Z = t.subtreeFlags),
        (Z & 8192 || (Z & 16785408) === 16785408) &&
        ((ns = { stylesheets: null, count: 0, unsuspend: G1 }),
          Kp(t),
          (Z = $1()),
          Z !== null))
    ) {
      (e.cancelPendingCommit = Z(
        lg.bind(null, e, t, f, r, l, o, y, b, R, K, 1, B, F)
      )),
        Ja(e, f, y, !H);
      return;
    }
    lg(e, t, f, r, l, o, y, b, R);
  }
  function c1(e) {
    for (var t = e; ;) {
      var r = t.tag;
      if (
        (r === 0 || r === 11 || r === 15) &&
        t.flags & 16384 &&
        ((r = t.updateQueue), r !== null && ((r = r.stores), r !== null))
      )
        for (var l = 0; l < r.length; l++) {
          var o = r[l],
            f = o.getSnapshot;
          o = o.value;
          try {
            if (!ln(f(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (((r = t.child), t.subtreeFlags & 16384 && r !== null))
        (r.return = t), (t = r);
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function Ja(e, t, r, l) {
    (t &= ~bf),
      (t &= ~Fr),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      l && (e.warmLanes |= t),
      (l = e.expirationTimes);
    for (var o = t; 0 < o;) {
      var f = 31 - Mt(o),
        y = 1 << f;
      (l[f] = -1), (o &= ~y);
    }
    r !== 0 && Rr(e, r, t);
  }
  function Fu() {
    return (Ze & 6) === 0 ? (Zl(0), !1) : !0;
  }
  function Of() {
    if (He !== null) {
      if (Je === 0) var e = He.return;
      else (e = He), (ga = Ur = null), Vc(e), (Ci = null), (Fl = 0), (e = He);
      for (; e !== null;) Np(e.alternate, e), (e = e.return);
      He = null;
    }
  }
  function Hi(e, t) {
    var r = e.timeoutHandle;
    r !== -1 && ((e.timeoutHandle = -1), _1(r)),
      (r = e.cancelPendingCommit),
      r !== null && ((e.cancelPendingCommit = null), r()),
      Of(),
      (rt = e),
      (He = r = ha(e.current, null)),
      (Ve = t),
      (Je = 0),
      (cn = null),
      ($a = !1),
      (Li = Gn(e, t)),
      (vf = !1),
      (Ui = xn = bf = Fr = Xa = pt = 0),
      (Zt = Xl = null),
      (Sf = !1),
      (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l;) {
        var o = 31 - Mt(l),
          f = 1 << o;
        (t |= e[o]), (l &= ~f);
      }
    return (Ra = t), uu(), r;
  }
  function eg(e, t) {
    (De = null),
      (q.H = Au),
      t === Ml || t === yu
        ? ((t = ym()), (Je = 3))
        : t === mm
          ? ((t = ym()), (Je = 4))
          : (Je =
            t === vp
              ? 8
              : t !== null &&
                typeof t == "object" &&
                typeof t.then == "function"
                ? 6
                : 1),
      (cn = t),
      He === null && ((pt = 1), Nu(e, yn(t, e.current)));
  }
  function tg() {
    var e = q.H;
    return (q.H = Au), e === null ? Au : e;
  }
  function ng() {
    var e = q.A;
    return (q.A = u1), e;
  }
  function wf() {
    (pt = 4),
      $a || ((Ve & 4194048) !== Ve && En.current !== null) || (Li = !0),
      ((Xa & 134217727) === 0 && (Fr & 134217727) === 0) ||
      rt === null ||
      Ja(rt, Ve, xn, !1);
  }
  function Af(e, t, r) {
    var l = Ze;
    Ze |= 2;
    var o = tg(),
      f = ng();
    (rt !== e || Ve !== t) && ((Bu = null), Hi(e, t)), (t = !1);
    var y = pt;
    e: do
      try {
        if (Je !== 0 && He !== null) {
          var b = He,
            R = cn;
          switch (Je) {
            case 8:
              Of(), (y = 6);
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              En.current === null && (t = !0);
              var H = Je;
              if (((Je = 0), (cn = null), qi(e, b, R, H), r && Li)) {
                y = 0;
                break e;
              }
              break;
            default:
              (H = Je), (Je = 0), (cn = null), qi(e, b, R, H);
          }
        }
        f1(), (y = pt);
        break;
      } catch (K) {
        eg(e, K);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (ga = Ur = null),
      (Ze = l),
      (q.H = o),
      (q.A = f),
      He === null && ((rt = null), (Ve = 0), uu()),
      y
    );
  }
  function f1() {
    for (; He !== null;) ag(He);
  }
  function d1(e, t) {
    var r = Ze;
    Ze |= 2;
    var l = tg(),
      o = ng();
    rt !== e || Ve !== t
      ? ((Bu = null), (qu = an() + 500), Hi(e, t))
      : (Li = Gn(e, t));
    e: do
      try {
        if (Je !== 0 && He !== null) {
          t = He;
          var f = cn;
          t: switch (Je) {
            case 1:
              (Je = 0), (cn = null), qi(e, t, f, 1);
              break;
            case 2:
            case 9:
              if (pm(f)) {
                (Je = 0), (cn = null), rg(t);
                break;
              }
              (t = function () {
                (Je !== 2 && Je !== 9) || rt !== e || (Je = 7), Jn(e);
              }),
                f.then(t, t);
              break e;
            case 3:
              Je = 7;
              break e;
            case 4:
              Je = 5;
              break e;
            case 7:
              pm(f)
                ? ((Je = 0), (cn = null), rg(t))
                : ((Je = 0), (cn = null), qi(e, t, f, 7));
              break;
            case 5:
              var y = null;
              switch (He.tag) {
                case 26:
                  y = He.memoizedState;
                case 5:
                case 27:
                  var b = He;
                  if (!y || Bg(y)) {
                    (Je = 0), (cn = null);
                    var R = b.sibling;
                    if (R !== null) He = R;
                    else {
                      var H = b.return;
                      H !== null ? ((He = H), Vu(H)) : (He = null);
                    }
                    break t;
                  }
              }
              (Je = 0), (cn = null), qi(e, t, f, 5);
              break;
            case 6:
              (Je = 0), (cn = null), qi(e, t, f, 6);
              break;
            case 8:
              Of(), (pt = 6);
              break e;
            default:
              throw Error(s(462));
          }
        }
        h1();
        break;
      } catch (K) {
        eg(e, K);
      }
    while (!0);
    return (
      (ga = Ur = null),
      (q.H = l),
      (q.A = o),
      (Ze = r),
      He !== null ? 0 : ((rt = null), (Ve = 0), uu(), pt)
    );
  }
  function h1() {
    for (; He !== null && !Ko();) ag(He);
  }
  function ag(e) {
    var t = jp(e.alternate, e, Ra);
    (e.memoizedProps = e.pendingProps), t === null ? Vu(e) : (He = t);
  }
  function rg(e) {
    var t = e,
      r = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Rp(r, t, t.pendingProps, t.type, void 0, Ve);
        break;
      case 11:
        t = Rp(r, t, t.pendingProps, t.type.render, t.ref, Ve);
        break;
      case 5:
        Vc(t);
      default:
        Np(r, t), (t = He = im(t, Ra)), (t = jp(r, t, Ra));
    }
    (e.memoizedProps = e.pendingProps), t === null ? Vu(e) : (He = t);
  }
  function qi(e, t, r, l) {
    (ga = Ur = null), Vc(t), (Ci = null), (Fl = 0);
    var o = t.return;
    try {
      if (n1(e, o, t, r, Ve)) {
        (pt = 1), Nu(e, yn(r, e.current)), (He = null);
        return;
      }
    } catch (f) {
      if (o !== null) throw ((He = o), f);
      (pt = 1), Nu(e, yn(r, e.current)), (He = null);
      return;
    }
    t.flags & 32768
      ? (Xe || l === 1
        ? (e = !0)
        : Li || (Ve & 536870912) !== 0
          ? (e = !1)
          : (($a = e = !0),
            (l === 2 || l === 9 || l === 3 || l === 6) &&
            ((l = En.current),
              l !== null && l.tag === 13 && (l.flags |= 16384))),
        ig(t, e))
      : Vu(t);
  }
  function Vu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        ig(t, $a);
        return;
      }
      e = t.return;
      var r = r1(t.alternate, t, Ra);
      if (r !== null) {
        He = r;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        He = t;
        return;
      }
      He = t = e;
    } while (t !== null);
    pt === 0 && (pt = 5);
  }
  function ig(e, t) {
    do {
      var r = i1(e.alternate, e);
      if (r !== null) {
        (r.flags &= 32767), (He = r);
        return;
      }
      if (
        ((r = e.return),
          r !== null &&
          ((r.flags |= 32768), (r.subtreeFlags = 0), (r.deletions = null)),
          !t && ((e = e.sibling), e !== null))
      ) {
        He = e;
        return;
      }
      He = e = r;
    } while (e !== null);
    (pt = 6), (He = null);
  }
  function lg(e, t, r, l, o, f, y, b, R) {
    e.cancelPendingCommit = null;
    do Qu();
    while (Lt !== 0);
    if ((Ze & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      if (
        ((f = t.lanes | t.childLanes),
          (f |= gc),
          Zs(e, r, f, y, b, R),
          e === rt && ((He = rt = null), (Ve = 0)),
          (Di = t),
          (Za = e),
          (zi = r),
          (xf = f),
          (Tf = o),
          (Zp = l),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              y1(si, function () {
                return fg(), null;
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (l = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || l)
      ) {
        (l = q.T), (q.T = null), (o = W.p), (W.p = 2), (y = Ze), (Ze |= 4);
        try {
          l1(e, t, r);
        } finally {
          (Ze = y), (W.p = o), (q.T = l);
        }
      }
      (Lt = 1), sg(), ug(), og();
    }
  }
  function sg() {
    if (Lt === 1) {
      Lt = 0;
      var e = Za,
        t = Di,
        r = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || r) {
        (r = q.T), (q.T = null);
        var l = W.p;
        W.p = 2;
        var o = Ze;
        Ze |= 4;
        try {
          Yp(t, e);
          var f = Bf,
            y = kh(e.containerInfo),
            b = f.focusedElem,
            R = f.selectionRange;
          if (
            y !== b &&
            b &&
            b.ownerDocument &&
            Xh(b.ownerDocument.documentElement, b)
          ) {
            if (R !== null && fc(b)) {
              var H = R.start,
                K = R.end;
              if ((K === void 0 && (K = H), "selectionStart" in b))
                (b.selectionStart = H),
                  (b.selectionEnd = Math.min(K, b.value.length));
              else {
                var Z = b.ownerDocument || document,
                  B = (Z && Z.defaultView) || window;
                if (B.getSelection) {
                  var F = B.getSelection(),
                    Re = b.textContent.length,
                    be = Math.min(R.start, Re),
                    tt = R.end === void 0 ? be : Math.min(R.end, Re);
                  !F.extend && be > tt && ((y = tt), (tt = be), (be = y));
                  var M = $h(b, be),
                    _ = $h(b, tt);
                  if (
                    M &&
                    _ &&
                    (F.rangeCount !== 1 ||
                      F.anchorNode !== M.node ||
                      F.anchorOffset !== M.offset ||
                      F.focusNode !== _.node ||
                      F.focusOffset !== _.offset)
                  ) {
                    var z = Z.createRange();
                    z.setStart(M.node, M.offset),
                      F.removeAllRanges(),
                      be > tt
                        ? (F.addRange(z), F.extend(_.node, _.offset))
                        : (z.setEnd(_.node, _.offset), F.addRange(z));
                  }
                }
              }
            }
            for (Z = [], F = b; (F = F.parentNode);)
              F.nodeType === 1 &&
                Z.push({ element: F, left: F.scrollLeft, top: F.scrollTop });
            for (
              typeof b.focus == "function" && b.focus(), b = 0;
              b < Z.length;
              b++
            ) {
              var k = Z[b];
              (k.element.scrollLeft = k.left), (k.element.scrollTop = k.top);
            }
          }
          (eo = !!qf), (Bf = qf = null);
        } finally {
          (Ze = o), (W.p = l), (q.T = r);
        }
      }
      (e.current = t), (Lt = 2);
    }
  }
  function ug() {
    if (Lt === 2) {
      Lt = 0;
      var e = Za,
        t = Di,
        r = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || r) {
        (r = q.T), (q.T = null);
        var l = W.p;
        W.p = 2;
        var o = Ze;
        Ze |= 4;
        try {
          Bp(e, t.alternate, t);
        } finally {
          (Ze = o), (W.p = l), (q.T = r);
        }
      }
      Lt = 3;
    }
  }
  function og() {
    if (Lt === 4 || Lt === 3) {
      (Lt = 0), $o();
      var e = Za,
        t = Di,
        r = zi,
        l = Zp;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Lt = 5)
        : ((Lt = 0), (Di = Za = null), cg(e, e.pendingLanes));
      var o = e.pendingLanes;
      if (
        (o === 0 && (ka = null),
          pl(r),
          (t = t.stateNode),
          ct && typeof ct.onCommitFiberRoot == "function")
      )
        try {
          ct.onCommitFiberRoot(Gt, t, void 0, (t.current.flags & 128) === 128);
        } catch { }
      if (l !== null) {
        (t = q.T), (o = W.p), (W.p = 2), (q.T = null);
        try {
          for (var f = e.onRecoverableError, y = 0; y < l.length; y++) {
            var b = l[y];
            f(b.value, { componentStack: b.stack });
          }
        } finally {
          (q.T = t), (W.p = o);
        }
      }
      (zi & 3) !== 0 && Qu(),
        Jn(e),
        (o = e.pendingLanes),
        (r & 4194090) !== 0 && (o & 42) !== 0
          ? e === Rf
            ? kl++
            : ((kl = 0), (Rf = e))
          : (kl = 0),
        Zl(0);
    }
  }
  function cg(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Cl(t)));
  }
  function Qu(e) {
    return sg(), ug(), og(), fg();
  }
  function fg() {
    if (Lt !== 5) return !1;
    var e = Za,
      t = xf;
    xf = 0;
    var r = pl(zi),
      l = q.T,
      o = W.p;
    try {
      (W.p = 32 > r ? 32 : r), (q.T = null), (r = Tf), (Tf = null);
      var f = Za,
        y = zi;
      if (((Lt = 0), (Di = Za = null), (zi = 0), (Ze & 6) !== 0))
        throw Error(s(331));
      var b = Ze;
      if (
        ((Ze |= 4),
          Xp(f.current),
          Gp(f, f.current, y, r),
          (Ze = b),
          Zl(0, !1),
          ct && typeof ct.onPostCommitFiberRoot == "function")
      )
        try {
          ct.onPostCommitFiberRoot(Gt, f);
        } catch { }
      return !0;
    } finally {
      (W.p = o), (q.T = l), cg(e, t);
    }
  }
  function dg(e, t, r) {
    (t = yn(r, t)),
      (t = tf(e.stateNode, t, 2)),
      (e = Fa(e, t, 2)),
      e !== null && (Tr(e, 2), Jn(e));
  }
  function nt(e, t, r) {
    if (e.tag === 3) dg(e, e, r);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          dg(t, e, r);
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (ka === null || !ka.has(l)))
          ) {
            (e = yn(r, e)),
              (r = gp(2)),
              (l = Fa(t, r, 2)),
              l !== null && (yp(r, l, t, e), Tr(l, 2), Jn(l));
            break;
          }
        }
        t = t.return;
      }
  }
  function _f(e, t, r) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new o1();
      var o = new Set();
      l.set(t, o);
    } else (o = l.get(t)), o === void 0 && ((o = new Set()), l.set(t, o));
    o.has(r) ||
      ((vf = !0), o.add(r), (e = m1.bind(null, e, t, r)), t.then(e, e));
  }
  function m1(e, t, r) {
    var l = e.pingCache;
    l !== null && l.delete(t),
      (e.pingedLanes |= e.suspendedLanes & r),
      (e.warmLanes &= ~r),
      rt === e &&
      (Ve & r) === r &&
      (pt === 4 || (pt === 3 && (Ve & 62914560) === Ve && 300 > an() - Ef)
        ? (Ze & 2) === 0 && Hi(e, 0)
        : (bf |= r),
        Ui === Ve && (Ui = 0)),
      Jn(e);
  }
  function hg(e, t) {
    t === 0 && (t = ks()), (e = bi(e, t)), e !== null && (Tr(e, t), Jn(e));
  }
  function p1(e) {
    var t = e.memoizedState,
      r = 0;
    t !== null && (r = t.retryLane), hg(e, r);
  }
  function g1(e, t) {
    var r = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode,
          o = e.memoizedState;
        o !== null && (r = o.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    l !== null && l.delete(t), hg(e, r);
  }
  function y1(e, t) {
    return dl(e, t);
  }
  var Yu = null,
    Bi = null,
    Cf = !1,
    Pu = !1,
    jf = !1,
    Vr = 0;
  function Jn(e) {
    e !== Bi &&
      e.next === null &&
      (Bi === null ? (Yu = Bi = e) : (Bi = Bi.next = e)),
      (Pu = !0),
      Cf || ((Cf = !0), b1());
  }
  function Zl(e, t) {
    if (!jf && Pu) {
      jf = !0;
      do
        for (var r = !1, l = Yu; l !== null;) {
          if (e !== 0) {
            var o = l.pendingLanes;
            if (o === 0) var f = 0;
            else {
              var y = l.suspendedLanes,
                b = l.pingedLanes;
              (f = (1 << (31 - Mt(42 | e) + 1)) - 1),
                (f &= o & ~(y & ~b)),
                (f = f & 201326741 ? (f & 201326741) | 1 : f ? f | 2 : 0);
            }
            f !== 0 && ((r = !0), yg(l, f));
          } else
            (f = Ve),
              (f = xr(
                l,
                l === rt ? f : 0,
                l.cancelPendingCommit !== null || l.timeoutHandle !== -1
              )),
              (f & 3) === 0 || Gn(l, f) || ((r = !0), yg(l, f));
          l = l.next;
        }
      while (r);
      jf = !1;
    }
  }
  function v1() {
    mg();
  }
  function mg() {
    Pu = Cf = !1;
    var e = 0;
    Vr !== 0 && (A1() && (e = Vr), (Vr = 0));
    for (var t = an(), r = null, l = Yu; l !== null;) {
      var o = l.next,
        f = pg(l, t);
      f === 0
        ? ((l.next = null),
          r === null ? (Yu = o) : (r.next = o),
          o === null && (Bi = r))
        : ((r = l), (e !== 0 || (f & 3) !== 0) && (Pu = !0)),
        (l = o);
    }
    Zl(e);
  }
  function pg(e, t) {
    for (
      var r = e.suspendedLanes,
      l = e.pingedLanes,
      o = e.expirationTimes,
      f = e.pendingLanes & -62914561;
      0 < f;

    ) {
      var y = 31 - Mt(f),
        b = 1 << y,
        R = o[y];
      R === -1
        ? ((b & r) === 0 || (b & l) !== 0) && (o[y] = Xs(b, t))
        : R <= t && (e.expiredLanes |= b),
        (f &= ~b);
    }
    if (
      ((t = rt),
        (r = Ve),
        (r = xr(
          e,
          e === t ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1
        )),
        (l = e.callbackNode),
        r === 0 ||
        (e === t && (Je === 2 || Je === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && Nn(l),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((r & 3) === 0 || Gn(e, r)) {
      if (((t = r & -r), t === e.callbackPriority)) return t;
      switch ((l !== null && Nn(l), pl(r))) {
        case 2:
        case 8:
          r = Gs;
          break;
        case 32:
          r = si;
          break;
        case 268435456:
          r = La;
          break;
        default:
          r = si;
      }
      return (
        (l = gg.bind(null, e)),
        (r = dl(r, l)),
        (e.callbackPriority = t),
        (e.callbackNode = r),
        t
      );
    }
    return (
      l !== null && l !== null && Nn(l),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function gg(e, t) {
    if (Lt !== 0 && Lt !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null;
    var r = e.callbackNode;
    if (Qu() && e.callbackNode !== r) return null;
    var l = Ve;
    return (
      (l = xr(
        e,
        e === rt ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      l === 0
        ? null
        : (Wp(e, l, t),
          pg(e, an()),
          e.callbackNode != null && e.callbackNode === r
            ? gg.bind(null, e)
            : null)
    );
  }
  function yg(e, t) {
    if (Qu()) return null;
    Wp(e, t, !0);
  }
  function b1() {
    C1(function () {
      (Ze & 6) !== 0 ? dl(Ps, v1) : mg();
    });
  }
  function Mf() {
    return Vr === 0 && (Vr = ui()), Vr;
  }
  function vg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : tu("" + e);
  }
  function bg(e, t) {
    var r = t.ownerDocument.createElement("input");
    return (
      (r.name = t.name),
      (r.value = t.value),
      e.id && r.setAttribute("form", e.id),
      t.parentNode.insertBefore(r, t),
      (e = new FormData(e)),
      r.parentNode.removeChild(r),
      e
    );
  }
  function S1(e, t, r, l, o) {
    if (t === "submit" && r && r.stateNode === o) {
      var f = vg((o[ee] || null).action),
        y = l.submitter;
      y &&
        ((t = (t = y[ee] || null)
          ? vg(t.formAction)
          : y.getAttribute("formAction")),
          t !== null && ((f = t), (y = null)));
      var b = new iu("action", "action", null, l, o);
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (Vr !== 0) {
                  var R = y ? bg(o, y) : new FormData(o);
                  Zc(
                    r,
                    { pending: !0, data: R, method: o.method, action: f },
                    null,
                    R
                  );
                }
              } else
                typeof f == "function" &&
                  (b.preventDefault(),
                    (R = y ? bg(o, y) : new FormData(o)),
                    Zc(
                      r,
                      { pending: !0, data: R, method: o.method, action: f },
                      f,
                      R
                    ));
            },
            currentTarget: o,
          },
        ],
      });
    }
  }
  for (var Nf = 0; Nf < pc.length; Nf++) {
    var Lf = pc[Nf],
      E1 = Lf.toLowerCase(),
      x1 = Lf[0].toUpperCase() + Lf.slice(1);
    Un(E1, "on" + x1);
  }
  Un(Wh, "onAnimationEnd"),
    Un(Ih, "onAnimationIteration"),
    Un(em, "onAnimationStart"),
    Un("dblclick", "onDoubleClick"),
    Un("focusin", "onFocus"),
    Un("focusout", "onBlur"),
    Un(Bb, "onTransitionRun"),
    Un(Fb, "onTransitionStart"),
    Un(Vb, "onTransitionCancel"),
    Un(tm, "onTransitionEnd"),
    Vt("onMouseEnter", ["mouseout", "mouseover"]),
    Vt("onMouseLeave", ["mouseout", "mouseover"]),
    Vt("onPointerEnter", ["pointerout", "pointerover"]),
    Vt("onPointerLeave", ["pointerout", "pointerover"]),
    rn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    rn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    rn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    rn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    rn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    rn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Jl =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
    T1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Jl)
    );
  function Sg(e, t) {
    t = (t & 4) !== 0;
    for (var r = 0; r < e.length; r++) {
      var l = e[r],
        o = l.event;
      l = l.listeners;
      e: {
        var f = void 0;
        if (t)
          for (var y = l.length - 1; 0 <= y; y--) {
            var b = l[y],
              R = b.instance,
              H = b.currentTarget;
            if (((b = b.listener), R !== f && o.isPropagationStopped()))
              break e;
            (f = b), (o.currentTarget = H);
            try {
              f(o);
            } catch (K) {
              Mu(K);
            }
            (o.currentTarget = null), (f = R);
          }
        else
          for (y = 0; y < l.length; y++) {
            if (
              ((b = l[y]),
                (R = b.instance),
                (H = b.currentTarget),
                (b = b.listener),
                R !== f && o.isPropagationStopped())
            )
              break e;
            (f = b), (o.currentTarget = H);
            try {
              f(o);
            } catch (K) {
              Mu(K);
            }
            (o.currentTarget = null), (f = R);
          }
      }
    }
  }
  function qe(e, t) {
    var r = t[he];
    r === void 0 && (r = t[he] = new Set());
    var l = e + "__bubble";
    r.has(l) || (Eg(t, e, 2, !1), r.add(l));
  }
  function Uf(e, t, r) {
    var l = 0;
    t && (l |= 4), Eg(r, e, l, t);
  }
  var Gu = "_reactListening" + Math.random().toString(36).slice(2);
  function Df(e) {
    if (!e[Gu]) {
      (e[Gu] = !0),
        We.forEach(function (r) {
          r !== "selectionchange" && (T1.has(r) || Uf(r, !1, e), Uf(r, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Gu] || ((t[Gu] = !0), Uf("selectionchange", !1, t));
    }
  }
  function Eg(e, t, r, l) {
    switch (Gg(t)) {
      case 2:
        var o = Z1;
        break;
      case 8:
        o = J1;
        break;
      default:
        o = kf;
    }
    (r = o.bind(null, t, r, e)),
      (o = void 0),
      !nc ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (o = !0),
      l
        ? o !== void 0
          ? e.addEventListener(t, r, { capture: !0, passive: o })
          : e.addEventListener(t, r, !0)
        : o !== void 0
          ? e.addEventListener(t, r, { passive: o })
          : e.addEventListener(t, r, !1);
  }
  function zf(e, t, r, l, o) {
    var f = l;
    if ((t & 1) === 0 && (t & 2) === 0 && l !== null)
      e: for (; ;) {
        if (l === null) return;
        var y = l.tag;
        if (y === 3 || y === 4) {
          var b = l.stateNode.containerInfo;
          if (b === o) break;
          if (y === 4)
            for (y = l.return; y !== null;) {
              var R = y.tag;
              if ((R === 3 || R === 4) && y.stateNode.containerInfo === o)
                return;
              y = y.return;
            }
          for (; b !== null;) {
            if (((y = xe(b)), y === null)) return;
            if (((R = y.tag), R === 5 || R === 6 || R === 26 || R === 27)) {
              l = f = y;
              continue e;
            }
            b = b.parentNode;
          }
        }
        l = l.return;
      }
    _h(function () {
      var H = f,
        K = ec(r),
        Z = [];
      e: {
        var B = nm.get(e);
        if (B !== void 0) {
          var F = iu,
            Re = e;
          switch (e) {
            case "keypress":
              if (au(r) === 0) break e;
            case "keydown":
            case "keyup":
              F = yb;
              break;
            case "focusin":
              (Re = "focus"), (F = lc);
              break;
            case "focusout":
              (Re = "blur"), (F = lc);
              break;
            case "beforeblur":
            case "afterblur":
              F = lc;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              F = Mh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              F = ib;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              F = Sb;
              break;
            case Wh:
            case Ih:
            case em:
              F = ub;
              break;
            case tm:
              F = xb;
              break;
            case "scroll":
            case "scrollend":
              F = ab;
              break;
            case "wheel":
              F = Rb;
              break;
            case "copy":
            case "cut":
            case "paste":
              F = cb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              F = Lh;
              break;
            case "toggle":
            case "beforetoggle":
              F = wb;
          }
          var be = (t & 4) !== 0,
            tt = !be && (e === "scroll" || e === "scrollend"),
            M = be ? (B !== null ? B + "Capture" : null) : B;
          be = [];
          for (var _ = H, z; _ !== null;) {
            var k = _;
            if (
              ((z = k.stateNode),
                (k = k.tag),
                (k !== 5 && k !== 26 && k !== 27) ||
                z === null ||
                M === null ||
                ((k = gl(_, M)), k != null && be.push(Wl(_, k, z))),
                tt)
            )
              break;
            _ = _.return;
          }
          0 < be.length &&
            ((B = new F(B, Re, null, r, K)),
              Z.push({ event: B, listeners: be }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((B = e === "mouseover" || e === "pointerover"),
              (F = e === "mouseout" || e === "pointerout"),
              B &&
              r !== Io &&
              (Re = r.relatedTarget || r.fromElement) &&
              (xe(Re) || Re[oe]))
          )
            break e;
          if (
            (F || B) &&
            ((B =
              K.window === K
                ? K
                : (B = K.ownerDocument)
                  ? B.defaultView || B.parentWindow
                  : window),
              F
                ? ((Re = r.relatedTarget || r.toElement),
                  (F = H),
                  (Re = Re ? xe(Re) : null),
                  Re !== null &&
                  ((tt = c(Re)),
                    (be = Re.tag),
                    Re !== tt || (be !== 5 && be !== 27 && be !== 6)) &&
                  (Re = null))
                : ((F = null), (Re = H)),
              F !== Re)
          ) {
            if (
              ((be = Mh),
                (k = "onMouseLeave"),
                (M = "onMouseEnter"),
                (_ = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                ((be = Lh),
                  (k = "onPointerLeave"),
                  (M = "onPointerEnter"),
                  (_ = "pointer")),
                (tt = F == null ? B : lt(F)),
                (z = Re == null ? B : lt(Re)),
                (B = new be(k, _ + "leave", F, r, K)),
                (B.target = tt),
                (B.relatedTarget = z),
                (k = null),
                xe(K) === H &&
                ((be = new be(M, _ + "enter", Re, r, K)),
                  (be.target = z),
                  (be.relatedTarget = tt),
                  (k = be)),
                (tt = k),
                F && Re)
            )
              t: {
                for (be = F, M = Re, _ = 0, z = be; z; z = Fi(z)) _++;
                for (z = 0, k = M; k; k = Fi(k)) z++;
                for (; 0 < _ - z;) (be = Fi(be)), _--;
                for (; 0 < z - _;) (M = Fi(M)), z--;
                for (; _--;) {
                  if (be === M || (M !== null && be === M.alternate)) break t;
                  (be = Fi(be)), (M = Fi(M));
                }
                be = null;
              }
            else be = null;
            F !== null && xg(Z, B, F, be, !1),
              Re !== null && tt !== null && xg(Z, tt, Re, be, !0);
          }
        }
        e: {
          if (
            ((B = H ? lt(H) : window),
              (F = B.nodeName && B.nodeName.toLowerCase()),
              F === "select" || (F === "input" && B.type === "file"))
          )
            var ue = Vh;
          else if (Bh(B))
            if (Qh) ue = zb;
            else {
              ue = Ub;
              var ze = Lb;
            }
          else
            (F = B.nodeName),
              !F ||
                F.toLowerCase() !== "input" ||
                (B.type !== "checkbox" && B.type !== "radio")
                ? H && Wo(H.elementType) && (ue = Vh)
                : (ue = Db);
          if (ue && (ue = ue(e, H))) {
            Fh(Z, ue, r, K);
            break e;
          }
          ze && ze(e, B, H),
            e === "focusout" &&
            H &&
            B.type === "number" &&
            H.memoizedProps.value != null &&
            Jo(B, "number", B.value);
        }
        switch (((ze = H ? lt(H) : window), e)) {
          case "focusin":
            (Bh(ze) || ze.contentEditable === "true") &&
              ((gi = ze), (dc = H), (Rl = null));
            break;
          case "focusout":
            Rl = dc = gi = null;
            break;
          case "mousedown":
            hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (hc = !1), Zh(Z, r, K);
            break;
          case "selectionchange":
            if (qb) break;
          case "keydown":
          case "keyup":
            Zh(Z, r, K);
        }
        var me;
        if (uc)
          e: {
            switch (e) {
              case "compositionstart":
                var Se = "onCompositionStart";
                break e;
              case "compositionend":
                Se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Se = "onCompositionUpdate";
                break e;
            }
            Se = void 0;
          }
        else
          pi
            ? Hh(e, r) && (Se = "onCompositionEnd")
            : e === "keydown" &&
            r.keyCode === 229 &&
            (Se = "onCompositionStart");
        Se &&
          (Uh &&
            r.locale !== "ko" &&
            (pi || Se !== "onCompositionStart"
              ? Se === "onCompositionEnd" && pi && (me = Ch())
              : ((za = K),
                (ac = "value" in za ? za.value : za.textContent),
                (pi = !0))),
            (ze = Ku(H, Se)),
            0 < ze.length &&
            ((Se = new Nh(Se, e, null, r, K)),
              Z.push({ event: Se, listeners: ze }),
              me
                ? (Se.data = me)
                : ((me = qh(r)), me !== null && (Se.data = me)))),
          (me = _b ? Cb(e, r) : jb(e, r)) &&
          ((Se = Ku(H, "onBeforeInput")),
            0 < Se.length &&
            ((ze = new Nh("onBeforeInput", "beforeinput", null, r, K)),
              Z.push({ event: ze, listeners: Se }),
              (ze.data = me))),
          S1(Z, e, H, r, K);
      }
      Sg(Z, t);
    });
  }
  function Wl(e, t, r) {
    return { instance: e, listener: t, currentTarget: r };
  }
  function Ku(e, t) {
    for (var r = t + "Capture", l = []; e !== null;) {
      var o = e,
        f = o.stateNode;
      if (
        ((o = o.tag),
          (o !== 5 && o !== 26 && o !== 27) ||
          f === null ||
          ((o = gl(e, r)),
            o != null && l.unshift(Wl(e, o, f)),
            (o = gl(e, t)),
            o != null && l.push(Wl(e, o, f))),
          e.tag === 3)
      )
        return l;
      e = e.return;
    }
    return [];
  }
  function Fi(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function xg(e, t, r, l, o) {
    for (var f = t._reactName, y = []; r !== null && r !== l;) {
      var b = r,
        R = b.alternate,
        H = b.stateNode;
      if (((b = b.tag), R !== null && R === l)) break;
      (b !== 5 && b !== 26 && b !== 27) ||
        H === null ||
        ((R = H),
          o
            ? ((H = gl(r, f)), H != null && y.unshift(Wl(r, H, R)))
            : o || ((H = gl(r, f)), H != null && y.push(Wl(r, H, R)))),
        (r = r.return);
    }
    y.length !== 0 && e.push({ event: t, listeners: y });
  }
  var R1 = /\r\n?/g,
    O1 = /\u0000|\uFFFD/g;
  function Tg(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        R1,
        `
`
      )
      .replace(O1, "");
  }
  function Rg(e, t) {
    return (t = Tg(t)), Tg(e) === t;
  }
  function $u() { }
  function et(e, t, r, l, o, f) {
    switch (r) {
      case "children":
        typeof l == "string"
          ? t === "body" || (t === "textarea" && l === "") || di(e, l)
          : (typeof l == "number" || typeof l == "bigint") &&
          t !== "body" &&
          di(e, "" + l);
        break;
      case "className":
        ca(e, "class", l);
        break;
      case "tabIndex":
        ca(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ca(e, r, l);
        break;
      case "style":
        wh(e, l, f);
        break;
      case "data":
        if (t !== "object") {
          ca(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (t !== "a" || r !== "href")) {
          e.removeAttribute(r);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          e.removeAttribute(r);
          break;
        }
        (l = tu("" + l)), e.setAttribute(r, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            r,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof f == "function" &&
            (r === "formAction"
              ? (t !== "input" && et(e, t, "name", o.name, o, null),
                et(e, t, "formEncType", o.formEncType, o, null),
                et(e, t, "formMethod", o.formMethod, o, null),
                et(e, t, "formTarget", o.formTarget, o, null))
              : (et(e, t, "encType", o.encType, o, null),
                et(e, t, "method", o.method, o, null),
                et(e, t, "target", o.target, o, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(r);
          break;
        }
        (l = tu("" + l)), e.setAttribute(r, l);
        break;
      case "onClick":
        l != null && (e.onclick = $u);
        break;
      case "onScroll":
        l != null && qe("scroll", e);
        break;
      case "onScrollEnd":
        l != null && qe("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(s(61));
          if (((r = l.__html), r != null)) {
            if (o.children != null) throw Error(s(60));
            e.innerHTML = r;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        (r = tu("" + l)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", r);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(r, "" + l)
          : e.removeAttribute(r);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(r, "")
          : e.removeAttribute(r);
        break;
      case "capture":
      case "download":
        l === !0
          ? e.setAttribute(r, "")
          : l !== !1 &&
            l != null &&
            typeof l != "function" &&
            typeof l != "symbol"
            ? e.setAttribute(r, l)
            : e.removeAttribute(r);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
          typeof l != "function" &&
          typeof l != "symbol" &&
          !isNaN(l) &&
          1 <= l
          ? e.setAttribute(r, l)
          : e.removeAttribute(r);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? e.removeAttribute(r)
          : e.setAttribute(r, l);
        break;
      case "popover":
        qe("beforetoggle", e), qe("toggle", e), oa(e, "popover", l);
        break;
      case "xlinkActuate":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        Ce(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        Ce(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        Ce(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        Ce(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        oa(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < r.length) ||
          (r[0] !== "o" && r[0] !== "O") ||
          (r[1] !== "n" && r[1] !== "N")) &&
          ((r = tb.get(r) || r), oa(e, r, l));
    }
  }
  function Hf(e, t, r, l, o, f) {
    switch (r) {
      case "style":
        wh(e, l, f);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(s(61));
          if (((r = l.__html), r != null)) {
            if (o.children != null) throw Error(s(60));
            e.innerHTML = r;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? di(e, l)
          : (typeof l == "number" || typeof l == "bigint") && di(e, "" + l);
        break;
      case "onScroll":
        l != null && qe("scroll", e);
        break;
      case "onScrollEnd":
        l != null && qe("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = $u);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Kn.hasOwnProperty(r))
          e: {
            if (
              r[0] === "o" &&
              r[1] === "n" &&
              ((o = r.endsWith("Capture")),
                (t = r.slice(2, o ? r.length - 7 : void 0)),
                (f = e[ee] || null),
                (f = f != null ? f[r] : null),
                typeof f == "function" && e.removeEventListener(t, f, o),
                typeof l == "function")
            ) {
              typeof f != "function" &&
                f !== null &&
                (r in e
                  ? (e[r] = null)
                  : e.hasAttribute(r) && e.removeAttribute(r)),
                e.addEventListener(t, l, o);
              break e;
            }
            r in e
              ? (e[r] = l)
              : l === !0
                ? e.setAttribute(r, "")
                : oa(e, r, l);
          }
    }
  }
  function Ut(e, t, r) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        qe("error", e), qe("load", e);
        var l = !1,
          o = !1,
          f;
        for (f in r)
          if (r.hasOwnProperty(f)) {
            var y = r[f];
            if (y != null)
              switch (f) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  et(e, t, f, y, r, null);
              }
          }
        o && et(e, t, "srcSet", r.srcSet, r, null),
          l && et(e, t, "src", r.src, r, null);
        return;
      case "input":
        qe("invalid", e);
        var b = (f = y = o = null),
          R = null,
          H = null;
        for (l in r)
          if (r.hasOwnProperty(l)) {
            var K = r[l];
            if (K != null)
              switch (l) {
                case "name":
                  o = K;
                  break;
                case "type":
                  y = K;
                  break;
                case "checked":
                  R = K;
                  break;
                case "defaultChecked":
                  H = K;
                  break;
                case "value":
                  f = K;
                  break;
                case "defaultValue":
                  b = K;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (K != null) throw Error(s(137, t));
                  break;
                default:
                  et(e, t, l, K, r, null);
              }
          }
        xh(e, f, b, R, H, y, o, !1), Is(e);
        return;
      case "select":
        qe("invalid", e), (l = y = f = null);
        for (o in r)
          if (r.hasOwnProperty(o) && ((b = r[o]), b != null))
            switch (o) {
              case "value":
                f = b;
                break;
              case "defaultValue":
                y = b;
                break;
              case "multiple":
                l = b;
              default:
                et(e, t, o, b, r, null);
            }
        (t = f),
          (r = y),
          (e.multiple = !!l),
          t != null ? fi(e, !!l, t, !1) : r != null && fi(e, !!l, r, !0);
        return;
      case "textarea":
        qe("invalid", e), (f = o = l = null);
        for (y in r)
          if (r.hasOwnProperty(y) && ((b = r[y]), b != null))
            switch (y) {
              case "value":
                l = b;
                break;
              case "defaultValue":
                o = b;
                break;
              case "children":
                f = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(s(91));
                break;
              default:
                et(e, t, y, b, r, null);
            }
        Rh(e, l, o, f), Is(e);
        return;
      case "option":
        for (R in r)
          if (r.hasOwnProperty(R) && ((l = r[R]), l != null))
            switch (R) {
              case "selected":
                e.selected =
                  l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                et(e, t, R, l, r, null);
            }
        return;
      case "dialog":
        qe("beforetoggle", e), qe("toggle", e), qe("cancel", e), qe("close", e);
        break;
      case "iframe":
      case "object":
        qe("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Jl.length; l++) qe(Jl[l], e);
        break;
      case "image":
        qe("error", e), qe("load", e);
        break;
      case "details":
        qe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        qe("error", e), qe("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (H in r)
          if (r.hasOwnProperty(H) && ((l = r[H]), l != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                et(e, t, H, l, r, null);
            }
        return;
      default:
        if (Wo(t)) {
          for (K in r)
            r.hasOwnProperty(K) &&
              ((l = r[K]), l !== void 0 && Hf(e, t, K, l, r, void 0));
          return;
        }
    }
    for (b in r)
      r.hasOwnProperty(b) && ((l = r[b]), l != null && et(e, t, b, l, r, null));
  }
  function w1(e, t, r, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null,
          f = null,
          y = null,
          b = null,
          R = null,
          H = null,
          K = null;
        for (F in r) {
          var Z = r[F];
          if (r.hasOwnProperty(F) && Z != null)
            switch (F) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                R = Z;
              default:
                l.hasOwnProperty(F) || et(e, t, F, null, l, Z);
            }
        }
        for (var B in l) {
          var F = l[B];
          if (((Z = r[B]), l.hasOwnProperty(B) && (F != null || Z != null)))
            switch (B) {
              case "type":
                f = F;
                break;
              case "name":
                o = F;
                break;
              case "checked":
                H = F;
                break;
              case "defaultChecked":
                K = F;
                break;
              case "value":
                y = F;
                break;
              case "defaultValue":
                b = F;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (F != null) throw Error(s(137, t));
                break;
              default:
                F !== Z && et(e, t, B, F, l, Z);
            }
        }
        Zo(e, y, b, R, H, K, f, o);
        return;
      case "select":
        F = y = b = B = null;
        for (f in r)
          if (((R = r[f]), r.hasOwnProperty(f) && R != null))
            switch (f) {
              case "value":
                break;
              case "multiple":
                F = R;
              default:
                l.hasOwnProperty(f) || et(e, t, f, null, l, R);
            }
        for (o in l)
          if (
            ((f = l[o]),
              (R = r[o]),
              l.hasOwnProperty(o) && (f != null || R != null))
          )
            switch (o) {
              case "value":
                B = f;
                break;
              case "defaultValue":
                b = f;
                break;
              case "multiple":
                y = f;
              default:
                f !== R && et(e, t, o, f, l, R);
            }
        (t = b),
          (r = y),
          (l = F),
          B != null
            ? fi(e, !!r, B, !1)
            : !!l != !!r &&
            (t != null ? fi(e, !!r, t, !0) : fi(e, !!r, r ? [] : "", !1));
        return;
      case "textarea":
        F = B = null;
        for (b in r)
          if (
            ((o = r[b]),
              r.hasOwnProperty(b) && o != null && !l.hasOwnProperty(b))
          )
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                et(e, t, b, null, l, o);
            }
        for (y in l)
          if (
            ((o = l[y]),
              (f = r[y]),
              l.hasOwnProperty(y) && (o != null || f != null))
          )
            switch (y) {
              case "value":
                B = o;
                break;
              case "defaultValue":
                F = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                o !== f && et(e, t, y, o, l, f);
            }
        Th(e, B, F);
        return;
      case "option":
        for (var Re in r)
          if (
            ((B = r[Re]),
              r.hasOwnProperty(Re) && B != null && !l.hasOwnProperty(Re))
          )
            switch (Re) {
              case "selected":
                e.selected = !1;
                break;
              default:
                et(e, t, Re, null, l, B);
            }
        for (R in l)
          if (
            ((B = l[R]),
              (F = r[R]),
              l.hasOwnProperty(R) && B !== F && (B != null || F != null))
          )
            switch (R) {
              case "selected":
                e.selected =
                  B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                et(e, t, R, B, l, F);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var be in r)
          (B = r[be]),
            r.hasOwnProperty(be) &&
            B != null &&
            !l.hasOwnProperty(be) &&
            et(e, t, be, null, l, B);
        for (H in l)
          if (
            ((B = l[H]),
              (F = r[H]),
              l.hasOwnProperty(H) && B !== F && (B != null || F != null))
          )
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null) throw Error(s(137, t));
                break;
              default:
                et(e, t, H, B, l, F);
            }
        return;
      default:
        if (Wo(t)) {
          for (var tt in r)
            (B = r[tt]),
              r.hasOwnProperty(tt) &&
              B !== void 0 &&
              !l.hasOwnProperty(tt) &&
              Hf(e, t, tt, void 0, l, B);
          for (K in l)
            (B = l[K]),
              (F = r[K]),
              !l.hasOwnProperty(K) ||
              B === F ||
              (B === void 0 && F === void 0) ||
              Hf(e, t, K, B, l, F);
          return;
        }
    }
    for (var M in r)
      (B = r[M]),
        r.hasOwnProperty(M) &&
        B != null &&
        !l.hasOwnProperty(M) &&
        et(e, t, M, null, l, B);
    for (Z in l)
      (B = l[Z]),
        (F = r[Z]),
        !l.hasOwnProperty(Z) ||
        B === F ||
        (B == null && F == null) ||
        et(e, t, Z, B, l, F);
  }
  var qf = null,
    Bf = null;
  function Xu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Og(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function wg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Ff(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Vf = null;
  function A1() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Vf
        ? !1
        : ((Vf = e), !0)
      : ((Vf = null), !1);
  }
  var Ag = typeof setTimeout == "function" ? setTimeout : void 0,
    _1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    _g = typeof Promise == "function" ? Promise : void 0,
    C1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof _g < "u"
          ? function (e) {
            return _g.resolve(null).then(e).catch(j1);
          }
          : Ag;
  function j1(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Wa(e) {
    return e === "head";
  }
  function Cg(e, t) {
    var r = t,
      l = 0,
      o = 0;
    do {
      var f = r.nextSibling;
      if ((e.removeChild(r), f && f.nodeType === 8))
        if (((r = f.data), r === "/$")) {
          if (0 < l && 8 > l) {
            r = l;
            var y = e.ownerDocument;
            if ((r & 1 && Il(y.documentElement), r & 2 && Il(y.body), r & 4))
              for (r = y.head, Il(r), y = r.firstChild; y;) {
                var b = y.nextSibling,
                  R = y.nodeName;
                y[ge] ||
                  R === "SCRIPT" ||
                  R === "STYLE" ||
                  (R === "LINK" && y.rel.toLowerCase() === "stylesheet") ||
                  r.removeChild(y),
                  (y = b);
              }
          }
          if (o === 0) {
            e.removeChild(f), ss(t);
            return;
          }
          o--;
        } else
          r === "$" || r === "$?" || r === "$!"
            ? o++
            : (l = r.charCodeAt(0) - 48);
      else l = 0;
      r = f;
    } while (r);
    ss(t);
  }
  function Qf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var r = t;
      switch (((t = t.nextSibling), r.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Qf(r), de(r);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (r.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(r);
    }
  }
  function M1(e, t, r, l) {
    for (; e.nodeType === 1;) {
      var o = r;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (l) {
        if (!e[ge])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((f = e.getAttribute("rel")),
                  f === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                f !== o.rel ||
                e.getAttribute("href") !==
                (o.href == null || o.href === "" ? null : o.href) ||
                e.getAttribute("crossorigin") !==
                (o.crossOrigin == null ? null : o.crossOrigin) ||
                e.getAttribute("title") !== (o.title == null ? null : o.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((f = e.getAttribute("src")),
                  (f !== (o.src == null ? null : o.src) ||
                    e.getAttribute("type") !== (o.type == null ? null : o.type) ||
                    e.getAttribute("crossorigin") !==
                    (o.crossOrigin == null ? null : o.crossOrigin)) &&
                  f &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var f = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === f) return e;
      } else return e;
      if (((e = zn(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function N1(e, t, r) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !r) ||
        ((e = zn(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Yf(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState === "complete")
    );
  }
  function L1(e, t) {
    var r = e.ownerDocument;
    if (e.data !== "$?" || r.readyState === "complete") t();
    else {
      var l = function () {
        t(), r.removeEventListener("DOMContentLoaded", l);
      };
      r.addEventListener("DOMContentLoaded", l), (e._reactRetry = l);
    }
  }
  function zn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
            t === "$" || t === "$!" || t === "$?" || t === "F!" || t === "F")
        )
          break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  var Pf = null;
  function jg(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var r = e.data;
        if (r === "$" || r === "$!" || r === "$?") {
          if (t === 0) return e;
          t--;
        } else r === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Mg(e, t, r) {
    switch (((t = Xu(r)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(s(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(s(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function Il(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    de(e);
  }
  var Tn = new Map(),
    Ng = new Set();
  function ku(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var Oa = W.d;
  W.d = { f: U1, r: D1, D: z1, C: H1, L: q1, m: B1, X: V1, S: F1, M: Q1 };
  function U1() {
    var e = Oa.f(),
      t = Fu();
    return e || t;
  }
  function D1(e) {
    var t = Ge(e);
    t !== null && t.tag === 5 && t.type === "form" ? Wm(t) : Oa.r(e);
  }
  var Vi = typeof document > "u" ? null : document;
  function Lg(e, t, r) {
    var l = Vi;
    if (l && typeof t == "string" && t) {
      var o = gn(t);
      (o = 'link[rel="' + e + '"][href="' + o + '"]'),
        typeof r == "string" && (o += '[crossorigin="' + r + '"]'),
        Ng.has(o) ||
        (Ng.add(o),
          (e = { rel: e, crossOrigin: r, href: t }),
          l.querySelector(o) === null &&
          ((t = l.createElement("link")),
            Ut(t, "link", e),
            _e(t),
            l.head.appendChild(t)));
    }
  }
  function z1(e) {
    Oa.D(e), Lg("dns-prefetch", e, null);
  }
  function H1(e, t) {
    Oa.C(e, t), Lg("preconnect", e, t);
  }
  function q1(e, t, r) {
    Oa.L(e, t, r);
    var l = Vi;
    if (l && e && t) {
      var o = 'link[rel="preload"][as="' + gn(t) + '"]';
      t === "image" && r && r.imageSrcSet
        ? ((o += '[imagesrcset="' + gn(r.imageSrcSet) + '"]'),
          typeof r.imageSizes == "string" &&
          (o += '[imagesizes="' + gn(r.imageSizes) + '"]'))
        : (o += '[href="' + gn(e) + '"]');
      var f = o;
      switch (t) {
        case "style":
          f = Qi(e);
          break;
        case "script":
          f = Yi(e);
      }
      Tn.has(f) ||
        ((e = g(
          {
            rel: "preload",
            href: t === "image" && r && r.imageSrcSet ? void 0 : e,
            as: t,
          },
          r
        )),
          Tn.set(f, e),
          l.querySelector(o) !== null ||
          (t === "style" && l.querySelector(es(f))) ||
          (t === "script" && l.querySelector(ts(f))) ||
          ((t = l.createElement("link")),
            Ut(t, "link", e),
            _e(t),
            l.head.appendChild(t)));
    }
  }
  function B1(e, t) {
    Oa.m(e, t);
    var r = Vi;
    if (r && e) {
      var l = t && typeof t.as == "string" ? t.as : "script",
        o =
          'link[rel="modulepreload"][as="' + gn(l) + '"][href="' + gn(e) + '"]',
        f = o;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = Yi(e);
      }
      if (
        !Tn.has(f) &&
        ((e = g({ rel: "modulepreload", href: e }, t)),
          Tn.set(f, e),
          r.querySelector(o) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (r.querySelector(ts(f))) return;
        }
        (l = r.createElement("link")),
          Ut(l, "link", e),
          _e(l),
          r.head.appendChild(l);
      }
    }
  }
  function F1(e, t, r) {
    Oa.S(e, t, r);
    var l = Vi;
    if (l && e) {
      var o = ht(l).hoistableStyles,
        f = Qi(e);
      t = t || "default";
      var y = o.get(f);
      if (!y) {
        var b = { loading: 0, preload: null };
        if ((y = l.querySelector(es(f)))) b.loading = 5;
        else {
          (e = g({ rel: "stylesheet", href: e, "data-precedence": t }, r)),
            (r = Tn.get(f)) && Gf(e, r);
          var R = (y = l.createElement("link"));
          _e(R),
            Ut(R, "link", e),
            (R._p = new Promise(function (H, K) {
              (R.onload = H), (R.onerror = K);
            })),
            R.addEventListener("load", function () {
              b.loading |= 1;
            }),
            R.addEventListener("error", function () {
              b.loading |= 2;
            }),
            (b.loading |= 4),
            Zu(y, t, l);
        }
        (y = { type: "stylesheet", instance: y, count: 1, state: b }),
          o.set(f, y);
      }
    }
  }
  function V1(e, t) {
    Oa.X(e, t);
    var r = Vi;
    if (r && e) {
      var l = ht(r).hoistableScripts,
        o = Yi(e),
        f = l.get(o);
      f ||
        ((f = r.querySelector(ts(o))),
          f ||
          ((e = g({ src: e, async: !0 }, t)),
            (t = Tn.get(o)) && Kf(e, t),
            (f = r.createElement("script")),
            _e(f),
            Ut(f, "link", e),
            r.head.appendChild(f)),
          (f = { type: "script", instance: f, count: 1, state: null }),
          l.set(o, f));
    }
  }
  function Q1(e, t) {
    Oa.M(e, t);
    var r = Vi;
    if (r && e) {
      var l = ht(r).hoistableScripts,
        o = Yi(e),
        f = l.get(o);
      f ||
        ((f = r.querySelector(ts(o))),
          f ||
          ((e = g({ src: e, async: !0, type: "module" }, t)),
            (t = Tn.get(o)) && Kf(e, t),
            (f = r.createElement("script")),
            _e(f),
            Ut(f, "link", e),
            r.head.appendChild(f)),
          (f = { type: "script", instance: f, count: 1, state: null }),
          l.set(o, f));
    }
  }
  function Ug(e, t, r, l) {
    var o = (o = ye.current) ? ku(o) : null;
    if (!o) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof r.precedence == "string" && typeof r.href == "string"
          ? ((t = Qi(r.href)),
            (r = ht(o).hoistableStyles),
            (l = r.get(t)),
            l ||
            ((l = { type: "style", instance: null, count: 0, state: null }),
              r.set(t, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          r.rel === "stylesheet" &&
          typeof r.href == "string" &&
          typeof r.precedence == "string"
        ) {
          e = Qi(r.href);
          var f = ht(o).hoistableStyles,
            y = f.get(e);
          if (
            (y ||
              ((o = o.ownerDocument || o),
                (y = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                f.set(e, y),
                (f = o.querySelector(es(e))) &&
                !f._p &&
                ((y.instance = f), (y.state.loading = 5)),
                Tn.has(e) ||
                ((r = {
                  rel: "preload",
                  as: "style",
                  href: r.href,
                  crossOrigin: r.crossOrigin,
                  integrity: r.integrity,
                  media: r.media,
                  hrefLang: r.hrefLang,
                  referrerPolicy: r.referrerPolicy,
                }),
                  Tn.set(e, r),
                  f || Y1(o, e, r, y.state))),
              t && l === null)
          )
            throw Error(s(528, ""));
          return y;
        }
        if (t && l !== null) throw Error(s(529, ""));
        return null;
      case "script":
        return (
          (t = r.async),
          (r = r.src),
          typeof r == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
            ? ((t = Yi(r)),
              (r = ht(o).hoistableScripts),
              (l = r.get(t)),
              l ||
              ((l = {
                type: "script",
                instance: null,
                count: 0,
                state: null,
              }),
                r.set(t, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(s(444, e));
    }
  }
  function Qi(e) {
    return 'href="' + gn(e) + '"';
  }
  function es(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Dg(e) {
    return g({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Y1(e, t, r, l) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (l.loading = 1)
      : ((t = e.createElement("link")),
        (l.preload = t),
        t.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        Ut(t, "link", r),
        _e(t),
        e.head.appendChild(t));
  }
  function Yi(e) {
    return '[src="' + gn(e) + '"]';
  }
  function ts(e) {
    return "script[async]" + e;
  }
  function zg(e, t, r) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + gn(r.href) + '"]');
          if (l) return (t.instance = l), _e(l), l;
          var o = g({}, r, {
            "data-href": r.href,
            "data-precedence": r.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (e.ownerDocument || e).createElement("style")),
            _e(l),
            Ut(l, "style", o),
            Zu(l, r.precedence, e),
            (t.instance = l)
          );
        case "stylesheet":
          o = Qi(r.href);
          var f = e.querySelector(es(o));
          if (f) return (t.state.loading |= 4), (t.instance = f), _e(f), f;
          (l = Dg(r)),
            (o = Tn.get(o)) && Gf(l, o),
            (f = (e.ownerDocument || e).createElement("link")),
            _e(f);
          var y = f;
          return (
            (y._p = new Promise(function (b, R) {
              (y.onload = b), (y.onerror = R);
            })),
            Ut(f, "link", l),
            (t.state.loading |= 4),
            Zu(f, r.precedence, e),
            (t.instance = f)
          );
        case "script":
          return (
            (f = Yi(r.src)),
            (o = e.querySelector(ts(f)))
              ? ((t.instance = o), _e(o), o)
              : ((l = r),
                (o = Tn.get(f)) && ((l = g({}, r)), Kf(l, o)),
                (e = e.ownerDocument || e),
                (o = e.createElement("script")),
                _e(o),
                Ut(o, "link", l),
                e.head.appendChild(o),
                (t.instance = o))
          );
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((l = t.instance), (t.state.loading |= 4), Zu(l, r.precedence, e));
    return t.instance;
  }
  function Zu(e, t, r) {
    for (
      var l = r.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ),
      o = l.length ? l[l.length - 1] : null,
      f = o,
      y = 0;
      y < l.length;
      y++
    ) {
      var b = l[y];
      if (b.dataset.precedence === t) f = b;
      else if (f !== o) break;
    }
    f
      ? f.parentNode.insertBefore(e, f.nextSibling)
      : ((t = r.nodeType === 9 ? r.head : r), t.insertBefore(e, t.firstChild));
  }
  function Gf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title);
  }
  function Kf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity);
  }
  var Ju = null;
  function Hg(e, t, r) {
    if (Ju === null) {
      var l = new Map(),
        o = (Ju = new Map());
      o.set(r, l);
    } else (o = Ju), (l = o.get(r)), l || ((l = new Map()), o.set(r, l));
    if (l.has(e)) return l;
    for (
      l.set(e, null), r = r.getElementsByTagName(e), o = 0;
      o < r.length;
      o++
    ) {
      var f = r[o];
      if (
        !(
          f[ge] ||
          f[J] ||
          (e === "link" && f.getAttribute("rel") === "stylesheet")
        ) &&
        f.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var y = f.getAttribute(t) || "";
        y = e + y;
        var b = l.get(y);
        b ? b.push(f) : l.set(y, [f]);
      }
    }
    return l;
  }
  function qg(e, t, r) {
    (e = e.ownerDocument || e),
      e.head.insertBefore(
        r,
        t === "title" ? e.querySelector("head > title") : null
      );
  }
  function P1(e, t, r) {
    if (r === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        switch (t.rel) {
          case "stylesheet":
            return (
              (e = t.disabled), typeof t.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Bg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  var ns = null;
  function G1() { }
  function K1(e, t, r) {
    if (ns === null) throw Error(s(475));
    var l = ns;
    if (
      t.type === "stylesheet" &&
      (typeof r.media != "string" || matchMedia(r.media).matches !== !1) &&
      (t.state.loading & 4) === 0
    ) {
      if (t.instance === null) {
        var o = Qi(r.href),
          f = e.querySelector(es(o));
        if (f) {
          (e = f._p),
            e !== null &&
            typeof e == "object" &&
            typeof e.then == "function" &&
            (l.count++, (l = Wu.bind(l)), e.then(l, l)),
            (t.state.loading |= 4),
            (t.instance = f),
            _e(f);
          return;
        }
        (f = e.ownerDocument || e),
          (r = Dg(r)),
          (o = Tn.get(o)) && Gf(r, o),
          (f = f.createElement("link")),
          _e(f);
        var y = f;
        (y._p = new Promise(function (b, R) {
          (y.onload = b), (y.onerror = R);
        })),
          Ut(f, "link", r),
          (t.instance = f);
      }
      l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(t, e),
        (e = t.state.preload) &&
        (t.state.loading & 3) === 0 &&
        (l.count++,
          (t = Wu.bind(l)),
          e.addEventListener("load", t),
          e.addEventListener("error", t));
    }
  }
  function $1() {
    if (ns === null) throw Error(s(475));
    var e = ns;
    return (
      e.stylesheets && e.count === 0 && $f(e, e.stylesheets),
      0 < e.count
        ? function (t) {
          var r = setTimeout(function () {
            if ((e.stylesheets && $f(e, e.stylesheets), e.unsuspend)) {
              var l = e.unsuspend;
              (e.unsuspend = null), l();
            }
          }, 6e4);
          return (
            (e.unsuspend = t),
            function () {
              (e.unsuspend = null), clearTimeout(r);
            }
          );
        }
        : null
    );
  }
  function Wu() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) $f(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        (this.unsuspend = null), e();
      }
    }
  }
  var Iu = null;
  function $f(e, t) {
    (e.stylesheets = null),
      e.unsuspend !== null &&
      (e.count++,
        (Iu = new Map()),
        t.forEach(X1, e),
        (Iu = null),
        Wu.call(e));
  }
  function X1(e, t) {
    if (!(t.state.loading & 4)) {
      var r = Iu.get(e);
      if (r) var l = r.get(null);
      else {
        (r = new Map()), Iu.set(e, r);
        for (
          var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ),
          f = 0;
          f < o.length;
          f++
        ) {
          var y = o[f];
          (y.nodeName === "LINK" || y.getAttribute("media") !== "not all") &&
            (r.set(y.dataset.precedence, y), (l = y));
        }
        l && r.set(null, l);
      }
      (o = t.instance),
        (y = o.getAttribute("data-precedence")),
        (f = r.get(y) || l),
        f === l && r.set(null, o),
        r.set(y, o),
        this.count++,
        (l = Wu.bind(this)),
        o.addEventListener("load", l),
        o.addEventListener("error", l),
        f
          ? f.parentNode.insertBefore(o, f.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(o, e.firstChild)),
        (t.state.loading |= 4);
    }
  }
  var as = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: re,
    _currentValue2: re,
    _threadCount: 0,
  };
  function k1(e, t, r, l, o, f, y, b) {
    (this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
        null),
      (this.callbackPriority = 0),
      (this.expirationTimes = oi(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
        0),
      (this.entanglements = oi(0)),
      (this.hiddenUpdates = oi(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = o),
      (this.onCaughtError = f),
      (this.onRecoverableError = y),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = b),
      (this.incompleteTransitions = new Map());
  }
  function Fg(e, t, r, l, o, f, y, b, R, H, K, Z) {
    return (
      (e = new k1(e, t, r, y, b, R, H, Z)),
      (t = 1),
      f === !0 && (t |= 24),
      (f = sn(3, null, null, t)),
      (e.current = f),
      (f.stateNode = e),
      (t = Ac()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (f.memoizedState = { element: l, isDehydrated: r, cache: t }),
      Mc(f),
      e
    );
  }
  function Vg(e) {
    return e ? ((e = Si), e) : Si;
  }
  function Qg(e, t, r, l, o, f) {
    (o = Vg(o)),
      l.context === null ? (l.context = o) : (l.pendingContext = o),
      (l = Ba(t)),
      (l.payload = { element: r }),
      (f = f === void 0 ? null : f),
      f !== null && (l.callback = f),
      (r = Fa(e, l, t)),
      r !== null && (dn(r, e, t), Ll(r, e, t));
  }
  function Yg(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var r = e.retryLane;
      e.retryLane = r !== 0 && r < t ? r : t;
    }
  }
  function Xf(e, t) {
    Yg(e, t), (e = e.alternate) && Yg(e, t);
  }
  function Pg(e) {
    if (e.tag === 13) {
      var t = bi(e, 67108864);
      t !== null && dn(t, e, 67108864), Xf(e, 67108864);
    }
  }
  var eo = !0;
  function Z1(e, t, r, l) {
    var o = q.T;
    q.T = null;
    var f = W.p;
    try {
      (W.p = 2), kf(e, t, r, l);
    } finally {
      (W.p = f), (q.T = o);
    }
  }
  function J1(e, t, r, l) {
    var o = q.T;
    q.T = null;
    var f = W.p;
    try {
      (W.p = 8), kf(e, t, r, l);
    } finally {
      (W.p = f), (q.T = o);
    }
  }
  function kf(e, t, r, l) {
    if (eo) {
      var o = Zf(l);
      if (o === null) zf(e, t, l, to, r), Kg(e, l);
      else if (I1(o, e, t, r, l)) l.stopPropagation();
      else if ((Kg(e, l), t & 4 && -1 < W1.indexOf(e))) {
        for (; o !== null;) {
          var f = Ge(o);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (((f = f.stateNode), f.current.memoizedState.isDehydrated)) {
                  var y = sa(f.pendingLanes);
                  if (y !== 0) {
                    var b = f;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; y;) {
                      var R = 1 << (31 - Mt(y));
                      (b.entanglements[1] |= R), (y &= ~R);
                    }
                    Jn(f), (Ze & 6) === 0 && ((qu = an() + 500), Zl(0));
                  }
                }
                break;
              case 13:
                (b = bi(f, 2)), b !== null && dn(b, f, 2), Fu(), Xf(f, 2);
            }
          if (((f = Zf(l)), f === null && zf(e, t, l, to, r), f === o)) break;
          o = f;
        }
        o !== null && l.stopPropagation();
      } else zf(e, t, l, null, r);
    }
  }
  function Zf(e) {
    return (e = ec(e)), Jf(e);
  }
  var to = null;
  function Jf(e) {
    if (((to = null), (e = xe(e)), e !== null)) {
      var t = c(e);
      if (t === null) e = null;
      else {
        var r = t.tag;
        if (r === 13) {
          if (((e = d(t)), e !== null)) return e;
          e = null;
        } else if (r === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return (to = e), null;
  }
  function Gg(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Xo()) {
          case Ps:
            return 2;
          case Gs:
            return 8;
          case si:
          case la:
            return 32;
          case La:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Wf = !1,
    Ia = null,
    er = null,
    tr = null,
    rs = new Map(),
    is = new Map(),
    nr = [],
    W1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function Kg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ia = null;
        break;
      case "dragenter":
      case "dragleave":
        er = null;
        break;
      case "mouseover":
      case "mouseout":
        tr = null;
        break;
      case "pointerover":
      case "pointerout":
        rs.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        is.delete(t.pointerId);
    }
  }
  function ls(e, t, r, l, o, f) {
    return e === null || e.nativeEvent !== f
      ? ((e = {
        blockedOn: t,
        domEventName: r,
        eventSystemFlags: l,
        nativeEvent: f,
        targetContainers: [o],
      }),
        t !== null && ((t = Ge(t)), t !== null && Pg(t)),
        e)
      : ((e.eventSystemFlags |= l),
        (t = e.targetContainers),
        o !== null && t.indexOf(o) === -1 && t.push(o),
        e);
  }
  function I1(e, t, r, l, o) {
    switch (t) {
      case "focusin":
        return (Ia = ls(Ia, e, t, r, l, o)), !0;
      case "dragenter":
        return (er = ls(er, e, t, r, l, o)), !0;
      case "mouseover":
        return (tr = ls(tr, e, t, r, l, o)), !0;
      case "pointerover":
        var f = o.pointerId;
        return rs.set(f, ls(rs.get(f) || null, e, t, r, l, o)), !0;
      case "gotpointercapture":
        return (
          (f = o.pointerId), is.set(f, ls(is.get(f) || null, e, t, r, l, o)), !0
        );
    }
    return !1;
  }
  function $g(e) {
    var t = xe(e.target);
    if (t !== null) {
      var r = c(t);
      if (r !== null) {
        if (((t = r.tag), t === 13)) {
          if (((t = d(r)), t !== null)) {
            (e.blockedOn = t),
              D(e.priority, function () {
                if (r.tag === 13) {
                  var l = fn();
                  l = ml(l);
                  var o = bi(r, l);
                  o !== null && dn(o, r, l), Xf(r, l);
                }
              });
            return;
          }
        } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function no(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var r = Zf(e.nativeEvent);
      if (r === null) {
        r = e.nativeEvent;
        var l = new r.constructor(r.type, r);
        (Io = l), r.target.dispatchEvent(l), (Io = null);
      } else return (t = Ge(r)), t !== null && Pg(t), (e.blockedOn = r), !1;
      t.shift();
    }
    return !0;
  }
  function Xg(e, t, r) {
    no(e) && r.delete(t);
  }
  function eS() {
    (Wf = !1),
      Ia !== null && no(Ia) && (Ia = null),
      er !== null && no(er) && (er = null),
      tr !== null && no(tr) && (tr = null),
      rs.forEach(Xg),
      is.forEach(Xg);
  }
  function ao(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
        Wf ||
        ((Wf = !0),
          a.unstable_scheduleCallback(a.unstable_NormalPriority, eS)));
  }
  var ro = null;
  function kg(e) {
    ro !== e &&
      ((ro = e),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, function () {
          ro === e && (ro = null);
          for (var t = 0; t < e.length; t += 3) {
            var r = e[t],
              l = e[t + 1],
              o = e[t + 2];
            if (typeof l != "function") {
              if (Jf(l || r) === null) continue;
              break;
            }
            var f = Ge(r);
            f !== null &&
              (e.splice(t, 3),
                (t -= 3),
                Zc(f, { pending: !0, data: o, method: r.method, action: l }, l, o));
          }
        }));
  }
  function ss(e) {
    function t(R) {
      return ao(R, e);
    }
    Ia !== null && ao(Ia, e),
      er !== null && ao(er, e),
      tr !== null && ao(tr, e),
      rs.forEach(t),
      is.forEach(t);
    for (var r = 0; r < nr.length; r++) {
      var l = nr[r];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < nr.length && ((r = nr[0]), r.blockedOn === null);)
      $g(r), r.blockedOn === null && nr.shift();
    if (((r = (e.ownerDocument || e).$$reactFormReplay), r != null))
      for (l = 0; l < r.length; l += 3) {
        var o = r[l],
          f = r[l + 1],
          y = o[ee] || null;
        if (typeof f == "function") y || kg(r);
        else if (y) {
          var b = null;
          if (f && f.hasAttribute("formAction")) {
            if (((o = f), (y = f[ee] || null))) b = y.formAction;
            else if (Jf(o) !== null) continue;
          } else b = y.action;
          typeof b == "function" ? (r[l + 1] = b) : (r.splice(l, 3), (l -= 3)),
            kg(r);
        }
      }
  }
  function If(e) {
    this._internalRoot = e;
  }
  (io.prototype.render = If.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(s(409));
      var r = t.current,
        l = fn();
      Qg(r, l, e, t, null, null);
    }),
    (io.prototype.unmount = If.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          Qg(e.current, 2, null, e, null, null), Fu(), (t[oe] = null);
        }
      });
  function io(e) {
    this._internalRoot = e;
  }
  io.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = w();
      e = { blockedOn: null, target: e, priority: t };
      for (var r = 0; r < nr.length && t !== 0 && t < nr[r].priority; r++);
      nr.splice(r, 0, e), r === 0 && $g(e);
    }
  };
  var Zg = n.version;
  if (Zg !== "19.1.1") throw Error(s(527, Zg, "19.1.1"));
  W.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(s(188))
        : ((e = Object.keys(e).join(",")), Error(s(268, e)));
    return (
      (e = p(t)),
      (e = e !== null ? m(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var tS = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: q,
    reconcilerVersion: "19.1.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var lo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!lo.isDisabled && lo.supportsFiber)
      try {
        (Gt = lo.inject(tS)), (ct = lo);
      } catch { }
  }
  return (
    (os.createRoot = function (e, t) {
      if (!u(e)) throw Error(s(299));
      var r = !1,
        l = "",
        o = dp,
        f = hp,
        y = mp,
        b = null;
      return (
        t != null &&
        (t.unstable_strictMode === !0 && (r = !0),
          t.identifierPrefix !== void 0 && (l = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (f = t.onCaughtError),
          t.onRecoverableError !== void 0 && (y = t.onRecoverableError),
          t.unstable_transitionCallbacks !== void 0 &&
          (b = t.unstable_transitionCallbacks)),
        (t = Fg(e, 1, !1, null, null, r, l, o, f, y, b, null)),
        (e[oe] = t.current),
        Df(e),
        new If(t)
      );
    }),
    (os.hydrateRoot = function (e, t, r) {
      if (!u(e)) throw Error(s(299));
      var l = !1,
        o = "",
        f = dp,
        y = hp,
        b = mp,
        R = null,
        H = null;
      return (
        r != null &&
        (r.unstable_strictMode === !0 && (l = !0),
          r.identifierPrefix !== void 0 && (o = r.identifierPrefix),
          r.onUncaughtError !== void 0 && (f = r.onUncaughtError),
          r.onCaughtError !== void 0 && (y = r.onCaughtError),
          r.onRecoverableError !== void 0 && (b = r.onRecoverableError),
          r.unstable_transitionCallbacks !== void 0 &&
          (R = r.unstable_transitionCallbacks),
          r.formState !== void 0 && (H = r.formState)),
        (t = Fg(e, 1, !0, t, r ?? null, l, o, f, y, b, R, H)),
        (t.context = Vg(null)),
        (r = t.current),
        (l = fn()),
        (l = ml(l)),
        (o = Ba(l)),
        (o.callback = null),
        Fa(r, o, l),
        (r = l),
        (t.current.lanes = r),
        Tr(t, r),
        Jn(t),
        (e[oe] = t.current),
        Df(e),
        new io(t)
      );
    }),
    (os.version = "19.1.1"),
    os
  );
}
var sy;
function cS() {
  if (sy) return nd.exports;
  sy = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (n) {
        console.error(n);
      }
  }
  return a(), (nd.exports = oS()), nd.exports;
}
var fS = cS();
const dS = "modulepreload",
  hS = function (a) {
    return "/" + a;
  },
  uy = {},
  Fn = function (n, i, s) {
    let u = Promise.resolve();
    if (i && i.length > 0) {
      let d = function (m) {
        return Promise.all(
          m.map((g) =>
            Promise.resolve(g).then(
              (v) => ({ status: "fulfilled", value: v }),
              (v) => ({ status: "rejected", reason: v })
            )
          )
        );
      };
      document.getElementsByTagName("link");
      const h = document.querySelector("meta[property=csp-nonce]"),
        p =
          (h == null ? void 0 : h.nonce) ||
          (h == null ? void 0 : h.getAttribute("nonce"));
      u = d(
        i.map((m) => {
          if (((m = hS(m)), m in uy)) return;
          uy[m] = !0;
          const g = m.endsWith(".css"),
            v = g ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${m}"]${v}`)) return;
          const S = document.createElement("link");
          if (
            ((S.rel = g ? "stylesheet" : dS),
              g || (S.as = "script"),
              (S.crossOrigin = ""),
              (S.href = m),
              p && S.setAttribute("nonce", p),
              document.head.appendChild(S),
              g)
          )
            return new Promise((E, T) => {
              S.addEventListener("load", E),
                S.addEventListener("error", () =>
                  T(new Error(`Unable to preload CSS for ${m}`))
                );
            });
        })
      );
    }
    function c(d) {
      const h = new Event("vite:preloadError", { cancelable: !0 });
      if (((h.payload = d), window.dispatchEvent(h), !h.defaultPrevented))
        throw d;
    }
    return u.then((d) => {
      for (const h of d || []) h.status === "rejected" && c(h.reason);
      return n().catch(c);
    });
  };
var N = Uo();
const An = Ls(N);
/**
 * react-router v7.8.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var zv = (a) => {
  throw TypeError(a);
},
  mS = (a, n, i) => n.has(a) || zv("Cannot " + i),
  sd = (a, n, i) => (
    mS(a, n, "read from private field"), i ? i.call(a) : n.get(a)
  ),
  pS = (a, n, i) =>
    n.has(a)
      ? zv("Cannot add the same private member more than once")
      : n instanceof WeakSet
        ? n.add(a)
        : n.set(a, i),
  oy = "popstate";
function gS(a = {}) {
  function n(s, u) {
    let { pathname: c, search: d, hash: h } = s.location;
    return Ss(
      "",
      { pathname: c, search: d, hash: h },
      (u.state && u.state.usr) || null,
      (u.state && u.state.key) || "default"
    );
  }
  function i(s, u) {
    return typeof u == "string" ? u : yr(u);
  }
  return vS(n, i, null, a);
}
function Ne(a, n) {
  if (a === !1 || a === null || typeof a > "u") throw new Error(n);
}
function St(a, n) {
  if (!a) {
    typeof console < "u" && console.warn(n);
    try {
      throw new Error(n);
    } catch { }
  }
}
function yS() {
  return Math.random().toString(36).substring(2, 10);
}
function cy(a, n) {
  return { usr: a.state, key: a.key, idx: n };
}
function Ss(a, n, i = null, s) {
  return {
    pathname: typeof a == "string" ? a : a.pathname,
    search: "",
    hash: "",
    ...(typeof n == "string" ? vr(n) : n),
    state: i,
    key: (n && n.key) || s || yS(),
  };
}
function yr({ pathname: a = "/", search: n = "", hash: i = "" }) {
  return (
    n && n !== "?" && (a += n.charAt(0) === "?" ? n : "?" + n),
    i && i !== "#" && (a += i.charAt(0) === "#" ? i : "#" + i),
    a
  );
}
function vr(a) {
  let n = {};
  if (a) {
    let i = a.indexOf("#");
    i >= 0 && ((n.hash = a.substring(i)), (a = a.substring(0, i)));
    let s = a.indexOf("?");
    s >= 0 && ((n.search = a.substring(s)), (a = a.substring(0, s))),
      a && (n.pathname = a);
  }
  return n;
}
function vS(a, n, i, s = {}) {
  let { window: u = document.defaultView, v5Compat: c = !1 } = s,
    d = u.history,
    h = "POP",
    p = null,
    m = g();
  m == null && ((m = 0), d.replaceState({ ...d.state, idx: m }, ""));
  function g() {
    return (d.state || { idx: null }).idx;
  }
  function v() {
    h = "POP";
    let A = g(),
      U = A == null ? null : A - m;
    (m = A), p && p({ action: h, location: j.location, delta: U });
  }
  function S(A, U) {
    h = "PUSH";
    let Q = Ss(j.location, A, U);
    m = g() + 1;
    let G = cy(Q, m),
      $ = j.createHref(Q);
    try {
      d.pushState(G, "", $);
    } catch (X) {
      if (X instanceof DOMException && X.name === "DataCloneError") throw X;
      u.location.assign($);
    }
    c && p && p({ action: h, location: j.location, delta: 1 });
  }
  function E(A, U) {
    h = "REPLACE";
    let Q = Ss(j.location, A, U);
    m = g();
    let G = cy(Q, m),
      $ = j.createHref(Q);
    d.replaceState(G, "", $),
      c && p && p({ action: h, location: j.location, delta: 0 });
  }
  function T(A) {
    return Hv(A);
  }
  let j = {
    get action() {
      return h;
    },
    get location() {
      return a(u, d);
    },
    listen(A) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        u.addEventListener(oy, v),
        (p = A),
        () => {
          u.removeEventListener(oy, v), (p = null);
        }
      );
    },
    createHref(A) {
      return n(u, A);
    },
    createURL: T,
    encodeLocation(A) {
      let U = T(A);
      return { pathname: U.pathname, search: U.search, hash: U.hash };
    },
    push: S,
    replace: E,
    go(A) {
      return d.go(A);
    },
  };
  return j;
}
function Hv(a, n = !1) {
  let i = "http://localhost";
  typeof window < "u" &&
    (i =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Ne(i, "No window.location.(origin|href) available to create URL");
  let s = typeof a == "string" ? a : yr(a);
  return (
    (s = s.replace(/ $/, "%20")),
    !n && s.startsWith("//") && (s = i + s),
    new URL(s, i)
  );
}
var ys,
  fy = class {
    constructor(a) {
      if ((pS(this, ys, new Map()), a)) for (let [n, i] of a) this.set(n, i);
    }
    get(a) {
      if (sd(this, ys).has(a)) return sd(this, ys).get(a);
      if (a.defaultValue !== void 0) return a.defaultValue;
      throw new Error("No value found for context");
    }
    set(a, n) {
      sd(this, ys).set(a, n);
    }
  };
ys = new WeakMap();
var bS = new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function SS(a) {
  return bS.has(a);
}
var ES = new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "unstable_middleware",
  "children",
]);
function xS(a) {
  return ES.has(a);
}
function TS(a) {
  return a.index === !0;
}
function Es(a, n, i = [], s = {}, u = !1) {
  return a.map((c, d) => {
    let h = [...i, String(d)],
      p = typeof c.id == "string" ? c.id : h.join("-");
    if (
      (Ne(
        c.index !== !0 || !c.children,
        "Cannot specify children on an index route"
      ),
        Ne(
          u || !s[p],
          `Found a route id collision on id "${p}".  Route id's must be globally unique within Data Router usages`
        ),
        TS(c))
    ) {
      let m = { ...c, ...n(c), id: p };
      return (s[p] = m), m;
    } else {
      let m = { ...c, ...n(c), id: p, children: void 0 };
      return (
        (s[p] = m), c.children && (m.children = Es(c.children, n, h, s, u)), m
      );
    }
  });
}
function lr(a, n, i = "/") {
  return mo(a, n, i, !1);
}
function mo(a, n, i, s) {
  let u = typeof n == "string" ? vr(n) : n,
    c = _n(u.pathname || "/", i);
  if (c == null) return null;
  let d = qv(a);
  OS(d);
  let h = null;
  for (let p = 0; h == null && p < d.length; ++p) {
    let m = zS(c);
    h = US(d[p], m, s);
  }
  return h;
}
function RS(a, n) {
  let { route: i, pathname: s, params: u } = a;
  return {
    id: i.id,
    pathname: s,
    params: u,
    data: n[i.id],
    loaderData: n[i.id],
    handle: i.handle,
  };
}
function qv(a, n = [], i = [], s = "", u = !1) {
  let c = (d, h, p = u, m) => {
    let g = {
      relativePath: m === void 0 ? d.path || "" : m,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: h,
      route: d,
    };
    if (g.relativePath.startsWith("/")) {
      if (!g.relativePath.startsWith(s) && p) return;
      Ne(
        g.relativePath.startsWith(s),
        `Absolute route path "${g.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
        (g.relativePath = g.relativePath.slice(s.length));
    }
    let v = aa([s, g.relativePath]),
      S = i.concat(g);
    d.children &&
      d.children.length > 0 &&
      (Ne(
        d.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${v}".`
      ),
        qv(d.children, n, S, v, p)),
      !(d.path == null && !d.index) &&
      n.push({ path: v, score: NS(v, d.index), routesMeta: S });
  };
  return (
    a.forEach((d, h) => {
      var p;
      if (d.path === "" || !((p = d.path) != null && p.includes("?"))) c(d, h);
      else for (let m of Bv(d.path)) c(d, h, !0, m);
    }),
    n
  );
}
function Bv(a) {
  let n = a.split("/");
  if (n.length === 0) return [];
  let [i, ...s] = n,
    u = i.endsWith("?"),
    c = i.replace(/\?$/, "");
  if (s.length === 0) return u ? [c, ""] : [c];
  let d = Bv(s.join("/")),
    h = [];
  return (
    h.push(...d.map((p) => (p === "" ? c : [c, p].join("/")))),
    u && h.push(...d),
    h.map((p) => (a.startsWith("/") && p === "" ? "/" : p))
  );
}
function OS(a) {
  a.sort((n, i) =>
    n.score !== i.score
      ? i.score - n.score
      : LS(
        n.routesMeta.map((s) => s.childrenIndex),
        i.routesMeta.map((s) => s.childrenIndex)
      )
  );
}
var wS = /^:[\w-]+$/,
  AS = 3,
  _S = 2,
  CS = 1,
  jS = 10,
  MS = -2,
  dy = (a) => a === "*";
function NS(a, n) {
  let i = a.split("/"),
    s = i.length;
  return (
    i.some(dy) && (s += MS),
    n && (s += _S),
    i
      .filter((u) => !dy(u))
      .reduce((u, c) => u + (wS.test(c) ? AS : c === "" ? CS : jS), s)
  );
}
function LS(a, n) {
  return a.length === n.length && a.slice(0, -1).every((s, u) => s === n[u])
    ? a[a.length - 1] - n[n.length - 1]
    : 0;
}
function US(a, n, i = !1) {
  let { routesMeta: s } = a,
    u = {},
    c = "/",
    d = [];
  for (let h = 0; h < s.length; ++h) {
    let p = s[h],
      m = h === s.length - 1,
      g = c === "/" ? n : n.slice(c.length) || "/",
      v = Eo(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: m },
        g
      ),
      S = p.route;
    if (
      (!v &&
        m &&
        i &&
        !s[s.length - 1].route.index &&
        (v = Eo(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          g
        )),
        !v)
    )
      return null;
    Object.assign(u, v.params),
      d.push({
        params: u,
        pathname: aa([c, v.pathname]),
        pathnameBase: FS(aa([c, v.pathnameBase])),
        route: S,
      }),
      v.pathnameBase !== "/" && (c = aa([c, v.pathnameBase]));
  }
  return d;
}
function Eo(a, n) {
  typeof a == "string" && (a = { path: a, caseSensitive: !1, end: !0 });
  let [i, s] = DS(a.path, a.caseSensitive, a.end),
    u = n.match(i);
  if (!u) return null;
  let c = u[0],
    d = c.replace(/(.)\/+$/, "$1"),
    h = u.slice(1);
  return {
    params: s.reduce((m, { paramName: g, isOptional: v }, S) => {
      if (g === "*") {
        let T = h[S] || "";
        d = c.slice(0, c.length - T.length).replace(/(.)\/+$/, "$1");
      }
      const E = h[S];
      return (
        v && !E ? (m[g] = void 0) : (m[g] = (E || "").replace(/%2F/g, "/")), m
      );
    }, {}),
    pathname: c,
    pathnameBase: d,
    pattern: a,
  };
}
function DS(a, n = !1, i = !0) {
  St(
    a === "*" || !a.endsWith("*") || a.endsWith("/*"),
    `Route path "${a}" will be treated as if it were "${a.replace(
      /\*$/,
      "/*"
    )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(
      /\*$/,
      "/*"
    )}".`
  );
  let s = [],
    u =
      "^" +
      a
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (d, h, p) => (
            s.push({ paramName: h, isOptional: p != null }),
            p ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    a.endsWith("*")
      ? (s.push({ paramName: "*" }),
        (u += a === "*" || a === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : i
        ? (u += "\\/*$")
        : a !== "" && a !== "/" && (u += "(?:(?=\\/|$))"),
    [new RegExp(u, n ? void 0 : "i"), s]
  );
}
function zS(a) {
  try {
    return a
      .split("/")
      .map((n) => decodeURIComponent(n).replace(/\//g, "%2F"))
      .join("/");
  } catch (n) {
    return (
      St(
        !1,
        `The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${n}).`
      ),
      a
    );
  }
}
function _n(a, n) {
  if (n === "/") return a;
  if (!a.toLowerCase().startsWith(n.toLowerCase())) return null;
  let i = n.endsWith("/") ? n.length - 1 : n.length,
    s = a.charAt(i);
  return s && s !== "/" ? null : a.slice(i) || "/";
}
function HS({ basename: a, pathname: n }) {
  return n === "/" ? a : aa([a, n]);
}
function qS(a, n = "/") {
  let {
    pathname: i,
    search: s = "",
    hash: u = "",
  } = typeof a == "string" ? vr(a) : a;
  return {
    pathname: i ? (i.startsWith("/") ? i : BS(i, n)) : n,
    search: VS(s),
    hash: QS(u),
  };
}
function BS(a, n) {
  let i = n.replace(/\/+$/, "").split("/");
  return (
    a.split("/").forEach((u) => {
      u === ".." ? i.length > 1 && i.pop() : u !== "." && i.push(u);
    }),
    i.length > 1 ? i.join("/") : "/"
  );
}
function ud(a, n, i, s) {
  return `Cannot include a '${a}' character in a manually specified \`to.${n}\` field [${JSON.stringify(
    s
  )}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Fv(a) {
  return a.filter(
    (n, i) => i === 0 || (n.route.path && n.route.path.length > 0)
  );
}
function Do(a) {
  let n = Fv(a);
  return n.map((i, s) => (s === n.length - 1 ? i.pathname : i.pathnameBase));
}
function zo(a, n, i, s = !1) {
  let u;
  typeof a == "string"
    ? (u = vr(a))
    : ((u = { ...a }),
      Ne(
        !u.pathname || !u.pathname.includes("?"),
        ud("?", "pathname", "search", u)
      ),
      Ne(
        !u.pathname || !u.pathname.includes("#"),
        ud("#", "pathname", "hash", u)
      ),
      Ne(!u.search || !u.search.includes("#"), ud("#", "search", "hash", u)));
  let c = a === "" || u.pathname === "",
    d = c ? "/" : u.pathname,
    h;
  if (d == null) h = i;
  else {
    let v = n.length - 1;
    if (!s && d.startsWith("..")) {
      let S = d.split("/");
      for (; S[0] === "..";) S.shift(), (v -= 1);
      u.pathname = S.join("/");
    }
    h = v >= 0 ? n[v] : "/";
  }
  let p = qS(u, h),
    m = d && d !== "/" && d.endsWith("/"),
    g = (c || d === ".") && i.endsWith("/");
  return !p.pathname.endsWith("/") && (m || g) && (p.pathname += "/"), p;
}
var aa = (a) => a.join("/").replace(/\/\/+/g, "/"),
  FS = (a) => a.replace(/\/+$/, "").replace(/^\/*/, "/"),
  VS = (a) => (!a || a === "?" ? "" : a.startsWith("?") ? a : "?" + a),
  QS = (a) => (!a || a === "#" ? "" : a.startsWith("#") ? a : "#" + a),
  xo = class {
    constructor(a, n, i, s = !1) {
      (this.status = a),
        (this.statusText = n || ""),
        (this.internal = s),
        i instanceof Error
          ? ((this.data = i.toString()), (this.error = i))
          : (this.data = i);
    }
  };
function xs(a) {
  return (
    a != null &&
    typeof a.status == "number" &&
    typeof a.statusText == "string" &&
    typeof a.internal == "boolean" &&
    "data" in a
  );
}
var Vv = ["POST", "PUT", "PATCH", "DELETE"],
  YS = new Set(Vv),
  PS = ["GET", ...Vv],
  GS = new Set(PS),
  KS = new Set([301, 302, 303, 307, 308]),
  $S = new Set([307, 308]),
  od = {
    state: "idle",
    location: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  XS = {
    state: "idle",
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  cs = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 },
  kS = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  rh = (a) => kS.test(a),
  ZS = (a) => ({ hasErrorBoundary: !!a.hasErrorBoundary }),
  Qv = "remix-router-transitions",
  Yv = Symbol("ResetLoaderData");
function JS(a) {
  const n = a.window ? a.window : typeof window < "u" ? window : void 0,
    i =
      typeof n < "u" &&
      typeof n.document < "u" &&
      typeof n.document.createElement < "u";
  Ne(
    a.routes.length > 0,
    "You must provide a non-empty routes array to createRouter"
  );
  let s = a.hydrationRouteProperties || [],
    u = a.mapRouteProperties || ZS,
    c = {},
    d = Es(a.routes, u, void 0, c),
    h,
    p = a.basename || "/";
  p.startsWith("/") || (p = `/${p}`);
  let m = a.dataStrategy || nE,
    g = { ...a.future },
    v = null,
    S = new Set(),
    E = null,
    T = null,
    j = null,
    A = a.hydrationData != null,
    U = lr(d, a.history.location, p),
    Q = !1,
    G = null,
    $;
  if (U == null && !a.patchRoutesOnNavigation) {
    let w = On(404, { pathname: a.history.location.pathname }),
      { matches: D, route: V } = uo(d);
    ($ = !0), (U = D), (G = { [V.id]: w });
  } else if (
    (U &&
      !a.hydrationData &&
      Rr(U, d, a.history.location.pathname).active &&
      (U = null),
      U)
  )
    if (U.some((w) => w.route.lazy)) $ = !1;
    else if (!U.some((w) => w.route.loader)) $ = !0;
    else {
      let w = a.hydrationData ? a.hydrationData.loaderData : null,
        D = a.hydrationData ? a.hydrationData.errors : null;
      if (D) {
        let V = U.findIndex((J) => D[J.route.id] !== void 0);
        $ = U.slice(0, V + 1).every((J) => !Rd(J.route, w, D));
      } else $ = U.every((V) => !Rd(V.route, w, D));
    }
  else {
    ($ = !1), (U = []);
    let w = Rr(null, d, a.history.location.pathname);
    w.active && w.matches && ((Q = !0), (U = w.matches));
  }
  let X,
    L = {
      historyAction: a.history.action,
      location: a.history.location,
      matches: U,
      initialized: $,
      navigation: od,
      restoreScrollPosition: a.hydrationData != null ? !1 : null,
      preventScrollReset: !1,
      revalidation: "idle",
      loaderData: (a.hydrationData && a.hydrationData.loaderData) || {},
      actionData: (a.hydrationData && a.hydrationData.actionData) || null,
      errors: (a.hydrationData && a.hydrationData.errors) || G,
      fetchers: new Map(),
      blockers: new Map(),
    },
    ae = "POP",
    le = !1,
    te,
    ie = !1,
    Ye = new Map(),
    Pe = null,
    Ke = !1,
    Oe = !1,
    Le = new Set(),
    q = new Map(),
    W = 0,
    re = -1,
    Te = new Map(),
    O = new Set(),
    P = new Map(),
    ne = new Map(),
    I = new Set(),
    ce = new Map(),
    Ue,
    ye = null;
  function Ft() {
    if (
      ((v = a.history.listen(({ action: w, location: D, delta: V }) => {
        if (Ue) {
          Ue(), (Ue = void 0);
          return;
        }
        St(
          ce.size === 0 || V != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL."
        );
        let J = Xs({
          currentLocation: L.location,
          nextLocation: D,
          historyAction: w,
        });
        if (J && V != null) {
          let ee = new Promise((oe) => {
            Ue = oe;
          });
          a.history.go(V * -1),
            Gn(J, {
              state: "blocked",
              location: D,
              proceed() {
                Gn(J, {
                  state: "proceeding",
                  proceed: void 0,
                  reset: void 0,
                  location: D,
                }),
                  ee.then(() => a.history.go(V));
              },
              reset() {
                let oe = new Map(L.blockers);
                oe.set(J, cs), Et({ blockers: oe });
              },
            });
          return;
        }
        return Nn(w, D);
      })),
        i)
    ) {
      yE(n, Ye);
      let w = () => vE(n, Ye);
      n.addEventListener("pagehide", w),
        (Pe = () => n.removeEventListener("pagehide", w));
    }
    return L.initialized || Nn("POP", L.location, { initialHydration: !0 }), X;
  }
  function at() {
    v && v(),
      Pe && Pe(),
      S.clear(),
      te && te.abort(),
      L.fetchers.forEach((w, D) => Mt(D)),
      L.blockers.forEach((w, D) => xr(D));
  }
  function Yn(w) {
    return S.add(w), () => S.delete(w);
  }
  function Et(w, D = {}) {
    w.matches &&
      (w.matches = w.matches.map((ee) => {
        let oe = c[ee.route.id],
          he = ee.route;
        return he.element !== oe.element ||
          he.errorElement !== oe.errorElement ||
          he.hydrateFallbackElement !== oe.hydrateFallbackElement
          ? { ...ee, route: oe }
          : ee;
      })),
      (L = { ...L, ...w });
    let V = [],
      J = [];
    L.fetchers.forEach((ee, oe) => {
      ee.state === "idle" && (I.has(oe) ? V.push(oe) : J.push(oe));
    }),
      I.forEach((ee) => {
        !L.fetchers.has(ee) && !q.has(ee) && V.push(ee);
      }),
      [...S].forEach((ee) =>
        ee(L, {
          deletedFetchers: V,
          viewTransitionOpts: D.viewTransitionOpts,
          flushSync: D.flushSync === !0,
        })
      ),
      V.forEach((ee) => Mt(ee)),
      J.forEach((ee) => L.fetchers.delete(ee));
  }
  function Mn(w, D, { flushSync: V } = {}) {
    var ge, de;
    let J =
      L.actionData != null &&
      L.navigation.formMethod != null &&
      en(L.navigation.formMethod) &&
      L.navigation.state === "loading" &&
      ((ge = w.state) == null ? void 0 : ge._isRedirect) !== !0,
      ee;
    D.actionData
      ? Object.keys(D.actionData).length > 0
        ? (ee = D.actionData)
        : (ee = null)
      : J
        ? (ee = L.actionData)
        : (ee = null);
    let oe = D.loaderData
      ? xy(L.loaderData, D.loaderData, D.matches || [], D.errors)
      : L.loaderData,
      he = L.blockers;
    he.size > 0 && ((he = new Map(he)), he.forEach((xe, Ge) => he.set(Ge, cs)));
    let fe = Ke ? !1 : Zs(w, D.matches || L.matches),
      pe =
        le === !0 ||
        (L.navigation.formMethod != null &&
          en(L.navigation.formMethod) &&
          ((de = w.state) == null ? void 0 : de._isRedirect) !== !0);
    h && ((d = h), (h = void 0)),
      Ke ||
      ae === "POP" ||
      (ae === "PUSH"
        ? a.history.push(w, w.state)
        : ae === "REPLACE" && a.history.replace(w, w.state));
    let ve;
    if (ae === "POP") {
      let xe = Ye.get(L.location.pathname);
      xe && xe.has(w.pathname)
        ? (ve = { currentLocation: L.location, nextLocation: w })
        : Ye.has(w.pathname) &&
        (ve = { currentLocation: w, nextLocation: L.location });
    } else if (ie) {
      let xe = Ye.get(L.location.pathname);
      xe
        ? xe.add(w.pathname)
        : ((xe = new Set([w.pathname])), Ye.set(L.location.pathname, xe)),
        (ve = { currentLocation: L.location, nextLocation: w });
    }
    Et(
      {
        ...D,
        actionData: ee,
        loaderData: oe,
        historyAction: ae,
        location: w,
        initialized: !0,
        navigation: od,
        revalidation: "idle",
        restoreScrollPosition: fe,
        preventScrollReset: pe,
        blockers: he,
      },
      { viewTransitionOpts: ve, flushSync: V === !0 }
    ),
      (ae = "POP"),
      (le = !1),
      (ie = !1),
      (Ke = !1),
      (Oe = !1),
      ye == null || ye.resolve(),
      (ye = null);
  }
  async function li(w, D) {
    if (typeof w == "number") {
      a.history.go(w);
      return;
    }
    let V = Td(
      L.location,
      L.matches,
      p,
      w,
      D == null ? void 0 : D.fromRouteId,
      D == null ? void 0 : D.relative
    ),
      { path: J, submission: ee, error: oe } = hy(!1, V, D),
      he = L.location,
      fe = Ss(L.location, J, D && D.state);
    fe = { ...fe, ...a.history.encodeLocation(fe) };
    let pe = D && D.replace != null ? D.replace : void 0,
      ve = "PUSH";
    pe === !0
      ? (ve = "REPLACE")
      : pe === !1 ||
      (ee != null &&
        en(ee.formMethod) &&
        ee.formAction === L.location.pathname + L.location.search &&
        (ve = "REPLACE"));
    let ge =
      D && "preventScrollReset" in D ? D.preventScrollReset === !0 : void 0,
      de = (D && D.flushSync) === !0,
      xe = Xs({ currentLocation: he, nextLocation: fe, historyAction: ve });
    if (xe) {
      Gn(xe, {
        state: "blocked",
        location: fe,
        proceed() {
          Gn(xe, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: fe,
          }),
            li(w, D);
        },
        reset() {
          let Ge = new Map(L.blockers);
          Ge.set(xe, cs), Et({ blockers: Ge });
        },
      });
      return;
    }
    await Nn(ve, fe, {
      submission: ee,
      pendingError: oe,
      preventScrollReset: ge,
      replace: D && D.replace,
      enableViewTransition: D && D.viewTransition,
      flushSync: de,
    });
  }
  function dl() {
    ye || (ye = bE()), hl(), Et({ revalidation: "loading" });
    let w = ye.promise;
    return L.navigation.state === "submitting"
      ? w
      : L.navigation.state === "idle"
        ? (Nn(L.historyAction, L.location, {
          startUninterruptedRevalidation: !0,
        }),
          w)
        : (Nn(ae || L.historyAction, L.navigation.location, {
          overrideNavigation: L.navigation,
          enableViewTransition: ie === !0,
        }),
          w);
  }
  async function Nn(w, D, V) {
    te && te.abort(),
      (te = null),
      (ae = w),
      (Ke = (V && V.startUninterruptedRevalidation) === !0),
      Tr(L.location, L.matches),
      (le = (V && V.preventScrollReset) === !0),
      (ie = (V && V.enableViewTransition) === !0);
    let J = h || d,
      ee = V && V.overrideNavigation,
      oe =
        V != null &&
          V.initialHydration &&
          L.matches &&
          L.matches.length > 0 &&
          !Q
          ? L.matches
          : lr(J, D, p),
      he = (V && V.flushSync) === !0;
    if (
      oe &&
      L.initialized &&
      !Oe &&
      cE(L.location, D) &&
      !(V && V.submission && en(V.submission.formMethod))
    ) {
      Mn(D, { matches: oe }, { flushSync: he });
      return;
    }
    let fe = Rr(oe, J, D.pathname);
    if ((fe.active && fe.matches && (oe = fe.matches), !oe)) {
      let { error: ht, notFoundMatches: _e, route: We } = ui(D.pathname);
      Mn(
        D,
        { matches: _e, loaderData: {}, errors: { [We.id]: ht } },
        { flushSync: he }
      );
      return;
    }
    te = new AbortController();
    let pe = Ki(a.history, D, te.signal, V && V.submission),
      ve = a.unstable_getContext ? await a.unstable_getContext() : new fy(),
      ge;
    if (V && V.pendingError)
      ge = [sr(oe).route.id, { type: "error", error: V.pendingError }];
    else if (V && V.submission && en(V.submission.formMethod)) {
      let ht = await Ko(
        pe,
        D,
        V.submission,
        oe,
        ve,
        fe.active,
        V && V.initialHydration === !0,
        { replace: V.replace, flushSync: he }
      );
      if (ht.shortCircuited) return;
      if (ht.pendingActionResult) {
        let [_e, We] = ht.pendingActionResult;
        if (hn(We) && xs(We.error) && We.error.status === 404) {
          (te = null),
            Mn(D, {
              matches: ht.matches,
              loaderData: {},
              errors: { [_e]: We.error },
            });
          return;
        }
      }
      (oe = ht.matches || oe),
        (ge = ht.pendingActionResult),
        (ee = cd(D, V.submission)),
        (he = !1),
        (fe.active = !1),
        (pe = Ki(a.history, pe.url, pe.signal));
    }
    let {
      shortCircuited: de,
      matches: xe,
      loaderData: Ge,
      errors: lt,
    } = await $o(
      pe,
      D,
      oe,
      ve,
      fe.active,
      ee,
      V && V.submission,
      V && V.fetcherSubmission,
      V && V.replace,
      V && V.initialHydration === !0,
      he,
      ge
    );
    de ||
      ((te = null),
        Mn(D, { matches: xe || oe, ...Ty(ge), loaderData: Ge, errors: lt }));
  }
  async function Ko(w, D, V, J, ee, oe, he, fe = {}) {
    hl();
    let pe = pE(D, V);
    if ((Et({ navigation: pe }, { flushSync: fe.flushSync === !0 }), oe)) {
      let de = await Or(J, D.pathname, w.signal);
      if (de.type === "aborted") return { shortCircuited: !0 };
      if (de.type === "error") {
        if (de.partialMatches.length === 0) {
          let { matches: Ge, route: lt } = uo(d);
          return {
            matches: Ge,
            pendingActionResult: [lt.id, { type: "error", error: de.error }],
          };
        }
        let xe = sr(de.partialMatches).route.id;
        return {
          matches: de.partialMatches,
          pendingActionResult: [xe, { type: "error", error: de.error }],
        };
      } else if (de.matches) J = de.matches;
      else {
        let { notFoundMatches: xe, error: Ge, route: lt } = ui(D.pathname);
        return {
          matches: xe,
          pendingActionResult: [lt.id, { type: "error", error: Ge }],
        };
      }
    }
    let ve,
      ge = po(J, D);
    if (!ge.route.action && !ge.route.lazy)
      ve = {
        type: "error",
        error: On(405, {
          method: w.method,
          pathname: D.pathname,
          routeId: ge.route.id,
        }),
      };
    else {
      let de = $i(u, c, w, J, ge, he ? [] : s, ee),
        xe = await La(w, de, ee, null);
      if (((ve = xe[ge.route.id]), !ve)) {
        for (let Ge of J)
          if (xe[Ge.route.id]) {
            ve = xe[Ge.route.id];
            break;
          }
      }
      if (w.signal.aborted) return { shortCircuited: !0 };
    }
    if (Qr(ve)) {
      let de;
      return (
        fe && fe.replace != null
          ? (de = fe.replace)
          : (de =
            by(ve.response.headers.get("Location"), new URL(w.url), p) ===
            L.location.pathname + L.location.search),
        await la(w, ve, !0, { submission: V, replace: de }),
        { shortCircuited: !0 }
      );
    }
    if (hn(ve)) {
      let de = sr(J, ge.route.id);
      return (
        (fe && fe.replace) !== !0 && (ae = "PUSH"),
        { matches: J, pendingActionResult: [de.route.id, ve, ge.route.id] }
      );
    }
    return { matches: J, pendingActionResult: [ge.route.id, ve] };
  }
  async function $o(w, D, V, J, ee, oe, he, fe, pe, ve, ge, de) {
    let xe = oe || cd(D, he),
      Ge = he || fe || Oy(xe),
      lt = !Ke && !ve;
    if (ee) {
      if (lt) {
        let xt = an(de);
        Et(
          { navigation: xe, ...(xt !== void 0 ? { actionData: xt } : {}) },
          { flushSync: ge }
        );
      }
      let Ce = await Or(V, D.pathname, w.signal);
      if (Ce.type === "aborted") return { shortCircuited: !0 };
      if (Ce.type === "error") {
        if (Ce.partialMatches.length === 0) {
          let { matches: fa, route: Kt } = uo(d);
          return { matches: fa, loaderData: {}, errors: { [Kt.id]: Ce.error } };
        }
        let xt = sr(Ce.partialMatches).route.id;
        return {
          matches: Ce.partialMatches,
          loaderData: {},
          errors: { [xt]: Ce.error },
        };
      } else if (Ce.matches) V = Ce.matches;
      else {
        let { error: xt, notFoundMatches: fa, route: Kt } = ui(D.pathname);
        return { matches: fa, loaderData: {}, errors: { [Kt.id]: xt } };
      }
    }
    let ht = h || d,
      { dsMatches: _e, revalidatingFetchers: We } = my(
        w,
        J,
        u,
        c,
        a.history,
        L,
        V,
        Ge,
        D,
        ve ? [] : s,
        ve === !0,
        Oe,
        Le,
        I,
        P,
        O,
        ht,
        p,
        a.patchRoutesOnNavigation != null,
        de
      );
    if (
      ((re = ++W),
        !a.dataStrategy &&
        !_e.some((Ce) => Ce.shouldLoad) &&
        !_e.some((Ce) => Ce.route.unstable_middleware) &&
        We.length === 0)
    ) {
      let Ce = Sr();
      return (
        Mn(
          D,
          {
            matches: V,
            loaderData: {},
            errors: de && hn(de[1]) ? { [de[0]]: de[1].error } : null,
            ...Ty(de),
            ...(Ce ? { fetchers: new Map(L.fetchers) } : {}),
          },
          { flushSync: ge }
        ),
        { shortCircuited: !0 }
      );
    }
    if (lt) {
      let Ce = {};
      if (!ee) {
        Ce.navigation = xe;
        let xt = an(de);
        xt !== void 0 && (Ce.actionData = xt);
      }
      We.length > 0 && (Ce.fetchers = Xo(We)), Et(Ce, { flushSync: ge });
    }
    We.forEach((Ce) => {
      Pn(Ce.key), Ce.controller && q.set(Ce.key, Ce.controller);
    });
    let Kn = () => We.forEach((Ce) => Pn(Ce.key));
    te && te.signal.addEventListener("abort", Kn);
    let { loaderResults: rn, fetcherResults: Vt } = await Ks(_e, We, w, J);
    if (w.signal.aborted) return { shortCircuited: !0 };
    te && te.signal.removeEventListener("abort", Kn),
      We.forEach((Ce) => q.delete(Ce.key));
    let mn = oo(rn);
    if (mn)
      return (
        await la(w, mn.result, !0, { replace: pe }), { shortCircuited: !0 }
      );
    if (((mn = oo(Vt)), mn))
      return (
        O.add(mn.key),
        await la(w, mn.result, !0, { replace: pe }),
        { shortCircuited: !0 }
      );
    let { loaderData: ci, errors: Ua } = Ey(L, V, rn, de, We, Vt);
    ve && L.errors && (Ua = { ...L.errors, ...Ua });
    let ua = Sr(),
      oa = Er(re),
      ca = ua || oa || We.length > 0;
    return {
      matches: V,
      loaderData: ci,
      errors: Ua,
      ...(ca ? { fetchers: new Map(L.fetchers) } : {}),
    };
  }
  function an(w) {
    if (w && !hn(w[1])) return { [w[0]]: w[1].data };
    if (L.actionData)
      return Object.keys(L.actionData).length === 0 ? null : L.actionData;
  }
  function Xo(w) {
    return (
      w.forEach((D) => {
        let V = L.fetchers.get(D.key),
          J = fs(void 0, V ? V.data : void 0);
        L.fetchers.set(D.key, J);
      }),
      new Map(L.fetchers)
    );
  }
  async function Ps(w, D, V, J) {
    Pn(w);
    let ee = (J && J.flushSync) === !0,
      oe = h || d,
      he = Td(L.location, L.matches, p, V, D, J == null ? void 0 : J.relative),
      fe = lr(oe, he, p),
      pe = Rr(fe, oe, he);
    if ((pe.active && pe.matches && (fe = pe.matches), !fe)) {
      ct(w, D, On(404, { pathname: he }), { flushSync: ee });
      return;
    }
    let { path: ve, submission: ge, error: de } = hy(!0, he, J);
    if (de) {
      ct(w, D, de, { flushSync: ee });
      return;
    }
    let xe = a.unstable_getContext ? await a.unstable_getContext() : new fy(),
      Ge = (J && J.preventScrollReset) === !0;
    if (ge && en(ge.formMethod)) {
      await Gs(w, D, ve, fe, xe, pe.active, ee, Ge, ge);
      return;
    }
    P.set(w, { routeId: D, path: ve }),
      await si(w, D, ve, fe, xe, pe.active, ee, Ge, ge);
  }
  async function Gs(w, D, V, J, ee, oe, he, fe, pe) {
    hl(), P.delete(w);
    let ve = L.fetchers.get(w);
    Gt(w, gE(pe, ve), { flushSync: he });
    let ge = new AbortController(),
      de = Ki(a.history, V, ge.signal, pe);
    if (oe) {
      let ft = await Or(J, new URL(de.url).pathname, de.signal, w);
      if (ft.type === "aborted") return;
      if (ft.type === "error") {
        ct(w, D, ft.error, { flushSync: he });
        return;
      } else if (ft.matches) J = ft.matches;
      else {
        ct(w, D, On(404, { pathname: V }), { flushSync: he });
        return;
      }
    }
    let xe = po(J, V);
    if (!xe.route.action && !xe.route.lazy) {
      let ft = On(405, { method: pe.formMethod, pathname: V, routeId: D });
      ct(w, D, ft, { flushSync: he });
      return;
    }
    q.set(w, ge);
    let Ge = W,
      lt = $i(u, c, de, J, xe, s, ee),
      _e = (await La(de, lt, ee, w))[xe.route.id];
    if (de.signal.aborted) {
      q.get(w) === ge && q.delete(w);
      return;
    }
    if (I.has(w)) {
      if (Qr(_e) || hn(_e)) {
        Gt(w, rr(void 0));
        return;
      }
    } else {
      if (Qr(_e))
        if ((q.delete(w), re > Ge)) {
          Gt(w, rr(void 0));
          return;
        } else
          return (
            O.add(w),
            Gt(w, fs(pe)),
            la(de, _e, !1, { fetcherSubmission: pe, preventScrollReset: fe })
          );
      if (hn(_e)) {
        ct(w, D, _e.error);
        return;
      }
    }
    let We = L.navigation.location || L.location,
      Kn = Ki(a.history, We, ge.signal),
      rn = h || d,
      Vt =
        L.navigation.state !== "idle"
          ? lr(rn, L.navigation.location, p)
          : L.matches;
    Ne(Vt, "Didn't find any matches after fetcher action");
    let mn = ++W;
    Te.set(w, mn);
    let ci = fs(pe, _e.data);
    L.fetchers.set(w, ci);
    let { dsMatches: Ua, revalidatingFetchers: ua } = my(
      Kn,
      ee,
      u,
      c,
      a.history,
      L,
      Vt,
      pe,
      We,
      s,
      !1,
      Oe,
      Le,
      I,
      P,
      O,
      rn,
      p,
      a.patchRoutesOnNavigation != null,
      [xe.route.id, _e]
    );
    ua
      .filter((ft) => ft.key !== w)
      .forEach((ft) => {
        let Da = ft.key,
          Js = L.fetchers.get(Da),
          Ws = fs(void 0, Js ? Js.data : void 0);
        L.fetchers.set(Da, Ws),
          Pn(Da),
          ft.controller && q.set(Da, ft.controller);
      }),
      Et({ fetchers: new Map(L.fetchers) });
    let oa = () => ua.forEach((ft) => Pn(ft.key));
    ge.signal.addEventListener("abort", oa);
    let { loaderResults: ca, fetcherResults: Ce } = await Ks(Ua, ua, Kn, ee);
    if (ge.signal.aborted) return;
    if (
      (ge.signal.removeEventListener("abort", oa),
        Te.delete(w),
        q.delete(w),
        ua.forEach((ft) => q.delete(ft.key)),
        L.fetchers.has(w))
    ) {
      let ft = rr(_e.data);
      L.fetchers.set(w, ft);
    }
    let xt = oo(ca);
    if (xt) return la(Kn, xt.result, !1, { preventScrollReset: fe });
    if (((xt = oo(Ce)), xt))
      return O.add(xt.key), la(Kn, xt.result, !1, { preventScrollReset: fe });
    let { loaderData: fa, errors: Kt } = Ey(L, Vt, ca, void 0, ua, Ce);
    Er(mn),
      L.navigation.state === "loading" && mn > re
        ? (Ne(ae, "Expected pending action"),
          te && te.abort(),
          Mn(L.navigation.location, {
            matches: Vt,
            loaderData: fa,
            errors: Kt,
            fetchers: new Map(L.fetchers),
          }))
        : (Et({
          errors: Kt,
          loaderData: xy(L.loaderData, fa, Vt, Kt),
          fetchers: new Map(L.fetchers),
        }),
          (Oe = !1));
  }
  async function si(w, D, V, J, ee, oe, he, fe, pe) {
    let ve = L.fetchers.get(w);
    Gt(w, fs(pe, ve ? ve.data : void 0), { flushSync: he });
    let ge = new AbortController(),
      de = Ki(a.history, V, ge.signal);
    if (oe) {
      let We = await Or(J, new URL(de.url).pathname, de.signal, w);
      if (We.type === "aborted") return;
      if (We.type === "error") {
        ct(w, D, We.error, { flushSync: he });
        return;
      } else if (We.matches) J = We.matches;
      else {
        ct(w, D, On(404, { pathname: V }), { flushSync: he });
        return;
      }
    }
    let xe = po(J, V);
    q.set(w, ge);
    let Ge = W,
      lt = $i(u, c, de, J, xe, s, ee),
      _e = (await La(de, lt, ee, w))[xe.route.id];
    if ((q.get(w) === ge && q.delete(w), !de.signal.aborted)) {
      if (I.has(w)) {
        Gt(w, rr(void 0));
        return;
      }
      if (Qr(_e))
        if (re > Ge) {
          Gt(w, rr(void 0));
          return;
        } else {
          O.add(w), await la(de, _e, !1, { preventScrollReset: fe });
          return;
        }
      if (hn(_e)) {
        ct(w, D, _e.error);
        return;
      }
      Gt(w, rr(_e.data));
    }
  }
  async function la(
    w,
    D,
    V,
    {
      submission: J,
      fetcherSubmission: ee,
      preventScrollReset: oe,
      replace: he,
    } = {}
  ) {
    D.response.headers.has("X-Remix-Revalidate") && (Oe = !0);
    let fe = D.response.headers.get("Location");
    Ne(fe, "Expected a Location header on the redirect Response"),
      (fe = by(fe, new URL(w.url), p));
    let pe = Ss(L.location, fe, { _isRedirect: !0 });
    if (i) {
      let lt = !1;
      if (D.response.headers.has("X-Remix-Reload-Document")) lt = !0;
      else if (rh(fe)) {
        const ht = Hv(fe, !0);
        lt = ht.origin !== n.location.origin || _n(ht.pathname, p) == null;
      }
      if (lt) {
        he ? n.location.replace(fe) : n.location.assign(fe);
        return;
      }
    }
    te = null;
    let ve =
      he === !0 || D.response.headers.has("X-Remix-Replace")
        ? "REPLACE"
        : "PUSH",
      { formMethod: ge, formAction: de, formEncType: xe } = L.navigation;
    !J && !ee && ge && de && xe && (J = Oy(L.navigation));
    let Ge = J || ee;
    if ($S.has(D.response.status) && Ge && en(Ge.formMethod))
      await Nn(ve, pe, {
        submission: { ...Ge, formAction: fe },
        preventScrollReset: oe || le,
        enableViewTransition: V ? ie : void 0,
      });
    else {
      let lt = cd(pe, J);
      await Nn(ve, pe, {
        overrideNavigation: lt,
        fetcherSubmission: ee,
        preventScrollReset: oe || le,
        enableViewTransition: V ? ie : void 0,
      });
    }
  }
  async function La(w, D, V, J) {
    let ee,
      oe = {};
    try {
      ee = await rE(m, w, D, J, V, !1);
    } catch (he) {
      return (
        D.filter((fe) => fe.shouldLoad).forEach((fe) => {
          oe[fe.route.id] = { type: "error", error: he };
        }),
        oe
      );
    }
    if (w.signal.aborted) return oe;
    for (let [he, fe] of Object.entries(ee))
      if (hE(fe)) {
        let pe = fe.result;
        oe[he] = { type: "redirect", response: uE(pe, w, he, D, p) };
      } else oe[he] = await sE(fe);
    return oe;
  }
  async function Ks(w, D, V, J) {
    let ee = La(V, w, J, null),
      oe = Promise.all(
        D.map(async (pe) => {
          if (pe.matches && pe.match && pe.request && pe.controller) {
            let ge = (await La(pe.request, pe.matches, J, pe.key))[
              pe.match.route.id
            ];
            return { [pe.key]: ge };
          } else
            return Promise.resolve({
              [pe.key]: {
                type: "error",
                error: On(404, { pathname: pe.path }),
              },
            });
        })
      ),
      he = await ee,
      fe = (await oe).reduce((pe, ve) => Object.assign(pe, ve), {});
    return { loaderResults: he, fetcherResults: fe };
  }
  function hl() {
    (Oe = !0),
      P.forEach((w, D) => {
        q.has(D) && Le.add(D), Pn(D);
      });
  }
  function Gt(w, D, V = {}) {
    L.fetchers.set(w, D),
      Et(
        { fetchers: new Map(L.fetchers) },
        { flushSync: (V && V.flushSync) === !0 }
      );
  }
  function ct(w, D, V, J = {}) {
    let ee = sr(L.matches, D);
    Mt(w),
      Et(
        { errors: { [ee.route.id]: V }, fetchers: new Map(L.fetchers) },
        { flushSync: (J && J.flushSync) === !0 }
      );
  }
  function Ln(w) {
    return (
      ne.set(w, (ne.get(w) || 0) + 1),
      I.has(w) && I.delete(w),
      L.fetchers.get(w) || XS
    );
  }
  function Mt(w) {
    let D = L.fetchers.get(w);
    q.has(w) && !(D && D.state === "loading" && Te.has(w)) && Pn(w),
      P.delete(w),
      Te.delete(w),
      O.delete(w),
      I.delete(w),
      Le.delete(w),
      L.fetchers.delete(w);
  }
  function ko(w) {
    let D = (ne.get(w) || 0) - 1;
    D <= 0 ? (ne.delete(w), I.add(w)) : ne.set(w, D),
      Et({ fetchers: new Map(L.fetchers) });
  }
  function Pn(w) {
    let D = q.get(w);
    D && (D.abort(), q.delete(w));
  }
  function $s(w) {
    for (let D of w) {
      let V = Ln(D),
        J = rr(V.data);
      L.fetchers.set(D, J);
    }
  }
  function Sr() {
    let w = [],
      D = !1;
    for (let V of O) {
      let J = L.fetchers.get(V);
      Ne(J, `Expected fetcher: ${V}`),
        J.state === "loading" && (O.delete(V), w.push(V), (D = !0));
    }
    return $s(w), D;
  }
  function Er(w) {
    let D = [];
    for (let [V, J] of Te)
      if (J < w) {
        let ee = L.fetchers.get(V);
        Ne(ee, `Expected fetcher: ${V}`),
          ee.state === "loading" && (Pn(V), Te.delete(V), D.push(V));
      }
    return $s(D), D.length > 0;
  }
  function sa(w, D) {
    let V = L.blockers.get(w) || cs;
    return ce.get(w) !== D && ce.set(w, D), V;
  }
  function xr(w) {
    L.blockers.delete(w), ce.delete(w);
  }
  function Gn(w, D) {
    let V = L.blockers.get(w) || cs;
    Ne(
      (V.state === "unblocked" && D.state === "blocked") ||
      (V.state === "blocked" && D.state === "blocked") ||
      (V.state === "blocked" && D.state === "proceeding") ||
      (V.state === "blocked" && D.state === "unblocked") ||
      (V.state === "proceeding" && D.state === "unblocked"),
      `Invalid blocker state transition: ${V.state} -> ${D.state}`
    );
    let J = new Map(L.blockers);
    J.set(w, D), Et({ blockers: J });
  }
  function Xs({ currentLocation: w, nextLocation: D, historyAction: V }) {
    if (ce.size === 0) return;
    ce.size > 1 && St(!1, "A router only supports one blocker at a time");
    let J = Array.from(ce.entries()),
      [ee, oe] = J[J.length - 1],
      he = L.blockers.get(ee);
    if (
      !(he && he.state === "proceeding") &&
      oe({ currentLocation: w, nextLocation: D, historyAction: V })
    )
      return ee;
  }
  function ui(w) {
    let D = On(404, { pathname: w }),
      V = h || d,
      { matches: J, route: ee } = uo(V);
    return { notFoundMatches: J, route: ee, error: D };
  }
  function ks(w, D, V) {
    if (((E = w), (j = D), (T = V || null), !A && L.navigation === od)) {
      A = !0;
      let J = Zs(L.location, L.matches);
      J != null && Et({ restoreScrollPosition: J });
    }
    return () => {
      (E = null), (j = null), (T = null);
    };
  }
  function oi(w, D) {
    return (
      (T &&
        T(
          w,
          D.map((J) => RS(J, L.loaderData))
        )) ||
      w.key
    );
  }
  function Tr(w, D) {
    if (E && j) {
      let V = oi(w, D);
      E[V] = j();
    }
  }
  function Zs(w, D) {
    if (E) {
      let V = oi(w, D),
        J = E[V];
      if (typeof J == "number") return J;
    }
    return null;
  }
  function Rr(w, D, V) {
    if (a.patchRoutesOnNavigation)
      if (w) {
        if (Object.keys(w[0].params).length > 0)
          return { active: !0, matches: mo(D, V, p, !0) };
      } else return { active: !0, matches: mo(D, V, p, !0) || [] };
    return { active: !1, matches: null };
  }
  async function Or(w, D, V, J) {
    if (!a.patchRoutesOnNavigation) return { type: "success", matches: w };
    let ee = w;
    for (; ;) {
      let oe = h == null,
        he = h || d,
        fe = c;
      try {
        await a.patchRoutesOnNavigation({
          signal: V,
          path: D,
          matches: ee,
          fetcherKey: J,
          patch: (ge, de) => {
            V.aborted || py(ge, de, he, fe, u, !1);
          },
        });
      } catch (ge) {
        return { type: "error", error: ge, partialMatches: ee };
      } finally {
        oe && !V.aborted && (d = [...d]);
      }
      if (V.aborted) return { type: "aborted" };
      let pe = lr(he, D, p);
      if (pe) return { type: "success", matches: pe };
      let ve = mo(he, D, p, !0);
      if (
        !ve ||
        (ee.length === ve.length &&
          ee.every((ge, de) => ge.route.id === ve[de].route.id))
      )
        return { type: "success", matches: null };
      ee = ve;
    }
  }
  function ml(w) {
    (c = {}), (h = Es(w, u, void 0, c));
  }
  function pl(w, D, V = !1) {
    let J = h == null;
    py(w, D, h || d, c, u, V), J && ((d = [...d]), Et({}));
  }
  return (
    (X = {
      get basename() {
        return p;
      },
      get future() {
        return g;
      },
      get state() {
        return L;
      },
      get routes() {
        return d;
      },
      get window() {
        return n;
      },
      initialize: Ft,
      subscribe: Yn,
      enableScrollRestoration: ks,
      navigate: li,
      fetch: Ps,
      revalidate: dl,
      createHref: (w) => a.history.createHref(w),
      encodeLocation: (w) => a.history.encodeLocation(w),
      getFetcher: Ln,
      deleteFetcher: ko,
      dispose: at,
      getBlocker: sa,
      deleteBlocker: xr,
      patchRoutes: pl,
      _internalFetchControllers: q,
      _internalSetRoutes: ml,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(w) {
        Et(w);
      },
    }),
    X
  );
}
function WS(a) {
  return (
    a != null &&
    (("formData" in a && a.formData != null) ||
      ("body" in a && a.body !== void 0))
  );
}
function Td(a, n, i, s, u, c) {
  let d, h;
  if (u) {
    d = [];
    for (let m of n)
      if ((d.push(m), m.route.id === u)) {
        h = m;
        break;
      }
  } else (d = n), (h = n[n.length - 1]);
  let p = zo(s || ".", Do(d), _n(a.pathname, i) || a.pathname, c === "path");
  if (
    (s == null && ((p.search = a.search), (p.hash = a.hash)),
      (s == null || s === "" || s === ".") && h)
  ) {
    let m = ih(p.search);
    if (h.route.index && !m)
      p.search = p.search ? p.search.replace(/^\?/, "?index&") : "?index";
    else if (!h.route.index && m) {
      let g = new URLSearchParams(p.search),
        v = g.getAll("index");
      g.delete("index"),
        v.filter((E) => E).forEach((E) => g.append("index", E));
      let S = g.toString();
      p.search = S ? `?${S}` : "";
    }
  }
  return (
    i !== "/" && (p.pathname = HS({ basename: i, pathname: p.pathname })), yr(p)
  );
}
function hy(a, n, i) {
  if (!i || !WS(i)) return { path: n };
  if (i.formMethod && !mE(i.formMethod))
    return { path: n, error: On(405, { method: i.formMethod }) };
  let s = () => ({ path: n, error: On(400, { type: "invalid-body" }) }),
    c = (i.formMethod || "get").toUpperCase(),
    d = kv(n);
  if (i.body !== void 0) {
    if (i.formEncType === "text/plain") {
      if (!en(c)) return s();
      let v =
        typeof i.body == "string"
          ? i.body
          : i.body instanceof FormData || i.body instanceof URLSearchParams
            ? Array.from(i.body.entries()).reduce(
              (S, [E, T]) => `${S}${E}=${T}
`,
              ""
            )
            : String(i.body);
      return {
        path: n,
        submission: {
          formMethod: c,
          formAction: d,
          formEncType: i.formEncType,
          formData: void 0,
          json: void 0,
          text: v,
        },
      };
    } else if (i.formEncType === "application/json") {
      if (!en(c)) return s();
      try {
        let v = typeof i.body == "string" ? JSON.parse(i.body) : i.body;
        return {
          path: n,
          submission: {
            formMethod: c,
            formAction: d,
            formEncType: i.formEncType,
            formData: void 0,
            json: v,
            text: void 0,
          },
        };
      } catch {
        return s();
      }
    }
  }
  Ne(
    typeof FormData == "function",
    "FormData is not available in this environment"
  );
  let h, p;
  if (i.formData) (h = wd(i.formData)), (p = i.formData);
  else if (i.body instanceof FormData) (h = wd(i.body)), (p = i.body);
  else if (i.body instanceof URLSearchParams) (h = i.body), (p = Sy(h));
  else if (i.body == null) (h = new URLSearchParams()), (p = new FormData());
  else
    try {
      (h = new URLSearchParams(i.body)), (p = Sy(h));
    } catch {
      return s();
    }
  let m = {
    formMethod: c,
    formAction: d,
    formEncType: (i && i.formEncType) || "application/x-www-form-urlencoded",
    formData: p,
    json: void 0,
    text: void 0,
  };
  if (en(m.formMethod)) return { path: n, submission: m };
  let g = vr(n);
  return (
    a && g.search && ih(g.search) && h.append("index", ""),
    (g.search = `?${h}`),
    { path: yr(g), submission: m }
  );
}
function my(a, n, i, s, u, c, d, h, p, m, g, v, S, E, T, j, A, U, Q, G) {
  var Ke;
  let $ = G ? (hn(G[1]) ? G[1].error : G[1].data) : void 0,
    X = u.createURL(c.location),
    L = u.createURL(p),
    ae;
  if (g && c.errors) {
    let Oe = Object.keys(c.errors)[0];
    ae = d.findIndex((Le) => Le.route.id === Oe);
  } else if (G && hn(G[1])) {
    let Oe = G[0];
    ae = d.findIndex((Le) => Le.route.id === Oe) - 1;
  }
  let le = G ? G[1].statusCode : void 0,
    te = le && le >= 400,
    ie = {
      currentUrl: X,
      currentParams: ((Ke = c.matches[0]) == null ? void 0 : Ke.params) || {},
      nextUrl: L,
      nextParams: d[0].params,
      ...h,
      actionResult: $,
      actionStatus: le,
    },
    Ye = d.map((Oe, Le) => {
      let { route: q } = Oe,
        W = null;
      if (
        (ae != null && Le > ae
          ? (W = !1)
          : q.lazy
            ? (W = !0)
            : q.loader == null
              ? (W = !1)
              : g
                ? (W = Rd(q, c.loaderData, c.errors))
                : IS(c.loaderData, c.matches[Le], Oe) && (W = !0),
          W !== null)
      )
        return Od(i, s, a, Oe, m, n, W);
      let re = te
        ? !1
        : v ||
        X.pathname + X.search === L.pathname + L.search ||
        X.search !== L.search ||
        eE(c.matches[Le], Oe),
        Te = { ...ie, defaultShouldRevalidate: re },
        O = To(Oe, Te);
      return Od(i, s, a, Oe, m, n, O, Te);
    }),
    Pe = [];
  return (
    T.forEach((Oe, Le) => {
      if (g || !d.some((I) => I.route.id === Oe.routeId) || E.has(Le)) return;
      let q = c.fetchers.get(Le),
        W = q && q.state !== "idle" && q.data === void 0,
        re = lr(A, Oe.path, U);
      if (!re) {
        if (Q && W) return;
        Pe.push({
          key: Le,
          routeId: Oe.routeId,
          path: Oe.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (j.has(Le)) return;
      let Te = po(re, Oe.path),
        O = new AbortController(),
        P = Ki(u, Oe.path, O.signal),
        ne = null;
      if (S.has(Le)) S.delete(Le), (ne = $i(i, s, P, re, Te, m, n));
      else if (W) v && (ne = $i(i, s, P, re, Te, m, n));
      else {
        let I = { ...ie, defaultShouldRevalidate: te ? !1 : v };
        To(Te, I) && (ne = $i(i, s, P, re, Te, m, n, I));
      }
      ne &&
        Pe.push({
          key: Le,
          routeId: Oe.routeId,
          path: Oe.path,
          matches: ne,
          match: Te,
          request: P,
          controller: O,
        });
    }),
    { dsMatches: Ye, revalidatingFetchers: Pe }
  );
}
function Rd(a, n, i) {
  if (a.lazy) return !0;
  if (!a.loader) return !1;
  let s = n != null && a.id in n,
    u = i != null && i[a.id] !== void 0;
  return !s && u
    ? !1
    : typeof a.loader == "function" && a.loader.hydrate === !0
      ? !0
      : !s && !u;
}
function IS(a, n, i) {
  let s = !n || i.route.id !== n.route.id,
    u = !a.hasOwnProperty(i.route.id);
  return s || u;
}
function eE(a, n) {
  let i = a.route.path;
  return (
    a.pathname !== n.pathname ||
    (i != null && i.endsWith("*") && a.params["*"] !== n.params["*"])
  );
}
function To(a, n) {
  if (a.route.shouldRevalidate) {
    let i = a.route.shouldRevalidate(n);
    if (typeof i == "boolean") return i;
  }
  return n.defaultShouldRevalidate;
}
function py(a, n, i, s, u, c) {
  let d;
  if (a) {
    let m = s[a];
    Ne(m, `No route found to patch children into: routeId = ${a}`),
      m.children || (m.children = []),
      (d = m.children);
  } else d = i;
  let h = [],
    p = [];
  if (
    (n.forEach((m) => {
      let g = d.find((v) => Pv(m, v));
      g ? p.push({ existingRoute: g, newRoute: m }) : h.push(m);
    }),
      h.length > 0)
  ) {
    let m = Es(
      h,
      u,
      [a || "_", "patch", String((d == null ? void 0 : d.length) || "0")],
      s
    );
    d.push(...m);
  }
  if (c && p.length > 0)
    for (let m = 0; m < p.length; m++) {
      let { existingRoute: g, newRoute: v } = p[m],
        S = g,
        [E] = Es([v], u, [], {}, !0);
      Object.assign(S, {
        element: E.element ? E.element : S.element,
        errorElement: E.errorElement ? E.errorElement : S.errorElement,
        hydrateFallbackElement: E.hydrateFallbackElement
          ? E.hydrateFallbackElement
          : S.hydrateFallbackElement,
      });
    }
}
function Pv(a, n) {
  return "id" in a && "id" in n && a.id === n.id
    ? !0
    : a.index === n.index &&
      a.path === n.path &&
      a.caseSensitive === n.caseSensitive
      ? (!a.children || a.children.length === 0) &&
        (!n.children || n.children.length === 0)
        ? !0
        : a.children.every((i, s) => {
          var u;
          return (u = n.children) == null ? void 0 : u.some((c) => Pv(i, c));
        })
      : !1;
}
var gy = new WeakMap(),
  Gv = ({ key: a, route: n, manifest: i, mapRouteProperties: s }) => {
    let u = i[n.id];
    if (
      (Ne(u, "No route found in manifest"),
        !u.lazy || typeof u.lazy != "object")
    )
      return;
    let c = u.lazy[a];
    if (!c) return;
    let d = gy.get(u);
    d || ((d = {}), gy.set(u, d));
    let h = d[a];
    if (h) return h;
    let p = (async () => {
      let m = SS(a),
        v = u[a] !== void 0 && a !== "hasErrorBoundary";
      if (m)
        St(
          !m,
          "Route property " +
          a +
          " is not a supported lazy route property. This property will be ignored."
        ),
          (d[a] = Promise.resolve());
      else if (v)
        St(
          !1,
          `Route "${u.id}" has a static property "${a}" defined. The lazy property will be ignored.`
        );
      else {
        let S = await c();
        S != null && (Object.assign(u, { [a]: S }), Object.assign(u, s(u)));
      }
      typeof u.lazy == "object" &&
        ((u.lazy[a] = void 0),
          Object.values(u.lazy).every((S) => S === void 0) && (u.lazy = void 0));
    })();
    return (d[a] = p), p;
  },
  yy = new WeakMap();
function tE(a, n, i, s, u) {
  let c = i[a.id];
  if ((Ne(c, "No route found in manifest"), !a.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof a.lazy == "function") {
    let g = yy.get(c);
    if (g) return { lazyRoutePromise: g, lazyHandlerPromise: g };
    let v = (async () => {
      Ne(typeof a.lazy == "function", "No lazy route function found");
      let S = await a.lazy(),
        E = {};
      for (let T in S) {
        let j = S[T];
        if (j === void 0) continue;
        let A = xS(T),
          Q = c[T] !== void 0 && T !== "hasErrorBoundary";
        A
          ? St(
            !A,
            "Route property " +
            T +
            " is not a supported property to be returned from a lazy route function. This property will be ignored."
          )
          : Q
            ? St(
              !Q,
              `Route "${c.id}" has a static property "${T}" defined but its lazy function is also returning a value for this property. The lazy route property "${T}" will be ignored.`
            )
            : (E[T] = j);
      }
      Object.assign(c, E), Object.assign(c, { ...s(c), lazy: void 0 });
    })();
    return (
      yy.set(c, v),
      v.catch(() => { }),
      { lazyRoutePromise: v, lazyHandlerPromise: v }
    );
  }
  let d = Object.keys(a.lazy),
    h = [],
    p;
  for (let g of d) {
    if (u && u.includes(g)) continue;
    let v = Gv({ key: g, route: a, manifest: i, mapRouteProperties: s });
    v && (h.push(v), g === n && (p = v));
  }
  let m = h.length > 0 ? Promise.all(h).then(() => { }) : void 0;
  return (
    m == null || m.catch(() => { }),
    p == null || p.catch(() => { }),
    { lazyRoutePromise: m, lazyHandlerPromise: p }
  );
}
async function vy(a) {
  let n = a.matches.filter((u) => u.shouldLoad),
    i = {};
  return (
    (await Promise.all(n.map((u) => u.resolve()))).forEach((u, c) => {
      i[n[c].route.id] = u;
    }),
    i
  );
}
async function nE(a) {
  return a.matches.some((n) => n.route.unstable_middleware)
    ? Kv(a, () => vy(a))
    : vy(a);
}
function Kv(a, n) {
  return aE(a, n, (s) => s, fE, i);
  function i(s, u, c) {
    if (c)
      return Promise.resolve(
        Object.assign(c.value, { [u]: { type: "error", result: s } })
      );
    {
      let { matches: d } = a,
        h = Math.min(
          d.findIndex((m) => m.route.id === u) || 0,
          d.findIndex((m) => m.unstable_shouldCallHandler()) || 0
        ),
        p = sr(d, d[h].route.id).route.id;
      return Promise.resolve({ [p]: { type: "error", result: s } });
    }
  }
}
async function aE(a, n, i, s, u) {
  let { matches: c, request: d, params: h, context: p } = a,
    m = c.flatMap((v) =>
      v.route.unstable_middleware
        ? v.route.unstable_middleware.map((S) => [v.route.id, S])
        : []
    );
  return await $v({ request: d, params: h, context: p }, m, n, i, s, u);
}
async function $v(a, n, i, s, u, c, d = 0) {
  let { request: h } = a;
  if (h.signal.aborted)
    throw h.signal.reason ?? new Error(`Request aborted: ${h.method} ${h.url}`);
  let p = n[d];
  if (!p) return await i();
  let [m, g] = p,
    v,
    S = async () => {
      if (v) throw new Error("You may only call `next()` once per middleware");
      try {
        return (v = { value: await $v(a, n, i, s, u, c, d + 1) }), v.value;
      } catch (E) {
        return (v = { value: await c(E, m, v) }), v.value;
      }
    };
  try {
    let E = await g(a, S),
      T = E != null ? s(E) : void 0;
    return u(T) ? T : v ? T ?? v.value : ((v = { value: await S() }), v.value);
  } catch (E) {
    return await c(E, m, v);
  }
}
function Xv(a, n, i, s, u) {
  let c = Gv({
    key: "unstable_middleware",
    route: s.route,
    manifest: n,
    mapRouteProperties: a,
  }),
    d = tE(s.route, en(i.method) ? "action" : "loader", n, a, u);
  return {
    middleware: c,
    route: d.lazyRoutePromise,
    handler: d.lazyHandlerPromise,
  };
}
function Od(a, n, i, s, u, c, d, h = null) {
  let p = !1,
    m = Xv(a, n, i, s, u);
  return {
    ...s,
    _lazyPromises: m,
    shouldLoad: d,
    unstable_shouldRevalidateArgs: h,
    unstable_shouldCallHandler(g) {
      return (
        (p = !0),
        h
          ? typeof g == "boolean"
            ? To(s, { ...h, defaultShouldRevalidate: g })
            : To(s, h)
          : d
      );
    },
    resolve(g) {
      return p || d || (g && !en(i.method) && (s.route.lazy || s.route.loader))
        ? iE({
          request: i,
          match: s,
          lazyHandlerPromise: m == null ? void 0 : m.handler,
          lazyRoutePromise: m == null ? void 0 : m.route,
          handlerOverride: g,
          scopedContext: c,
        })
        : Promise.resolve({ type: "data", result: void 0 });
    },
  };
}
function $i(a, n, i, s, u, c, d, h = null) {
  return s.map((p) =>
    p.route.id !== u.route.id
      ? {
        ...p,
        shouldLoad: !1,
        unstable_shouldRevalidateArgs: h,
        unstable_shouldCallHandler: () => !1,
        _lazyPromises: Xv(a, n, i, p, c),
        resolve: () => Promise.resolve({ type: "data", result: void 0 }),
      }
      : Od(a, n, i, p, c, d, !0, h)
  );
}
async function rE(a, n, i, s, u, c) {
  i.some((m) => {
    var g;
    return (g = m._lazyPromises) == null ? void 0 : g.middleware;
  }) &&
    (await Promise.all(
      i.map((m) => {
        var g;
        return (g = m._lazyPromises) == null ? void 0 : g.middleware;
      })
    ));
  let d = { request: n, params: i[0].params, context: u, matches: i },
    p = await a({
      ...d,
      fetcherKey: s,
      unstable_runClientMiddleware: (m) => {
        let g = d;
        return Kv(g, () =>
          m({
            ...g,
            fetcherKey: s,
            unstable_runClientMiddleware: () => {
              throw new Error(
                "Cannot call `unstable_runClientMiddleware()` from within an `unstable_runClientMiddleware` handler"
              );
            },
          })
        );
      },
    });
  try {
    await Promise.all(
      i.flatMap((m) => {
        var g, v;
        return [
          (g = m._lazyPromises) == null ? void 0 : g.handler,
          (v = m._lazyPromises) == null ? void 0 : v.route,
        ];
      })
    );
  } catch { }
  return p;
}
async function iE({
  request: a,
  match: n,
  lazyHandlerPromise: i,
  lazyRoutePromise: s,
  handlerOverride: u,
  scopedContext: c,
}) {
  let d,
    h,
    p = en(a.method),
    m = p ? "action" : "loader",
    g = (v) => {
      let S,
        E = new Promise((A, U) => (S = U));
      (h = () => S()), a.signal.addEventListener("abort", h);
      let T = (A) =>
        typeof v != "function"
          ? Promise.reject(
            new Error(
              `You cannot call the handler for a route which defines a boolean "${m}" [routeId: ${n.route.id}]`
            )
          )
          : v(
            { request: a, params: n.params, context: c },
            ...(A !== void 0 ? [A] : [])
          ),
        j = (async () => {
          try {
            return { type: "data", result: await (u ? u((U) => T(U)) : T()) };
          } catch (A) {
            return { type: "error", result: A };
          }
        })();
      return Promise.race([j, E]);
    };
  try {
    let v = p ? n.route.action : n.route.loader;
    if (i || s)
      if (v) {
        let S,
          [E] = await Promise.all([
            g(v).catch((T) => {
              S = T;
            }),
            i,
            s,
          ]);
        if (S !== void 0) throw S;
        d = E;
      } else {
        await i;
        let S = p ? n.route.action : n.route.loader;
        if (S) [d] = await Promise.all([g(S), s]);
        else if (m === "action") {
          let E = new URL(a.url),
            T = E.pathname + E.search;
          throw On(405, { method: a.method, pathname: T, routeId: n.route.id });
        } else return { type: "data", result: void 0 };
      }
    else if (v) d = await g(v);
    else {
      let S = new URL(a.url),
        E = S.pathname + S.search;
      throw On(404, { pathname: E });
    }
  } catch (v) {
    return { type: "error", result: v };
  } finally {
    h && a.signal.removeEventListener("abort", h);
  }
  return d;
}
async function lE(a) {
  let n = a.headers.get("Content-Type");
  return n && /\bapplication\/json\b/.test(n)
    ? a.body == null
      ? null
      : a.json()
    : a.text();
}
async function sE(a) {
  var s, u, c, d, h, p;
  let { result: n, type: i } = a;
  if (Zv(n)) {
    let m;
    try {
      m = await lE(n);
    } catch (g) {
      return { type: "error", error: g };
    }
    return i === "error"
      ? {
        type: "error",
        error: new xo(n.status, n.statusText, m),
        statusCode: n.status,
        headers: n.headers,
      }
      : { type: "data", data: m, statusCode: n.status, headers: n.headers };
  }
  return i === "error"
    ? Ry(n)
      ? n.data instanceof Error
        ? {
          type: "error",
          error: n.data,
          statusCode: (s = n.init) == null ? void 0 : s.status,
          headers:
            (u = n.init) != null && u.headers
              ? new Headers(n.init.headers)
              : void 0,
        }
        : {
          type: "error",
          error: new xo(
            ((c = n.init) == null ? void 0 : c.status) || 500,
            void 0,
            n.data
          ),
          statusCode: xs(n) ? n.status : void 0,
          headers:
            (d = n.init) != null && d.headers
              ? new Headers(n.init.headers)
              : void 0,
        }
      : { type: "error", error: n, statusCode: xs(n) ? n.status : void 0 }
    : Ry(n)
      ? {
        type: "data",
        data: n.data,
        statusCode: (h = n.init) == null ? void 0 : h.status,
        headers:
          (p = n.init) != null && p.headers
            ? new Headers(n.init.headers)
            : void 0,
      }
      : { type: "data", data: n };
}
function uE(a, n, i, s, u) {
  let c = a.headers.get("Location");
  if (
    (Ne(
      c,
      "Redirects returned/thrown from loaders/actions must have a Location header"
    ),
      !rh(c))
  ) {
    let d = s.slice(0, s.findIndex((h) => h.route.id === i) + 1);
    (c = Td(new URL(n.url), d, u, c)), a.headers.set("Location", c);
  }
  return a;
}
function by(a, n, i) {
  if (rh(a)) {
    let s = a,
      u = s.startsWith("//") ? new URL(n.protocol + s) : new URL(s),
      c = _n(u.pathname, i) != null;
    if (u.origin === n.origin && c) return u.pathname + u.search + u.hash;
  }
  return a;
}
function Ki(a, n, i, s) {
  let u = a.createURL(kv(n)).toString(),
    c = { signal: i };
  if (s && en(s.formMethod)) {
    let { formMethod: d, formEncType: h } = s;
    (c.method = d.toUpperCase()),
      h === "application/json"
        ? ((c.headers = new Headers({ "Content-Type": h })),
          (c.body = JSON.stringify(s.json)))
        : h === "text/plain"
          ? (c.body = s.text)
          : h === "application/x-www-form-urlencoded" && s.formData
            ? (c.body = wd(s.formData))
            : (c.body = s.formData);
  }
  return new Request(u, c);
}
function wd(a) {
  let n = new URLSearchParams();
  for (let [i, s] of a.entries())
    n.append(i, typeof s == "string" ? s : s.name);
  return n;
}
function Sy(a) {
  let n = new FormData();
  for (let [i, s] of a.entries()) n.append(i, s);
  return n;
}
function oE(a, n, i, s = !1, u = !1) {
  let c = {},
    d = null,
    h,
    p = !1,
    m = {},
    g = i && hn(i[1]) ? i[1].error : void 0;
  return (
    a.forEach((v) => {
      if (!(v.route.id in n)) return;
      let S = v.route.id,
        E = n[S];
      if (
        (Ne(!Qr(E), "Cannot handle redirect results in processLoaderData"),
          hn(E))
      ) {
        let T = E.error;
        if ((g !== void 0 && ((T = g), (g = void 0)), (d = d || {}), u))
          d[S] = T;
        else {
          let j = sr(a, S);
          d[j.route.id] == null && (d[j.route.id] = T);
        }
        s || (c[S] = Yv),
          p || ((p = !0), (h = xs(E.error) ? E.error.status : 500)),
          E.headers && (m[S] = E.headers);
      } else
        (c[S] = E.data),
          E.statusCode && E.statusCode !== 200 && !p && (h = E.statusCode),
          E.headers && (m[S] = E.headers);
    }),
    g !== void 0 && i && ((d = { [i[0]]: g }), i[2] && (c[i[2]] = void 0)),
    { loaderData: c, errors: d, statusCode: h || 200, loaderHeaders: m }
  );
}
function Ey(a, n, i, s, u, c) {
  let { loaderData: d, errors: h } = oE(n, i, s);
  return (
    u
      .filter((p) => !p.matches || p.matches.some((m) => m.shouldLoad))
      .forEach((p) => {
        let { key: m, match: g, controller: v } = p;
        if (v && v.signal.aborted) return;
        let S = c[m];
        if ((Ne(S, "Did not find corresponding fetcher result"), hn(S))) {
          let E = sr(a.matches, g == null ? void 0 : g.route.id);
          (h && h[E.route.id]) || (h = { ...h, [E.route.id]: S.error }),
            a.fetchers.delete(m);
        } else if (Qr(S)) Ne(!1, "Unhandled fetcher revalidation redirect");
        else {
          let E = rr(S.data);
          a.fetchers.set(m, E);
        }
      }),
    { loaderData: d, errors: h }
  );
}
function xy(a, n, i, s) {
  let u = Object.entries(n)
    .filter(([, c]) => c !== Yv)
    .reduce((c, [d, h]) => ((c[d] = h), c), {});
  for (let c of i) {
    let d = c.route.id;
    if (
      (!n.hasOwnProperty(d) &&
        a.hasOwnProperty(d) &&
        c.route.loader &&
        (u[d] = a[d]),
        s && s.hasOwnProperty(d))
    )
      break;
  }
  return u;
}
function Ty(a) {
  return a
    ? hn(a[1])
      ? { actionData: {} }
      : { actionData: { [a[0]]: a[1].data } }
    : {};
}
function sr(a, n) {
  return (
    (n ? a.slice(0, a.findIndex((s) => s.route.id === n) + 1) : [...a])
      .reverse()
      .find((s) => s.route.hasErrorBoundary === !0) || a[0]
  );
}
function uo(a) {
  let n =
    a.length === 1
      ? a[0]
      : a.find((i) => i.index || !i.path || i.path === "/") || {
        id: "__shim-error-route__",
      };
  return {
    matches: [{ params: {}, pathname: "", pathnameBase: "", route: n }],
    route: n,
  };
}
function On(
  a,
  { pathname: n, routeId: i, method: s, type: u, message: c } = {}
) {
  let d = "Unknown Server Error",
    h = "Unknown @remix-run/router error";
  return (
    a === 400
      ? ((d = "Bad Request"),
        s && n && i
          ? (h = `You made a ${s} request to "${n}" but did not provide a \`loader\` for route "${i}", so there is no way to handle the request.`)
          : u === "invalid-body" && (h = "Unable to encode submission body"))
      : a === 403
        ? ((d = "Forbidden"), (h = `Route "${i}" does not match URL "${n}"`))
        : a === 404
          ? ((d = "Not Found"), (h = `No route matches URL "${n}"`))
          : a === 405 &&
          ((d = "Method Not Allowed"),
            s && n && i
              ? (h = `You made a ${s.toUpperCase()} request to "${n}" but did not provide an \`action\` for route "${i}", so there is no way to handle the request.`)
              : s && (h = `Invalid request method "${s.toUpperCase()}"`)),
    new xo(a || 500, d, new Error(h), !0)
  );
}
function oo(a) {
  let n = Object.entries(a);
  for (let i = n.length - 1; i >= 0; i--) {
    let [s, u] = n[i];
    if (Qr(u)) return { key: s, result: u };
  }
}
function kv(a) {
  let n = typeof a == "string" ? vr(a) : a;
  return yr({ ...n, hash: "" });
}
function cE(a, n) {
  return a.pathname !== n.pathname || a.search !== n.search
    ? !1
    : a.hash === ""
      ? n.hash !== ""
      : a.hash === n.hash
        ? !0
        : n.hash !== "";
}
function fE(a) {
  return (
    a != null &&
    typeof a == "object" &&
    Object.entries(a).every(([n, i]) => typeof n == "string" && dE(i))
  );
}
function dE(a) {
  return (
    a != null &&
    typeof a == "object" &&
    "type" in a &&
    "result" in a &&
    (a.type === "data" || a.type === "error")
  );
}
function hE(a) {
  return Zv(a.result) && KS.has(a.result.status);
}
function hn(a) {
  return a.type === "error";
}
function Qr(a) {
  return (a && a.type) === "redirect";
}
function Ry(a) {
  return (
    typeof a == "object" &&
    a != null &&
    "type" in a &&
    "data" in a &&
    "init" in a &&
    a.type === "DataWithResponseInit"
  );
}
function Zv(a) {
  return (
    a != null &&
    typeof a.status == "number" &&
    typeof a.statusText == "string" &&
    typeof a.headers == "object" &&
    typeof a.body < "u"
  );
}
function mE(a) {
  return GS.has(a.toUpperCase());
}
function en(a) {
  return YS.has(a.toUpperCase());
}
function ih(a) {
  return new URLSearchParams(a).getAll("index").some((n) => n === "");
}
function po(a, n) {
  let i = typeof n == "string" ? vr(n).search : n.search;
  if (a[a.length - 1].route.index && ih(i || "")) return a[a.length - 1];
  let s = Fv(a);
  return s[s.length - 1];
}
function Oy(a) {
  let {
    formMethod: n,
    formAction: i,
    formEncType: s,
    text: u,
    formData: c,
    json: d,
  } = a;
  if (!(!n || !i || !s)) {
    if (u != null)
      return {
        formMethod: n,
        formAction: i,
        formEncType: s,
        formData: void 0,
        json: void 0,
        text: u,
      };
    if (c != null)
      return {
        formMethod: n,
        formAction: i,
        formEncType: s,
        formData: c,
        json: void 0,
        text: void 0,
      };
    if (d !== void 0)
      return {
        formMethod: n,
        formAction: i,
        formEncType: s,
        formData: void 0,
        json: d,
        text: void 0,
      };
  }
}
function cd(a, n) {
  return n
    ? {
      state: "loading",
      location: a,
      formMethod: n.formMethod,
      formAction: n.formAction,
      formEncType: n.formEncType,
      formData: n.formData,
      json: n.json,
      text: n.text,
    }
    : {
      state: "loading",
      location: a,
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
    };
}
function pE(a, n) {
  return {
    state: "submitting",
    location: a,
    formMethod: n.formMethod,
    formAction: n.formAction,
    formEncType: n.formEncType,
    formData: n.formData,
    json: n.json,
    text: n.text,
  };
}
function fs(a, n) {
  return a
    ? {
      state: "loading",
      formMethod: a.formMethod,
      formAction: a.formAction,
      formEncType: a.formEncType,
      formData: a.formData,
      json: a.json,
      text: a.text,
      data: n,
    }
    : {
      state: "loading",
      formMethod: void 0,
      formAction: void 0,
      formEncType: void 0,
      formData: void 0,
      json: void 0,
      text: void 0,
      data: n,
    };
}
function gE(a, n) {
  return {
    state: "submitting",
    formMethod: a.formMethod,
    formAction: a.formAction,
    formEncType: a.formEncType,
    formData: a.formData,
    json: a.json,
    text: a.text,
    data: n ? n.data : void 0,
  };
}
function rr(a) {
  return {
    state: "idle",
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
    data: a,
  };
}
function yE(a, n) {
  try {
    let i = a.sessionStorage.getItem(Qv);
    if (i) {
      let s = JSON.parse(i);
      for (let [u, c] of Object.entries(s || {}))
        c && Array.isArray(c) && n.set(u, new Set(c || []));
    }
  } catch { }
}
function vE(a, n) {
  if (n.size > 0) {
    let i = {};
    for (let [s, u] of n) i[s] = [...u];
    try {
      a.sessionStorage.setItem(Qv, JSON.stringify(i));
    } catch (s) {
      St(
        !1,
        `Failed to save applied view transitions in sessionStorage (${s}).`
      );
    }
  }
}
function bE() {
  let a,
    n,
    i = new Promise((s, u) => {
      (a = async (c) => {
        s(c);
        try {
          await i;
        } catch { }
      }),
        (n = async (c) => {
          u(c);
          try {
            await i;
          } catch { }
        });
    });
  return { promise: i, resolve: a, reject: n };
}
var ri = N.createContext(null);
ri.displayName = "DataRouter";
var Us = N.createContext(null);
Us.displayName = "DataRouterState";
N.createContext(!1);
var lh = N.createContext({ isTransitioning: !1 });
lh.displayName = "ViewTransition";
var Jv = N.createContext(new Map());
Jv.displayName = "Fetchers";
var SE = N.createContext(null);
SE.displayName = "Await";
var Vn = N.createContext(null);
Vn.displayName = "Navigation";
var Ho = N.createContext(null);
Ho.displayName = "Location";
var Cn = N.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Cn.displayName = "Route";
var sh = N.createContext(null);
sh.displayName = "RouteError";
function EE(a, { relative: n } = {}) {
  Ne(
    sl(),
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: i, navigator: s } = N.useContext(Vn),
    { hash: u, pathname: c, search: d } = Ds(a, { relative: n }),
    h = c;
  return (
    i !== "/" && (h = c === "/" ? i : aa([i, c])),
    s.createHref({ pathname: h, search: d, hash: u })
  );
}
function sl() {
  return N.useContext(Ho) != null;
}
function ja() {
  return (
    Ne(
      sl(),
      "useLocation() may be used only in the context of a <Router> component."
    ),
    N.useContext(Ho).location
  );
}
var Wv =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Iv(a) {
  N.useContext(Vn).static || N.useLayoutEffect(a);
}
function e0() {
  let { isDataRoute: a } = N.useContext(Cn);
  return a ? zE() : xE();
}
function xE() {
  Ne(
    sl(),
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let a = N.useContext(ri),
    { basename: n, navigator: i } = N.useContext(Vn),
    { matches: s } = N.useContext(Cn),
    { pathname: u } = ja(),
    c = JSON.stringify(Do(s)),
    d = N.useRef(!1);
  return (
    Iv(() => {
      d.current = !0;
    }),
    N.useCallback(
      (p, m = {}) => {
        if ((St(d.current, Wv), !d.current)) return;
        if (typeof p == "number") {
          i.go(p);
          return;
        }
        let g = zo(p, JSON.parse(c), u, m.relative === "path");
        a == null &&
          n !== "/" &&
          (g.pathname = g.pathname === "/" ? n : aa([n, g.pathname])),
          (m.replace ? i.replace : i.push)(g, m.state, m);
      },
      [n, i, c, u, a]
    )
  );
}
var TE = N.createContext(null);
function RE(a) {
  let n = N.useContext(Cn).outlet;
  return n && N.createElement(TE.Provider, { value: a }, n);
}
function ul() {
  let { matches: a } = N.useContext(Cn),
    n = a[a.length - 1];
  return n ? n.params : {};
}
function Ds(a, { relative: n } = {}) {
  let { matches: i } = N.useContext(Cn),
    { pathname: s } = ja(),
    u = JSON.stringify(Do(i));
  return N.useMemo(() => zo(a, JSON.parse(u), s, n === "path"), [a, u, s, n]);
}
function OE(a, n, i, s, u) {
  Ne(
    sl(),
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: c } = N.useContext(Vn),
    { matches: d } = N.useContext(Cn),
    h = d[d.length - 1],
    p = h ? h.params : {},
    m = h ? h.pathname : "/",
    g = h ? h.pathnameBase : "/",
    v = h && h.route;
  {
    let Q = (v && v.path) || "";
    t0(
      m,
      !v || Q.endsWith("*") || Q.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${Q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Q}"> to <Route path="${Q === "/" ? "*" : `${Q}/*`
      }">.`
    );
  }
  let S = ja(),
    E;
  E = S;
  let T = E.pathname || "/",
    j = T;
  if (g !== "/") {
    let Q = g.replace(/^\//, "").split("/");
    j = "/" + T.replace(/^\//, "").split("/").slice(Q.length).join("/");
  }
  let A = lr(a, { pathname: j });
  return (
    St(
      v || A != null,
      `No routes matched location "${E.pathname}${E.search}${E.hash}" `
    ),
    St(
      A == null ||
      A[A.length - 1].route.element !== void 0 ||
      A[A.length - 1].route.Component !== void 0 ||
      A[A.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${E.pathname}${E.search}${E.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    ),
    jE(
      A &&
      A.map((Q) =>
        Object.assign({}, Q, {
          params: Object.assign({}, p, Q.params),
          pathname: aa([
            g,
            c.encodeLocation
              ? c.encodeLocation(Q.pathname).pathname
              : Q.pathname,
          ]),
          pathnameBase:
            Q.pathnameBase === "/"
              ? g
              : aa([
                g,
                c.encodeLocation
                  ? c.encodeLocation(Q.pathnameBase).pathname
                  : Q.pathnameBase,
              ]),
        })
      ),
      d,
      i,
      s,
      u
    )
  );
}
function wE() {
  let a = DE(),
    n = xs(a)
      ? `${a.status} ${a.statusText}`
      : a instanceof Error
        ? a.message
        : JSON.stringify(a),
    i = a instanceof Error ? a.stack : null,
    s = "rgba(200,200,200, 0.5)",
    u = { padding: "0.5rem", backgroundColor: s },
    c = { padding: "2px 4px", backgroundColor: s },
    d = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", a),
    (d = N.createElement(
      N.Fragment,
      null,
      N.createElement("p", null, "💿 Hey developer 👋"),
      N.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        N.createElement("code", { style: c }, "ErrorBoundary"),
        " or",
        " ",
        N.createElement("code", { style: c }, "errorElement"),
        " prop on your route."
      )
    )),
    N.createElement(
      N.Fragment,
      null,
      N.createElement("h2", null, "Unexpected Application Error!"),
      N.createElement("h3", { style: { fontStyle: "italic" } }, n),
      i ? N.createElement("pre", { style: u }, i) : null,
      d
    )
  );
}
var AE = N.createElement(wE, null),
  _E = class extends N.Component {
    constructor(a) {
      super(a),
        (this.state = {
          location: a.location,
          revalidation: a.revalidation,
          error: a.error,
        });
    }
    static getDerivedStateFromError(a) {
      return { error: a };
    }
    static getDerivedStateFromProps(a, n) {
      return n.location !== a.location ||
        (n.revalidation !== "idle" && a.revalidation === "idle")
        ? { error: a.error, location: a.location, revalidation: a.revalidation }
        : {
          error: a.error !== void 0 ? a.error : n.error,
          location: n.location,
          revalidation: a.revalidation || n.revalidation,
        };
    }
    componentDidCatch(a, n) {
      this.props.unstable_onError
        ? this.props.unstable_onError(a, n)
        : console.error(
          "React Router caught the following error during render",
          a
        );
    }
    render() {
      return this.state.error !== void 0
        ? N.createElement(
          Cn.Provider,
          { value: this.props.routeContext },
          N.createElement(sh.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
        : this.props.children;
    }
  };
function CE({ routeContext: a, match: n, children: i }) {
  let s = N.useContext(ri);
  return (
    s &&
    s.static &&
    s.staticContext &&
    (n.route.errorElement || n.route.ErrorBoundary) &&
    (s.staticContext._deepestRenderedBoundaryId = n.route.id),
    N.createElement(Cn.Provider, { value: a }, i)
  );
}
function jE(a, n = [], i = null, s = null, u = null) {
  if (a == null) {
    if (!i) return null;
    if (i.errors) a = i.matches;
    else if (n.length === 0 && !i.initialized && i.matches.length > 0)
      a = i.matches;
    else return null;
  }
  let c = a,
    d = i == null ? void 0 : i.errors;
  if (d != null) {
    let m = c.findIndex(
      (g) => g.route.id && (d == null ? void 0 : d[g.route.id]) !== void 0
    );
    Ne(
      m >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        d
      ).join(",")}`
    ),
      (c = c.slice(0, Math.min(c.length, m + 1)));
  }
  let h = !1,
    p = -1;
  if (i)
    for (let m = 0; m < c.length; m++) {
      let g = c[m];
      if (
        ((g.route.HydrateFallback || g.route.hydrateFallbackElement) && (p = m),
          g.route.id)
      ) {
        let { loaderData: v, errors: S } = i,
          E =
            g.route.loader &&
            !v.hasOwnProperty(g.route.id) &&
            (!S || S[g.route.id] === void 0);
        if (g.route.lazy || E) {
          (h = !0), p >= 0 ? (c = c.slice(0, p + 1)) : (c = [c[0]]);
          break;
        }
      }
    }
  return c.reduceRight((m, g, v) => {
    let S,
      E = !1,
      T = null,
      j = null;
    i &&
      ((S = d && g.route.id ? d[g.route.id] : void 0),
        (T = g.route.errorElement || AE),
        h &&
        (p < 0 && v === 0
          ? (t0(
            "route-fallback",
            !1,
            "No `HydrateFallback` element provided to render during initial hydration"
          ),
            (E = !0),
            (j = null))
          : p === v &&
          ((E = !0), (j = g.route.hydrateFallbackElement || null))));
    let A = n.concat(c.slice(0, v + 1)),
      U = () => {
        let Q;
        return (
          S
            ? (Q = T)
            : E
              ? (Q = j)
              : g.route.Component
                ? (Q = N.createElement(g.route.Component, null))
                : g.route.element
                  ? (Q = g.route.element)
                  : (Q = m),
          N.createElement(CE, {
            match: g,
            routeContext: { outlet: m, matches: A, isDataRoute: i != null },
            children: Q,
          })
        );
      };
    return i && (g.route.ErrorBoundary || g.route.errorElement || v === 0)
      ? N.createElement(_E, {
        location: i.location,
        revalidation: i.revalidation,
        component: T,
        error: S,
        children: U(),
        routeContext: { outlet: null, matches: A, isDataRoute: !0 },
        unstable_onError: s,
      })
      : U();
  }, null);
}
function uh(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function ME(a) {
  let n = N.useContext(ri);
  return Ne(n, uh(a)), n;
}
function NE(a) {
  let n = N.useContext(Us);
  return Ne(n, uh(a)), n;
}
function LE(a) {
  let n = N.useContext(Cn);
  return Ne(n, uh(a)), n;
}
function oh(a) {
  let n = LE(a),
    i = n.matches[n.matches.length - 1];
  return (
    Ne(
      i.route.id,
      `${a} can only be used on routes that contain a unique "id"`
    ),
    i.route.id
  );
}
function UE() {
  return oh("useRouteId");
}
function DE() {
  var s;
  let a = N.useContext(sh),
    n = NE("useRouteError"),
    i = oh("useRouteError");
  return a !== void 0 ? a : (s = n.errors) == null ? void 0 : s[i];
}
function zE() {
  let { router: a } = ME("useNavigate"),
    n = oh("useNavigate"),
    i = N.useRef(!1);
  return (
    Iv(() => {
      i.current = !0;
    }),
    N.useCallback(
      async (u, c = {}) => {
        St(i.current, Wv),
          i.current &&
          (typeof u == "number"
            ? a.navigate(u)
            : await a.navigate(u, { fromRouteId: n, ...c }));
      },
      [a, n]
    )
  );
}
var wy = {};
function t0(a, n, i) {
  !n && !wy[a] && ((wy[a] = !0), St(!1, i));
}
var Ay = {};
function _y(a, n) {
  !a && !Ay[n] && ((Ay[n] = !0), console.warn(n));
}
function HE(a) {
  let n = {
    hasErrorBoundary:
      a.hasErrorBoundary || a.ErrorBoundary != null || a.errorElement != null,
  };
  return (
    a.Component &&
    (a.element &&
      St(
        !1,
        "You should not include both `Component` and `element` on your route - `Component` will be used."
      ),
      Object.assign(n, {
        element: N.createElement(a.Component),
        Component: void 0,
      })),
    a.HydrateFallback &&
    (a.hydrateFallbackElement &&
      St(
        !1,
        "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."
      ),
      Object.assign(n, {
        hydrateFallbackElement: N.createElement(a.HydrateFallback),
        HydrateFallback: void 0,
      })),
    a.ErrorBoundary &&
    (a.errorElement &&
      St(
        !1,
        "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."
      ),
      Object.assign(n, {
        errorElement: N.createElement(a.ErrorBoundary),
        ErrorBoundary: void 0,
      })),
    n
  );
}
var qE = ["HydrateFallback", "hydrateFallbackElement"],
  BE = class {
    constructor() {
      (this.status = "pending"),
        (this.promise = new Promise((a, n) => {
          (this.resolve = (i) => {
            this.status === "pending" && ((this.status = "resolved"), a(i));
          }),
            (this.reject = (i) => {
              this.status === "pending" && ((this.status = "rejected"), n(i));
            });
        }));
    }
  };
function FE({ router: a, flushSync: n, unstable_onError: i }) {
  let [s, u] = N.useState(a.state),
    [c, d] = N.useState(),
    [h, p] = N.useState({ isTransitioning: !1 }),
    [m, g] = N.useState(),
    [v, S] = N.useState(),
    [E, T] = N.useState(),
    j = N.useRef(new Map()),
    A = N.useCallback(
      (X) => {
        u(
          (L) => (
            X.errors &&
            i &&
            Object.entries(X.errors).forEach(([ae, le]) => {
              var te;
              ((te = L.errors) == null ? void 0 : te[ae]) !== le && i(le);
            }),
            X
          )
        );
      },
      [i]
    ),
    U = N.useCallback(
      (X, { deletedFetchers: L, flushSync: ae, viewTransitionOpts: le }) => {
        X.fetchers.forEach((ie, Ye) => {
          ie.data !== void 0 && j.current.set(Ye, ie.data);
        }),
          L.forEach((ie) => j.current.delete(ie)),
          _y(
            ae === !1 || n != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.'
          );
        let te =
          a.window != null &&
          a.window.document != null &&
          typeof a.window.document.startViewTransition == "function";
        if (
          (_y(
            le == null || te,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."
          ),
            !le || !te)
        ) {
          n && ae ? n(() => A(X)) : N.startTransition(() => A(X));
          return;
        }
        if (n && ae) {
          n(() => {
            v && (m && m.resolve(), v.skipTransition()),
              p({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: le.currentLocation,
                nextLocation: le.nextLocation,
              });
          });
          let ie = a.window.document.startViewTransition(() => {
            n(() => A(X));
          });
          ie.finished.finally(() => {
            n(() => {
              g(void 0), S(void 0), d(void 0), p({ isTransitioning: !1 });
            });
          }),
            n(() => S(ie));
          return;
        }
        v
          ? (m && m.resolve(),
            v.skipTransition(),
            T({
              state: X,
              currentLocation: le.currentLocation,
              nextLocation: le.nextLocation,
            }))
          : (d(X),
            p({
              isTransitioning: !0,
              flushSync: !1,
              currentLocation: le.currentLocation,
              nextLocation: le.nextLocation,
            }));
      },
      [a.window, n, v, m, A]
    );
  N.useLayoutEffect(() => a.subscribe(U), [a, U]),
    N.useEffect(() => {
      h.isTransitioning && !h.flushSync && g(new BE());
    }, [h]),
    N.useEffect(() => {
      if (m && c && a.window) {
        let X = c,
          L = m.promise,
          ae = a.window.document.startViewTransition(async () => {
            N.startTransition(() => A(X)), await L;
          });
        ae.finished.finally(() => {
          g(void 0), S(void 0), d(void 0), p({ isTransitioning: !1 });
        }),
          S(ae);
      }
    }, [c, m, a.window, A]),
    N.useEffect(() => {
      m && c && s.location.key === c.location.key && m.resolve();
    }, [m, v, s.location, c]),
    N.useEffect(() => {
      !h.isTransitioning &&
        E &&
        (d(E.state),
          p({
            isTransitioning: !0,
            flushSync: !1,
            currentLocation: E.currentLocation,
            nextLocation: E.nextLocation,
          }),
          T(void 0));
    }, [h.isTransitioning, E]);
  let Q = N.useMemo(
    () => ({
      createHref: a.createHref,
      encodeLocation: a.encodeLocation,
      go: (X) => a.navigate(X),
      push: (X, L, ae) =>
        a.navigate(X, {
          state: L,
          preventScrollReset: ae == null ? void 0 : ae.preventScrollReset,
        }),
      replace: (X, L, ae) =>
        a.navigate(X, {
          replace: !0,
          state: L,
          preventScrollReset: ae == null ? void 0 : ae.preventScrollReset,
        }),
    }),
    [a]
  ),
    G = a.basename || "/",
    $ = N.useMemo(
      () => ({
        router: a,
        navigator: Q,
        static: !1,
        basename: G,
        unstable_onError: i,
      }),
      [a, Q, G, i]
    );
  return N.createElement(
    N.Fragment,
    null,
    N.createElement(
      ri.Provider,
      { value: $ },
      N.createElement(
        Us.Provider,
        { value: s },
        N.createElement(
          Jv.Provider,
          { value: j.current },
          N.createElement(
            lh.Provider,
            { value: h },
            N.createElement(
              YE,
              {
                basename: G,
                location: s.location,
                navigationType: s.historyAction,
                navigator: Q,
              },
              N.createElement(VE, {
                routes: a.routes,
                future: a.future,
                state: s,
                unstable_onError: i,
              })
            )
          )
        )
      )
    ),
    null
  );
}
var VE = N.memo(QE);
function QE({ routes: a, future: n, state: i, unstable_onError: s }) {
  return OE(a, void 0, i, s, n);
}
function Cy({ to: a, replace: n, state: i, relative: s }) {
  Ne(
    sl(),
    "<Navigate> may be used only in the context of a <Router> component."
  );
  let { static: u } = N.useContext(Vn);
  St(
    !u,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change."
  );
  let { matches: c } = N.useContext(Cn),
    { pathname: d } = ja(),
    h = e0(),
    p = zo(a, Do(c), d, s === "path"),
    m = JSON.stringify(p);
  return (
    N.useEffect(() => {
      h(JSON.parse(m), { replace: n, state: i, relative: s });
    }, [h, m, s, n, i]),
    null
  );
}
function KA(a) {
  return RE(a.context);
}
function it(a) {
  Ne(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function YE({
  basename: a = "/",
  children: n = null,
  location: i,
  navigationType: s = "POP",
  navigator: u,
  static: c = !1,
}) {
  Ne(
    !sl(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let d = a.replace(/^\/*/, "/"),
    h = N.useMemo(
      () => ({ basename: d, navigator: u, static: c, future: {} }),
      [d, u, c]
    );
  typeof i == "string" && (i = vr(i));
  let {
    pathname: p = "/",
    search: m = "",
    hash: g = "",
    state: v = null,
    key: S = "default",
  } = i,
    E = N.useMemo(() => {
      let T = _n(p, d);
      return T == null
        ? null
        : {
          location: { pathname: T, search: m, hash: g, state: v, key: S },
          navigationType: s,
        };
    }, [d, p, m, g, v, S, s]);
  return (
    St(
      E != null,
      `<Router basename="${d}"> is not able to match the URL "${p}${m}${g}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    E == null
      ? null
      : N.createElement(
        Vn.Provider,
        { value: h },
        N.createElement(Ho.Provider, { children: n, value: E })
      )
  );
}
function Ad(a, n = []) {
  let i = [];
  return (
    N.Children.forEach(a, (s, u) => {
      if (!N.isValidElement(s)) return;
      let c = [...n, u];
      if (s.type === N.Fragment) {
        i.push.apply(i, Ad(s.props.children, c));
        return;
      }
      Ne(
        s.type === it,
        `[${typeof s.type == "string" ? s.type : s.type.name
        }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
      ),
        Ne(
          !s.props.index || !s.props.children,
          "An index route cannot have child routes."
        );
      let d = {
        id: s.props.id || c.join("-"),
        caseSensitive: s.props.caseSensitive,
        element: s.props.element,
        Component: s.props.Component,
        index: s.props.index,
        path: s.props.path,
        loader: s.props.loader,
        action: s.props.action,
        hydrateFallbackElement: s.props.hydrateFallbackElement,
        HydrateFallback: s.props.HydrateFallback,
        errorElement: s.props.errorElement,
        ErrorBoundary: s.props.ErrorBoundary,
        hasErrorBoundary:
          s.props.hasErrorBoundary === !0 ||
          s.props.ErrorBoundary != null ||
          s.props.errorElement != null,
        shouldRevalidate: s.props.shouldRevalidate,
        handle: s.props.handle,
        lazy: s.props.lazy,
      };
      s.props.children && (d.children = Ad(s.props.children, c)), i.push(d);
    }),
    i
  );
}
var PE = Ad,
  go = "get",
  yo = "application/x-www-form-urlencoded";
function qo(a) {
  return a != null && typeof a.tagName == "string";
}
function GE(a) {
  return qo(a) && a.tagName.toLowerCase() === "button";
}
function KE(a) {
  return qo(a) && a.tagName.toLowerCase() === "form";
}
function $E(a) {
  return qo(a) && a.tagName.toLowerCase() === "input";
}
function XE(a) {
  return !!(a.metaKey || a.altKey || a.ctrlKey || a.shiftKey);
}
function kE(a, n) {
  return a.button === 0 && (!n || n === "_self") && !XE(a);
}
var co = null;
function ZE() {
  if (co === null)
    try {
      new FormData(document.createElement("form"), 0), (co = !1);
    } catch {
      co = !0;
    }
  return co;
}
var JE = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function fd(a) {
  return a != null && !JE.has(a)
    ? (St(
      !1,
      `"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${yo}"`
    ),
      null)
    : a;
}
function WE(a, n) {
  let i, s, u, c, d;
  if (KE(a)) {
    let h = a.getAttribute("action");
    (s = h ? _n(h, n) : null),
      (i = a.getAttribute("method") || go),
      (u = fd(a.getAttribute("enctype")) || yo),
      (c = new FormData(a));
  } else if (GE(a) || ($E(a) && (a.type === "submit" || a.type === "image"))) {
    let h = a.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let p = a.getAttribute("formaction") || h.getAttribute("action");
    if (
      ((s = p ? _n(p, n) : null),
        (i = a.getAttribute("formmethod") || h.getAttribute("method") || go),
        (u =
          fd(a.getAttribute("formenctype")) ||
          fd(h.getAttribute("enctype")) ||
          yo),
        (c = new FormData(h, a)),
        !ZE())
    ) {
      let { name: m, type: g, value: v } = a;
      if (g === "image") {
        let S = m ? `${m}.` : "";
        c.append(`${S}x`, "0"), c.append(`${S}y`, "0");
      } else m && c.append(m, v);
    }
  } else {
    if (qo(a))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    (i = go), (s = null), (u = yo), (d = a);
  }
  return (
    c && u === "text/plain" && ((d = c), (c = void 0)),
    { action: s, method: i.toLowerCase(), encType: u, formData: c, body: d }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function ch(a, n) {
  if (a === !1 || a === null || typeof a > "u") throw new Error(n);
}
function IE(a, n, i) {
  let s =
    typeof a == "string"
      ? new URL(
        a,
        typeof window > "u" ? "server://singlefetch/" : window.location.origin
      )
      : a;
  return (
    s.pathname === "/"
      ? (s.pathname = `_root.${i}`)
      : n && _n(s.pathname, n) === "/"
        ? (s.pathname = `${n.replace(/\/$/, "")}/_root.${i}`)
        : (s.pathname = `${s.pathname.replace(/\/$/, "")}.${i}`),
    s
  );
}
async function ex(a, n) {
  if (a.id in n) return n[a.id];
  try {
    let i = await import(a.module);
    return (n[a.id] = i), i;
  } catch (i) {
    return (
      console.error(
        `Error loading route module \`${a.module}\`, reloading page...`
      ),
      console.error(i),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => { })
    );
  }
}
function tx(a) {
  return a == null
    ? !1
    : a.href == null
      ? a.rel === "preload" &&
      typeof a.imageSrcSet == "string" &&
      typeof a.imageSizes == "string"
      : typeof a.rel == "string" && typeof a.href == "string";
}
async function nx(a, n, i) {
  let s = await Promise.all(
    a.map(async (u) => {
      let c = n.routes[u.route.id];
      if (c) {
        let d = await ex(c, i);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return lx(
    s
      .flat(1)
      .filter(tx)
      .filter((u) => u.rel === "stylesheet" || u.rel === "preload")
      .map((u) =>
        u.rel === "stylesheet"
          ? { ...u, rel: "prefetch", as: "style" }
          : { ...u, rel: "prefetch" }
      )
  );
}
function jy(a, n, i, s, u, c) {
  let d = (p, m) => (i[m] ? p.route.id !== i[m].route.id : !0),
    h = (p, m) => {
      var g;
      return (
        i[m].pathname !== p.pathname ||
        (((g = i[m].route.path) == null ? void 0 : g.endsWith("*")) &&
          i[m].params["*"] !== p.params["*"])
      );
    };
  return c === "assets"
    ? n.filter((p, m) => d(p, m) || h(p, m))
    : c === "data"
      ? n.filter((p, m) => {
        var v;
        let g = s.routes[p.route.id];
        if (!g || !g.hasLoader) return !1;
        if (d(p, m) || h(p, m)) return !0;
        if (p.route.shouldRevalidate) {
          let S = p.route.shouldRevalidate({
            currentUrl: new URL(u.pathname + u.search + u.hash, window.origin),
            currentParams: ((v = i[0]) == null ? void 0 : v.params) || {},
            nextUrl: new URL(a, window.origin),
            nextParams: p.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof S == "boolean") return S;
        }
        return !0;
      })
      : [];
}
function ax(a, n, { includeHydrateFallback: i } = {}) {
  return rx(
    a
      .map((s) => {
        let u = n.routes[s.route.id];
        if (!u) return [];
        let c = [u.module];
        return (
          u.clientActionModule && (c = c.concat(u.clientActionModule)),
          u.clientLoaderModule && (c = c.concat(u.clientLoaderModule)),
          i &&
          u.hydrateFallbackModule &&
          (c = c.concat(u.hydrateFallbackModule)),
          u.imports && (c = c.concat(u.imports)),
          c
        );
      })
      .flat(1)
  );
}
function rx(a) {
  return [...new Set(a)];
}
function ix(a) {
  let n = {},
    i = Object.keys(a).sort();
  for (let s of i) n[s] = a[s];
  return n;
}
function lx(a, n) {
  let i = new Set();
  return (
    new Set(n),
    a.reduce((s, u) => {
      let c = JSON.stringify(ix(u));
      return i.has(c) || (i.add(c), s.push({ key: c, link: u })), s;
    }, [])
  );
}
function n0() {
  let a = N.useContext(ri);
  return (
    ch(
      a,
      "You must render this element inside a <DataRouterContext.Provider> element"
    ),
    a
  );
}
function sx() {
  let a = N.useContext(Us);
  return (
    ch(
      a,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    ),
    a
  );
}
var fh = N.createContext(void 0);
fh.displayName = "FrameworkContext";
function a0() {
  let a = N.useContext(fh);
  return (
    ch(a, "You must render this element inside a <HydratedRouter> element"), a
  );
}
function ux(a, n) {
  let i = N.useContext(fh),
    [s, u] = N.useState(!1),
    [c, d] = N.useState(!1),
    {
      onFocus: h,
      onBlur: p,
      onMouseEnter: m,
      onMouseLeave: g,
      onTouchStart: v,
    } = n,
    S = N.useRef(null);
  N.useEffect(() => {
    if ((a === "render" && d(!0), a === "viewport")) {
      let j = (U) => {
        U.forEach((Q) => {
          d(Q.isIntersecting);
        });
      },
        A = new IntersectionObserver(j, { threshold: 0.5 });
      return (
        S.current && A.observe(S.current),
        () => {
          A.disconnect();
        }
      );
    }
  }, [a]),
    N.useEffect(() => {
      if (s) {
        let j = setTimeout(() => {
          d(!0);
        }, 100);
        return () => {
          clearTimeout(j);
        };
      }
    }, [s]);
  let E = () => {
    u(!0);
  },
    T = () => {
      u(!1), d(!1);
    };
  return i
    ? a !== "intent"
      ? [c, S, {}]
      : [
        c,
        S,
        {
          onFocus: ds(h, E),
          onBlur: ds(p, T),
          onMouseEnter: ds(m, E),
          onMouseLeave: ds(g, T),
          onTouchStart: ds(v, E),
        },
      ]
    : [!1, S, {}];
}
function ds(a, n) {
  return (i) => {
    a && a(i), i.defaultPrevented || n(i);
  };
}
function ox({ page: a, ...n }) {
  let { router: i } = n0(),
    s = N.useMemo(() => lr(i.routes, a, i.basename), [i.routes, a, i.basename]);
  return s ? N.createElement(fx, { page: a, matches: s, ...n }) : null;
}
function cx(a) {
  let { manifest: n, routeModules: i } = a0(),
    [s, u] = N.useState([]);
  return (
    N.useEffect(() => {
      let c = !1;
      return (
        nx(a, n, i).then((d) => {
          c || u(d);
        }),
        () => {
          c = !0;
        }
      );
    }, [a, n, i]),
    s
  );
}
function fx({ page: a, matches: n, ...i }) {
  let s = ja(),
    { manifest: u, routeModules: c } = a0(),
    { basename: d } = n0(),
    { loaderData: h, matches: p } = sx(),
    m = N.useMemo(() => jy(a, n, p, u, s, "data"), [a, n, p, u, s]),
    g = N.useMemo(() => jy(a, n, p, u, s, "assets"), [a, n, p, u, s]),
    v = N.useMemo(() => {
      if (a === s.pathname + s.search + s.hash) return [];
      let T = new Set(),
        j = !1;
      if (
        (n.forEach((U) => {
          var G;
          let Q = u.routes[U.route.id];
          !Q ||
            !Q.hasLoader ||
            ((!m.some(($) => $.route.id === U.route.id) &&
              U.route.id in h &&
              (G = c[U.route.id]) != null &&
              G.shouldRevalidate) ||
              Q.hasClientLoader
              ? (j = !0)
              : T.add(U.route.id));
        }),
          T.size === 0)
      )
        return [];
      let A = IE(a, d, "data");
      return (
        j &&
        T.size > 0 &&
        A.searchParams.set(
          "_routes",
          n
            .filter((U) => T.has(U.route.id))
            .map((U) => U.route.id)
            .join(",")
        ),
        [A.pathname + A.search]
      );
    }, [d, h, s, u, m, n, a, c]),
    S = N.useMemo(() => ax(g, u), [g, u]),
    E = cx(g);
  return N.createElement(
    N.Fragment,
    null,
    v.map((T) =>
      N.createElement("link", {
        key: T,
        rel: "prefetch",
        as: "fetch",
        href: T,
        ...i,
      })
    ),
    S.map((T) =>
      N.createElement("link", { key: T, rel: "modulepreload", href: T, ...i })
    ),
    E.map(({ key: T, link: j }) =>
      N.createElement("link", { key: T, nonce: i.nonce, ...j })
    )
  );
}
function dx(...a) {
  return (n) => {
    a.forEach((i) => {
      typeof i == "function" ? i(n) : i != null && (i.current = n);
    });
  };
}
var r0 =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  r0 && (window.__reactRouterVersion = "7.8.2");
} catch { }
function hx(a, n) {
  return JS({
    basename: n == null ? void 0 : n.basename,
    unstable_getContext: n == null ? void 0 : n.unstable_getContext,
    future: n == null ? void 0 : n.future,
    history: gS({ window: n == null ? void 0 : n.window }),
    hydrationData: mx(),
    routes: a,
    mapRouteProperties: HE,
    hydrationRouteProperties: qE,
    dataStrategy: n == null ? void 0 : n.dataStrategy,
    patchRoutesOnNavigation: n == null ? void 0 : n.patchRoutesOnNavigation,
    window: n == null ? void 0 : n.window,
  }).initialize();
}
function mx() {
  let a = window == null ? void 0 : window.__staticRouterHydrationData;
  return a && a.errors && (a = { ...a, errors: px(a.errors) }), a;
}
function px(a) {
  if (!a) return null;
  let n = Object.entries(a),
    i = {};
  for (let [s, u] of n)
    if (u && u.__type === "RouteErrorResponse")
      i[s] = new xo(u.status, u.statusText, u.data, u.internal === !0);
    else if (u && u.__type === "Error") {
      if (u.__subType) {
        let c = window[u.__subType];
        if (typeof c == "function")
          try {
            let d = new c(u.message);
            (d.stack = ""), (i[s] = d);
          } catch { }
      }
      if (i[s] == null) {
        let c = new Error(u.message);
        (c.stack = ""), (i[s] = c);
      }
    } else i[s] = u;
  return i;
}
var i0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  dh = N.forwardRef(function (
    {
      onClick: n,
      discover: i = "render",
      prefetch: s = "none",
      relative: u,
      reloadDocument: c,
      replace: d,
      state: h,
      target: p,
      to: m,
      preventScrollReset: g,
      viewTransition: v,
      ...S
    },
    E
  ) {
    let { basename: T } = N.useContext(Vn),
      j = typeof m == "string" && i0.test(m),
      A,
      U = !1;
    if (typeof m == "string" && j && ((A = m), r0))
      try {
        let te = new URL(window.location.href),
          ie = m.startsWith("//") ? new URL(te.protocol + m) : new URL(m),
          Ye = _n(ie.pathname, T);
        ie.origin === te.origin && Ye != null
          ? (m = Ye + ie.search + ie.hash)
          : (U = !0);
      } catch {
        St(
          !1,
          `<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    let Q = EE(m, { relative: u }),
      [G, $, X] = ux(s, S),
      L = bx(m, {
        replace: d,
        state: h,
        target: p,
        preventScrollReset: g,
        relative: u,
        viewTransition: v,
      });
    function ae(te) {
      n && n(te), te.defaultPrevented || L(te);
    }
    let le = N.createElement("a", {
      ...S,
      ...X,
      href: A || Q,
      onClick: U || c ? n : ae,
      ref: dx(E, $),
      target: p,
      "data-discover": !j && i === "render" ? "true" : void 0,
    });
    return G && !j
      ? N.createElement(N.Fragment, null, le, N.createElement(ox, { page: Q }))
      : le;
  });
dh.displayName = "Link";
var gx = N.forwardRef(function (
  {
    "aria-current": n = "page",
    caseSensitive: i = !1,
    className: s = "",
    end: u = !1,
    style: c,
    to: d,
    viewTransition: h,
    children: p,
    ...m
  },
  g
) {
  let v = Ds(d, { relative: m.relative }),
    S = ja(),
    E = N.useContext(Us),
    { navigator: T, basename: j } = N.useContext(Vn),
    A = E != null && Rx(v) && h === !0,
    U = T.encodeLocation ? T.encodeLocation(v).pathname : v.pathname,
    Q = S.pathname,
    G =
      E && E.navigation && E.navigation.location
        ? E.navigation.location.pathname
        : null;
  i ||
    ((Q = Q.toLowerCase()),
      (G = G ? G.toLowerCase() : null),
      (U = U.toLowerCase())),
    G && j && (G = _n(G, j) || G);
  const $ = U !== "/" && U.endsWith("/") ? U.length - 1 : U.length;
  let X = Q === U || (!u && Q.startsWith(U) && Q.charAt($) === "/"),
    L =
      G != null &&
      (G === U || (!u && G.startsWith(U) && G.charAt(U.length) === "/")),
    ae = { isActive: X, isPending: L, isTransitioning: A },
    le = X ? n : void 0,
    te;
  typeof s == "function"
    ? (te = s(ae))
    : (te = [
      s,
      X ? "active" : null,
      L ? "pending" : null,
      A ? "transitioning" : null,
    ]
      .filter(Boolean)
      .join(" "));
  let ie = typeof c == "function" ? c(ae) : c;
  return N.createElement(
    dh,
    {
      ...m,
      "aria-current": le,
      className: te,
      ref: g,
      style: ie,
      to: d,
      viewTransition: h,
    },
    typeof p == "function" ? p(ae) : p
  );
});
gx.displayName = "NavLink";
var yx = N.forwardRef(
  (
    {
      discover: a = "render",
      fetcherKey: n,
      navigate: i,
      reloadDocument: s,
      replace: u,
      state: c,
      method: d = go,
      action: h,
      onSubmit: p,
      relative: m,
      preventScrollReset: g,
      viewTransition: v,
      ...S
    },
    E
  ) => {
    let T = xx(),
      j = Tx(h, { relative: m }),
      A = d.toLowerCase() === "get" ? "get" : "post",
      U = typeof h == "string" && i0.test(h),
      Q = (G) => {
        if ((p && p(G), G.defaultPrevented)) return;
        G.preventDefault();
        let $ = G.nativeEvent.submitter,
          X = ($ == null ? void 0 : $.getAttribute("formmethod")) || d;
        T($ || G.currentTarget, {
          fetcherKey: n,
          method: X,
          navigate: i,
          replace: u,
          state: c,
          relative: m,
          preventScrollReset: g,
          viewTransition: v,
        });
      };
    return N.createElement("form", {
      ref: E,
      method: A,
      action: j,
      onSubmit: s ? p : Q,
      ...S,
      "data-discover": !U && a === "render" ? "true" : void 0,
    });
  }
);
yx.displayName = "Form";
function vx(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function l0(a) {
  let n = N.useContext(ri);
  return Ne(n, vx(a)), n;
}
function bx(
  a,
  {
    target: n,
    replace: i,
    state: s,
    preventScrollReset: u,
    relative: c,
    viewTransition: d,
  } = {}
) {
  let h = e0(),
    p = ja(),
    m = Ds(a, { relative: c });
  return N.useCallback(
    (g) => {
      if (kE(g, n)) {
        g.preventDefault();
        let v = i !== void 0 ? i : yr(p) === yr(m);
        h(a, {
          replace: v,
          state: s,
          preventScrollReset: u,
          relative: c,
          viewTransition: d,
        });
      }
    },
    [p, h, m, i, s, n, a, u, c, d]
  );
}
var Sx = 0,
  Ex = () => `__${String(++Sx)}__`;
function xx() {
  let { router: a } = l0("useSubmit"),
    { basename: n } = N.useContext(Vn),
    i = UE();
  return N.useCallback(
    async (s, u = {}) => {
      let { action: c, method: d, encType: h, formData: p, body: m } = WE(s, n);
      if (u.navigate === !1) {
        let g = u.fetcherKey || Ex();
        await a.fetch(g, i, u.action || c, {
          preventScrollReset: u.preventScrollReset,
          formData: p,
          body: m,
          formMethod: u.method || d,
          formEncType: u.encType || h,
          flushSync: u.flushSync,
        });
      } else
        await a.navigate(u.action || c, {
          preventScrollReset: u.preventScrollReset,
          formData: p,
          body: m,
          formMethod: u.method || d,
          formEncType: u.encType || h,
          replace: u.replace,
          state: u.state,
          fromRouteId: i,
          flushSync: u.flushSync,
          viewTransition: u.viewTransition,
        });
    },
    [a, n, i]
  );
}
function Tx(a, { relative: n } = {}) {
  let { basename: i } = N.useContext(Vn),
    s = N.useContext(Cn);
  Ne(s, "useFormAction must be used inside a RouteContext");
  let [u] = s.matches.slice(-1),
    c = { ...Ds(a || ".", { relative: n }) },
    d = ja();
  if (a == null) {
    c.search = d.search;
    let h = new URLSearchParams(c.search),
      p = h.getAll("index");
    if (p.some((g) => g === "")) {
      h.delete("index"),
        p.filter((v) => v).forEach((v) => h.append("index", v));
      let g = h.toString();
      c.search = g ? `?${g}` : "";
    }
  }
  return (
    (!a || a === ".") &&
    u.route.index &&
    (c.search = c.search ? c.search.replace(/^\?/, "?index&") : "?index"),
    i !== "/" && (c.pathname = c.pathname === "/" ? i : aa([i, c.pathname])),
    yr(c)
  );
}
function Rx(a, { relative: n } = {}) {
  let i = N.useContext(lh);
  Ne(
    i != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: s } = l0("useViewTransitionState"),
    u = Ds(a, { relative: n });
  if (!i.isTransitioning) return !1;
  let c = _n(i.currentLocation.pathname, s) || i.currentLocation.pathname,
    d = _n(i.nextLocation.pathname, s) || i.nextLocation.pathname;
  return Eo(u.pathname, d) != null || Eo(u.pathname, c) != null;
}
var Ox = Dv();
function wx(a) {
  return N.createElement(FE, { flushSync: Ox.flushSync, ...a });
}
const Ax = N.createContext(),
  we = (a) => typeof a == "string",
  hs = () => {
    let a, n;
    const i = new Promise((s, u) => {
      (a = s), (n = u);
    });
    return (i.resolve = a), (i.reject = n), i;
  },
  My = (a) => (a == null ? "" : "" + a),
  _x = (a, n, i) => {
    a.forEach((s) => {
      n[s] && (i[s] = n[s]);
    });
  },
  Cx = /###/g,
  Ny = (a) => (a && a.indexOf("###") > -1 ? a.replace(Cx, ".") : a),
  Ly = (a) => !a || we(a),
  bs = (a, n, i) => {
    const s = we(n) ? n.split(".") : n;
    let u = 0;
    for (; u < s.length - 1;) {
      if (Ly(a)) return {};
      const c = Ny(s[u]);
      !a[c] && i && (a[c] = new i()),
        Object.prototype.hasOwnProperty.call(a, c) ? (a = a[c]) : (a = {}),
        ++u;
    }
    return Ly(a) ? {} : { obj: a, k: Ny(s[u]) };
  },
  Uy = (a, n, i) => {
    const { obj: s, k: u } = bs(a, n, Object);
    if (s !== void 0 || n.length === 1) {
      s[u] = i;
      return;
    }
    let c = n[n.length - 1],
      d = n.slice(0, n.length - 1),
      h = bs(a, d, Object);
    for (; h.obj === void 0 && d.length;)
      (c = `${d[d.length - 1]}.${c}`),
        (d = d.slice(0, d.length - 1)),
        (h = bs(a, d, Object)),
        h != null &&
        h.obj &&
        typeof h.obj[`${h.k}.${c}`] < "u" &&
        (h.obj = void 0);
    h.obj[`${h.k}.${c}`] = i;
  },
  jx = (a, n, i, s) => {
    const { obj: u, k: c } = bs(a, n, Object);
    (u[c] = u[c] || []), u[c].push(i);
  },
  Ro = (a, n) => {
    const { obj: i, k: s } = bs(a, n);
    if (i && Object.prototype.hasOwnProperty.call(i, s)) return i[s];
  },
  Mx = (a, n, i) => {
    const s = Ro(a, i);
    return s !== void 0 ? s : Ro(n, i);
  },
  s0 = (a, n, i) => {
    for (const s in n)
      s !== "__proto__" &&
        s !== "constructor" &&
        (s in a
          ? we(a[s]) ||
            a[s] instanceof String ||
            we(n[s]) ||
            n[s] instanceof String
            ? i && (a[s] = n[s])
            : s0(a[s], n[s], i)
          : (a[s] = n[s]));
    return a;
  },
  Pi = (a) => a.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var Nx = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;",
};
const Lx = (a) => (we(a) ? a.replace(/[&<>"'\/]/g, (n) => Nx[n]) : a);
class Ux {
  constructor(n) {
    (this.capacity = n), (this.regExpMap = new Map()), (this.regExpQueue = []);
  }
  getRegExp(n) {
    const i = this.regExpMap.get(n);
    if (i !== void 0) return i;
    const s = new RegExp(n);
    return (
      this.regExpQueue.length === this.capacity &&
      this.regExpMap.delete(this.regExpQueue.shift()),
      this.regExpMap.set(n, s),
      this.regExpQueue.push(n),
      s
    );
  }
}
const Dx = [" ", ",", "?", "!", ";"],
  zx = new Ux(20),
  Hx = (a, n, i) => {
    (n = n || ""), (i = i || "");
    const s = Dx.filter((d) => n.indexOf(d) < 0 && i.indexOf(d) < 0);
    if (s.length === 0) return !0;
    const u = zx.getRegExp(
      `(${s.map((d) => (d === "?" ? "\\?" : d)).join("|")})`
    );
    let c = !u.test(a);
    if (!c) {
      const d = a.indexOf(i);
      d > 0 && !u.test(a.substring(0, d)) && (c = !0);
    }
    return c;
  },
  _d = (a, n, i = ".") => {
    if (!a) return;
    if (a[n]) return Object.prototype.hasOwnProperty.call(a, n) ? a[n] : void 0;
    const s = n.split(i);
    let u = a;
    for (let c = 0; c < s.length;) {
      if (!u || typeof u != "object") return;
      let d,
        h = "";
      for (let p = c; p < s.length; ++p)
        if ((p !== c && (h += i), (h += s[p]), (d = u[h]), d !== void 0)) {
          if (
            ["string", "number", "boolean"].indexOf(typeof d) > -1 &&
            p < s.length - 1
          )
            continue;
          c += p - c + 1;
          break;
        }
      u = d;
    }
    return u;
  },
  Ts = (a) => (a == null ? void 0 : a.replace("_", "-")),
  qx = {
    type: "logger",
    log(a) {
      this.output("log", a);
    },
    warn(a) {
      this.output("warn", a);
    },
    error(a) {
      this.output("error", a);
    },
    output(a, n) {
      var i, s;
      (s =
        (i = console == null ? void 0 : console[a]) == null
          ? void 0
          : i.apply) == null || s.call(i, console, n);
    },
  };
class Oo {
  constructor(n, i = {}) {
    this.init(n, i);
  }
  init(n, i = {}) {
    (this.prefix = i.prefix || "i18next:"),
      (this.logger = n || qx),
      (this.options = i),
      (this.debug = i.debug);
  }
  log(...n) {
    return this.forward(n, "log", "", !0);
  }
  warn(...n) {
    return this.forward(n, "warn", "", !0);
  }
  error(...n) {
    return this.forward(n, "error", "");
  }
  deprecate(...n) {
    return this.forward(n, "warn", "WARNING DEPRECATED: ", !0);
  }
  forward(n, i, s, u) {
    return u && !this.debug
      ? null
      : (we(n[0]) && (n[0] = `${s}${this.prefix} ${n[0]}`), this.logger[i](n));
  }
  create(n) {
    return new Oo(this.logger, {
      prefix: `${this.prefix}:${n}:`,
      ...this.options,
    });
  }
  clone(n) {
    return (
      (n = n || this.options),
      (n.prefix = n.prefix || this.prefix),
      new Oo(this.logger, n)
    );
  }
}
var na = new Oo();
class Bo {
  constructor() {
    this.observers = {};
  }
  on(n, i) {
    return (
      n.split(" ").forEach((s) => {
        this.observers[s] || (this.observers[s] = new Map());
        const u = this.observers[s].get(i) || 0;
        this.observers[s].set(i, u + 1);
      }),
      this
    );
  }
  off(n, i) {
    if (this.observers[n]) {
      if (!i) {
        delete this.observers[n];
        return;
      }
      this.observers[n].delete(i);
    }
  }
  emit(n, ...i) {
    this.observers[n] &&
      Array.from(this.observers[n].entries()).forEach(([u, c]) => {
        for (let d = 0; d < c; d++) u(...i);
      }),
      this.observers["*"] &&
      Array.from(this.observers["*"].entries()).forEach(([u, c]) => {
        for (let d = 0; d < c; d++) u.apply(u, [n, ...i]);
      });
  }
}
class Dy extends Bo {
  constructor(n, i = { ns: ["translation"], defaultNS: "translation" }) {
    super(),
      (this.data = n || {}),
      (this.options = i),
      this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
      this.options.ignoreJSONStructure === void 0 &&
      (this.options.ignoreJSONStructure = !0);
  }
  addNamespaces(n) {
    this.options.ns.indexOf(n) < 0 && this.options.ns.push(n);
  }
  removeNamespaces(n) {
    const i = this.options.ns.indexOf(n);
    i > -1 && this.options.ns.splice(i, 1);
  }
  getResource(n, i, s, u = {}) {
    var m, g;
    const c =
      u.keySeparator !== void 0 ? u.keySeparator : this.options.keySeparator,
      d =
        u.ignoreJSONStructure !== void 0
          ? u.ignoreJSONStructure
          : this.options.ignoreJSONStructure;
    let h;
    n.indexOf(".") > -1
      ? (h = n.split("."))
      : ((h = [n, i]),
        s &&
        (Array.isArray(s)
          ? h.push(...s)
          : we(s) && c
            ? h.push(...s.split(c))
            : h.push(s)));
    const p = Ro(this.data, h);
    return (
      !p &&
      !i &&
      !s &&
      n.indexOf(".") > -1 &&
      ((n = h[0]), (i = h[1]), (s = h.slice(2).join("."))),
      p || !d || !we(s)
        ? p
        : _d(
          (g = (m = this.data) == null ? void 0 : m[n]) == null
            ? void 0
            : g[i],
          s,
          c
        )
    );
  }
  addResource(n, i, s, u, c = { silent: !1 }) {
    const d =
      c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator;
    let h = [n, i];
    s && (h = h.concat(d ? s.split(d) : s)),
      n.indexOf(".") > -1 && ((h = n.split(".")), (u = i), (i = h[1])),
      this.addNamespaces(i),
      Uy(this.data, h, u),
      c.silent || this.emit("added", n, i, s, u);
  }
  addResources(n, i, s, u = { silent: !1 }) {
    for (const c in s)
      (we(s[c]) || Array.isArray(s[c])) &&
        this.addResource(n, i, c, s[c], { silent: !0 });
    u.silent || this.emit("added", n, i, s);
  }
  addResourceBundle(n, i, s, u, c, d = { silent: !1, skipCopy: !1 }) {
    let h = [n, i];
    n.indexOf(".") > -1 && ((h = n.split(".")), (u = s), (s = i), (i = h[1])),
      this.addNamespaces(i);
    let p = Ro(this.data, h) || {};
    d.skipCopy || (s = JSON.parse(JSON.stringify(s))),
      u ? s0(p, s, c) : (p = { ...p, ...s }),
      Uy(this.data, h, p),
      d.silent || this.emit("added", n, i, s);
  }
  removeResourceBundle(n, i) {
    this.hasResourceBundle(n, i) && delete this.data[n][i],
      this.removeNamespaces(i),
      this.emit("removed", n, i);
  }
  hasResourceBundle(n, i) {
    return this.getResource(n, i) !== void 0;
  }
  getResourceBundle(n, i) {
    return i || (i = this.options.defaultNS), this.getResource(n, i);
  }
  getDataByLanguage(n) {
    return this.data[n];
  }
  hasLanguageSomeTranslations(n) {
    const i = this.getDataByLanguage(n);
    return !!((i && Object.keys(i)) || []).find(
      (u) => i[u] && Object.keys(i[u]).length > 0
    );
  }
  toJSON() {
    return this.data;
  }
}
var u0 = {
  processors: {},
  addPostProcessor(a) {
    this.processors[a.name] = a;
  },
  handle(a, n, i, s, u) {
    return (
      a.forEach((c) => {
        var d;
        n =
          ((d = this.processors[c]) == null ? void 0 : d.process(n, i, s, u)) ??
          n;
      }),
      n
    );
  },
};
const o0 = Symbol("i18next/PATH_KEY");
function Bx() {
  const a = [],
    n = Object.create(null);
  let i;
  return (
    (n.get = (s, u) => {
      var c;
      return (
        (c = i == null ? void 0 : i.revoke) == null || c.call(i),
        u === o0 ? a : (a.push(u), (i = Proxy.revocable(s, n)), i.proxy)
      );
    }),
    Proxy.revocable(Object.create(null), n).proxy
  );
}
function Cd(a, n) {
  const { [o0]: i } = a(Bx());
  return i.join((n == null ? void 0 : n.keySeparator) ?? ".");
}
const zy = {},
  Hy = (a) => !we(a) && typeof a != "boolean" && typeof a != "number";
class wo extends Bo {
  constructor(n, i = {}) {
    super(),
      _x(
        [
          "resourceStore",
          "languageUtils",
          "pluralResolver",
          "interpolator",
          "backendConnector",
          "i18nFormat",
          "utils",
        ],
        n,
        this
      ),
      (this.options = i),
      this.options.keySeparator === void 0 && (this.options.keySeparator = "."),
      (this.logger = na.create("translator"));
  }
  changeLanguage(n) {
    n && (this.language = n);
  }
  exists(n, i = { interpolation: {} }) {
    const s = { ...i };
    if (n == null) return !1;
    const u = this.resolve(n, s);
    return (u == null ? void 0 : u.res) !== void 0;
  }
  extractFromKey(n, i) {
    let s = i.nsSeparator !== void 0 ? i.nsSeparator : this.options.nsSeparator;
    s === void 0 && (s = ":");
    const u =
      i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator;
    let c = i.ns || this.options.defaultNS || [];
    const d = s && n.indexOf(s) > -1,
      h =
        !this.options.userDefinedKeySeparator &&
        !i.keySeparator &&
        !this.options.userDefinedNsSeparator &&
        !i.nsSeparator &&
        !Hx(n, s, u);
    if (d && !h) {
      const p = n.match(this.interpolator.nestingRegexp);
      if (p && p.length > 0) return { key: n, namespaces: we(c) ? [c] : c };
      const m = n.split(s);
      (s !== u || (s === u && this.options.ns.indexOf(m[0]) > -1)) &&
        (c = m.shift()),
        (n = m.join(u));
    }
    return { key: n, namespaces: we(c) ? [c] : c };
  }
  translate(n, i, s) {
    let u = typeof i == "object" ? { ...i } : i;
    if (
      (typeof u != "object" &&
        this.options.overloadTranslationOptionHandler &&
        (u = this.options.overloadTranslationOptionHandler(arguments)),
        typeof u == "object" && (u = { ...u }),
        u || (u = {}),
        n == null)
    )
      return "";
    typeof n == "function" && (n = Cd(n, { ...this.options, ...u })),
      Array.isArray(n) || (n = [String(n)]);
    const c =
      u.returnDetails !== void 0
        ? u.returnDetails
        : this.options.returnDetails,
      d =
        u.keySeparator !== void 0 ? u.keySeparator : this.options.keySeparator,
      { key: h, namespaces: p } = this.extractFromKey(n[n.length - 1], u),
      m = p[p.length - 1];
    let g = u.nsSeparator !== void 0 ? u.nsSeparator : this.options.nsSeparator;
    g === void 0 && (g = ":");
    const v = u.lng || this.language,
      S = u.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
    if ((v == null ? void 0 : v.toLowerCase()) === "cimode")
      return S
        ? c
          ? {
            res: `${m}${g}${h}`,
            usedKey: h,
            exactUsedKey: h,
            usedLng: v,
            usedNS: m,
            usedParams: this.getUsedParamsDetails(u),
          }
          : `${m}${g}${h}`
        : c
          ? {
            res: h,
            usedKey: h,
            exactUsedKey: h,
            usedLng: v,
            usedNS: m,
            usedParams: this.getUsedParamsDetails(u),
          }
          : h;
    const E = this.resolve(n, u);
    let T = E == null ? void 0 : E.res;
    const j = (E == null ? void 0 : E.usedKey) || h,
      A = (E == null ? void 0 : E.exactUsedKey) || h,
      U = ["[object Number]", "[object Function]", "[object RegExp]"],
      Q = u.joinArrays !== void 0 ? u.joinArrays : this.options.joinArrays,
      G = !this.i18nFormat || this.i18nFormat.handleAsObject,
      $ = u.count !== void 0 && !we(u.count),
      X = wo.hasDefaultValue(u),
      L = $ ? this.pluralResolver.getSuffix(v, u.count, u) : "",
      ae =
        u.ordinal && $
          ? this.pluralResolver.getSuffix(v, u.count, { ordinal: !1 })
          : "",
      le = $ && !u.ordinal && u.count === 0,
      te =
        (le && u[`defaultValue${this.options.pluralSeparator}zero`]) ||
        u[`defaultValue${L}`] ||
        u[`defaultValue${ae}`] ||
        u.defaultValue;
    let ie = T;
    G && !T && X && (ie = te);
    const Ye = Hy(ie),
      Pe = Object.prototype.toString.apply(ie);
    if (G && ie && Ye && U.indexOf(Pe) < 0 && !(we(Q) && Array.isArray(ie))) {
      if (!u.returnObjects && !this.options.returnObjects) {
        this.options.returnedObjectHandler ||
          this.logger.warn(
            "accessing an object - but returnObjects options is not enabled!"
          );
        const Ke = this.options.returnedObjectHandler
          ? this.options.returnedObjectHandler(j, ie, { ...u, ns: p })
          : `key '${h} (${this.language})' returned an object instead of string.`;
        return c
          ? ((E.res = Ke), (E.usedParams = this.getUsedParamsDetails(u)), E)
          : Ke;
      }
      if (d) {
        const Ke = Array.isArray(ie),
          Oe = Ke ? [] : {},
          Le = Ke ? A : j;
        for (const q in ie)
          if (Object.prototype.hasOwnProperty.call(ie, q)) {
            const W = `${Le}${d}${q}`;
            X && !T
              ? (Oe[q] = this.translate(W, {
                ...u,
                defaultValue: Hy(te) ? te[q] : void 0,
                joinArrays: !1,
                ns: p,
              }))
              : (Oe[q] = this.translate(W, { ...u, joinArrays: !1, ns: p })),
              Oe[q] === W && (Oe[q] = ie[q]);
          }
        T = Oe;
      }
    } else if (G && we(Q) && Array.isArray(T))
      (T = T.join(Q)), T && (T = this.extendTranslation(T, n, u, s));
    else {
      let Ke = !1,
        Oe = !1;
      !this.isValidLookup(T) && X && ((Ke = !0), (T = te)),
        this.isValidLookup(T) || ((Oe = !0), (T = h));
      const q =
        (u.missingKeyNoValueFallbackToKey ||
          this.options.missingKeyNoValueFallbackToKey) &&
          Oe
          ? void 0
          : T,
        W = X && te !== T && this.options.updateMissing;
      if (Oe || Ke || W) {
        if (
          (this.logger.log(W ? "updateKey" : "missingKey", v, m, h, W ? te : T),
            d)
        ) {
          const P = this.resolve(h, { ...u, keySeparator: !1 });
          P &&
            P.res &&
            this.logger.warn(
              "Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format."
            );
        }
        let re = [];
        const Te = this.languageUtils.getFallbackCodes(
          this.options.fallbackLng,
          u.lng || this.language
        );
        if (this.options.saveMissingTo === "fallback" && Te && Te[0])
          for (let P = 0; P < Te.length; P++) re.push(Te[P]);
        else
          this.options.saveMissingTo === "all"
            ? (re = this.languageUtils.toResolveHierarchy(
              u.lng || this.language
            ))
            : re.push(u.lng || this.language);
        const O = (P, ne, I) => {
          var Ue;
          const ce = X && I !== T ? I : q;
          this.options.missingKeyHandler
            ? this.options.missingKeyHandler(P, m, ne, ce, W, u)
            : (Ue = this.backendConnector) != null &&
            Ue.saveMissing &&
            this.backendConnector.saveMissing(P, m, ne, ce, W, u),
            this.emit("missingKey", P, m, ne, T);
        };
        this.options.saveMissing &&
          (this.options.saveMissingPlurals && $
            ? re.forEach((P) => {
              const ne = this.pluralResolver.getSuffixes(P, u);
              le &&
                u[`defaultValue${this.options.pluralSeparator}zero`] &&
                ne.indexOf(`${this.options.pluralSeparator}zero`) < 0 &&
                ne.push(`${this.options.pluralSeparator}zero`),
                ne.forEach((I) => {
                  O([P], h + I, u[`defaultValue${I}`] || te);
                });
            })
            : O(re, h, te));
      }
      (T = this.extendTranslation(T, n, u, E, s)),
        Oe &&
        T === h &&
        this.options.appendNamespaceToMissingKey &&
        (T = `${m}${g}${h}`),
        (Oe || Ke) &&
        this.options.parseMissingKeyHandler &&
        (T = this.options.parseMissingKeyHandler(
          this.options.appendNamespaceToMissingKey ? `${m}${g}${h}` : h,
          Ke ? T : void 0,
          u
        ));
    }
    return c
      ? ((E.res = T), (E.usedParams = this.getUsedParamsDetails(u)), E)
      : T;
  }
  extendTranslation(n, i, s, u, c) {
    var p, m;
    if ((p = this.i18nFormat) != null && p.parse)
      n = this.i18nFormat.parse(
        n,
        { ...this.options.interpolation.defaultVariables, ...s },
        s.lng || this.language || u.usedLng,
        u.usedNS,
        u.usedKey,
        { resolved: u }
      );
    else if (!s.skipInterpolation) {
      s.interpolation &&
        this.interpolator.init({
          ...s,
          interpolation: { ...this.options.interpolation, ...s.interpolation },
        });
      const g =
        we(n) &&
        (((m = s == null ? void 0 : s.interpolation) == null
          ? void 0
          : m.skipOnVariables) !== void 0
          ? s.interpolation.skipOnVariables
          : this.options.interpolation.skipOnVariables);
      let v;
      if (g) {
        const E = n.match(this.interpolator.nestingRegexp);
        v = E && E.length;
      }
      let S = s.replace && !we(s.replace) ? s.replace : s;
      if (
        (this.options.interpolation.defaultVariables &&
          (S = { ...this.options.interpolation.defaultVariables, ...S }),
          (n = this.interpolator.interpolate(
            n,
            S,
            s.lng || this.language || u.usedLng,
            s
          )),
          g)
      ) {
        const E = n.match(this.interpolator.nestingRegexp),
          T = E && E.length;
        v < T && (s.nest = !1);
      }
      !s.lng && u && u.res && (s.lng = this.language || u.usedLng),
        s.nest !== !1 &&
        (n = this.interpolator.nest(
          n,
          (...E) =>
            (c == null ? void 0 : c[0]) === E[0] && !s.context
              ? (this.logger.warn(
                `It seems you are nesting recursively key: ${E[0]} in key: ${i[0]}`
              ),
                null)
              : this.translate(...E, i),
          s
        )),
        s.interpolation && this.interpolator.reset();
    }
    const d = s.postProcess || this.options.postProcess,
      h = we(d) ? [d] : d;
    return (
      n != null &&
      h != null &&
      h.length &&
      s.applyPostProcessor !== !1 &&
      (n = u0.handle(
        h,
        n,
        i,
        this.options && this.options.postProcessPassResolved
          ? {
            i18nResolved: {
              ...u,
              usedParams: this.getUsedParamsDetails(s),
            },
            ...s,
          }
          : s,
        this
      )),
      n
    );
  }
  resolve(n, i = {}) {
    let s, u, c, d, h;
    return (
      we(n) && (n = [n]),
      n.forEach((p) => {
        if (this.isValidLookup(s)) return;
        const m = this.extractFromKey(p, i),
          g = m.key;
        u = g;
        let v = m.namespaces;
        this.options.fallbackNS && (v = v.concat(this.options.fallbackNS));
        const S = i.count !== void 0 && !we(i.count),
          E = S && !i.ordinal && i.count === 0,
          T =
            i.context !== void 0 &&
            (we(i.context) || typeof i.context == "number") &&
            i.context !== "",
          j = i.lngs
            ? i.lngs
            : this.languageUtils.toResolveHierarchy(
              i.lng || this.language,
              i.fallbackLng
            );
        v.forEach((A) => {
          var U, Q;
          this.isValidLookup(s) ||
            ((h = A),
              !zy[`${j[0]}-${A}`] &&
              (U = this.utils) != null &&
              U.hasLoadedNamespace &&
              !((Q = this.utils) != null && Q.hasLoadedNamespace(h)) &&
              ((zy[`${j[0]}-${A}`] = !0),
                this.logger.warn(
                  `key "${u}" for languages "${j.join(
                    ", "
                  )}" won't get resolved as namespace "${h}" was not yet loaded`,
                  "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!"
                )),
              j.forEach((G) => {
                var L;
                if (this.isValidLookup(s)) return;
                d = G;
                const $ = [g];
                if ((L = this.i18nFormat) != null && L.addLookupKeys)
                  this.i18nFormat.addLookupKeys($, g, G, A, i);
                else {
                  let ae;
                  S && (ae = this.pluralResolver.getSuffix(G, i.count, i));
                  const le = `${this.options.pluralSeparator}zero`,
                    te = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                  if (
                    (S &&
                      (i.ordinal &&
                        ae.indexOf(te) === 0 &&
                        $.push(g + ae.replace(te, this.options.pluralSeparator)),
                        $.push(g + ae),
                        E && $.push(g + le)),
                      T)
                  ) {
                    const ie = `${g}${this.options.contextSeparator || "_"}${i.context
                      }`;
                    $.push(ie),
                      S &&
                      (i.ordinal &&
                        ae.indexOf(te) === 0 &&
                        $.push(
                          ie + ae.replace(te, this.options.pluralSeparator)
                        ),
                        $.push(ie + ae),
                        E && $.push(ie + le));
                  }
                }
                let X;
                for (; (X = $.pop());)
                  this.isValidLookup(s) ||
                    ((c = X), (s = this.getResource(G, A, X, i)));
              }));
        });
      }),
      { res: s, usedKey: u, exactUsedKey: c, usedLng: d, usedNS: h }
    );
  }
  isValidLookup(n) {
    return (
      n !== void 0 &&
      !(!this.options.returnNull && n === null) &&
      !(!this.options.returnEmptyString && n === "")
    );
  }
  getResource(n, i, s, u = {}) {
    var c;
    return (c = this.i18nFormat) != null && c.getResource
      ? this.i18nFormat.getResource(n, i, s, u)
      : this.resourceStore.getResource(n, i, s, u);
  }
  getUsedParamsDetails(n = {}) {
    const i = [
      "defaultValue",
      "ordinal",
      "context",
      "replace",
      "lng",
      "lngs",
      "fallbackLng",
      "ns",
      "keySeparator",
      "nsSeparator",
      "returnObjects",
      "returnDetails",
      "joinArrays",
      "postProcess",
      "interpolation",
    ],
      s = n.replace && !we(n.replace);
    let u = s ? n.replace : n;
    if (
      (s && typeof n.count < "u" && (u.count = n.count),
        this.options.interpolation.defaultVariables &&
        (u = { ...this.options.interpolation.defaultVariables, ...u }),
        !s)
    ) {
      u = { ...u };
      for (const c of i) delete u[c];
    }
    return u;
  }
  static hasDefaultValue(n) {
    const i = "defaultValue";
    for (const s in n)
      if (
        Object.prototype.hasOwnProperty.call(n, s) &&
        i === s.substring(0, i.length) &&
        n[s] !== void 0
      )
        return !0;
    return !1;
  }
}
class qy {
  constructor(n) {
    (this.options = n),
      (this.supportedLngs = this.options.supportedLngs || !1),
      (this.logger = na.create("languageUtils"));
  }
  getScriptPartFromCode(n) {
    if (((n = Ts(n)), !n || n.indexOf("-") < 0)) return null;
    const i = n.split("-");
    return i.length === 2 || (i.pop(), i[i.length - 1].toLowerCase() === "x")
      ? null
      : this.formatLanguageCode(i.join("-"));
  }
  getLanguagePartFromCode(n) {
    if (((n = Ts(n)), !n || n.indexOf("-") < 0)) return n;
    const i = n.split("-");
    return this.formatLanguageCode(i[0]);
  }
  formatLanguageCode(n) {
    if (we(n) && n.indexOf("-") > -1) {
      let i;
      try {
        i = Intl.getCanonicalLocales(n)[0];
      } catch { }
      return (
        i && this.options.lowerCaseLng && (i = i.toLowerCase()),
        i || (this.options.lowerCaseLng ? n.toLowerCase() : n)
      );
    }
    return this.options.cleanCode || this.options.lowerCaseLng
      ? n.toLowerCase()
      : n;
  }
  isSupportedCode(n) {
    return (
      (this.options.load === "languageOnly" ||
        this.options.nonExplicitSupportedLngs) &&
      (n = this.getLanguagePartFromCode(n)),
      !this.supportedLngs ||
      !this.supportedLngs.length ||
      this.supportedLngs.indexOf(n) > -1
    );
  }
  getBestMatchFromCodes(n) {
    if (!n) return null;
    let i;
    return (
      n.forEach((s) => {
        if (i) return;
        const u = this.formatLanguageCode(s);
        (!this.options.supportedLngs || this.isSupportedCode(u)) && (i = u);
      }),
      !i &&
      this.options.supportedLngs &&
      n.forEach((s) => {
        if (i) return;
        const u = this.getScriptPartFromCode(s);
        if (this.isSupportedCode(u)) return (i = u);
        const c = this.getLanguagePartFromCode(s);
        if (this.isSupportedCode(c)) return (i = c);
        i = this.options.supportedLngs.find((d) => {
          if (d === c) return d;
          if (
            !(d.indexOf("-") < 0 && c.indexOf("-") < 0) &&
            ((d.indexOf("-") > 0 &&
              c.indexOf("-") < 0 &&
              d.substring(0, d.indexOf("-")) === c) ||
              (d.indexOf(c) === 0 && c.length > 1))
          )
            return d;
        });
      }),
      i || (i = this.getFallbackCodes(this.options.fallbackLng)[0]),
      i
    );
  }
  getFallbackCodes(n, i) {
    if (!n) return [];
    if (
      (typeof n == "function" && (n = n(i)),
        we(n) && (n = [n]),
        Array.isArray(n))
    )
      return n;
    if (!i) return n.default || [];
    let s = n[i];
    return (
      s || (s = n[this.getScriptPartFromCode(i)]),
      s || (s = n[this.formatLanguageCode(i)]),
      s || (s = n[this.getLanguagePartFromCode(i)]),
      s || (s = n.default),
      s || []
    );
  }
  toResolveHierarchy(n, i) {
    const s = this.getFallbackCodes(
      (i === !1 ? [] : i) || this.options.fallbackLng || [],
      n
    ),
      u = [],
      c = (d) => {
        d &&
          (this.isSupportedCode(d)
            ? u.push(d)
            : this.logger.warn(
              `rejecting language code not found in supportedLngs: ${d}`
            ));
      };
    return (
      we(n) && (n.indexOf("-") > -1 || n.indexOf("_") > -1)
        ? (this.options.load !== "languageOnly" &&
          c(this.formatLanguageCode(n)),
          this.options.load !== "languageOnly" &&
          this.options.load !== "currentOnly" &&
          c(this.getScriptPartFromCode(n)),
          this.options.load !== "currentOnly" &&
          c(this.getLanguagePartFromCode(n)))
        : we(n) && c(this.formatLanguageCode(n)),
      s.forEach((d) => {
        u.indexOf(d) < 0 && c(this.formatLanguageCode(d));
      }),
      u
    );
  }
}
const By = { zero: 0, one: 1, two: 2, few: 3, many: 4, other: 5 },
  Fy = {
    select: (a) => (a === 1 ? "one" : "other"),
    resolvedOptions: () => ({ pluralCategories: ["one", "other"] }),
  };
class Fx {
  constructor(n, i = {}) {
    (this.languageUtils = n),
      (this.options = i),
      (this.logger = na.create("pluralResolver")),
      (this.pluralRulesCache = {});
  }
  addRule(n, i) {
    this.rules[n] = i;
  }
  clearCache() {
    this.pluralRulesCache = {};
  }
  getRule(n, i = {}) {
    const s = Ts(n === "dev" ? "en" : n),
      u = i.ordinal ? "ordinal" : "cardinal",
      c = JSON.stringify({ cleanedCode: s, type: u });
    if (c in this.pluralRulesCache) return this.pluralRulesCache[c];
    let d;
    try {
      d = new Intl.PluralRules(s, { type: u });
    } catch {
      if (!Intl)
        return (
          this.logger.error("No Intl support, please use an Intl polyfill!"), Fy
        );
      if (!n.match(/-|_/)) return Fy;
      const p = this.languageUtils.getLanguagePartFromCode(n);
      d = this.getRule(p, i);
    }
    return (this.pluralRulesCache[c] = d), d;
  }
  needsPlural(n, i = {}) {
    let s = this.getRule(n, i);
    return (
      s || (s = this.getRule("dev", i)),
      (s == null ? void 0 : s.resolvedOptions().pluralCategories.length) > 1
    );
  }
  getPluralFormsOfKey(n, i, s = {}) {
    return this.getSuffixes(n, s).map((u) => `${i}${u}`);
  }
  getSuffixes(n, i = {}) {
    let s = this.getRule(n, i);
    return (
      s || (s = this.getRule("dev", i)),
      s
        ? s
          .resolvedOptions()
          .pluralCategories.sort((u, c) => By[u] - By[c])
          .map(
            (u) =>
              `${this.options.prepend}${i.ordinal ? `ordinal${this.options.prepend}` : ""
              }${u}`
          )
        : []
    );
  }
  getSuffix(n, i, s = {}) {
    const u = this.getRule(n, s);
    return u
      ? `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""
      }${u.select(i)}`
      : (this.logger.warn(`no plural rule found for: ${n}`),
        this.getSuffix("dev", i, s));
  }
}
const Vy = (a, n, i, s = ".", u = !0) => {
  let c = Mx(a, n, i);
  return (
    !c &&
    u &&
    we(i) &&
    ((c = _d(a, i, s)), c === void 0 && (c = _d(n, i, s))),
    c
  );
},
  dd = (a) => a.replace(/\$/g, "$$$$");
class Vx {
  constructor(n = {}) {
    var i;
    (this.logger = na.create("interpolator")),
      (this.options = n),
      (this.format =
        ((i = n == null ? void 0 : n.interpolation) == null
          ? void 0
          : i.format) || ((s) => s)),
      this.init(n);
  }
  init(n = {}) {
    n.interpolation || (n.interpolation = { escapeValue: !0 });
    const {
      escape: i,
      escapeValue: s,
      useRawValueToEscape: u,
      prefix: c,
      prefixEscaped: d,
      suffix: h,
      suffixEscaped: p,
      formatSeparator: m,
      unescapeSuffix: g,
      unescapePrefix: v,
      nestingPrefix: S,
      nestingPrefixEscaped: E,
      nestingSuffix: T,
      nestingSuffixEscaped: j,
      nestingOptionsSeparator: A,
      maxReplaces: U,
      alwaysFormat: Q,
    } = n.interpolation;
    (this.escape = i !== void 0 ? i : Lx),
      (this.escapeValue = s !== void 0 ? s : !0),
      (this.useRawValueToEscape = u !== void 0 ? u : !1),
      (this.prefix = c ? Pi(c) : d || "{{"),
      (this.suffix = h ? Pi(h) : p || "}}"),
      (this.formatSeparator = m || ","),
      (this.unescapePrefix = g ? "" : v || "-"),
      (this.unescapeSuffix = this.unescapePrefix ? "" : g || ""),
      (this.nestingPrefix = S ? Pi(S) : E || Pi("$t(")),
      (this.nestingSuffix = T ? Pi(T) : j || Pi(")")),
      (this.nestingOptionsSeparator = A || ","),
      (this.maxReplaces = U || 1e3),
      (this.alwaysFormat = Q !== void 0 ? Q : !1),
      this.resetRegExp();
  }
  reset() {
    this.options && this.init(this.options);
  }
  resetRegExp() {
    const n = (i, s) =>
      (i == null ? void 0 : i.source) === s
        ? ((i.lastIndex = 0), i)
        : new RegExp(s, "g");
    (this.regexp = n(this.regexp, `${this.prefix}(.+?)${this.suffix}`)),
      (this.regexpUnescape = n(
        this.regexpUnescape,
        `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`
      )),
      (this.nestingRegexp = n(
        this.nestingRegexp,
        `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`
      ));
  }
  interpolate(n, i, s, u) {
    var E;
    let c, d, h;
    const p =
      (this.options &&
        this.options.interpolation &&
        this.options.interpolation.defaultVariables) ||
      {},
      m = (T) => {
        if (T.indexOf(this.formatSeparator) < 0) {
          const Q = Vy(
            i,
            p,
            T,
            this.options.keySeparator,
            this.options.ignoreJSONStructure
          );
          return this.alwaysFormat
            ? this.format(Q, void 0, s, { ...u, ...i, interpolationkey: T })
            : Q;
        }
        const j = T.split(this.formatSeparator),
          A = j.shift().trim(),
          U = j.join(this.formatSeparator).trim();
        return this.format(
          Vy(
            i,
            p,
            A,
            this.options.keySeparator,
            this.options.ignoreJSONStructure
          ),
          U,
          s,
          { ...u, ...i, interpolationkey: A }
        );
      };
    this.resetRegExp();
    const g =
      (u == null ? void 0 : u.missingInterpolationHandler) ||
      this.options.missingInterpolationHandler,
      v =
        ((E = u == null ? void 0 : u.interpolation) == null
          ? void 0
          : E.skipOnVariables) !== void 0
          ? u.interpolation.skipOnVariables
          : this.options.interpolation.skipOnVariables;
    return (
      [
        { regex: this.regexpUnescape, safeValue: (T) => dd(T) },
        {
          regex: this.regexp,
          safeValue: (T) => (this.escapeValue ? dd(this.escape(T)) : dd(T)),
        },
      ].forEach((T) => {
        for (h = 0; (c = T.regex.exec(n));) {
          const j = c[1].trim();
          if (((d = m(j)), d === void 0))
            if (typeof g == "function") {
              const U = g(n, c, u);
              d = we(U) ? U : "";
            } else if (u && Object.prototype.hasOwnProperty.call(u, j)) d = "";
            else if (v) {
              d = c[0];
              continue;
            } else
              this.logger.warn(
                `missed to pass in variable ${j} for interpolating ${n}`
              ),
                (d = "");
          else !we(d) && !this.useRawValueToEscape && (d = My(d));
          const A = T.safeValue(d);
          if (
            ((n = n.replace(c[0], A)),
              v
                ? ((T.regex.lastIndex += d.length),
                  (T.regex.lastIndex -= c[0].length))
                : (T.regex.lastIndex = 0),
              h++,
              h >= this.maxReplaces)
          )
            break;
        }
      }),
      n
    );
  }
  nest(n, i, s = {}) {
    let u, c, d;
    const h = (p, m) => {
      const g = this.nestingOptionsSeparator;
      if (p.indexOf(g) < 0) return p;
      const v = p.split(new RegExp(`${g}[ ]*{`));
      let S = `{${v[1]}`;
      (p = v[0]), (S = this.interpolate(S, d));
      const E = S.match(/'/g),
        T = S.match(/"/g);
      ((((E == null ? void 0 : E.length) ?? 0) % 2 === 0 && !T) ||
        T.length % 2 !== 0) &&
        (S = S.replace(/'/g, '"'));
      try {
        (d = JSON.parse(S)), m && (d = { ...m, ...d });
      } catch (j) {
        return (
          this.logger.warn(
            `failed parsing options string in nesting for key ${p}`,
            j
          ),
          `${p}${g}${S}`
        );
      }
      return (
        d.defaultValue &&
        d.defaultValue.indexOf(this.prefix) > -1 &&
        delete d.defaultValue,
        p
      );
    };
    for (; (u = this.nestingRegexp.exec(n));) {
      let p = [];
      (d = { ...s }),
        (d = d.replace && !we(d.replace) ? d.replace : d),
        (d.applyPostProcessor = !1),
        delete d.defaultValue;
      const m = /{.*}/.test(u[1])
        ? u[1].lastIndexOf("}") + 1
        : u[1].indexOf(this.formatSeparator);
      if (
        (m !== -1 &&
          ((p = u[1]
            .slice(m)
            .split(this.formatSeparator)
            .map((g) => g.trim())
            .filter(Boolean)),
            (u[1] = u[1].slice(0, m))),
          (c = i(h.call(this, u[1].trim(), d), d)),
          c && u[0] === n && !we(c))
      )
        return c;
      we(c) || (c = My(c)),
        c ||
        (this.logger.warn(`missed to resolve ${u[1]} for nesting ${n}`),
          (c = "")),
        p.length &&
        (c = p.reduce(
          (g, v) =>
            this.format(g, v, s.lng, { ...s, interpolationkey: u[1].trim() }),
          c.trim()
        )),
        (n = n.replace(u[0], c)),
        (this.regexp.lastIndex = 0);
    }
    return n;
  }
}
const Qx = (a) => {
  let n = a.toLowerCase().trim();
  const i = {};
  if (a.indexOf("(") > -1) {
    const s = a.split("(");
    n = s[0].toLowerCase().trim();
    const u = s[1].substring(0, s[1].length - 1);
    n === "currency" && u.indexOf(":") < 0
      ? i.currency || (i.currency = u.trim())
      : n === "relativetime" && u.indexOf(":") < 0
        ? i.range || (i.range = u.trim())
        : u.split(";").forEach((d) => {
          if (d) {
            const [h, ...p] = d.split(":"),
              m = p
                .join(":")
                .trim()
                .replace(/^'+|'+$/g, ""),
              g = h.trim();
            i[g] || (i[g] = m),
              m === "false" && (i[g] = !1),
              m === "true" && (i[g] = !0),
              isNaN(m) || (i[g] = parseInt(m, 10));
          }
        });
  }
  return { formatName: n, formatOptions: i };
},
  Qy = (a) => {
    const n = {};
    return (i, s, u) => {
      let c = u;
      u &&
        u.interpolationkey &&
        u.formatParams &&
        u.formatParams[u.interpolationkey] &&
        u[u.interpolationkey] &&
        (c = { ...c, [u.interpolationkey]: void 0 });
      const d = s + JSON.stringify(c);
      let h = n[d];
      return h || ((h = a(Ts(s), u)), (n[d] = h)), h(i);
    };
  },
  Yx = (a) => (n, i, s) => a(Ts(i), s)(n);
class Px {
  constructor(n = {}) {
    (this.logger = na.create("formatter")), (this.options = n), this.init(n);
  }
  init(n, i = { interpolation: {} }) {
    this.formatSeparator = i.interpolation.formatSeparator || ",";
    const s = i.cacheInBuiltFormats ? Qy : Yx;
    this.formats = {
      number: s((u, c) => {
        const d = new Intl.NumberFormat(u, { ...c });
        return (h) => d.format(h);
      }),
      currency: s((u, c) => {
        const d = new Intl.NumberFormat(u, { ...c, style: "currency" });
        return (h) => d.format(h);
      }),
      datetime: s((u, c) => {
        const d = new Intl.DateTimeFormat(u, { ...c });
        return (h) => d.format(h);
      }),
      relativetime: s((u, c) => {
        const d = new Intl.RelativeTimeFormat(u, { ...c });
        return (h) => d.format(h, c.range || "day");
      }),
      list: s((u, c) => {
        const d = new Intl.ListFormat(u, { ...c });
        return (h) => d.format(h);
      }),
    };
  }
  add(n, i) {
    this.formats[n.toLowerCase().trim()] = i;
  }
  addCached(n, i) {
    this.formats[n.toLowerCase().trim()] = Qy(i);
  }
  format(n, i, s, u = {}) {
    const c = i.split(this.formatSeparator);
    if (
      c.length > 1 &&
      c[0].indexOf("(") > 1 &&
      c[0].indexOf(")") < 0 &&
      c.find((h) => h.indexOf(")") > -1)
    ) {
      const h = c.findIndex((p) => p.indexOf(")") > -1);
      c[0] = [c[0], ...c.splice(1, h)].join(this.formatSeparator);
    }
    return c.reduce((h, p) => {
      var v;
      const { formatName: m, formatOptions: g } = Qx(p);
      if (this.formats[m]) {
        let S = h;
        try {
          const E =
            ((v = u == null ? void 0 : u.formatParams) == null
              ? void 0
              : v[u.interpolationkey]) || {},
            T = E.locale || E.lng || u.locale || u.lng || s;
          S = this.formats[m](h, T, { ...g, ...u, ...E });
        } catch (E) {
          this.logger.warn(E);
        }
        return S;
      } else this.logger.warn(`there was no format function for ${m}`);
      return h;
    }, n);
  }
}
const Gx = (a, n) => {
  a.pending[n] !== void 0 && (delete a.pending[n], a.pendingCount--);
};
class Kx extends Bo {
  constructor(n, i, s, u = {}) {
    var c, d;
    super(),
      (this.backend = n),
      (this.store = i),
      (this.services = s),
      (this.languageUtils = s.languageUtils),
      (this.options = u),
      (this.logger = na.create("backendConnector")),
      (this.waitingReads = []),
      (this.maxParallelReads = u.maxParallelReads || 10),
      (this.readingCalls = 0),
      (this.maxRetries = u.maxRetries >= 0 ? u.maxRetries : 5),
      (this.retryTimeout = u.retryTimeout >= 1 ? u.retryTimeout : 350),
      (this.state = {}),
      (this.queue = []),
      (d = (c = this.backend) == null ? void 0 : c.init) == null ||
      d.call(c, s, u.backend, u);
  }
  queueLoad(n, i, s, u) {
    const c = {},
      d = {},
      h = {},
      p = {};
    return (
      n.forEach((m) => {
        let g = !0;
        i.forEach((v) => {
          const S = `${m}|${v}`;
          !s.reload && this.store.hasResourceBundle(m, v)
            ? (this.state[S] = 2)
            : this.state[S] < 0 ||
            (this.state[S] === 1
              ? d[S] === void 0 && (d[S] = !0)
              : ((this.state[S] = 1),
                (g = !1),
                d[S] === void 0 && (d[S] = !0),
                c[S] === void 0 && (c[S] = !0),
                p[v] === void 0 && (p[v] = !0)));
        }),
          g || (h[m] = !0);
      }),
      (Object.keys(c).length || Object.keys(d).length) &&
      this.queue.push({
        pending: d,
        pendingCount: Object.keys(d).length,
        loaded: {},
        errors: [],
        callback: u,
      }),
      {
        toLoad: Object.keys(c),
        pending: Object.keys(d),
        toLoadLanguages: Object.keys(h),
        toLoadNamespaces: Object.keys(p),
      }
    );
  }
  loaded(n, i, s) {
    const u = n.split("|"),
      c = u[0],
      d = u[1];
    i && this.emit("failedLoading", c, d, i),
      !i &&
      s &&
      this.store.addResourceBundle(c, d, s, void 0, void 0, { skipCopy: !0 }),
      (this.state[n] = i ? -1 : 2),
      i && s && (this.state[n] = 0);
    const h = {};
    this.queue.forEach((p) => {
      jx(p.loaded, [c], d),
        Gx(p, n),
        i && p.errors.push(i),
        p.pendingCount === 0 &&
        !p.done &&
        (Object.keys(p.loaded).forEach((m) => {
          h[m] || (h[m] = {});
          const g = p.loaded[m];
          g.length &&
            g.forEach((v) => {
              h[m][v] === void 0 && (h[m][v] = !0);
            });
        }),
          (p.done = !0),
          p.errors.length ? p.callback(p.errors) : p.callback());
    }),
      this.emit("loaded", h),
      (this.queue = this.queue.filter((p) => !p.done));
  }
  read(n, i, s, u = 0, c = this.retryTimeout, d) {
    if (!n.length) return d(null, {});
    if (this.readingCalls >= this.maxParallelReads) {
      this.waitingReads.push({
        lng: n,
        ns: i,
        fcName: s,
        tried: u,
        wait: c,
        callback: d,
      });
      return;
    }
    this.readingCalls++;
    const h = (m, g) => {
      if ((this.readingCalls--, this.waitingReads.length > 0)) {
        const v = this.waitingReads.shift();
        this.read(v.lng, v.ns, v.fcName, v.tried, v.wait, v.callback);
      }
      if (m && g && u < this.maxRetries) {
        setTimeout(() => {
          this.read.call(this, n, i, s, u + 1, c * 2, d);
        }, c);
        return;
      }
      d(m, g);
    },
      p = this.backend[s].bind(this.backend);
    if (p.length === 2) {
      try {
        const m = p(n, i);
        m && typeof m.then == "function"
          ? m.then((g) => h(null, g)).catch(h)
          : h(null, m);
      } catch (m) {
        h(m);
      }
      return;
    }
    return p(n, i, h);
  }
  prepareLoading(n, i, s = {}, u) {
    if (!this.backend)
      return (
        this.logger.warn(
          "No backend was added via i18next.use. Will not load resources."
        ),
        u && u()
      );
    we(n) && (n = this.languageUtils.toResolveHierarchy(n)), we(i) && (i = [i]);
    const c = this.queueLoad(n, i, s, u);
    if (!c.toLoad.length) return c.pending.length || u(), null;
    c.toLoad.forEach((d) => {
      this.loadOne(d);
    });
  }
  load(n, i, s) {
    this.prepareLoading(n, i, {}, s);
  }
  reload(n, i, s) {
    this.prepareLoading(n, i, { reload: !0 }, s);
  }
  loadOne(n, i = "") {
    const s = n.split("|"),
      u = s[0],
      c = s[1];
    this.read(u, c, "read", void 0, void 0, (d, h) => {
      d &&
        this.logger.warn(
          `${i}loading namespace ${c} for language ${u} failed`,
          d
        ),
        !d &&
        h &&
        this.logger.log(`${i}loaded namespace ${c} for language ${u}`, h),
        this.loaded(n, d, h);
    });
  }
  saveMissing(n, i, s, u, c, d = {}, h = () => { }) {
    var p, m, g, v, S;
    if (
      (m = (p = this.services) == null ? void 0 : p.utils) != null &&
      m.hasLoadedNamespace &&
      !(
        (v = (g = this.services) == null ? void 0 : g.utils) != null &&
        v.hasLoadedNamespace(i)
      )
    ) {
      this.logger.warn(
        `did not save key "${s}" as the namespace "${i}" was not yet loaded`,
        "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!"
      );
      return;
    }
    if (!(s == null || s === "")) {
      if ((S = this.backend) != null && S.create) {
        const E = { ...d, isUpdate: c },
          T = this.backend.create.bind(this.backend);
        if (T.length < 6)
          try {
            let j;
            T.length === 5 ? (j = T(n, i, s, u, E)) : (j = T(n, i, s, u)),
              j && typeof j.then == "function"
                ? j.then((A) => h(null, A)).catch(h)
                : h(null, j);
          } catch (j) {
            h(j);
          }
        else T(n, i, s, u, h, E);
      }
      !n || !n[0] || this.store.addResource(n[0], i, s, u);
    }
  }
}
const Yy = () => ({
  debug: !1,
  initAsync: !0,
  ns: ["translation"],
  defaultNS: ["translation"],
  fallbackLng: ["dev"],
  fallbackNS: !1,
  supportedLngs: !1,
  nonExplicitSupportedLngs: !1,
  load: "all",
  preload: !1,
  simplifyPluralSuffix: !0,
  keySeparator: ".",
  nsSeparator: ":",
  pluralSeparator: "_",
  contextSeparator: "_",
  partialBundledLanguages: !1,
  saveMissing: !1,
  updateMissing: !1,
  saveMissingTo: "fallback",
  saveMissingPlurals: !0,
  missingKeyHandler: !1,
  missingInterpolationHandler: !1,
  postProcess: !1,
  postProcessPassResolved: !1,
  returnNull: !1,
  returnEmptyString: !0,
  returnObjects: !1,
  joinArrays: !1,
  returnedObjectHandler: !1,
  parseMissingKeyHandler: !1,
  appendNamespaceToMissingKey: !1,
  appendNamespaceToCIMode: !1,
  overloadTranslationOptionHandler: (a) => {
    let n = {};
    if (
      (typeof a[1] == "object" && (n = a[1]),
        we(a[1]) && (n.defaultValue = a[1]),
        we(a[2]) && (n.tDescription = a[2]),
        typeof a[2] == "object" || typeof a[3] == "object")
    ) {
      const i = a[3] || a[2];
      Object.keys(i).forEach((s) => {
        n[s] = i[s];
      });
    }
    return n;
  },
  interpolation: {
    escapeValue: !0,
    format: (a) => a,
    prefix: "{{",
    suffix: "}}",
    formatSeparator: ",",
    unescapePrefix: "-",
    nestingPrefix: "$t(",
    nestingSuffix: ")",
    nestingOptionsSeparator: ",",
    maxReplaces: 1e3,
    skipOnVariables: !0,
  },
  cacheInBuiltFormats: !0,
}),
  Py = (a) => {
    var n, i;
    return (
      we(a.ns) && (a.ns = [a.ns]),
      we(a.fallbackLng) && (a.fallbackLng = [a.fallbackLng]),
      we(a.fallbackNS) && (a.fallbackNS = [a.fallbackNS]),
      ((i = (n = a.supportedLngs) == null ? void 0 : n.indexOf) == null
        ? void 0
        : i.call(n, "cimode")) < 0 &&
      (a.supportedLngs = a.supportedLngs.concat(["cimode"])),
      typeof a.initImmediate == "boolean" && (a.initAsync = a.initImmediate),
      a
    );
  },
  fo = () => { },
  $x = (a) => {
    Object.getOwnPropertyNames(Object.getPrototypeOf(a)).forEach((i) => {
      typeof a[i] == "function" && (a[i] = a[i].bind(a));
    });
  };
class Rs extends Bo {
  constructor(n = {}, i) {
    if (
      (super(),
        (this.options = Py(n)),
        (this.services = {}),
        (this.logger = na),
        (this.modules = { external: [] }),
        $x(this),
        i && !this.isInitialized && !n.isClone)
    ) {
      if (!this.options.initAsync) return this.init(n, i), this;
      setTimeout(() => {
        this.init(n, i);
      }, 0);
    }
  }
  init(n = {}, i) {
    (this.isInitializing = !0),
      typeof n == "function" && ((i = n), (n = {})),
      n.defaultNS == null &&
      n.ns &&
      (we(n.ns)
        ? (n.defaultNS = n.ns)
        : n.ns.indexOf("translation") < 0 && (n.defaultNS = n.ns[0]));
    const s = Yy();
    (this.options = { ...s, ...this.options, ...Py(n) }),
      (this.options.interpolation = {
        ...s.interpolation,
        ...this.options.interpolation,
      }),
      n.keySeparator !== void 0 &&
      (this.options.userDefinedKeySeparator = n.keySeparator),
      n.nsSeparator !== void 0 &&
      (this.options.userDefinedNsSeparator = n.nsSeparator);
    const u = (m) => (m ? (typeof m == "function" ? new m() : m) : null);
    if (!this.options.isClone) {
      this.modules.logger
        ? na.init(u(this.modules.logger), this.options)
        : na.init(null, this.options);
      let m;
      this.modules.formatter ? (m = this.modules.formatter) : (m = Px);
      const g = new qy(this.options);
      this.store = new Dy(this.options.resources, this.options);
      const v = this.services;
      (v.logger = na),
        (v.resourceStore = this.store),
        (v.languageUtils = g),
        (v.pluralResolver = new Fx(g, {
          prepend: this.options.pluralSeparator,
          simplifyPluralSuffix: this.options.simplifyPluralSuffix,
        })),
        this.options.interpolation.format &&
        this.options.interpolation.format !== s.interpolation.format &&
        this.logger.deprecate(
          "init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"
        ),
        m &&
        (!this.options.interpolation.format ||
          this.options.interpolation.format === s.interpolation.format) &&
        ((v.formatter = u(m)),
          v.formatter.init && v.formatter.init(v, this.options),
          (this.options.interpolation.format = v.formatter.format.bind(
            v.formatter
          ))),
        (v.interpolator = new Vx(this.options)),
        (v.utils = { hasLoadedNamespace: this.hasLoadedNamespace.bind(this) }),
        (v.backendConnector = new Kx(
          u(this.modules.backend),
          v.resourceStore,
          v,
          this.options
        )),
        v.backendConnector.on("*", (E, ...T) => {
          this.emit(E, ...T);
        }),
        this.modules.languageDetector &&
        ((v.languageDetector = u(this.modules.languageDetector)),
          v.languageDetector.init &&
          v.languageDetector.init(v, this.options.detection, this.options)),
        this.modules.i18nFormat &&
        ((v.i18nFormat = u(this.modules.i18nFormat)),
          v.i18nFormat.init && v.i18nFormat.init(this)),
        (this.translator = new wo(this.services, this.options)),
        this.translator.on("*", (E, ...T) => {
          this.emit(E, ...T);
        }),
        this.modules.external.forEach((E) => {
          E.init && E.init(this);
        });
    }
    if (
      ((this.format = this.options.interpolation.format),
        i || (i = fo),
        this.options.fallbackLng &&
        !this.services.languageDetector &&
        !this.options.lng)
    ) {
      const m = this.services.languageUtils.getFallbackCodes(
        this.options.fallbackLng
      );
      m.length > 0 && m[0] !== "dev" && (this.options.lng = m[0]);
    }
    !this.services.languageDetector &&
      !this.options.lng &&
      this.logger.warn(
        "init: no languageDetector is used and no lng is defined"
      ),
      [
        "getResource",
        "hasResourceBundle",
        "getResourceBundle",
        "getDataByLanguage",
      ].forEach((m) => {
        this[m] = (...g) => this.store[m](...g);
      }),
      [
        "addResource",
        "addResources",
        "addResourceBundle",
        "removeResourceBundle",
      ].forEach((m) => {
        this[m] = (...g) => (this.store[m](...g), this);
      });
    const h = hs(),
      p = () => {
        const m = (g, v) => {
          (this.isInitializing = !1),
            this.isInitialized &&
            !this.initializedStoreOnce &&
            this.logger.warn(
              "init: i18next is already initialized. You should call init just once!"
            ),
            (this.isInitialized = !0),
            this.options.isClone ||
            this.logger.log("initialized", this.options),
            this.emit("initialized", this.options),
            h.resolve(v),
            i(g, v);
        };
        if (this.languages && !this.isInitialized)
          return m(null, this.t.bind(this));
        this.changeLanguage(this.options.lng, m);
      };
    return (
      this.options.resources || !this.options.initAsync
        ? p()
        : setTimeout(p, 0),
      h
    );
  }
  loadResources(n, i = fo) {
    var c, d;
    let s = i;
    const u = we(n) ? n : this.language;
    if (
      (typeof n == "function" && (s = n),
        !this.options.resources || this.options.partialBundledLanguages)
    ) {
      if (
        (u == null ? void 0 : u.toLowerCase()) === "cimode" &&
        (!this.options.preload || this.options.preload.length === 0)
      )
        return s();
      const h = [],
        p = (m) => {
          if (!m || m === "cimode") return;
          this.services.languageUtils.toResolveHierarchy(m).forEach((v) => {
            v !== "cimode" && h.indexOf(v) < 0 && h.push(v);
          });
        };
      u
        ? p(u)
        : this.services.languageUtils
          .getFallbackCodes(this.options.fallbackLng)
          .forEach((g) => p(g)),
        (d = (c = this.options.preload) == null ? void 0 : c.forEach) == null ||
        d.call(c, (m) => p(m)),
        this.services.backendConnector.load(h, this.options.ns, (m) => {
          !m &&
            !this.resolvedLanguage &&
            this.language &&
            this.setResolvedLanguage(this.language),
            s(m);
        });
    } else s(null);
  }
  reloadResources(n, i, s) {
    const u = hs();
    return (
      typeof n == "function" && ((s = n), (n = void 0)),
      typeof i == "function" && ((s = i), (i = void 0)),
      n || (n = this.languages),
      i || (i = this.options.ns),
      s || (s = fo),
      this.services.backendConnector.reload(n, i, (c) => {
        u.resolve(), s(c);
      }),
      u
    );
  }
  use(n) {
    if (!n)
      throw new Error(
        "You are passing an undefined module! Please check the object you are passing to i18next.use()"
      );
    if (!n.type)
      throw new Error(
        "You are passing a wrong module! Please check the object you are passing to i18next.use()"
      );
    return (
      n.type === "backend" && (this.modules.backend = n),
      (n.type === "logger" || (n.log && n.warn && n.error)) &&
      (this.modules.logger = n),
      n.type === "languageDetector" && (this.modules.languageDetector = n),
      n.type === "i18nFormat" && (this.modules.i18nFormat = n),
      n.type === "postProcessor" && u0.addPostProcessor(n),
      n.type === "formatter" && (this.modules.formatter = n),
      n.type === "3rdParty" && this.modules.external.push(n),
      this
    );
  }
  setResolvedLanguage(n) {
    if (!(!n || !this.languages) && !(["cimode", "dev"].indexOf(n) > -1)) {
      for (let i = 0; i < this.languages.length; i++) {
        const s = this.languages[i];
        if (
          !(["cimode", "dev"].indexOf(s) > -1) &&
          this.store.hasLanguageSomeTranslations(s)
        ) {
          this.resolvedLanguage = s;
          break;
        }
      }
      !this.resolvedLanguage &&
        this.languages.indexOf(n) < 0 &&
        this.store.hasLanguageSomeTranslations(n) &&
        ((this.resolvedLanguage = n), this.languages.unshift(n));
    }
  }
  changeLanguage(n, i) {
    this.isLanguageChangingTo = n;
    const s = hs();
    this.emit("languageChanging", n);
    const u = (h) => {
      (this.language = h),
        (this.languages = this.services.languageUtils.toResolveHierarchy(h)),
        (this.resolvedLanguage = void 0),
        this.setResolvedLanguage(h);
    },
      c = (h, p) => {
        p
          ? this.isLanguageChangingTo === n &&
          (u(p),
            this.translator.changeLanguage(p),
            (this.isLanguageChangingTo = void 0),
            this.emit("languageChanged", p),
            this.logger.log("languageChanged", p))
          : (this.isLanguageChangingTo = void 0),
          s.resolve((...m) => this.t(...m)),
          i && i(h, (...m) => this.t(...m));
      },
      d = (h) => {
        var g, v;
        !n && !h && this.services.languageDetector && (h = []);
        const p = we(h) ? h : h && h[0],
          m = this.store.hasLanguageSomeTranslations(p)
            ? p
            : this.services.languageUtils.getBestMatchFromCodes(
              we(h) ? [h] : h
            );
        m &&
          (this.language || u(m),
            this.translator.language || this.translator.changeLanguage(m),
            (v =
              (g = this.services.languageDetector) == null
                ? void 0
                : g.cacheUserLanguage) == null || v.call(g, m)),
          this.loadResources(m, (S) => {
            c(S, m);
          });
      };
    return (
      !n &&
        this.services.languageDetector &&
        !this.services.languageDetector.async
        ? d(this.services.languageDetector.detect())
        : !n &&
          this.services.languageDetector &&
          this.services.languageDetector.async
          ? this.services.languageDetector.detect.length === 0
            ? this.services.languageDetector.detect().then(d)
            : this.services.languageDetector.detect(d)
          : d(n),
      s
    );
  }
  getFixedT(n, i, s) {
    const u = (c, d, ...h) => {
      let p;
      typeof d != "object"
        ? (p = this.options.overloadTranslationOptionHandler([c, d].concat(h)))
        : (p = { ...d }),
        (p.lng = p.lng || u.lng),
        (p.lngs = p.lngs || u.lngs),
        (p.ns = p.ns || u.ns),
        p.keyPrefix !== "" && (p.keyPrefix = p.keyPrefix || s || u.keyPrefix);
      const m = this.options.keySeparator || ".";
      let g;
      return (
        p.keyPrefix && Array.isArray(c)
          ? (g = c.map(
            (v) => (
              typeof v == "function" &&
              (v = Cd(v, { ...this.options, ...d })),
              `${p.keyPrefix}${m}${v}`
            )
          ))
          : (typeof c == "function" && (c = Cd(c, { ...this.options, ...d })),
            (g = p.keyPrefix ? `${p.keyPrefix}${m}${c}` : c)),
        this.t(g, p)
      );
    };
    return we(n) ? (u.lng = n) : (u.lngs = n), (u.ns = i), (u.keyPrefix = s), u;
  }
  t(...n) {
    var i;
    return (i = this.translator) == null ? void 0 : i.translate(...n);
  }
  exists(...n) {
    var i;
    return (i = this.translator) == null ? void 0 : i.exists(...n);
  }
  setDefaultNamespace(n) {
    this.options.defaultNS = n;
  }
  hasLoadedNamespace(n, i = {}) {
    if (!this.isInitialized)
      return (
        this.logger.warn(
          "hasLoadedNamespace: i18next was not initialized",
          this.languages
        ),
        !1
      );
    if (!this.languages || !this.languages.length)
      return (
        this.logger.warn(
          "hasLoadedNamespace: i18n.languages were undefined or empty",
          this.languages
        ),
        !1
      );
    const s = i.lng || this.resolvedLanguage || this.languages[0],
      u = this.options ? this.options.fallbackLng : !1,
      c = this.languages[this.languages.length - 1];
    if (s.toLowerCase() === "cimode") return !0;
    const d = (h, p) => {
      const m = this.services.backendConnector.state[`${h}|${p}`];
      return m === -1 || m === 0 || m === 2;
    };
    if (i.precheck) {
      const h = i.precheck(this, d);
      if (h !== void 0) return h;
    }
    return !!(
      this.hasResourceBundle(s, n) ||
      !this.services.backendConnector.backend ||
      (this.options.resources && !this.options.partialBundledLanguages) ||
      (d(s, n) && (!u || d(c, n)))
    );
  }
  loadNamespaces(n, i) {
    const s = hs();
    return this.options.ns
      ? (we(n) && (n = [n]),
        n.forEach((u) => {
          this.options.ns.indexOf(u) < 0 && this.options.ns.push(u);
        }),
        this.loadResources((u) => {
          s.resolve(), i && i(u);
        }),
        s)
      : (i && i(), Promise.resolve());
  }
  loadLanguages(n, i) {
    const s = hs();
    we(n) && (n = [n]);
    const u = this.options.preload || [],
      c = n.filter(
        (d) =>
          u.indexOf(d) < 0 && this.services.languageUtils.isSupportedCode(d)
      );
    return c.length
      ? ((this.options.preload = u.concat(c)),
        this.loadResources((d) => {
          s.resolve(), i && i(d);
        }),
        s)
      : (i && i(), Promise.resolve());
  }
  dir(n) {
    var u, c;
    if (
      (n ||
        (n =
          this.resolvedLanguage ||
          (((u = this.languages) == null ? void 0 : u.length) > 0
            ? this.languages[0]
            : this.language)),
        !n)
    )
      return "rtl";
    try {
      const d = new Intl.Locale(n);
      if (d && d.getTextInfo) {
        const h = d.getTextInfo();
        if (h && h.direction) return h.direction;
      }
    } catch { }
    const i = [
      "ar",
      "shu",
      "sqr",
      "ssh",
      "xaa",
      "yhd",
      "yud",
      "aao",
      "abh",
      "abv",
      "acm",
      "acq",
      "acw",
      "acx",
      "acy",
      "adf",
      "ads",
      "aeb",
      "aec",
      "afb",
      "ajp",
      "apc",
      "apd",
      "arb",
      "arq",
      "ars",
      "ary",
      "arz",
      "auz",
      "avl",
      "ayh",
      "ayl",
      "ayn",
      "ayp",
      "bbz",
      "pga",
      "he",
      "iw",
      "ps",
      "pbt",
      "pbu",
      "pst",
      "prp",
      "prd",
      "ug",
      "ur",
      "ydd",
      "yds",
      "yih",
      "ji",
      "yi",
      "hbo",
      "men",
      "xmn",
      "fa",
      "jpr",
      "peo",
      "pes",
      "prs",
      "dv",
      "sam",
      "ckb",
    ],
      s =
        ((c = this.services) == null ? void 0 : c.languageUtils) ||
        new qy(Yy());
    return n.toLowerCase().indexOf("-latn") > 1
      ? "ltr"
      : i.indexOf(s.getLanguagePartFromCode(n)) > -1 ||
        n.toLowerCase().indexOf("-arab") > 1
        ? "rtl"
        : "ltr";
  }
  static createInstance(n = {}, i) {
    return new Rs(n, i);
  }
  cloneInstance(n = {}, i = fo) {
    const s = n.forkResourceStore;
    s && delete n.forkResourceStore;
    const u = { ...this.options, ...n, isClone: !0 },
      c = new Rs(u);
    if (
      ((n.debug !== void 0 || n.prefix !== void 0) &&
        (c.logger = c.logger.clone(n)),
        ["store", "services", "language"].forEach((h) => {
          c[h] = this[h];
        }),
        (c.services = { ...this.services }),
        (c.services.utils = { hasLoadedNamespace: c.hasLoadedNamespace.bind(c) }),
        s)
    ) {
      const h = Object.keys(this.store.data).reduce(
        (p, m) => (
          (p[m] = { ...this.store.data[m] }),
          (p[m] = Object.keys(p[m]).reduce(
            (g, v) => ((g[v] = { ...p[m][v] }), g),
            p[m]
          )),
          p
        ),
        {}
      );
      (c.store = new Dy(h, u)), (c.services.resourceStore = c.store);
    }
    return (
      (c.translator = new wo(c.services, u)),
      c.translator.on("*", (h, ...p) => {
        c.emit(h, ...p);
      }),
      c.init(u, i),
      (c.translator.options = u),
      (c.translator.backendConnector.services.utils = {
        hasLoadedNamespace: c.hasLoadedNamespace.bind(c),
      }),
      c
    );
  }
  toJSON() {
    return {
      options: this.options,
      store: this.store,
      language: this.language,
      languages: this.languages,
      resolvedLanguage: this.resolvedLanguage,
    };
  }
}
const Qe = Rs.createInstance();
Qe.createInstance = Rs.createInstance;
Qe.createInstance;
Qe.dir;
Qe.init;
Qe.loadResources;
Qe.reloadResources;
Qe.use;
Qe.changeLanguage;
Qe.getFixedT;
Qe.t;
Qe.exists;
Qe.setDefaultNamespace;
Qe.hasLoadedNamespace;
Qe.loadNamespaces;
Qe.loadLanguages;
const Xx =
  /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,
  kx = {
    "&amp;": "&",
    "&#38;": "&",
    "&lt;": "<",
    "&#60;": "<",
    "&gt;": ">",
    "&#62;": ">",
    "&apos;": "'",
    "&#39;": "'",
    "&quot;": '"',
    "&#34;": '"',
    "&nbsp;": " ",
    "&#160;": " ",
    "&copy;": "©",
    "&#169;": "©",
    "&reg;": "®",
    "&#174;": "®",
    "&hellip;": "…",
    "&#8230;": "…",
    "&#x2F;": "/",
    "&#47;": "/",
  },
  Zx = (a) => kx[a],
  Jx = (a) => a.replace(Xx, Zx);
let jd = {
  bindI18n: "languageChanged",
  bindI18nStore: "",
  transEmptyNodeValue: "",
  transSupportBasicHtmlNodes: !0,
  transWrapTextNodes: "",
  transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
  useSuspense: !0,
  unescape: Jx,
};
const Wx = (a = {}) => {
  jd = { ...jd, ...a };
},
  $A = () => jd;
let c0;
const Ix = (a) => {
  c0 = a;
},
  XA = () => c0,
  eT = {
    type: "3rdParty",
    init(a) {
      Wx(a.options.react), Ix(a);
    },
  },
  tT = "Home",
  zZ = "Events",
  nT = "About Us",
  aT = "Companies",
  rT = "Our Vission",
  iT = "Our Mission",
  lT = "Certificate",
  sT = "Employment",
  uT = "Contact us",
  oT = "Follow us",
  cT = "Stay connected for updates and news",
  fT = "Quick Links",
  dT = "Our Company",
  hT = "Phone",
  mT = "Email",
  pT = "Address",
  gT = "Send it",
  yT = "Name",
  vT = "Message",
  bT = "Explore",
  ST = "See More",
  ET = "Name is required",
  xT = "Email is required",
  TT = "Message is required",
  RT = "Facebook",
  OT = "Linkedin",
  wT = "Instagram",
  AT = "IRAQI\u2028National\u2028Group",
  _T = "Oops",
  CT = "The page you're looking for has some errors. Please try again",
  jT = "Products",
  MT = "Sales",
  NT = "Suppliers",
  LT = "Media",
  UT = "Picture",
  DT = "Video",
  zT = "Activities",
  HT = "Load More",
  qT = "Get in Touch",
  BT = {
    Home: tT,
    Events: zZ,
    about_us: nT,
    companies: aT,
    our_vision: rT,
    our_mission: iT,
    Certificate: lT,
    Employment: sT,
    contact_us: uT,
    follow_us: oT,
    stay_connected: cT,
    quick_links: fT,
    our_company: dT,
    phone: hT,
    email: mT,
    address: pT,
    send_it: gT,
    name: yT,
    message: vT,
    explore: bT,
    see_more: ST,
    name_validation: ET,
    email_validation: xT,
    message_validation: TT,
    "Message must be at least 10 characters":
      "Message must be at least 10 characters",
    "Invalid email address": "Invalid email address",
    "Message sent successfully!": "Message sent successfully!",
    "Failed to send message. Please try again":
      "Failed to send message. Please try again",
    "Sending...": "Sending...",
    Facebook: RT,
    Linkedin: OT,
    Instagram: wT,
    ING: AT,
    Oops: _T,
    please_try_again: CT,
    "Try again": "Try again",
    products: jT,
    sales: MT,
    suppliers: NT,
    media: LT,
    picture: UT,
    video: DT,
    activities: zT,
    load_more: HT,
    get_in_touch: qT,
  },
  FT = "الرئيسية",
  VT = "معلومات عنا",
  QT = "الشركات",
  YT = "رؤيتنا",
  PT = "مهمتنا",
  GT = "شهادة",
  KT = "التوظيف",
  $T = "اتصل بنا",
  XT = "تابعنا",
  kT = "ابق على اتصال للحصول على التحديثات والأخبار",
  ZT = "روابط سريعة",
  JT = "شركتنا",
  WT = "الهاتف",
  IT = "البريد الإلكتروني",
  eR = "العنوان",
  tR = "إرسال",
  nR = "الاسم",
  aR = "الرسالة",
  rR = "اكتشف",
  iR = "المزيد",
  lR = "الاسم مطلوب",
  sR = "البريد الإلكتروني مطلوب",
  uR = "الرسالة مطلوبة",
  oR = "فيسبوك",
  cR = "لينكدإن",
  fR = "إنستغرام",
  dR = "المجموعة الوطنية العراقية",
  hR = "عفوًا",
  mR = "المنتجات",
  pR = "المبيعات",
  gR = "الموردون",
  yR = "وسائل الإعلام",
  vR = "صورة",
  bR = "فيديو",
  SR = "الأنشطة",
  ER = "تحميل المزيد",
  xR = "تواصل معنا",
  nN = "الفعاليات",
  TR = {
    Home: FT,
    about_us: VT,
    companies: QT,
    our_vision: YT,
    our_mission: PT,
    Certificate: GT,
    Employment: KT,
    Events: nN,
    contact_us: $T,
    follow_us: XT,
    stay_connected: kT,
    quick_links: ZT,
    our_company: JT,
    phone: WT,
    email: IT,
    address: eR,
    send_it: tR,
    name: nR,
    message: aR,
    explore: rR,
    see_more: iR,
    name_validation: lR,
    email_validation: sR,
    message_validation: uR,
    "Message must be at least 10 characters":
      "يجب أن تحتوي الرسالة على 10 أحرف على الأقل",
    "Invalid email address": "عنوان البريد الإلكتروني غير صالح",
    "Message sent successfully!": "تم إرسال البيانات بنجاح!",
    "Failed to send message. Please try again":
      "فشل إرسال الرسالة. الرجاء المحاولة مرة أخرى",
    "Sending...": "جارٍ الإرسال...",
    Facebook: oR,
    Linkedin: cR,
    Instagram: fR,
    ING: dR,
    Oops: hR,
    "Try again": "حاول مرة أخرى",
    products: mR,
    sales: pR,
    suppliers: gR,
    media: yR,
    picture: vR,
    video: bR,
    activities: SR,
    load_more: ER,
    get_in_touch: xR,
  },
  RR = { en: { translation: BT }, ar: { translation: TR } },
  OR = () => {
    const a = window.location.pathname.split("/")[1];
    return a === "en" || a === "ar"
      ? (localStorage.setItem("language", a), a)
      : localStorage.getItem("language") || "en";
  },
  Ao = OR();
if (!window.location.pathname.startsWith(`/${Ao}`)) {
  const a = `/${Ao}${window.location.pathname}`;
  window.history.replaceState(null, "", a);
}
Qe.use(eT).init(
  {
    fallbackLng: "en",
    debug: !0,
    resources: { ...RR },
    interpolation: { escapeValue: !1 },
    lng: Ao,
  },
  (a) => {
    if (a) return console.log("i18next init error:", a);
    Qe.changeLanguage(Ao);
  }
);
var zs = class {
  constructor() {
    (this.listeners = new Set()),
      (this.subscribe = this.subscribe.bind(this));
  }
  subscribe(a) {
    return (
      this.listeners.add(a),
      this.onSubscribe(),
      () => {
        this.listeners.delete(a), this.onUnsubscribe();
      }
    );
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() { }
  onUnsubscribe() { }
},
  wR = {
    setTimeout: (a, n) => setTimeout(a, n),
    clearTimeout: (a) => clearTimeout(a),
    setInterval: (a, n) => setInterval(a, n),
    clearInterval: (a) => clearInterval(a),
  },
  ur,
  ah,
  Ov,
  AR =
    ((Ov = class {
      constructor() {
        Ee(this, ur, wR);
        Ee(this, ah, !1);
      }
      setTimeoutProvider(a) {
        se(this, ur, a);
      }
      setTimeout(a, n) {
        return C(this, ur).setTimeout(a, n);
      }
      clearTimeout(a) {
        C(this, ur).clearTimeout(a);
      }
      setInterval(a, n) {
        return C(this, ur).setInterval(a, n);
      }
      clearInterval(a) {
        C(this, ur).clearInterval(a);
      }
    }),
      (ur = new WeakMap()),
      (ah = new WeakMap()),
      Ov),
  Yr = new AR();
function _R(a) {
  setTimeout(a, 0);
}
var ni = typeof window > "u" || "Deno" in globalThis;
function It() { }
function CR(a, n) {
  return typeof a == "function" ? a(n) : a;
}
function Md(a) {
  return typeof a == "number" && a >= 0 && a !== 1 / 0;
}
function f0(a, n) {
  return Math.max(a + (n || 0) - Date.now(), 0);
}
function gr(a, n) {
  return typeof a == "function" ? a(n) : a;
}
function wn(a, n) {
  return typeof a == "function" ? a(n) : a;
}
function Gy(a, n) {
  const {
    type: i = "all",
    exact: s,
    fetchStatus: u,
    predicate: c,
    queryKey: d,
    stale: h,
  } = a;
  if (d) {
    if (s) {
      if (n.queryHash !== hh(d, n.options)) return !1;
    } else if (!ws(n.queryKey, d)) return !1;
  }
  if (i !== "all") {
    const p = n.isActive();
    if ((i === "active" && !p) || (i === "inactive" && p)) return !1;
  }
  return !(
    (typeof h == "boolean" && n.isStale() !== h) ||
    (u && u !== n.state.fetchStatus) ||
    (c && !c(n))
  );
}
function Ky(a, n) {
  const { exact: i, status: s, predicate: u, mutationKey: c } = a;
  if (c) {
    if (!n.options.mutationKey) return !1;
    if (i) {
      if (Os(n.options.mutationKey) !== Os(c)) return !1;
    } else if (!ws(n.options.mutationKey, c)) return !1;
  }
  return !((s && n.state.status !== s) || (u && !u(n)));
}
function hh(a, n) {
  return ((n == null ? void 0 : n.queryKeyHashFn) || Os)(a);
}
function Os(a) {
  return JSON.stringify(a, (n, i) =>
    Ld(i)
      ? Object.keys(i)
        .sort()
        .reduce((s, u) => ((s[u] = i[u]), s), {})
      : i
  );
}
function ws(a, n) {
  return a === n
    ? !0
    : typeof a != typeof n
      ? !1
      : a && n && typeof a == "object" && typeof n == "object"
        ? Object.keys(n).every((i) => ws(a[i], n[i]))
        : !1;
}
var jR = Object.prototype.hasOwnProperty;
function d0(a, n) {
  if (a === n) return a;
  const i = $y(a) && $y(n);
  if (!i && !(Ld(a) && Ld(n))) return n;
  const u = (i ? a : Object.keys(a)).length,
    c = i ? n : Object.keys(n),
    d = c.length,
    h = i ? new Array(d) : {};
  let p = 0;
  for (let m = 0; m < d; m++) {
    const g = i ? m : c[m],
      v = a[g],
      S = n[g];
    if (v === S) {
      (h[g] = v), (i ? m < u : jR.call(a, g)) && p++;
      continue;
    }
    if (
      v === null ||
      S === null ||
      typeof v != "object" ||
      typeof S != "object"
    ) {
      h[g] = S;
      continue;
    }
    const E = d0(v, S);
    (h[g] = E), E === v && p++;
  }
  return u === d && p === u ? a : h;
}
function Nd(a, n) {
  if (!n || Object.keys(a).length !== Object.keys(n).length) return !1;
  for (const i in a) if (a[i] !== n[i]) return !1;
  return !0;
}
function $y(a) {
  return Array.isArray(a) && a.length === Object.keys(a).length;
}
function Ld(a) {
  if (!Xy(a)) return !1;
  const n = a.constructor;
  if (n === void 0) return !0;
  const i = n.prototype;
  return !(
    !Xy(i) ||
    !i.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(a) !== Object.prototype
  );
}
function Xy(a) {
  return Object.prototype.toString.call(a) === "[object Object]";
}
function MR(a) {
  return new Promise((n) => {
    Yr.setTimeout(n, a);
  });
}
function Ud(a, n, i) {
  return typeof i.structuralSharing == "function"
    ? i.structuralSharing(a, n)
    : i.structuralSharing !== !1
      ? d0(a, n)
      : n;
}
function NR(a, n, i = 0) {
  const s = [...a, n];
  return i && s.length > i ? s.slice(1) : s;
}
function LR(a, n, i = 0) {
  const s = [n, ...a];
  return i && s.length > i ? s.slice(0, -1) : s;
}
var mh = Symbol();
function h0(a, n) {
  return !a.queryFn && n != null && n.initialPromise
    ? () => n.initialPromise
    : !a.queryFn || a.queryFn === mh
      ? () => Promise.reject(new Error(`Missing queryFn: '${a.queryHash}'`))
      : a.queryFn;
}
function UR(a, n) {
  return typeof a == "function" ? a(...n) : !!a;
}
var Gr,
  or,
  ki,
  wv,
  DR =
    ((wv = class extends zs {
      constructor() {
        super();
        Ee(this, Gr);
        Ee(this, or);
        Ee(this, ki);
        se(this, ki, (n) => {
          if (!ni && window.addEventListener) {
            const i = () => n();
            return (
              window.addEventListener("visibilitychange", i, !1),
              () => {
                window.removeEventListener("visibilitychange", i);
              }
            );
          }
        });
      }
      onSubscribe() {
        C(this, or) || this.setEventListener(C(this, ki));
      }
      onUnsubscribe() {
        var n;
        this.hasListeners() ||
          ((n = C(this, or)) == null || n.call(this), se(this, or, void 0));
      }
      setEventListener(n) {
        var i;
        se(this, ki, n),
          (i = C(this, or)) == null || i.call(this),
          se(
            this,
            or,
            n((s) => {
              typeof s == "boolean" ? this.setFocused(s) : this.onFocus();
            })
          );
      }
      setFocused(n) {
        C(this, Gr) !== n && (se(this, Gr, n), this.onFocus());
      }
      onFocus() {
        const n = this.isFocused();
        this.listeners.forEach((i) => {
          i(n);
        });
      }
      isFocused() {
        var n;
        return typeof C(this, Gr) == "boolean"
          ? C(this, Gr)
          : ((n = globalThis.document) == null ? void 0 : n.visibilityState) !==
          "hidden";
      }
    }),
      (Gr = new WeakMap()),
      (or = new WeakMap()),
      (ki = new WeakMap()),
      wv),
  ph = new DR();
function Dd() {
  let a, n;
  const i = new Promise((u, c) => {
    (a = u), (n = c);
  });
  (i.status = "pending"), i.catch(() => { });
  function s(u) {
    Object.assign(i, u), delete i.resolve, delete i.reject;
  }
  return (
    (i.resolve = (u) => {
      s({ status: "fulfilled", value: u }), a(u);
    }),
    (i.reject = (u) => {
      s({ status: "rejected", reason: u }), n(u);
    }),
    i
  );
}
var zR = _R;
function HR() {
  let a = [],
    n = 0,
    i = (h) => {
      h();
    },
    s = (h) => {
      h();
    },
    u = zR;
  const c = (h) => {
    n
      ? a.push(h)
      : u(() => {
        i(h);
      });
  },
    d = () => {
      const h = a;
      (a = []),
        h.length &&
        u(() => {
          s(() => {
            h.forEach((p) => {
              i(p);
            });
          });
        });
    };
  return {
    batch: (h) => {
      let p;
      n++;
      try {
        p = h();
      } finally {
        n--, n || d();
      }
      return p;
    },
    batchCalls:
      (h) =>
        (...p) => {
          c(() => {
            h(...p);
          });
        },
    schedule: c,
    setNotifyFunction: (h) => {
      i = h;
    },
    setBatchNotifyFunction: (h) => {
      s = h;
    },
    setScheduler: (h) => {
      u = h;
    },
  };
}
var Dt = HR(),
  Zi,
  cr,
  Ji,
  Av,
  qR =
    ((Av = class extends zs {
      constructor() {
        super();
        Ee(this, Zi, !0);
        Ee(this, cr);
        Ee(this, Ji);
        se(this, Ji, (n) => {
          if (!ni && window.addEventListener) {
            const i = () => n(!0),
              s = () => n(!1);
            return (
              window.addEventListener("online", i, !1),
              window.addEventListener("offline", s, !1),
              () => {
                window.removeEventListener("online", i),
                  window.removeEventListener("offline", s);
              }
            );
          }
        });
      }
      onSubscribe() {
        C(this, cr) || this.setEventListener(C(this, Ji));
      }
      onUnsubscribe() {
        var n;
        this.hasListeners() ||
          ((n = C(this, cr)) == null || n.call(this), se(this, cr, void 0));
      }
      setEventListener(n) {
        var i;
        se(this, Ji, n),
          (i = C(this, cr)) == null || i.call(this),
          se(this, cr, n(this.setOnline.bind(this)));
      }
      setOnline(n) {
        C(this, Zi) !== n &&
          (se(this, Zi, n),
            this.listeners.forEach((s) => {
              s(n);
            }));
      }
      isOnline() {
        return C(this, Zi);
      }
    }),
      (Zi = new WeakMap()),
      (cr = new WeakMap()),
      (Ji = new WeakMap()),
      Av),
  _o = new qR();
function BR(a) {
  return Math.min(1e3 * 2 ** a, 3e4);
}
function m0(a) {
  return (a ?? "online") === "online" ? _o.isOnline() : !0;
}
var zd = class extends Error {
  constructor(a) {
    super("CancelledError"),
      (this.revert = a == null ? void 0 : a.revert),
      (this.silent = a == null ? void 0 : a.silent);
  }
};
function p0(a) {
  let n = !1,
    i = 0,
    s;
  const u = Dd(),
    c = () => u.status !== "pending",
    d = (j) => {
      var A;
      if (!c()) {
        const U = new zd(j);
        S(U), (A = a.onCancel) == null || A.call(a, U);
      }
    },
    h = () => {
      n = !0;
    },
    p = () => {
      n = !1;
    },
    m = () =>
      ph.isFocused() &&
      (a.networkMode === "always" || _o.isOnline()) &&
      a.canRun(),
    g = () => m0(a.networkMode) && a.canRun(),
    v = (j) => {
      c() || (s == null || s(), u.resolve(j));
    },
    S = (j) => {
      c() || (s == null || s(), u.reject(j));
    },
    E = () =>
      new Promise((j) => {
        var A;
        (s = (U) => {
          (c() || m()) && j(U);
        }),
          (A = a.onPause) == null || A.call(a);
      }).then(() => {
        var j;
        (s = void 0), c() || (j = a.onContinue) == null || j.call(a);
      }),
    T = () => {
      if (c()) return;
      let j;
      const A = i === 0 ? a.initialPromise : void 0;
      try {
        j = A ?? a.fn();
      } catch (U) {
        j = Promise.reject(U);
      }
      Promise.resolve(j)
        .then(v)
        .catch((U) => {
          var L;
          if (c()) return;
          const Q = a.retry ?? (ni ? 0 : 3),
            G = a.retryDelay ?? BR,
            $ = typeof G == "function" ? G(i, U) : G,
            X =
              Q === !0 ||
              (typeof Q == "number" && i < Q) ||
              (typeof Q == "function" && Q(i, U));
          if (n || !X) {
            S(U);
            return;
          }
          i++,
            (L = a.onFail) == null || L.call(a, i, U),
            MR($)
              .then(() => (m() ? void 0 : E()))
              .then(() => {
                n ? S(U) : T();
              });
        });
    };
  return {
    promise: u,
    status: () => u.status,
    cancel: d,
    continue: () => (s == null || s(), u),
    cancelRetry: h,
    continueRetry: p,
    canStart: g,
    start: () => (g() ? T() : E().then(T), u),
  };
}
var Kr,
  _v,
  g0 =
    ((_v = class {
      constructor() {
        Ee(this, Kr);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          Md(this.gcTime) &&
          se(
            this,
            Kr,
            Yr.setTimeout(() => {
              this.optionalRemove();
            }, this.gcTime)
          );
      }
      updateGcTime(a) {
        this.gcTime = Math.max(this.gcTime || 0, a ?? (ni ? 1 / 0 : 300 * 1e3));
      }
      clearGcTimeout() {
        C(this, Kr) && (Yr.clearTimeout(C(this, Kr)), se(this, Kr, void 0));
      }
    }),
      (Kr = new WeakMap()),
      _v),
  $r,
  Wi,
  Rn,
  Xr,
  jt,
  Cs,
  kr,
  Hn,
  Aa,
  Cv,
  FR =
    ((Cv = class extends g0 {
      constructor(n) {
        super();
        Ee(this, Hn);
        Ee(this, $r);
        Ee(this, Wi);
        Ee(this, Rn);
        Ee(this, Xr);
        Ee(this, jt);
        Ee(this, Cs);
        Ee(this, kr);
        se(this, kr, !1),
          se(this, Cs, n.defaultOptions),
          this.setOptions(n.options),
          (this.observers = []),
          se(this, Xr, n.client),
          se(this, Rn, C(this, Xr).getQueryCache()),
          (this.queryKey = n.queryKey),
          (this.queryHash = n.queryHash),
          se(this, $r, ky(this.options)),
          (this.state = n.state ?? C(this, $r)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var n;
        return (n = C(this, jt)) == null ? void 0 : n.promise;
      }
      setOptions(n) {
        if (
          ((this.options = { ...C(this, Cs), ...n }),
            this.updateGcTime(this.options.gcTime),
            this.state && this.state.data === void 0)
        ) {
          const i = ky(this.options);
          i.data !== void 0 &&
            (this.setData(i.data, { updatedAt: i.dataUpdatedAt, manual: !0 }),
              se(this, $r, i));
        }
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          C(this, Rn).remove(this);
      }
      setData(n, i) {
        const s = Ud(this.state.data, n, this.options);
        return (
          Be(this, Hn, Aa).call(this, {
            data: s,
            type: "success",
            dataUpdatedAt: i == null ? void 0 : i.updatedAt,
            manual: i == null ? void 0 : i.manual,
          }),
          s
        );
      }
      setState(n, i) {
        Be(this, Hn, Aa).call(this, {
          type: "setState",
          state: n,
          setStateOptions: i,
        });
      }
      cancel(n) {
        var s, u;
        const i = (s = C(this, jt)) == null ? void 0 : s.promise;
        return (
          (u = C(this, jt)) == null || u.cancel(n),
          i ? i.then(It).catch(It) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(C(this, $r));
      }
      isActive() {
        return this.observers.some((n) => wn(n.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === mh ||
          this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStatic() {
        return this.getObserversCount() > 0
          ? this.observers.some(
            (n) => gr(n.options.staleTime, this) === "static"
          )
          : !1;
      }
      isStale() {
        return this.getObserversCount() > 0
          ? this.observers.some((n) => n.getCurrentResult().isStale)
          : this.state.data === void 0 || this.state.isInvalidated;
      }
      isStaleByTime(n = 0) {
        return this.state.data === void 0
          ? !0
          : n === "static"
            ? !1
            : this.state.isInvalidated
              ? !0
              : !f0(this.state.dataUpdatedAt, n);
      }
      onFocus() {
        var i;
        const n = this.observers.find((s) => s.shouldFetchOnWindowFocus());
        n == null || n.refetch({ cancelRefetch: !1 }),
          (i = C(this, jt)) == null || i.continue();
      }
      onOnline() {
        var i;
        const n = this.observers.find((s) => s.shouldFetchOnReconnect());
        n == null || n.refetch({ cancelRefetch: !1 }),
          (i = C(this, jt)) == null || i.continue();
      }
      addObserver(n) {
        this.observers.includes(n) ||
          (this.observers.push(n),
            this.clearGcTimeout(),
            C(this, Rn).notify({
              type: "observerAdded",
              query: this,
              observer: n,
            }));
      }
      removeObserver(n) {
        this.observers.includes(n) &&
          ((this.observers = this.observers.filter((i) => i !== n)),
            this.observers.length ||
            (C(this, jt) &&
              (C(this, kr)
                ? C(this, jt).cancel({ revert: !0 })
                : C(this, jt).cancelRetry()),
              this.scheduleGc()),
            C(this, Rn).notify({
              type: "observerRemoved",
              query: this,
              observer: n,
            }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          Be(this, Hn, Aa).call(this, { type: "invalidate" });
      }
      async fetch(n, i) {
        var p, m, g, v, S, E, T, j, A, U, Q, G;
        if (
          this.state.fetchStatus !== "idle" &&
          ((p = C(this, jt)) == null ? void 0 : p.status()) !== "rejected"
        ) {
          if (this.state.data !== void 0 && i != null && i.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (C(this, jt))
            return C(this, jt).continueRetry(), C(this, jt).promise;
        }
        if ((n && this.setOptions(n), !this.options.queryFn)) {
          const $ = this.observers.find((X) => X.options.queryFn);
          $ && this.setOptions($.options);
        }
        const s = new AbortController(),
          u = ($) => {
            Object.defineProperty($, "signal", {
              enumerable: !0,
              get: () => (se(this, kr, !0), s.signal),
            });
          },
          c = () => {
            const $ = h0(this.options, i),
              L = (() => {
                const ae = {
                  client: C(this, Xr),
                  queryKey: this.queryKey,
                  meta: this.meta,
                };
                return u(ae), ae;
              })();
            return (
              se(this, kr, !1),
              this.options.persister ? this.options.persister($, L, this) : $(L)
            );
          },
          h = (() => {
            const $ = {
              fetchOptions: i,
              options: this.options,
              queryKey: this.queryKey,
              client: C(this, Xr),
              state: this.state,
              fetchFn: c,
            };
            return u($), $;
          })();
        (m = this.options.behavior) == null || m.onFetch(h, this),
          se(this, Wi, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
            ((g = h.fetchOptions) == null ? void 0 : g.meta)) &&
          Be(this, Hn, Aa).call(this, {
            type: "fetch",
            meta: (v = h.fetchOptions) == null ? void 0 : v.meta,
          }),
          se(
            this,
            jt,
            p0({
              initialPromise: i == null ? void 0 : i.initialPromise,
              fn: h.fetchFn,
              onCancel: ($) => {
                $ instanceof zd &&
                  $.revert &&
                  this.setState({ ...C(this, Wi), fetchStatus: "idle" }),
                  s.abort();
              },
              onFail: ($, X) => {
                Be(this, Hn, Aa).call(this, {
                  type: "failed",
                  failureCount: $,
                  error: X,
                });
              },
              onPause: () => {
                Be(this, Hn, Aa).call(this, { type: "pause" });
              },
              onContinue: () => {
                Be(this, Hn, Aa).call(this, { type: "continue" });
              },
              retry: h.options.retry,
              retryDelay: h.options.retryDelay,
              networkMode: h.options.networkMode,
              canRun: () => !0,
            })
          );
        try {
          const $ = await C(this, jt).start();
          if ($ === void 0)
            throw new Error(`${this.queryHash} data is undefined`);
          return (
            this.setData($),
            (E = (S = C(this, Rn).config).onSuccess) == null ||
            E.call(S, $, this),
            (j = (T = C(this, Rn).config).onSettled) == null ||
            j.call(T, $, this.state.error, this),
            $
          );
        } catch ($) {
          if ($ instanceof zd) {
            if ($.silent) return C(this, jt).promise;
            if ($.revert) {
              if (this.state.data === void 0) throw $;
              return this.state.data;
            }
          }
          throw (
            (Be(this, Hn, Aa).call(this, { type: "error", error: $ }),
              (U = (A = C(this, Rn).config).onError) == null ||
              U.call(A, $, this),
              (G = (Q = C(this, Rn).config).onSettled) == null ||
              G.call(Q, this.state.data, $, this),
              $)
          );
        } finally {
          this.scheduleGc();
        }
      }
    }),
      ($r = new WeakMap()),
      (Wi = new WeakMap()),
      (Rn = new WeakMap()),
      (Xr = new WeakMap()),
      (jt = new WeakMap()),
      (Cs = new WeakMap()),
      (kr = new WeakMap()),
      (Hn = new WeakSet()),
      (Aa = function (n) {
        const i = (s) => {
          switch (n.type) {
            case "failed":
              return {
                ...s,
                fetchFailureCount: n.failureCount,
                fetchFailureReason: n.error,
              };
            case "pause":
              return { ...s, fetchStatus: "paused" };
            case "continue":
              return { ...s, fetchStatus: "fetching" };
            case "fetch":
              return {
                ...s,
                ...y0(s.data, this.options),
                fetchMeta: n.meta ?? null,
              };
            case "success":
              const u = {
                ...s,
                data: n.data,
                dataUpdateCount: s.dataUpdateCount + 1,
                dataUpdatedAt: n.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...(!n.manual && {
                  fetchStatus: "idle",
                  fetchFailureCount: 0,
                  fetchFailureReason: null,
                }),
              };
              return se(this, Wi, n.manual ? u : void 0), u;
            case "error":
              const c = n.error;
              return {
                ...s,
                error: c,
                errorUpdateCount: s.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: s.fetchFailureCount + 1,
                fetchFailureReason: c,
                fetchStatus: "idle",
                status: "error",
              };
            case "invalidate":
              return { ...s, isInvalidated: !0 };
            case "setState":
              return { ...s, ...n.state };
          }
        };
        (this.state = i(this.state)),
          Dt.batch(() => {
            this.observers.forEach((s) => {
              s.onQueryUpdate();
            }),
              C(this, Rn).notify({ query: this, type: "updated", action: n });
          });
      }),
      Cv);
function y0(a, n) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: m0(n.networkMode) ? "fetching" : "paused",
    ...(a === void 0 && { error: null, status: "pending" }),
  };
}
function ky(a) {
  const n =
    typeof a.initialData == "function" ? a.initialData() : a.initialData,
    i = n !== void 0,
    s = i
      ? typeof a.initialDataUpdatedAt == "function"
        ? a.initialDataUpdatedAt()
        : a.initialDataUpdatedAt
      : 0;
  return {
    data: n,
    dataUpdateCount: 0,
    dataUpdatedAt: i ? s ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: i ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var Wt,
  Fe,
  js,
  Yt,
  Zr,
  Ii,
  _a,
  fr,
  Ms,
  el,
  tl,
  Jr,
  Wr,
  dr,
  nl,
  ke,
  vs,
  Hd,
  qd,
  Bd,
  Fd,
  Vd,
  Qd,
  Yd,
  v0,
  jv,
  VR =
    ((jv = class extends zs {
      constructor(n, i) {
        super();
        Ee(this, ke);
        Ee(this, Wt);
        Ee(this, Fe);
        Ee(this, js);
        Ee(this, Yt);
        Ee(this, Zr);
        Ee(this, Ii);
        Ee(this, _a);
        Ee(this, fr);
        Ee(this, Ms);
        Ee(this, el);
        Ee(this, tl);
        Ee(this, Jr);
        Ee(this, Wr);
        Ee(this, dr);
        Ee(this, nl, new Set());
        (this.options = i),
          se(this, Wt, n),
          se(this, fr, null),
          se(this, _a, Dd()),
          this.bindMethods(),
          this.setOptions(i);
      }
      bindMethods() {
        this.refetch = this.refetch.bind(this);
      }
      onSubscribe() {
        this.listeners.size === 1 &&
          (C(this, Fe).addObserver(this),
            Zy(C(this, Fe), this.options)
              ? Be(this, ke, vs).call(this)
              : this.updateResult(),
            Be(this, ke, Fd).call(this));
      }
      onUnsubscribe() {
        this.hasListeners() || this.destroy();
      }
      shouldFetchOnReconnect() {
        return Pd(C(this, Fe), this.options, this.options.refetchOnReconnect);
      }
      shouldFetchOnWindowFocus() {
        return Pd(C(this, Fe), this.options, this.options.refetchOnWindowFocus);
      }
      destroy() {
        (this.listeners = new Set()),
          Be(this, ke, Vd).call(this),
          Be(this, ke, Qd).call(this),
          C(this, Fe).removeObserver(this);
      }
      setOptions(n) {
        const i = this.options,
          s = C(this, Fe);
        if (
          ((this.options = C(this, Wt).defaultQueryOptions(n)),
            this.options.enabled !== void 0 &&
            typeof this.options.enabled != "boolean" &&
            typeof this.options.enabled != "function" &&
            typeof wn(this.options.enabled, C(this, Fe)) != "boolean")
        )
          throw new Error(
            "Expected enabled to be a boolean or a callback that returns a boolean"
          );
        Be(this, ke, Yd).call(this),
          C(this, Fe).setOptions(this.options),
          i._defaulted &&
          !Nd(this.options, i) &&
          C(this, Wt)
            .getQueryCache()
            .notify({
              type: "observerOptionsUpdated",
              query: C(this, Fe),
              observer: this,
            });
        const u = this.hasListeners();
        u && Jy(C(this, Fe), s, this.options, i) && Be(this, ke, vs).call(this),
          this.updateResult(),
          u &&
          (C(this, Fe) !== s ||
            wn(this.options.enabled, C(this, Fe)) !==
            wn(i.enabled, C(this, Fe)) ||
            gr(this.options.staleTime, C(this, Fe)) !==
            gr(i.staleTime, C(this, Fe))) &&
          Be(this, ke, Hd).call(this);
        const c = Be(this, ke, qd).call(this);
        u &&
          (C(this, Fe) !== s ||
            wn(this.options.enabled, C(this, Fe)) !==
            wn(i.enabled, C(this, Fe)) ||
            c !== C(this, dr)) &&
          Be(this, ke, Bd).call(this, c);
      }
      getOptimisticResult(n) {
        const i = C(this, Wt).getQueryCache().build(C(this, Wt), n),
          s = this.createResult(i, n);
        return (
          YR(this, s) &&
          (se(this, Yt, s),
            se(this, Ii, this.options),
            se(this, Zr, C(this, Fe).state)),
          s
        );
      }
      getCurrentResult() {
        return C(this, Yt);
      }
      trackResult(n, i) {
        return new Proxy(n, {
          get: (s, u) => (
            this.trackProp(u),
            i == null || i(u),
            u === "promise" &&
            !this.options.experimental_prefetchInRender &&
            C(this, _a).status === "pending" &&
            C(this, _a).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            ),
            Reflect.get(s, u)
          ),
        });
      }
      trackProp(n) {
        C(this, nl).add(n);
      }
      getCurrentQuery() {
        return C(this, Fe);
      }
      refetch({ ...n } = {}) {
        return this.fetch({ ...n });
      }
      fetchOptimistic(n) {
        const i = C(this, Wt).defaultQueryOptions(n),
          s = C(this, Wt).getQueryCache().build(C(this, Wt), i);
        return s.fetch().then(() => this.createResult(s, i));
      }
      fetch(n) {
        return Be(this, ke, vs)
          .call(this, { ...n, cancelRefetch: n.cancelRefetch ?? !0 })
          .then(() => (this.updateResult(), C(this, Yt)));
      }
      createResult(n, i) {
        var te;
        const s = C(this, Fe),
          u = this.options,
          c = C(this, Yt),
          d = C(this, Zr),
          h = C(this, Ii),
          m = n !== s ? n.state : C(this, js),
          { state: g } = n;
        let v = { ...g },
          S = !1,
          E;
        if (i._optimisticResults) {
          const ie = this.hasListeners(),
            Ye = !ie && Zy(n, i),
            Pe = ie && Jy(n, s, i, u);
          (Ye || Pe) && (v = { ...v, ...y0(g.data, n.options) }),
            i._optimisticResults === "isRestoring" && (v.fetchStatus = "idle");
        }
        let { error: T, errorUpdatedAt: j, status: A } = v;
        E = v.data;
        let U = !1;
        if (i.placeholderData !== void 0 && E === void 0 && A === "pending") {
          let ie;
          c != null &&
            c.isPlaceholderData &&
            i.placeholderData === (h == null ? void 0 : h.placeholderData)
            ? ((ie = c.data), (U = !0))
            : (ie =
              typeof i.placeholderData == "function"
                ? i.placeholderData(
                  (te = C(this, tl)) == null ? void 0 : te.state.data,
                  C(this, tl)
                )
                : i.placeholderData),
            ie !== void 0 &&
            ((A = "success"),
              (E = Ud(c == null ? void 0 : c.data, ie, i)),
              (S = !0));
        }
        if (i.select && E !== void 0 && !U)
          if (
            c &&
            E === (d == null ? void 0 : d.data) &&
            i.select === C(this, Ms)
          )
            E = C(this, el);
          else
            try {
              se(this, Ms, i.select),
                (E = i.select(E)),
                (E = Ud(c == null ? void 0 : c.data, E, i)),
                se(this, el, E),
                se(this, fr, null);
            } catch (ie) {
              se(this, fr, ie);
            }
        C(this, fr) &&
          ((T = C(this, fr)),
            (E = C(this, el)),
            (j = Date.now()),
            (A = "error"));
        const Q = v.fetchStatus === "fetching",
          G = A === "pending",
          $ = A === "error",
          X = G && Q,
          L = E !== void 0,
          le = {
            status: A,
            fetchStatus: v.fetchStatus,
            isPending: G,
            isSuccess: A === "success",
            isError: $,
            isInitialLoading: X,
            isLoading: X,
            data: E,
            dataUpdatedAt: v.dataUpdatedAt,
            error: T,
            errorUpdatedAt: j,
            failureCount: v.fetchFailureCount,
            failureReason: v.fetchFailureReason,
            errorUpdateCount: v.errorUpdateCount,
            isFetched: v.dataUpdateCount > 0 || v.errorUpdateCount > 0,
            isFetchedAfterMount:
              v.dataUpdateCount > m.dataUpdateCount ||
              v.errorUpdateCount > m.errorUpdateCount,
            isFetching: Q,
            isRefetching: Q && !G,
            isLoadingError: $ && !L,
            isPaused: v.fetchStatus === "paused",
            isPlaceholderData: S,
            isRefetchError: $ && L,
            isStale: gh(n, i),
            refetch: this.refetch,
            promise: C(this, _a),
            isEnabled: wn(i.enabled, n) !== !1,
          };
        if (this.options.experimental_prefetchInRender) {
          const ie = (Ke) => {
            le.status === "error"
              ? Ke.reject(le.error)
              : le.data !== void 0 && Ke.resolve(le.data);
          },
            Ye = () => {
              const Ke = se(this, _a, (le.promise = Dd()));
              ie(Ke);
            },
            Pe = C(this, _a);
          switch (Pe.status) {
            case "pending":
              n.queryHash === s.queryHash && ie(Pe);
              break;
            case "fulfilled":
              (le.status === "error" || le.data !== Pe.value) && Ye();
              break;
            case "rejected":
              (le.status !== "error" || le.error !== Pe.reason) && Ye();
              break;
          }
        }
        return le;
      }
      updateResult() {
        const n = C(this, Yt),
          i = this.createResult(C(this, Fe), this.options);
        if (
          (se(this, Zr, C(this, Fe).state),
            se(this, Ii, this.options),
            C(this, Zr).data !== void 0 && se(this, tl, C(this, Fe)),
            Nd(i, n))
        )
          return;
        se(this, Yt, i);
        const s = () => {
          if (!n) return !0;
          const { notifyOnChangeProps: u } = this.options,
            c = typeof u == "function" ? u() : u;
          if (c === "all" || (!c && !C(this, nl).size)) return !0;
          const d = new Set(c ?? C(this, nl));
          return (
            this.options.throwOnError && d.add("error"),
            Object.keys(C(this, Yt)).some((h) => {
              const p = h;
              return C(this, Yt)[p] !== n[p] && d.has(p);
            })
          );
        };
        Be(this, ke, v0).call(this, { listeners: s() });
      }
      onQueryUpdate() {
        this.updateResult(), this.hasListeners() && Be(this, ke, Fd).call(this);
      }
    }),
      (Wt = new WeakMap()),
      (Fe = new WeakMap()),
      (js = new WeakMap()),
      (Yt = new WeakMap()),
      (Zr = new WeakMap()),
      (Ii = new WeakMap()),
      (_a = new WeakMap()),
      (fr = new WeakMap()),
      (Ms = new WeakMap()),
      (el = new WeakMap()),
      (tl = new WeakMap()),
      (Jr = new WeakMap()),
      (Wr = new WeakMap()),
      (dr = new WeakMap()),
      (nl = new WeakMap()),
      (ke = new WeakSet()),
      (vs = function (n) {
        Be(this, ke, Yd).call(this);
        let i = C(this, Fe).fetch(this.options, n);
        return (n != null && n.throwOnError) || (i = i.catch(It)), i;
      }),
      (Hd = function () {
        Be(this, ke, Vd).call(this);
        const n = gr(this.options.staleTime, C(this, Fe));
        if (ni || C(this, Yt).isStale || !Md(n)) return;
        const s = f0(C(this, Yt).dataUpdatedAt, n) + 1;
        se(
          this,
          Jr,
          Yr.setTimeout(() => {
            C(this, Yt).isStale || this.updateResult();
          }, s)
        );
      }),
      (qd = function () {
        return (
          (typeof this.options.refetchInterval == "function"
            ? this.options.refetchInterval(C(this, Fe))
            : this.options.refetchInterval) ?? !1
        );
      }),
      (Bd = function (n) {
        Be(this, ke, Qd).call(this),
          se(this, dr, n),
          !(
            ni ||
            wn(this.options.enabled, C(this, Fe)) === !1 ||
            !Md(C(this, dr)) ||
            C(this, dr) === 0
          ) &&
          se(
            this,
            Wr,
            Yr.setInterval(() => {
              (this.options.refetchIntervalInBackground || ph.isFocused()) &&
                Be(this, ke, vs).call(this);
            }, C(this, dr))
          );
      }),
      (Fd = function () {
        Be(this, ke, Hd).call(this),
          Be(this, ke, Bd).call(this, Be(this, ke, qd).call(this));
      }),
      (Vd = function () {
        C(this, Jr) && (Yr.clearTimeout(C(this, Jr)), se(this, Jr, void 0));
      }),
      (Qd = function () {
        C(this, Wr) && (Yr.clearInterval(C(this, Wr)), se(this, Wr, void 0));
      }),
      (Yd = function () {
        const n = C(this, Wt).getQueryCache().build(C(this, Wt), this.options);
        if (n === C(this, Fe)) return;
        const i = C(this, Fe);
        se(this, Fe, n),
          se(this, js, n.state),
          this.hasListeners() &&
          (i == null || i.removeObserver(this), n.addObserver(this));
      }),
      (v0 = function (n) {
        Dt.batch(() => {
          n.listeners &&
            this.listeners.forEach((i) => {
              i(C(this, Yt));
            }),
            C(this, Wt)
              .getQueryCache()
              .notify({ query: C(this, Fe), type: "observerResultsUpdated" });
        });
      }),
      jv);
function QR(a, n) {
  return (
    wn(n.enabled, a) !== !1 &&
    a.state.data === void 0 &&
    !(a.state.status === "error" && n.retryOnMount === !1)
  );
}
function Zy(a, n) {
  return QR(a, n) || (a.state.data !== void 0 && Pd(a, n, n.refetchOnMount));
}
function Pd(a, n, i) {
  if (wn(n.enabled, a) !== !1 && gr(n.staleTime, a) !== "static") {
    const s = typeof i == "function" ? i(a) : i;
    return s === "always" || (s !== !1 && gh(a, n));
  }
  return !1;
}
function Jy(a, n, i, s) {
  return (
    (a !== n || wn(s.enabled, a) === !1) &&
    (!i.suspense || a.state.status !== "error") &&
    gh(a, i)
  );
}
function gh(a, n) {
  return wn(n.enabled, a) !== !1 && a.isStaleByTime(gr(n.staleTime, a));
}
function YR(a, n) {
  return !Nd(a.getCurrentResult(), n);
}
function Wy(a) {
  return {
    onFetch: (n, i) => {
      var g, v, S, E, T;
      const s = n.options,
        u =
          (S =
            (v = (g = n.fetchOptions) == null ? void 0 : g.meta) == null
              ? void 0
              : v.fetchMore) == null
            ? void 0
            : S.direction,
        c = ((E = n.state.data) == null ? void 0 : E.pages) || [],
        d = ((T = n.state.data) == null ? void 0 : T.pageParams) || [];
      let h = { pages: [], pageParams: [] },
        p = 0;
      const m = async () => {
        let j = !1;
        const A = (G) => {
          Object.defineProperty(G, "signal", {
            enumerable: !0,
            get: () => (
              n.signal.aborted
                ? (j = !0)
                : n.signal.addEventListener("abort", () => {
                  j = !0;
                }),
              n.signal
            ),
          });
        },
          U = h0(n.options, n.fetchOptions),
          Q = async (G, $, X) => {
            if (j) return Promise.reject();
            if ($ == null && G.pages.length) return Promise.resolve(G);
            const ae = (() => {
              const Ye = {
                client: n.client,
                queryKey: n.queryKey,
                pageParam: $,
                direction: X ? "backward" : "forward",
                meta: n.options.meta,
              };
              return A(Ye), Ye;
            })(),
              le = await U(ae),
              { maxPages: te } = n.options,
              ie = X ? LR : NR;
            return {
              pages: ie(G.pages, le, te),
              pageParams: ie(G.pageParams, $, te),
            };
          };
        if (u && c.length) {
          const G = u === "backward",
            $ = G ? PR : Iy,
            X = { pages: c, pageParams: d },
            L = $(s, X);
          h = await Q(X, L, G);
        } else {
          const G = a ?? c.length;
          do {
            const $ = p === 0 ? d[0] ?? s.initialPageParam : Iy(s, h);
            if (p > 0 && $ == null) break;
            (h = await Q(h, $)), p++;
          } while (p < G);
        }
        return h;
      };
      n.options.persister
        ? (n.fetchFn = () => {
          var j, A;
          return (A = (j = n.options).persister) == null
            ? void 0
            : A.call(
              j,
              m,
              {
                client: n.client,
                queryKey: n.queryKey,
                meta: n.options.meta,
                signal: n.signal,
              },
              i
            );
        })
        : (n.fetchFn = m);
    },
  };
}
function Iy(a, { pages: n, pageParams: i }) {
  const s = n.length - 1;
  return n.length > 0 ? a.getNextPageParam(n[s], n, i[s], i) : void 0;
}
function PR(a, { pages: n, pageParams: i }) {
  var s;
  return n.length > 0
    ? (s = a.getPreviousPageParam) == null
      ? void 0
      : s.call(a, n[0], n, i[0], i)
    : void 0;
}
var In,
  Pt,
  Ir,
  ea,
  ir,
  Mv,
  GR =
    ((Mv = class extends g0 {
      constructor(n) {
        super();
        Ee(this, ea);
        Ee(this, In);
        Ee(this, Pt);
        Ee(this, Ir);
        (this.mutationId = n.mutationId),
          se(this, Pt, n.mutationCache),
          se(this, In, []),
          (this.state = n.state || KR()),
          this.setOptions(n.options),
          this.scheduleGc();
      }
      setOptions(n) {
        (this.options = n), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(n) {
        C(this, In).includes(n) ||
          (C(this, In).push(n),
            this.clearGcTimeout(),
            C(this, Pt).notify({
              type: "observerAdded",
              mutation: this,
              observer: n,
            }));
      }
      removeObserver(n) {
        se(
          this,
          In,
          C(this, In).filter((i) => i !== n)
        ),
          this.scheduleGc(),
          C(this, Pt).notify({
            type: "observerRemoved",
            mutation: this,
            observer: n,
          });
      }
      optionalRemove() {
        C(this, In).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : C(this, Pt).remove(this));
      }
      continue() {
        var n;
        return (
          ((n = C(this, Ir)) == null ? void 0 : n.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(n) {
        var c, d, h, p, m, g, v, S, E, T, j, A, U, Q, G, $, X, L, ae, le;
        const i = () => {
          Be(this, ea, ir).call(this, { type: "continue" });
        };
        se(
          this,
          Ir,
          p0({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(n)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (te, ie) => {
              Be(this, ea, ir).call(this, {
                type: "failed",
                failureCount: te,
                error: ie,
              });
            },
            onPause: () => {
              Be(this, ea, ir).call(this, { type: "pause" });
            },
            onContinue: i,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => C(this, Pt).canRun(this),
          })
        );
        const s = this.state.status === "pending",
          u = !C(this, Ir).canStart();
        try {
          if (s) i();
          else {
            Be(this, ea, ir).call(this, {
              type: "pending",
              variables: n,
              isPaused: u,
            }),
              await ((d = (c = C(this, Pt).config).onMutate) == null
                ? void 0
                : d.call(c, n, this));
            const ie = await ((p = (h = this.options).onMutate) == null
              ? void 0
              : p.call(h, n));
            ie !== this.state.context &&
              Be(this, ea, ir).call(this, {
                type: "pending",
                context: ie,
                variables: n,
                isPaused: u,
              });
          }
          const te = await C(this, Ir).start();
          return (
            await ((g = (m = C(this, Pt).config).onSuccess) == null
              ? void 0
              : g.call(m, te, n, this.state.context, this)),
            await ((S = (v = this.options).onSuccess) == null
              ? void 0
              : S.call(v, te, n, this.state.context)),
            await ((T = (E = C(this, Pt).config).onSettled) == null
              ? void 0
              : T.call(
                E,
                te,
                null,
                this.state.variables,
                this.state.context,
                this
              )),
            await ((A = (j = this.options).onSettled) == null
              ? void 0
              : A.call(j, te, null, n, this.state.context)),
            Be(this, ea, ir).call(this, { type: "success", data: te }),
            te
          );
        } catch (te) {
          try {
            throw (
              (await ((Q = (U = C(this, Pt).config).onError) == null
                ? void 0
                : Q.call(U, te, n, this.state.context, this)),
                await (($ = (G = this.options).onError) == null
                  ? void 0
                  : $.call(G, te, n, this.state.context)),
                await ((L = (X = C(this, Pt).config).onSettled) == null
                  ? void 0
                  : L.call(
                    X,
                    void 0,
                    te,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
                await ((le = (ae = this.options).onSettled) == null
                  ? void 0
                  : le.call(ae, void 0, te, n, this.state.context)),
                te)
            );
          } finally {
            Be(this, ea, ir).call(this, { type: "error", error: te });
          }
        } finally {
          C(this, Pt).runNext(this);
        }
      }
    }),
      (In = new WeakMap()),
      (Pt = new WeakMap()),
      (Ir = new WeakMap()),
      (ea = new WeakSet()),
      (ir = function (n) {
        const i = (s) => {
          switch (n.type) {
            case "failed":
              return {
                ...s,
                failureCount: n.failureCount,
                failureReason: n.error,
              };
            case "pause":
              return { ...s, isPaused: !0 };
            case "continue":
              return { ...s, isPaused: !1 };
            case "pending":
              return {
                ...s,
                context: n.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: n.isPaused,
                status: "pending",
                variables: n.variables,
                submittedAt: Date.now(),
              };
            case "success":
              return {
                ...s,
                data: n.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1,
              };
            case "error":
              return {
                ...s,
                data: void 0,
                error: n.error,
                failureCount: s.failureCount + 1,
                failureReason: n.error,
                isPaused: !1,
                status: "error",
              };
          }
        };
        (this.state = i(this.state)),
          Dt.batch(() => {
            C(this, In).forEach((s) => {
              s.onMutationUpdate(n);
            }),
              C(this, Pt).notify({ mutation: this, type: "updated", action: n });
          });
      }),
      Mv);
function KR() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var Ca,
  qn,
  Ns,
  Nv,
  $R =
    ((Nv = class extends zs {
      constructor(n = {}) {
        super();
        Ee(this, Ca);
        Ee(this, qn);
        Ee(this, Ns);
        (this.config = n),
          se(this, Ca, new Set()),
          se(this, qn, new Map()),
          se(this, Ns, 0);
      }
      build(n, i, s) {
        const u = new GR({
          mutationCache: this,
          mutationId: ++so(this, Ns)._,
          options: n.defaultMutationOptions(i),
          state: s,
        });
        return this.add(u), u;
      }
      add(n) {
        C(this, Ca).add(n);
        const i = ho(n);
        if (typeof i == "string") {
          const s = C(this, qn).get(i);
          s ? s.push(n) : C(this, qn).set(i, [n]);
        }
        this.notify({ type: "added", mutation: n });
      }
      remove(n) {
        if (C(this, Ca).delete(n)) {
          const i = ho(n);
          if (typeof i == "string") {
            const s = C(this, qn).get(i);
            if (s)
              if (s.length > 1) {
                const u = s.indexOf(n);
                u !== -1 && s.splice(u, 1);
              } else s[0] === n && C(this, qn).delete(i);
          }
        }
        this.notify({ type: "removed", mutation: n });
      }
      canRun(n) {
        const i = ho(n);
        if (typeof i == "string") {
          const s = C(this, qn).get(i),
            u =
              s == null ? void 0 : s.find((c) => c.state.status === "pending");
          return !u || u === n;
        } else return !0;
      }
      runNext(n) {
        var s;
        const i = ho(n);
        if (typeof i == "string") {
          const u =
            (s = C(this, qn).get(i)) == null
              ? void 0
              : s.find((c) => c !== n && c.state.isPaused);
          return (u == null ? void 0 : u.continue()) ?? Promise.resolve();
        } else return Promise.resolve();
      }
      clear() {
        Dt.batch(() => {
          C(this, Ca).forEach((n) => {
            this.notify({ type: "removed", mutation: n });
          }),
            C(this, Ca).clear(),
            C(this, qn).clear();
        });
      }
      getAll() {
        return Array.from(C(this, Ca));
      }
      find(n) {
        const i = { exact: !0, ...n };
        return this.getAll().find((s) => Ky(i, s));
      }
      findAll(n = {}) {
        return this.getAll().filter((i) => Ky(n, i));
      }
      notify(n) {
        Dt.batch(() => {
          this.listeners.forEach((i) => {
            i(n);
          });
        });
      }
      resumePausedMutations() {
        const n = this.getAll().filter((i) => i.state.isPaused);
        return Dt.batch(() =>
          Promise.all(n.map((i) => i.continue().catch(It)))
        );
      }
    }),
      (Ca = new WeakMap()),
      (qn = new WeakMap()),
      (Ns = new WeakMap()),
      Nv);
function ho(a) {
  var n;
  return (n = a.options.scope) == null ? void 0 : n.id;
}
var ta,
  Lv,
  XR =
    ((Lv = class extends zs {
      constructor(n = {}) {
        super();
        Ee(this, ta);
        (this.config = n), se(this, ta, new Map());
      }
      build(n, i, s) {
        const u = i.queryKey,
          c = i.queryHash ?? hh(u, i);
        let d = this.get(c);
        return (
          d ||
          ((d = new FR({
            client: n,
            queryKey: u,
            queryHash: c,
            options: n.defaultQueryOptions(i),
            state: s,
            defaultOptions: n.getQueryDefaults(u),
          })),
            this.add(d)),
          d
        );
      }
      add(n) {
        C(this, ta).has(n.queryHash) ||
          (C(this, ta).set(n.queryHash, n),
            this.notify({ type: "added", query: n }));
      }
      remove(n) {
        const i = C(this, ta).get(n.queryHash);
        i &&
          (n.destroy(),
            i === n && C(this, ta).delete(n.queryHash),
            this.notify({ type: "removed", query: n }));
      }
      clear() {
        Dt.batch(() => {
          this.getAll().forEach((n) => {
            this.remove(n);
          });
        });
      }
      get(n) {
        return C(this, ta).get(n);
      }
      getAll() {
        return [...C(this, ta).values()];
      }
      find(n) {
        const i = { exact: !0, ...n };
        return this.getAll().find((s) => Gy(i, s));
      }
      findAll(n = {}) {
        const i = this.getAll();
        return Object.keys(n).length > 0 ? i.filter((s) => Gy(n, s)) : i;
      }
      notify(n) {
        Dt.batch(() => {
          this.listeners.forEach((i) => {
            i(n);
          });
        });
      }
      onFocus() {
        Dt.batch(() => {
          this.getAll().forEach((n) => {
            n.onFocus();
          });
        });
      }
      onOnline() {
        Dt.batch(() => {
          this.getAll().forEach((n) => {
            n.onOnline();
          });
        });
      }
    }),
      (ta = new WeakMap()),
      Lv),
  gt,
  hr,
  mr,
  al,
  rl,
  pr,
  il,
  ll,
  Uv,
  kR =
    ((Uv = class {
      constructor(a = {}) {
        Ee(this, gt);
        Ee(this, hr);
        Ee(this, mr);
        Ee(this, al);
        Ee(this, rl);
        Ee(this, pr);
        Ee(this, il);
        Ee(this, ll);
        se(this, gt, a.queryCache || new XR()),
          se(this, hr, a.mutationCache || new $R()),
          se(this, mr, a.defaultOptions || {}),
          se(this, al, new Map()),
          se(this, rl, new Map()),
          se(this, pr, 0);
      }
      mount() {
        so(this, pr)._++,
          C(this, pr) === 1 &&
          (se(
            this,
            il,
            ph.subscribe(async (a) => {
              a &&
                (await this.resumePausedMutations(), C(this, gt).onFocus());
            })
          ),
            se(
              this,
              ll,
              _o.subscribe(async (a) => {
                a &&
                  (await this.resumePausedMutations(), C(this, gt).onOnline());
              })
            ));
      }
      unmount() {
        var a, n;
        so(this, pr)._--,
          C(this, pr) === 0 &&
          ((a = C(this, il)) == null || a.call(this),
            se(this, il, void 0),
            (n = C(this, ll)) == null || n.call(this),
            se(this, ll, void 0));
      }
      isFetching(a) {
        return C(this, gt).findAll({ ...a, fetchStatus: "fetching" }).length;
      }
      isMutating(a) {
        return C(this, hr).findAll({ ...a, status: "pending" }).length;
      }
      getQueryData(a) {
        var i;
        const n = this.defaultQueryOptions({ queryKey: a });
        return (i = C(this, gt).get(n.queryHash)) == null
          ? void 0
          : i.state.data;
      }
      ensureQueryData(a) {
        const n = this.defaultQueryOptions(a),
          i = C(this, gt).build(this, n),
          s = i.state.data;
        return s === void 0
          ? this.fetchQuery(a)
          : (a.revalidateIfStale &&
            i.isStaleByTime(gr(n.staleTime, i)) &&
            this.prefetchQuery(n),
            Promise.resolve(s));
      }
      getQueriesData(a) {
        return C(this, gt)
          .findAll(a)
          .map(({ queryKey: n, state: i }) => {
            const s = i.data;
            return [n, s];
          });
      }
      setQueryData(a, n, i) {
        const s = this.defaultQueryOptions({ queryKey: a }),
          u = C(this, gt).get(s.queryHash),
          c = u == null ? void 0 : u.state.data,
          d = CR(n, c);
        if (d !== void 0)
          return C(this, gt)
            .build(this, s)
            .setData(d, { ...i, manual: !0 });
      }
      setQueriesData(a, n, i) {
        return Dt.batch(() =>
          C(this, gt)
            .findAll(a)
            .map(({ queryKey: s }) => [s, this.setQueryData(s, n, i)])
        );
      }
      getQueryState(a) {
        var i;
        const n = this.defaultQueryOptions({ queryKey: a });
        return (i = C(this, gt).get(n.queryHash)) == null ? void 0 : i.state;
      }
      removeQueries(a) {
        const n = C(this, gt);
        Dt.batch(() => {
          n.findAll(a).forEach((i) => {
            n.remove(i);
          });
        });
      }
      resetQueries(a, n) {
        const i = C(this, gt);
        return Dt.batch(
          () => (
            i.findAll(a).forEach((s) => {
              s.reset();
            }),
            this.refetchQueries({ type: "active", ...a }, n)
          )
        );
      }
      cancelQueries(a, n = {}) {
        const i = { revert: !0, ...n },
          s = Dt.batch(() =>
            C(this, gt)
              .findAll(a)
              .map((u) => u.cancel(i))
          );
        return Promise.all(s).then(It).catch(It);
      }
      invalidateQueries(a, n = {}) {
        return Dt.batch(
          () => (
            C(this, gt)
              .findAll(a)
              .forEach((i) => {
                i.invalidate();
              }),
            (a == null ? void 0 : a.refetchType) === "none"
              ? Promise.resolve()
              : this.refetchQueries(
                {
                  ...a,
                  type:
                    (a == null ? void 0 : a.refetchType) ??
                    (a == null ? void 0 : a.type) ??
                    "active",
                },
                n
              )
          )
        );
      }
      refetchQueries(a, n = {}) {
        const i = { ...n, cancelRefetch: n.cancelRefetch ?? !0 },
          s = Dt.batch(() =>
            C(this, gt)
              .findAll(a)
              .filter((u) => !u.isDisabled() && !u.isStatic())
              .map((u) => {
                let c = u.fetch(void 0, i);
                return (
                  i.throwOnError || (c = c.catch(It)),
                  u.state.fetchStatus === "paused" ? Promise.resolve() : c
                );
              })
          );
        return Promise.all(s).then(It);
      }
      fetchQuery(a) {
        const n = this.defaultQueryOptions(a);
        n.retry === void 0 && (n.retry = !1);
        const i = C(this, gt).build(this, n);
        return i.isStaleByTime(gr(n.staleTime, i))
          ? i.fetch(n)
          : Promise.resolve(i.state.data);
      }
      prefetchQuery(a) {
        return this.fetchQuery(a).then(It).catch(It);
      }
      fetchInfiniteQuery(a) {
        return (a.behavior = Wy(a.pages)), this.fetchQuery(a);
      }
      prefetchInfiniteQuery(a) {
        return this.fetchInfiniteQuery(a).then(It).catch(It);
      }
      ensureInfiniteQueryData(a) {
        return (a.behavior = Wy(a.pages)), this.ensureQueryData(a);
      }
      resumePausedMutations() {
        return _o.isOnline()
          ? C(this, hr).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return C(this, gt);
      }
      getMutationCache() {
        return C(this, hr);
      }
      getDefaultOptions() {
        return C(this, mr);
      }
      setDefaultOptions(a) {
        se(this, mr, a);
      }
      setQueryDefaults(a, n) {
        C(this, al).set(Os(a), { queryKey: a, defaultOptions: n });
      }
      getQueryDefaults(a) {
        const n = [...C(this, al).values()],
          i = {};
        return (
          n.forEach((s) => {
            ws(a, s.queryKey) && Object.assign(i, s.defaultOptions);
          }),
          i
        );
      }
      setMutationDefaults(a, n) {
        C(this, rl).set(Os(a), { mutationKey: a, defaultOptions: n });
      }
      getMutationDefaults(a) {
        const n = [...C(this, rl).values()],
          i = {};
        return (
          n.forEach((s) => {
            ws(a, s.mutationKey) && Object.assign(i, s.defaultOptions);
          }),
          i
        );
      }
      defaultQueryOptions(a) {
        if (a._defaulted) return a;
        const n = {
          ...C(this, mr).queries,
          ...this.getQueryDefaults(a.queryKey),
          ...a,
          _defaulted: !0,
        };
        return (
          n.queryHash || (n.queryHash = hh(n.queryKey, n)),
          n.refetchOnReconnect === void 0 &&
          (n.refetchOnReconnect = n.networkMode !== "always"),
          n.throwOnError === void 0 && (n.throwOnError = !!n.suspense),
          !n.networkMode && n.persister && (n.networkMode = "offlineFirst"),
          n.queryFn === mh && (n.enabled = !1),
          n
        );
      }
      defaultMutationOptions(a) {
        return a != null && a._defaulted
          ? a
          : {
            ...C(this, mr).mutations,
            ...((a == null ? void 0 : a.mutationKey) &&
              this.getMutationDefaults(a.mutationKey)),
            ...a,
            _defaulted: !0,
          };
      }
      clear() {
        C(this, gt).clear(), C(this, hr).clear();
      }
    }),
      (gt = new WeakMap()),
      (hr = new WeakMap()),
      (mr = new WeakMap()),
      (al = new WeakMap()),
      (rl = new WeakMap()),
      (pr = new WeakMap()),
      (il = new WeakMap()),
      (ll = new WeakMap()),
      Uv),
  b0 = N.createContext(void 0),
  ZR = (a) => {
    const n = N.useContext(b0);
    if (!n)
      throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return n;
  },
  JR = ({ client: a, children: n }) => (
    N.useEffect(
      () => (
        a.mount(),
        () => {
          a.unmount();
        }
      ),
      [a]
    ),
    x.jsx(b0.Provider, { value: a, children: n })
  ),
  S0 = N.createContext(!1),
  WR = () => N.useContext(S0);
S0.Provider;
function IR() {
  let a = !1;
  return {
    clearReset: () => {
      a = !1;
    },
    reset: () => {
      a = !0;
    },
    isReset: () => a,
  };
}
var eO = N.createContext(IR()),
  tO = () => N.useContext(eO),
  nO = (a, n) => {
    (a.suspense || a.throwOnError || a.experimental_prefetchInRender) &&
      (n.isReset() || (a.retryOnMount = !1));
  },
  aO = (a) => {
    N.useEffect(() => {
      a.clearReset();
    }, [a]);
  },
  rO = ({
    result: a,
    errorResetBoundary: n,
    throwOnError: i,
    query: s,
    suspense: u,
  }) =>
    a.isError &&
    !n.isReset() &&
    !a.isFetching &&
    s &&
    ((u && a.data === void 0) || UR(i, [a.error, s])),
  iO = (a) => {
    if (a.suspense) {
      const i = (u) => (u === "static" ? u : Math.max(u ?? 1e3, 1e3)),
        s = a.staleTime;
      (a.staleTime = typeof s == "function" ? (...u) => i(s(...u)) : i(s)),
        typeof a.gcTime == "number" && (a.gcTime = Math.max(a.gcTime, 1e3));
    }
  },
  lO = (a, n) => a.isLoading && a.isFetching && !n,
  sO = (a, n) => (a == null ? void 0 : a.suspense) && n.isPending,
  ev = (a, n, i) =>
    n.fetchOptimistic(a).catch(() => {
      i.clearReset();
    });
function uO(a, n, i) {
  var v, S, E, T, j;
  const s = WR(),
    u = tO(),
    c = ZR(),
    d = c.defaultQueryOptions(a);
  (S =
    (v = c.getDefaultOptions().queries) == null
      ? void 0
      : v._experimental_beforeQuery) == null || S.call(v, d),
    (d._optimisticResults = s ? "isRestoring" : "optimistic"),
    iO(d),
    nO(d, u),
    aO(u);
  const h = !c.getQueryCache().get(d.queryHash),
    [p] = N.useState(() => new n(c, d)),
    m = p.getOptimisticResult(d),
    g = !s && a.subscribed !== !1;
  if (
    (N.useSyncExternalStore(
      N.useCallback(
        (A) => {
          const U = g ? p.subscribe(Dt.batchCalls(A)) : It;
          return p.updateResult(), U;
        },
        [p, g]
      ),
      () => p.getCurrentResult(),
      () => p.getCurrentResult()
    ),
      N.useEffect(() => {
        p.setOptions(d);
      }, [d, p]),
      sO(d, m))
  )
    throw ev(d, p, u);
  if (
    rO({
      result: m,
      errorResetBoundary: u,
      throwOnError: d.throwOnError,
      query: c.getQueryCache().get(d.queryHash),
      suspense: d.suspense,
    })
  )
    throw m.error;
  if (
    ((T =
      (E = c.getDefaultOptions().queries) == null
        ? void 0
        : E._experimental_afterQuery) == null || T.call(E, d, m),
      d.experimental_prefetchInRender && !ni && lO(m, s))
  ) {
    const A = h
      ? ev(d, p, u)
      : (j = c.getQueryCache().get(d.queryHash)) == null
        ? void 0
        : j.promise;
    A == null ||
      A.catch(It).finally(() => {
        p.updateResult();
      });
  }
  return d.notifyOnChangeProps ? m : p.trackResult(m);
}
function zt(a, n) {
  return uO(a, VR);
}
var hd = { exports: {} },
  md,
  tv;
function oO() {
  if (tv) return md;
  tv = 1;
  var a = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return (md = a), md;
}
var pd, nv;
function cO() {
  if (nv) return pd;
  nv = 1;
  var a = oO();
  function n() { }
  function i() { }
  return (
    (i.resetWarningCache = n),
    (pd = function () {
      function s(d, h, p, m, g, v) {
        if (v !== a) {
          var S = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
          );
          throw ((S.name = "Invariant Violation"), S);
        }
      }
      s.isRequired = s;
      function u() {
        return s;
      }
      var c = {
        array: s,
        bigint: s,
        bool: s,
        func: s,
        number: s,
        object: s,
        string: s,
        symbol: s,
        any: s,
        arrayOf: u,
        element: s,
        elementType: s,
        instanceOf: u,
        node: s,
        objectOf: u,
        oneOf: u,
        oneOfType: u,
        shape: u,
        exact: u,
        checkPropTypes: i,
        resetWarningCache: n,
      };
      return (c.PropTypes = c), c;
    }),
    pd
  );
}
var av;
function fO() {
  return av || ((av = 1), (hd.exports = cO()())), hd.exports;
}
var dO = fO();
const ut = Ls(dO);
var gd, rv;
function hO() {
  if (rv) return gd;
  rv = 1;
  function a(h) {
    return h && typeof h == "object" && "default" in h ? h.default : h;
  }
  var n = Uo(),
    i = a(n);
  function s(h, p, m) {
    return (
      p in h
        ? Object.defineProperty(h, p, {
          value: m,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
        : (h[p] = m),
      h
    );
  }
  function u(h, p) {
    (h.prototype = Object.create(p.prototype)),
      (h.prototype.constructor = h),
      (h.__proto__ = p);
  }
  var c = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
  function d(h, p, m) {
    if (typeof h != "function")
      throw new Error("Expected reducePropsToState to be a function.");
    if (typeof p != "function")
      throw new Error("Expected handleStateChangeOnClient to be a function.");
    if (typeof m < "u" && typeof m != "function")
      throw new Error(
        "Expected mapStateOnServer to either be undefined or a function."
      );
    function g(v) {
      return v.displayName || v.name || "Component";
    }
    return function (S) {
      if (typeof S != "function")
        throw new Error("Expected WrappedComponent to be a React component.");
      var E = [],
        T;
      function j() {
        (T = h(
          E.map(function (U) {
            return U.props;
          })
        )),
          A.canUseDOM ? p(T) : m && (T = m(T));
      }
      var A = (function (U) {
        u(Q, U);
        function Q() {
          return U.apply(this, arguments) || this;
        }
        (Q.peek = function () {
          return T;
        }),
          (Q.rewind = function () {
            if (Q.canUseDOM)
              throw new Error(
                "You may only call rewind() on the server. Call peek() to read the current state."
              );
            var X = T;
            return (T = void 0), (E = []), X;
          });
        var G = Q.prototype;
        return (
          (G.UNSAFE_componentWillMount = function () {
            E.push(this), j();
          }),
          (G.componentDidUpdate = function () {
            j();
          }),
          (G.componentWillUnmount = function () {
            var X = E.indexOf(this);
            E.splice(X, 1), j();
          }),
          (G.render = function () {
            return i.createElement(S, this.props);
          }),
          Q
        );
      })(n.PureComponent);
      return (
        s(A, "displayName", "SideEffect(" + g(S) + ")"), s(A, "canUseDOM", c), A
      );
    };
  }
  return (gd = d), gd;
}
var mO = hO();
const pO = Ls(mO);
var yd, iv;
function gO() {
  if (iv) return yd;
  iv = 1;
  var a = typeof Element < "u",
    n = typeof Map == "function",
    i = typeof Set == "function",
    s = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
  function u(c, d) {
    if (c === d) return !0;
    if (c && d && typeof c == "object" && typeof d == "object") {
      if (c.constructor !== d.constructor) return !1;
      var h, p, m;
      if (Array.isArray(c)) {
        if (((h = c.length), h != d.length)) return !1;
        for (p = h; p-- !== 0;) if (!u(c[p], d[p])) return !1;
        return !0;
      }
      var g;
      if (n && c instanceof Map && d instanceof Map) {
        if (c.size !== d.size) return !1;
        for (g = c.entries(); !(p = g.next()).done;)
          if (!d.has(p.value[0])) return !1;
        for (g = c.entries(); !(p = g.next()).done;)
          if (!u(p.value[1], d.get(p.value[0]))) return !1;
        return !0;
      }
      if (i && c instanceof Set && d instanceof Set) {
        if (c.size !== d.size) return !1;
        for (g = c.entries(); !(p = g.next()).done;)
          if (!d.has(p.value[0])) return !1;
        return !0;
      }
      if (s && ArrayBuffer.isView(c) && ArrayBuffer.isView(d)) {
        if (((h = c.length), h != d.length)) return !1;
        for (p = h; p-- !== 0;) if (c[p] !== d[p]) return !1;
        return !0;
      }
      if (c.constructor === RegExp)
        return c.source === d.source && c.flags === d.flags;
      if (
        c.valueOf !== Object.prototype.valueOf &&
        typeof c.valueOf == "function" &&
        typeof d.valueOf == "function"
      )
        return c.valueOf() === d.valueOf();
      if (
        c.toString !== Object.prototype.toString &&
        typeof c.toString == "function" &&
        typeof d.toString == "function"
      )
        return c.toString() === d.toString();
      if (((m = Object.keys(c)), (h = m.length), h !== Object.keys(d).length))
        return !1;
      for (p = h; p-- !== 0;)
        if (!Object.prototype.hasOwnProperty.call(d, m[p])) return !1;
      if (a && c instanceof Element) return !1;
      for (p = h; p-- !== 0;)
        if (
          !(
            (m[p] === "_owner" || m[p] === "__v" || m[p] === "__o") &&
            c.$$typeof
          ) &&
          !u(c[m[p]], d[m[p]])
        )
          return !1;
      return !0;
    }
    return c !== c && d !== d;
  }
  return (
    (yd = function (d, h) {
      try {
        return u(d, h);
      } catch (p) {
        if ((p.message || "").match(/stack|recursion/i))
          return (
            console.warn("react-fast-compare cannot handle circular refs"), !1
          );
        throw p;
      }
    }),
    yd
  );
}
var yO = gO();
const vO = Ls(yO);
/*
object-assign
(c) Sindre Sorhus
@license MIT
*/ var vd, lv;
function bO() {
  if (lv) return vd;
  lv = 1;
  var a = Object.getOwnPropertySymbols,
    n = Object.prototype.hasOwnProperty,
    i = Object.prototype.propertyIsEnumerable;
  function s(c) {
    if (c == null)
      throw new TypeError(
        "Object.assign cannot be called with null or undefined"
      );
    return Object(c);
  }
  function u() {
    try {
      if (!Object.assign) return !1;
      var c = new String("abc");
      if (((c[5] = "de"), Object.getOwnPropertyNames(c)[0] === "5")) return !1;
      for (var d = {}, h = 0; h < 10; h++) d["_" + String.fromCharCode(h)] = h;
      var p = Object.getOwnPropertyNames(d).map(function (g) {
        return d[g];
      });
      if (p.join("") !== "0123456789") return !1;
      var m = {};
      return (
        "abcdefghijklmnopqrst".split("").forEach(function (g) {
          m[g] = g;
        }),
        Object.keys(Object.assign({}, m)).join("") === "abcdefghijklmnopqrst"
      );
    } catch {
      return !1;
    }
  }
  return (
    (vd = u()
      ? Object.assign
      : function (c, d) {
        for (var h, p = s(c), m, g = 1; g < arguments.length; g++) {
          h = Object(arguments[g]);
          for (var v in h) n.call(h, v) && (p[v] = h[v]);
          if (a) {
            m = a(h);
            for (var S = 0; S < m.length; S++)
              i.call(h, m[S]) && (p[m[S]] = h[m[S]]);
          }
        }
        return p;
      }),
    vd
  );
}
var SO = bO();
const EO = Ls(SO);
var ei = {
  BODY: "bodyAttributes",
  HTML: "htmlAttributes",
  TITLE: "titleAttributes",
},
  Ae = {
    BASE: "base",
    BODY: "body",
    HEAD: "head",
    HTML: "html",
    LINK: "link",
    META: "meta",
    NOSCRIPT: "noscript",
    SCRIPT: "script",
    STYLE: "style",
    TITLE: "title",
  };
Object.keys(Ae).map(function (a) {
  return Ae[a];
});
var ot = {
  CHARSET: "charset",
  CSS_TEXT: "cssText",
  HREF: "href",
  HTTPEQUIV: "http-equiv",
  INNER_HTML: "innerHTML",
  ITEM_PROP: "itemprop",
  NAME: "name",
  PROPERTY: "property",
  REL: "rel",
  SRC: "src",
  TARGET: "target",
},
  Co = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex",
  },
  As = {
    DEFAULT_TITLE: "defaultTitle",
    DEFER: "defer",
    ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
    ON_CHANGE_CLIENT_STATE: "onChangeClientState",
    TITLE_TEMPLATE: "titleTemplate",
  },
  xO = Object.keys(Co).reduce(function (a, n) {
    return (a[Co[n]] = n), a;
  }, {}),
  TO = [Ae.NOSCRIPT, Ae.SCRIPT, Ae.STYLE],
  Bn = "data-react-helmet",
  RO =
    typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
      ? function (a) {
        return typeof a;
      }
      : function (a) {
        return a &&
          typeof Symbol == "function" &&
          a.constructor === Symbol &&
          a !== Symbol.prototype
          ? "symbol"
          : typeof a;
      },
  OO = function (a, n) {
    if (!(a instanceof n))
      throw new TypeError("Cannot call a class as a function");
  },
  wO = (function () {
    function a(n, i) {
      for (var s = 0; s < i.length; s++) {
        var u = i[s];
        (u.enumerable = u.enumerable || !1),
          (u.configurable = !0),
          "value" in u && (u.writable = !0),
          Object.defineProperty(n, u.key, u);
      }
    }
    return function (n, i, s) {
      return i && a(n.prototype, i), s && a(n, s), n;
    };
  })(),
  Jt =
    Object.assign ||
    function (a) {
      for (var n = 1; n < arguments.length; n++) {
        var i = arguments[n];
        for (var s in i)
          Object.prototype.hasOwnProperty.call(i, s) && (a[s] = i[s]);
      }
      return a;
    },
  AO = function (a, n) {
    if (typeof n != "function" && n !== null)
      throw new TypeError(
        "Super expression must either be null or a function, not " + typeof n
      );
    (a.prototype = Object.create(n && n.prototype, {
      constructor: { value: a, enumerable: !1, writable: !0, configurable: !0 },
    })),
      n &&
      (Object.setPrototypeOf
        ? Object.setPrototypeOf(a, n)
        : (a.__proto__ = n));
  },
  sv = function (a, n) {
    var i = {};
    for (var s in a)
      n.indexOf(s) >= 0 ||
        (Object.prototype.hasOwnProperty.call(a, s) && (i[s] = a[s]));
    return i;
  },
  _O = function (a, n) {
    if (!a)
      throw new ReferenceError(
        "this hasn't been initialised - super() hasn't been called"
      );
    return n && (typeof n == "object" || typeof n == "function") ? n : a;
  },
  Gd = function (n) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    return i === !1
      ? String(n)
      : String(n)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#x27;");
  },
  CO = function (n) {
    var i = Xi(n, Ae.TITLE),
      s = Xi(n, As.TITLE_TEMPLATE);
    if (s && i)
      return s.replace(/%s/g, function () {
        return Array.isArray(i) ? i.join("") : i;
      });
    var u = Xi(n, As.DEFAULT_TITLE);
    return i || u || void 0;
  },
  jO = function (n) {
    return Xi(n, As.ON_CHANGE_CLIENT_STATE) || function () { };
  },
  bd = function (n, i) {
    return i
      .filter(function (s) {
        return typeof s[n] < "u";
      })
      .map(function (s) {
        return s[n];
      })
      .reduce(function (s, u) {
        return Jt({}, s, u);
      }, {});
  },
  MO = function (n, i) {
    return i
      .filter(function (s) {
        return typeof s[Ae.BASE] < "u";
      })
      .map(function (s) {
        return s[Ae.BASE];
      })
      .reverse()
      .reduce(function (s, u) {
        if (!s.length)
          for (var c = Object.keys(u), d = 0; d < c.length; d++) {
            var h = c[d],
              p = h.toLowerCase();
            if (n.indexOf(p) !== -1 && u[p]) return s.concat(u);
          }
        return s;
      }, []);
  },
  ms = function (n, i, s) {
    var u = {};
    return s
      .filter(function (c) {
        return Array.isArray(c[n])
          ? !0
          : (typeof c[n] < "u" &&
            DO(
              "Helmet: " +
              n +
              ' should be of type "Array". Instead found type "' +
              RO(c[n]) +
              '"'
            ),
            !1);
      })
      .map(function (c) {
        return c[n];
      })
      .reverse()
      .reduce(function (c, d) {
        var h = {};
        d.filter(function (S) {
          for (var E = void 0, T = Object.keys(S), j = 0; j < T.length; j++) {
            var A = T[j],
              U = A.toLowerCase();
            i.indexOf(U) !== -1 &&
              !(E === ot.REL && S[E].toLowerCase() === "canonical") &&
              !(U === ot.REL && S[U].toLowerCase() === "stylesheet") &&
              (E = U),
              i.indexOf(A) !== -1 &&
              (A === ot.INNER_HTML ||
                A === ot.CSS_TEXT ||
                A === ot.ITEM_PROP) &&
              (E = A);
          }
          if (!E || !S[E]) return !1;
          var Q = S[E].toLowerCase();
          return (
            u[E] || (u[E] = {}),
            h[E] || (h[E] = {}),
            u[E][Q] ? !1 : ((h[E][Q] = !0), !0)
          );
        })
          .reverse()
          .forEach(function (S) {
            return c.push(S);
          });
        for (var p = Object.keys(h), m = 0; m < p.length; m++) {
          var g = p[m],
            v = EO({}, u[g], h[g]);
          u[g] = v;
        }
        return c;
      }, [])
      .reverse();
  },
  Xi = function (n, i) {
    for (var s = n.length - 1; s >= 0; s--) {
      var u = n[s];
      if (u.hasOwnProperty(i)) return u[i];
    }
    return null;
  },
  NO = function (n) {
    return {
      baseTag: MO([ot.HREF, ot.TARGET], n),
      bodyAttributes: bd(ei.BODY, n),
      defer: Xi(n, As.DEFER),
      encode: Xi(n, As.ENCODE_SPECIAL_CHARACTERS),
      htmlAttributes: bd(ei.HTML, n),
      linkTags: ms(Ae.LINK, [ot.REL, ot.HREF], n),
      metaTags: ms(
        Ae.META,
        [ot.NAME, ot.CHARSET, ot.HTTPEQUIV, ot.PROPERTY, ot.ITEM_PROP],
        n
      ),
      noscriptTags: ms(Ae.NOSCRIPT, [ot.INNER_HTML], n),
      onChangeClientState: jO(n),
      scriptTags: ms(Ae.SCRIPT, [ot.SRC, ot.INNER_HTML], n),
      styleTags: ms(Ae.STYLE, [ot.CSS_TEXT], n),
      title: CO(n),
      titleAttributes: bd(ei.TITLE, n),
    };
  },
  Kd = (function () {
    var a = Date.now();
    return function (n) {
      var i = Date.now();
      i - a > 16
        ? ((a = i), n(i))
        : setTimeout(function () {
          Kd(n);
        }, 0);
    };
  })(),
  uv = function (n) {
    return clearTimeout(n);
  },
  LO =
    typeof window < "u"
      ? (window.requestAnimationFrame &&
        window.requestAnimationFrame.bind(window)) ||
      window.webkitRequestAnimationFrame ||
      window.mozRequestAnimationFrame ||
      Kd
      : global.requestAnimationFrame || Kd,
  UO =
    typeof window < "u"
      ? window.cancelAnimationFrame ||
      window.webkitCancelAnimationFrame ||
      window.mozCancelAnimationFrame ||
      uv
      : global.cancelAnimationFrame || uv,
  DO = function (n) {
    return console && typeof console.warn == "function" && console.warn(n);
  },
  ps = null,
  zO = function (n) {
    ps && UO(ps),
      n.defer
        ? (ps = LO(function () {
          ov(n, function () {
            ps = null;
          });
        }))
        : (ov(n), (ps = null));
  },
  ov = function (n, i) {
    var s = n.baseTag,
      u = n.bodyAttributes,
      c = n.htmlAttributes,
      d = n.linkTags,
      h = n.metaTags,
      p = n.noscriptTags,
      m = n.onChangeClientState,
      g = n.scriptTags,
      v = n.styleTags,
      S = n.title,
      E = n.titleAttributes;
    $d(Ae.BODY, u), $d(Ae.HTML, c), HO(S, E);
    var T = {
      baseTag: Gi(Ae.BASE, s),
      linkTags: Gi(Ae.LINK, d),
      metaTags: Gi(Ae.META, h),
      noscriptTags: Gi(Ae.NOSCRIPT, p),
      scriptTags: Gi(Ae.SCRIPT, g),
      styleTags: Gi(Ae.STYLE, v),
    },
      j = {},
      A = {};
    Object.keys(T).forEach(function (U) {
      var Q = T[U],
        G = Q.newTags,
        $ = Q.oldTags;
      G.length && (j[U] = G), $.length && (A[U] = T[U].oldTags);
    }),
      i && i(),
      m(n, j, A);
  },
  E0 = function (n) {
    return Array.isArray(n) ? n.join("") : n;
  },
  HO = function (n, i) {
    typeof n < "u" && document.title !== n && (document.title = E0(n)),
      $d(Ae.TITLE, i);
  },
  $d = function (n, i) {
    var s = document.getElementsByTagName(n)[0];
    if (s) {
      for (
        var u = s.getAttribute(Bn),
        c = u ? u.split(",") : [],
        d = [].concat(c),
        h = Object.keys(i),
        p = 0;
        p < h.length;
        p++
      ) {
        var m = h[p],
          g = i[m] || "";
        s.getAttribute(m) !== g && s.setAttribute(m, g),
          c.indexOf(m) === -1 && c.push(m);
        var v = d.indexOf(m);
        v !== -1 && d.splice(v, 1);
      }
      for (var S = d.length - 1; S >= 0; S--) s.removeAttribute(d[S]);
      c.length === d.length
        ? s.removeAttribute(Bn)
        : s.getAttribute(Bn) !== h.join(",") && s.setAttribute(Bn, h.join(","));
    }
  },
  Gi = function (n, i) {
    var s = document.head || document.querySelector(Ae.HEAD),
      u = s.querySelectorAll(n + "[" + Bn + "]"),
      c = Array.prototype.slice.call(u),
      d = [],
      h = void 0;
    return (
      i &&
      i.length &&
      i.forEach(function (p) {
        var m = document.createElement(n);
        for (var g in p)
          if (p.hasOwnProperty(g))
            if (g === ot.INNER_HTML) m.innerHTML = p.innerHTML;
            else if (g === ot.CSS_TEXT)
              m.styleSheet
                ? (m.styleSheet.cssText = p.cssText)
                : m.appendChild(document.createTextNode(p.cssText));
            else {
              var v = typeof p[g] > "u" ? "" : p[g];
              m.setAttribute(g, v);
            }
        m.setAttribute(Bn, "true"),
          c.some(function (S, E) {
            return (h = E), m.isEqualNode(S);
          })
            ? c.splice(h, 1)
            : d.push(m);
      }),
      c.forEach(function (p) {
        return p.parentNode.removeChild(p);
      }),
      d.forEach(function (p) {
        return s.appendChild(p);
      }),
      { oldTags: c, newTags: d }
    );
  },
  x0 = function (n) {
    return Object.keys(n).reduce(function (i, s) {
      var u = typeof n[s] < "u" ? s + '="' + n[s] + '"' : "" + s;
      return i ? i + " " + u : u;
    }, "");
  },
  qO = function (n, i, s, u) {
    var c = x0(s),
      d = E0(i);
    return c
      ? "<" + n + " " + Bn + '="true" ' + c + ">" + Gd(d, u) + "</" + n + ">"
      : "<" + n + " " + Bn + '="true">' + Gd(d, u) + "</" + n + ">";
  },
  BO = function (n, i, s) {
    return i.reduce(function (u, c) {
      var d = Object.keys(c)
        .filter(function (m) {
          return !(m === ot.INNER_HTML || m === ot.CSS_TEXT);
        })
        .reduce(function (m, g) {
          var v = typeof c[g] > "u" ? g : g + '="' + Gd(c[g], s) + '"';
          return m ? m + " " + v : v;
        }, ""),
        h = c.innerHTML || c.cssText || "",
        p = TO.indexOf(n) === -1;
      return (
        u +
        "<" +
        n +
        " " +
        Bn +
        '="true" ' +
        d +
        (p ? "/>" : ">" + h + "</" + n + ">")
      );
    }, "");
  },
  T0 = function (n) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return Object.keys(n).reduce(function (s, u) {
      return (s[Co[u] || u] = n[u]), s;
    }, i);
  },
  FO = function (n) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return Object.keys(n).reduce(function (s, u) {
      return (s[xO[u] || u] = n[u]), s;
    }, i);
  },
  VO = function (n, i, s) {
    var u,
      c = ((u = { key: i }), (u[Bn] = !0), u),
      d = T0(s, c);
    return [An.createElement(Ae.TITLE, d, i)];
  },
  QO = function (n, i) {
    return i.map(function (s, u) {
      var c,
        d = ((c = { key: u }), (c[Bn] = !0), c);
      return (
        Object.keys(s).forEach(function (h) {
          var p = Co[h] || h;
          if (p === ot.INNER_HTML || p === ot.CSS_TEXT) {
            var m = s.innerHTML || s.cssText;
            d.dangerouslySetInnerHTML = { __html: m };
          } else d[p] = s[h];
        }),
        An.createElement(n, d)
      );
    });
  },
  wa = function (n, i, s) {
    switch (n) {
      case Ae.TITLE:
        return {
          toComponent: function () {
            return VO(n, i.title, i.titleAttributes);
          },
          toString: function () {
            return qO(n, i.title, i.titleAttributes, s);
          },
        };
      case ei.BODY:
      case ei.HTML:
        return {
          toComponent: function () {
            return T0(i);
          },
          toString: function () {
            return x0(i);
          },
        };
      default:
        return {
          toComponent: function () {
            return QO(n, i);
          },
          toString: function () {
            return BO(n, i, s);
          },
        };
    }
  },
  R0 = function (n) {
    var i = n.baseTag,
      s = n.bodyAttributes,
      u = n.encode,
      c = n.htmlAttributes,
      d = n.linkTags,
      h = n.metaTags,
      p = n.noscriptTags,
      m = n.scriptTags,
      g = n.styleTags,
      v = n.title,
      S = v === void 0 ? "" : v,
      E = n.titleAttributes;
    return {
      base: wa(Ae.BASE, i, u),
      bodyAttributes: wa(ei.BODY, s, u),
      htmlAttributes: wa(ei.HTML, c, u),
      link: wa(Ae.LINK, d, u),
      meta: wa(Ae.META, h, u),
      noscript: wa(Ae.NOSCRIPT, p, u),
      script: wa(Ae.SCRIPT, m, u),
      style: wa(Ae.STYLE, g, u),
      title: wa(Ae.TITLE, { title: S, titleAttributes: E }, u),
    };
  },
  YO = function (n) {
    var i, s;
    return (
      (s = i =
        (function (u) {
          AO(c, u);
          function c() {
            return OO(this, c), _O(this, u.apply(this, arguments));
          }
          return (
            (c.prototype.shouldComponentUpdate = function (h) {
              return !vO(this.props, h);
            }),
            (c.prototype.mapNestedChildrenToProps = function (h, p) {
              if (!p) return null;
              switch (h.type) {
                case Ae.SCRIPT:
                case Ae.NOSCRIPT:
                  return { innerHTML: p };
                case Ae.STYLE:
                  return { cssText: p };
              }
              throw new Error(
                "<" +
                h.type +
                " /> elements are self-closing and can not contain children. Refer to our API for more information."
              );
            }),
            (c.prototype.flattenArrayTypeChildren = function (h) {
              var p,
                m = h.child,
                g = h.arrayTypeChildren,
                v = h.newChildProps,
                S = h.nestedChildren;
              return Jt(
                {},
                g,
                ((p = {}),
                  (p[m.type] = [].concat(g[m.type] || [], [
                    Jt({}, v, this.mapNestedChildrenToProps(m, S)),
                  ])),
                  p)
              );
            }),
            (c.prototype.mapObjectTypeChildren = function (h) {
              var p,
                m,
                g = h.child,
                v = h.newProps,
                S = h.newChildProps,
                E = h.nestedChildren;
              switch (g.type) {
                case Ae.TITLE:
                  return Jt(
                    {},
                    v,
                    ((p = {}),
                      (p[g.type] = E),
                      (p.titleAttributes = Jt({}, S)),
                      p)
                  );
                case Ae.BODY:
                  return Jt({}, v, { bodyAttributes: Jt({}, S) });
                case Ae.HTML:
                  return Jt({}, v, { htmlAttributes: Jt({}, S) });
              }
              return Jt({}, v, ((m = {}), (m[g.type] = Jt({}, S)), m));
            }),
            (c.prototype.mapArrayTypeChildrenToProps = function (h, p) {
              var m = Jt({}, p);
              return (
                Object.keys(h).forEach(function (g) {
                  var v;
                  m = Jt({}, m, ((v = {}), (v[g] = h[g]), v));
                }),
                m
              );
            }),
            (c.prototype.warnOnInvalidChildren = function (h, p) {
              return !0;
            }),
            (c.prototype.mapChildrenToProps = function (h, p) {
              var m = this,
                g = {};
              return (
                An.Children.forEach(h, function (v) {
                  if (!(!v || !v.props)) {
                    var S = v.props,
                      E = S.children,
                      T = sv(S, ["children"]),
                      j = FO(T);
                    switch ((m.warnOnInvalidChildren(v, E), v.type)) {
                      case Ae.LINK:
                      case Ae.META:
                      case Ae.NOSCRIPT:
                      case Ae.SCRIPT:
                      case Ae.STYLE:
                        g = m.flattenArrayTypeChildren({
                          child: v,
                          arrayTypeChildren: g,
                          newChildProps: j,
                          nestedChildren: E,
                        });
                        break;
                      default:
                        p = m.mapObjectTypeChildren({
                          child: v,
                          newProps: p,
                          newChildProps: j,
                          nestedChildren: E,
                        });
                        break;
                    }
                  }
                }),
                (p = this.mapArrayTypeChildrenToProps(g, p)),
                p
              );
            }),
            (c.prototype.render = function () {
              var h = this.props,
                p = h.children,
                m = sv(h, ["children"]),
                g = Jt({}, m);
              return (
                p && (g = this.mapChildrenToProps(p, g)), An.createElement(n, g)
              );
            }),
            wO(c, null, [
              {
                key: "canUseDOM",
                set: function (h) {
                  n.canUseDOM = h;
                },
              },
            ]),
            c
          );
        })(An.Component)),
      (i.propTypes = {
        base: ut.object,
        bodyAttributes: ut.object,
        children: ut.oneOfType([ut.arrayOf(ut.node), ut.node]),
        defaultTitle: ut.string,
        defer: ut.bool,
        encodeSpecialCharacters: ut.bool,
        htmlAttributes: ut.object,
        link: ut.arrayOf(ut.object),
        meta: ut.arrayOf(ut.object),
        noscript: ut.arrayOf(ut.object),
        onChangeClientState: ut.func,
        script: ut.arrayOf(ut.object),
        style: ut.arrayOf(ut.object),
        title: ut.string,
        titleAttributes: ut.object,
        titleTemplate: ut.string,
      }),
      (i.defaultProps = { defer: !0, encodeSpecialCharacters: !0 }),
      (i.peek = n.peek),
      (i.rewind = function () {
        var u = n.rewind();
        return (
          u ||
          (u = R0({
            baseTag: [],
            bodyAttributes: {},
            htmlAttributes: {},
            linkTags: [],
            metaTags: [],
            noscriptTags: [],
            scriptTags: [],
            styleTags: [],
            title: "",
            titleAttributes: {},
          })),
          u
        );
      }),
      s
    );
  },
  PO = function () {
    return null;
  },
  GO = pO(NO, zO, R0)(PO),
  Xd = YO(GO);
Xd.renderStatic = Xd.rewind;
const KO = "/assets/logo-f8AZJT3_.png",
  Ma = ({ title: a, description: n }) => (
    N.useEffect(() => {
      console.log("Meta tags updated:", { title: a, description: n });
    }, [a, n]),
    x.jsxs(Xd, {
      children: [
        a && x.jsx("title", { children: a }),
        n && x.jsx("meta", { name: "description", content: n }),
        x.jsx("link", { rel: "icon", href: KO, type: "image/png" }),
      ],
    })
  );
var O0 = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0,
},
  cv = An.createContext && An.createContext(O0),
  $O = ["attr", "size", "title"];
function XO(a, n) {
  if (a == null) return {};
  var i = kO(a, n),
    s,
    u;
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(a);
    for (u = 0; u < c.length; u++)
      (s = c[u]),
        !(n.indexOf(s) >= 0) &&
        Object.prototype.propertyIsEnumerable.call(a, s) &&
        (i[s] = a[s]);
  }
  return i;
}
function kO(a, n) {
  if (a == null) return {};
  var i = {};
  for (var s in a)
    if (Object.prototype.hasOwnProperty.call(a, s)) {
      if (n.indexOf(s) >= 0) continue;
      i[s] = a[s];
    }
  return i;
}
function jo() {
  return (
    (jo = Object.assign
      ? Object.assign.bind()
      : function (a) {
        for (var n = 1; n < arguments.length; n++) {
          var i = arguments[n];
          for (var s in i)
            Object.prototype.hasOwnProperty.call(i, s) && (a[s] = i[s]);
        }
        return a;
      }),
    jo.apply(this, arguments)
  );
}
function fv(a, n) {
  var i = Object.keys(a);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(a);
    n &&
      (s = s.filter(function (u) {
        return Object.getOwnPropertyDescriptor(a, u).enumerable;
      })),
      i.push.apply(i, s);
  }
  return i;
}
function Mo(a) {
  for (var n = 1; n < arguments.length; n++) {
    var i = arguments[n] != null ? arguments[n] : {};
    n % 2
      ? fv(Object(i), !0).forEach(function (s) {
        ZO(a, s, i[s]);
      })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(i))
        : fv(Object(i)).forEach(function (s) {
          Object.defineProperty(a, s, Object.getOwnPropertyDescriptor(i, s));
        });
  }
  return a;
}
function ZO(a, n, i) {
  return (
    (n = JO(n)),
    n in a
      ? Object.defineProperty(a, n, {
        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0,
      })
      : (a[n] = i),
    a
  );
}
function JO(a) {
  var n = WO(a, "string");
  return typeof n == "symbol" ? n : n + "";
}
function WO(a, n) {
  if (typeof a != "object" || !a) return a;
  var i = a[Symbol.toPrimitive];
  if (i !== void 0) {
    var s = i.call(a, n);
    if (typeof s != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(a);
}
function w0(a) {
  return (
    a &&
    a.map((n, i) =>
      An.createElement(n.tag, Mo({ key: i }, n.attr), w0(n.child))
    )
  );
}
function ol(a) {
  return (n) =>
    An.createElement(IO, jo({ attr: Mo({}, a.attr) }, n), w0(a.child));
}
function IO(a) {
  var n = (i) => {
    var { attr: s, size: u, title: c } = a,
      d = XO(a, $O),
      h = u || i.size || "1em",
      p;
    return (
      i.className && (p = i.className),
      a.className && (p = (p ? p + " " : "") + a.className),
      An.createElement(
        "svg",
        jo(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          i.attr,
          s,
          d,
          {
            className: p,
            style: Mo(Mo({ color: a.color || i.color }, i.style), a.style),
            height: h,
            width: h,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        c && An.createElement("title", null, c),
        a.children
      )
    );
  };
  return cv !== void 0
    ? An.createElement(cv.Consumer, null, (i) => n(i))
    : n(O0);
}
function ew(a) {
  return ol({
    attr: { role: "img", viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M21.246 4.86 13.527.411a3.074 3.074 0 0 0-3.071 0l-2.34 1.344v6.209l3.104-1.793a1.515 1.515 0 0 1 1.544 0l3.884 2.241c.482.282.764.78.764 1.328v4.482a1.54 1.54 0 0 1-.764 1.328l-3.884 2.241V24l8.482-4.897a3.082 3.082 0 0 0 1.544-2.656V7.532a3.054 3.054 0 0 0-1.544-2.672ZM6.588 14.222V2.652L2.754 4.876A3.082 3.082 0 0 0 1.21 7.532v8.915c0 1.095.581 2.108 1.544 2.656L11.236 24v-6.209L7.352 15.55a1.525 1.525 0 0 1-.764-1.328Z",
        },
        child: [],
      },
    ],
  })(a);
}
const ra = () => {
  const a = () => {
    window.location.reload();
  };
  return x.jsx("div", {
    className:
      "fixed inset-0 bg-white z-[9999] flex items-center justify-center text-center",
    children: x.jsx("div", {
      children: x.jsxs("p", {
        className: "text-2xl font-bold text-[#333333]",
        children: [
          x.jsx("icon", {
            className: "flex justify-center text-4xl mb-[1rem] text-primary",
            children: x.jsx(ew, {}),
          }),
          Qe.t("Oops"),
          x.jsx("br", {}),
          Qe.t("please_try_again"),
          x.jsx("br", {}),
          x.jsx("button", {
            onClick: a,
            className:
              "w-[7em] h-[3rem] bg-[#005774] mt-[1rem] text-white rounded-lg cursor-pointer",
            children: Qe.t("Try again"),
          }),
        ],
      }),
    }),
  });
},
  tw = ({ pictureData: a }) => {
    var h;
    const n =
      ((h = a == null ? void 0 : a.data) == null
        ? void 0
        : h.map((p) => p.image)) || [],
      s = ((p) => {
        const m = [];
        let g = 0,
          v = !0;
        for (; g < p.length;) {
          const S = v ? 3 : 2;
          m.push({ images: p.slice(g, g + S), cols: S }), (g += S), (v = !v);
        }
        return m;
      })(n),
      [u, c] = N.useState(5),
      d = () => {
        c((p) => Math.min(p + 1, s.length));
      };
    return x.jsx("div", {
      className: "relative",
      children: x.jsxs("div", {
        className: "mt-[2rem] container7 mx-auto",
        children: [
          x.jsx("div", {
            className: "flex flex-col gap-5",
            children: s.slice(0, u).map((p, m) =>
              x.jsx(
                "div",
                {
                  className: `grid gap-x-8 gap-y-8 ${p.cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
                    } ${m === u - 1 ? "mb-[4rem]" : ""}`,
                  children: p.images.map((g, v) =>
                    x.jsx(
                      "img",
                      {
                        src: g,
                        alt: `pic-${m * 3 + v}`,
                        className: "w-full h-[20rem] object-cover",
                        onError: (S) => {
                          S.target.style.display = "none";
                        },
                      },
                      `${m}-${v}`
                    )
                  ),
                },
                m
              )
            ),
          }),
          u < s.length &&
          x.jsx("div", {
            className:
              "w-full h-[5rem] flex items-center justify-center absolute left-0 right-0 -bottom-[4rem] cursor-pointer",
            style: {
              background: "linear-gradient(90deg, #3D2E13 0%, #A38533 100%)",
            },
            onClick: d,
            children: x.jsx("p", {
              className: "text-white text-[1.5rem] font-[700]",
              children: Qe.t("load_more"),
            }),
          }),
        ],
      }),
    });
  },
  br = ({ image: a, title: n, description: i }) =>
    x.jsxs("div", {
      className:
        "w-full lg:h-[63vh] h-[20rem] relative flex items-center justify-center text-center",
      children: [
        x.jsx("div", {
          className:
            "absolute w-full h-full bg-cover -z-10 transition-all duration-700",
          style: {
            backgroundImage: `
            linear-gradient(0deg, rgba(0, 23, 74, 0.5), rgba(0, 23, 74, 0.6)),
            url(${a})
          `,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          },
        }),
        x.jsxs("div", {
          className: "mt-[2rem] lg:mt-0 px-[2rem]",
          children: [
            x.jsx("p", {
              className: "text-white font-[700] text-[2.5rem]",
              children: n,
            }),
            x.jsx("p", {
              className:
                "text-white font-[400] text-[1.1rem] lg:line-clamp-none line-clamp-3",
              children: i,
            }),
          ],
        }),
      ],
    }),
  nw = ({ pictureDataPage: a }) => {
    var n, i, s;
    return x.jsx("div", {
      children: x.jsx(br, {
        image: (n = a == null ? void 0 : a.data) == null ? void 0 : n.banner,
        title: (i = a == null ? void 0 : a.data) == null ? void 0 : i.title,
        description:
          (s = a == null ? void 0 : a.data) == null ? void 0 : s.description,
      }),
    });
  };
function A0(a, n) {
  return function () {
    return a.apply(n, arguments);
  };
}
const { toString: aw } = Object.prototype,
  { getPrototypeOf: yh } = Object,
  { iterator: Fo, toStringTag: _0 } = Symbol,
  Vo = ((a) => (n) => {
    const i = aw.call(n);
    return a[i] || (a[i] = i.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  Qn = (a) => ((a = a.toLowerCase()), (n) => Vo(n) === a),
  Qo = (a) => (n) => typeof n === a,
  { isArray: cl } = Array,
  _s = Qo("undefined");
function Hs(a) {
  return (
    a !== null &&
    !_s(a) &&
    a.constructor !== null &&
    !_s(a.constructor) &&
    tn(a.constructor.isBuffer) &&
    a.constructor.isBuffer(a)
  );
}
const C0 = Qn("ArrayBuffer");
function rw(a) {
  let n;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (n = ArrayBuffer.isView(a))
      : (n = a && a.buffer && C0(a.buffer)),
    n
  );
}
const iw = Qo("string"),
  tn = Qo("function"),
  j0 = Qo("number"),
  qs = (a) => a !== null && typeof a == "object",
  lw = (a) => a === !0 || a === !1,
  vo = (a) => {
    if (Vo(a) !== "object") return !1;
    const n = yh(a);
    return (
      (n === null ||
        n === Object.prototype ||
        Object.getPrototypeOf(n) === null) &&
      !(_0 in a) &&
      !(Fo in a)
    );
  },
  sw = (a) => {
    if (!qs(a) || Hs(a)) return !1;
    try {
      return (
        Object.keys(a).length === 0 &&
        Object.getPrototypeOf(a) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  uw = Qn("Date"),
  ow = Qn("File"),
  cw = Qn("Blob"),
  fw = Qn("FileList"),
  dw = (a) => qs(a) && tn(a.pipe),
  hw = (a) => {
    let n;
    return (
      a &&
      ((typeof FormData == "function" && a instanceof FormData) ||
        (tn(a.append) &&
          ((n = Vo(a)) === "formdata" ||
            (n === "object" &&
              tn(a.toString) &&
              a.toString() === "[object FormData]"))))
    );
  },
  mw = Qn("URLSearchParams"),
  [pw, gw, yw, vw] = ["ReadableStream", "Request", "Response", "Headers"].map(
    Qn
  ),
  bw = (a) =>
    a.trim ? a.trim() : a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Bs(a, n, { allOwnKeys: i = !1 } = {}) {
  if (a === null || typeof a > "u") return;
  let s, u;
  if ((typeof a != "object" && (a = [a]), cl(a)))
    for (s = 0, u = a.length; s < u; s++) n.call(null, a[s], s, a);
  else {
    if (Hs(a)) return;
    const c = i ? Object.getOwnPropertyNames(a) : Object.keys(a),
      d = c.length;
    let h;
    for (s = 0; s < d; s++) (h = c[s]), n.call(null, a[h], h, a);
  }
}
function M0(a, n) {
  if (Hs(a)) return null;
  n = n.toLowerCase();
  const i = Object.keys(a);
  let s = i.length,
    u;
  for (; s-- > 0;) if (((u = i[s]), n === u.toLowerCase())) return u;
  return null;
}
const Pr =
  typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
      ? self
      : typeof window < "u"
        ? window
        : global,
  N0 = (a) => !_s(a) && a !== Pr;
function kd() {
  const { caseless: a } = (N0(this) && this) || {},
    n = {},
    i = (s, u) => {
      const c = (a && M0(n, u)) || u;
      vo(n[c]) && vo(s)
        ? (n[c] = kd(n[c], s))
        : vo(s)
          ? (n[c] = kd({}, s))
          : cl(s)
            ? (n[c] = s.slice())
            : (n[c] = s);
    };
  for (let s = 0, u = arguments.length; s < u; s++)
    arguments[s] && Bs(arguments[s], i);
  return n;
}
const Sw = (a, n, i, { allOwnKeys: s } = {}) => (
  Bs(
    n,
    (u, c) => {
      i && tn(u) ? (a[c] = A0(u, i)) : (a[c] = u);
    },
    { allOwnKeys: s }
  ),
  a
),
  Ew = (a) => (a.charCodeAt(0) === 65279 && (a = a.slice(1)), a),
  xw = (a, n, i, s) => {
    (a.prototype = Object.create(n.prototype, s)),
      (a.prototype.constructor = a),
      Object.defineProperty(a, "super", { value: n.prototype }),
      i && Object.assign(a.prototype, i);
  },
  Tw = (a, n, i, s) => {
    let u, c, d;
    const h = {};
    if (((n = n || {}), a == null)) return n;
    do {
      for (u = Object.getOwnPropertyNames(a), c = u.length; c-- > 0;)
        (d = u[c]), (!s || s(d, a, n)) && !h[d] && ((n[d] = a[d]), (h[d] = !0));
      a = i !== !1 && yh(a);
    } while (a && (!i || i(a, n)) && a !== Object.prototype);
    return n;
  },
  Rw = (a, n, i) => {
    (a = String(a)),
      (i === void 0 || i > a.length) && (i = a.length),
      (i -= n.length);
    const s = a.indexOf(n, i);
    return s !== -1 && s === i;
  },
  Ow = (a) => {
    if (!a) return null;
    if (cl(a)) return a;
    let n = a.length;
    if (!j0(n)) return null;
    const i = new Array(n);
    for (; n-- > 0;) i[n] = a[n];
    return i;
  },
  ww = (
    (a) => (n) =>
      a && n instanceof a
  )(typeof Uint8Array < "u" && yh(Uint8Array)),
  Aw = (a, n) => {
    const s = (a && a[Fo]).call(a);
    let u;
    for (; (u = s.next()) && !u.done;) {
      const c = u.value;
      n.call(a, c[0], c[1]);
    }
  },
  _w = (a, n) => {
    let i;
    const s = [];
    for (; (i = a.exec(n)) !== null;) s.push(i);
    return s;
  },
  Cw = Qn("HTMLFormElement"),
  jw = (a) =>
    a.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (i, s, u) {
      return s.toUpperCase() + u;
    }),
  dv = (
    ({ hasOwnProperty: a }) =>
      (n, i) =>
        a.call(n, i)
  )(Object.prototype),
  Mw = Qn("RegExp"),
  L0 = (a, n) => {
    const i = Object.getOwnPropertyDescriptors(a),
      s = {};
    Bs(i, (u, c) => {
      let d;
      (d = n(u, c, a)) !== !1 && (s[c] = d || u);
    }),
      Object.defineProperties(a, s);
  },
  Nw = (a) => {
    L0(a, (n, i) => {
      if (tn(a) && ["arguments", "caller", "callee"].indexOf(i) !== -1)
        return !1;
      const s = a[i];
      if (tn(s)) {
        if (((n.enumerable = !1), "writable" in n)) {
          n.writable = !1;
          return;
        }
        n.set ||
          (n.set = () => {
            throw Error("Can not rewrite read-only method '" + i + "'");
          });
      }
    });
  },
  Lw = (a, n) => {
    const i = {},
      s = (u) => {
        u.forEach((c) => {
          i[c] = !0;
        });
      };
    return cl(a) ? s(a) : s(String(a).split(n)), i;
  },
  Uw = () => { },
  Dw = (a, n) => (a != null && Number.isFinite((a = +a)) ? a : n);
function zw(a) {
  return !!(a && tn(a.append) && a[_0] === "FormData" && a[Fo]);
}
const Hw = (a) => {
  const n = new Array(10),
    i = (s, u) => {
      if (qs(s)) {
        if (n.indexOf(s) >= 0) return;
        if (Hs(s)) return s;
        if (!("toJSON" in s)) {
          n[u] = s;
          const c = cl(s) ? [] : {};
          return (
            Bs(s, (d, h) => {
              const p = i(d, u + 1);
              !_s(p) && (c[h] = p);
            }),
            (n[u] = void 0),
            c
          );
        }
      }
      return s;
    };
  return i(a, 0);
},
  qw = Qn("AsyncFunction"),
  Bw = (a) => a && (qs(a) || tn(a)) && tn(a.then) && tn(a.catch),
  U0 = ((a, n) =>
    a
      ? setImmediate
      : n
        ? ((i, s) => (
          Pr.addEventListener(
            "message",
            ({ source: u, data: c }) => {
              u === Pr && c === i && s.length && s.shift()();
            },
            !1
          ),
          (u) => {
            s.push(u), Pr.postMessage(i, "*");
          }
        ))(`axios@${Math.random()}`, [])
        : (i) => setTimeout(i))(
          typeof setImmediate == "function",
          tn(Pr.postMessage)
        ),
  Fw =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(Pr)
      : (typeof process < "u" && process.nextTick) || U0,
  Vw = (a) => a != null && tn(a[Fo]),
  Y = {
    isArray: cl,
    isArrayBuffer: C0,
    isBuffer: Hs,
    isFormData: hw,
    isArrayBufferView: rw,
    isString: iw,
    isNumber: j0,
    isBoolean: lw,
    isObject: qs,
    isPlainObject: vo,
    isEmptyObject: sw,
    isReadableStream: pw,
    isRequest: gw,
    isResponse: yw,
    isHeaders: vw,
    isUndefined: _s,
    isDate: uw,
    isFile: ow,
    isBlob: cw,
    isRegExp: Mw,
    isFunction: tn,
    isStream: dw,
    isURLSearchParams: mw,
    isTypedArray: ww,
    isFileList: fw,
    forEach: Bs,
    merge: kd,
    extend: Sw,
    trim: bw,
    stripBOM: Ew,
    inherits: xw,
    toFlatObject: Tw,
    kindOf: Vo,
    kindOfTest: Qn,
    endsWith: Rw,
    toArray: Ow,
    forEachEntry: Aw,
    matchAll: _w,
    isHTMLForm: Cw,
    hasOwnProperty: dv,
    hasOwnProp: dv,
    reduceDescriptors: L0,
    freezeMethods: Nw,
    toObjectSet: Lw,
    toCamelCase: jw,
    noop: Uw,
    toFiniteNumber: Dw,
    findKey: M0,
    global: Pr,
    isContextDefined: N0,
    isSpecCompliantForm: zw,
    toJSONObject: Hw,
    isAsyncFn: qw,
    isThenable: Bw,
    setImmediate: U0,
    asap: Fw,
    isIterable: Vw,
  };
function je(a, n, i, s, u) {
  Error.call(this),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack),
    (this.message = a),
    (this.name = "AxiosError"),
    n && (this.code = n),
    i && (this.config = i),
    s && (this.request = s),
    u && ((this.response = u), (this.status = u.status ? u.status : null));
}
Y.inherits(je, Error, {
  toJSON: function () {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: Y.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  },
});
const D0 = je.prototype,
  z0 = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL",
].forEach((a) => {
  z0[a] = { value: a };
});
Object.defineProperties(je, z0);
Object.defineProperty(D0, "isAxiosError", { value: !0 });
je.from = (a, n, i, s, u, c) => {
  const d = Object.create(D0);
  return (
    Y.toFlatObject(
      a,
      d,
      function (p) {
        return p !== Error.prototype;
      },
      (h) => h !== "isAxiosError"
    ),
    je.call(d, a.message, n, i, s, u),
    (d.cause = a),
    (d.name = a.name),
    c && Object.assign(d, c),
    d
  );
};
const Qw = null;
function Zd(a) {
  return Y.isPlainObject(a) || Y.isArray(a);
}
function H0(a) {
  return Y.endsWith(a, "[]") ? a.slice(0, -2) : a;
}
function hv(a, n, i) {
  return a
    ? a
      .concat(n)
      .map(function (u, c) {
        return (u = H0(u)), !i && c ? "[" + u + "]" : u;
      })
      .join(i ? "." : "")
    : n;
}
function Yw(a) {
  return Y.isArray(a) && !a.some(Zd);
}
const Pw = Y.toFlatObject(Y, {}, null, function (n) {
  return /^is[A-Z]/.test(n);
});
function Yo(a, n, i) {
  if (!Y.isObject(a)) throw new TypeError("target must be an object");
  (n = n || new FormData()),
    (i = Y.toFlatObject(
      i,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (j, A) {
        return !Y.isUndefined(A[j]);
      }
    ));
  const s = i.metaTokens,
    u = i.visitor || g,
    c = i.dots,
    d = i.indexes,
    p = (i.Blob || (typeof Blob < "u" && Blob)) && Y.isSpecCompliantForm(n);
  if (!Y.isFunction(u)) throw new TypeError("visitor must be a function");
  function m(T) {
    if (T === null) return "";
    if (Y.isDate(T)) return T.toISOString();
    if (Y.isBoolean(T)) return T.toString();
    if (!p && Y.isBlob(T))
      throw new je("Blob is not supported. Use a Buffer instead.");
    return Y.isArrayBuffer(T) || Y.isTypedArray(T)
      ? p && typeof Blob == "function"
        ? new Blob([T])
        : Buffer.from(T)
      : T;
  }
  function g(T, j, A) {
    let U = T;
    if (T && !A && typeof T == "object") {
      if (Y.endsWith(j, "{}"))
        (j = s ? j : j.slice(0, -2)), (T = JSON.stringify(T));
      else if (
        (Y.isArray(T) && Yw(T)) ||
        ((Y.isFileList(T) || Y.endsWith(j, "[]")) && (U = Y.toArray(T)))
      )
        return (
          (j = H0(j)),
          U.forEach(function (G, $) {
            !(Y.isUndefined(G) || G === null) &&
              n.append(
                d === !0 ? hv([j], $, c) : d === null ? j : j + "[]",
                m(G)
              );
          }),
          !1
        );
    }
    return Zd(T) ? !0 : (n.append(hv(A, j, c), m(T)), !1);
  }
  const v = [],
    S = Object.assign(Pw, {
      defaultVisitor: g,
      convertValue: m,
      isVisitable: Zd,
    });
  function E(T, j) {
    if (!Y.isUndefined(T)) {
      if (v.indexOf(T) !== -1)
        throw Error("Circular reference detected in " + j.join("."));
      v.push(T),
        Y.forEach(T, function (U, Q) {
          (!(Y.isUndefined(U) || U === null) &&
            u.call(n, U, Y.isString(Q) ? Q.trim() : Q, j, S)) === !0 &&
            E(U, j ? j.concat(Q) : [Q]);
        }),
        v.pop();
    }
  }
  if (!Y.isObject(a)) throw new TypeError("data must be an object");
  return E(a), n;
}
function mv(a) {
  const n = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g, function (s) {
    return n[s];
  });
}
function vh(a, n) {
  (this._pairs = []), a && Yo(a, this, n);
}
const q0 = vh.prototype;
q0.append = function (n, i) {
  this._pairs.push([n, i]);
};
q0.toString = function (n) {
  const i = n
    ? function (s) {
      return n.call(this, s, mv);
    }
    : mv;
  return this._pairs
    .map(function (u) {
      return i(u[0]) + "=" + i(u[1]);
    }, "")
    .join("&");
};
function Gw(a) {
  return encodeURIComponent(a)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+")
    .replace(/%5B/gi, "[")
    .replace(/%5D/gi, "]");
}
function B0(a, n, i) {
  if (!n) return a;
  const s = (i && i.encode) || Gw;
  Y.isFunction(i) && (i = { serialize: i });
  const u = i && i.serialize;
  let c;
  if (
    (u
      ? (c = u(n, i))
      : (c = Y.isURLSearchParams(n) ? n.toString() : new vh(n, i).toString(s)),
      c)
  ) {
    const d = a.indexOf("#");
    d !== -1 && (a = a.slice(0, d)),
      (a += (a.indexOf("?") === -1 ? "?" : "&") + c);
  }
  return a;
}
class pv {
  constructor() {
    this.handlers = [];
  }
  use(n, i, s) {
    return (
      this.handlers.push({
        fulfilled: n,
        rejected: i,
        synchronous: s ? s.synchronous : !1,
        runWhen: s ? s.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(n) {
    this.handlers[n] && (this.handlers[n] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(n) {
    Y.forEach(this.handlers, function (s) {
      s !== null && n(s);
    });
  }
}
const F0 = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
},
  Kw = typeof URLSearchParams < "u" ? URLSearchParams : vh,
  $w = typeof FormData < "u" ? FormData : null,
  Xw = typeof Blob < "u" ? Blob : null,
  kw = {
    isBrowser: !0,
    classes: { URLSearchParams: Kw, FormData: $w, Blob: Xw },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  bh = typeof window < "u" && typeof document < "u",
  Jd = (typeof navigator == "object" && navigator) || void 0,
  Zw =
    bh &&
    (!Jd || ["ReactNative", "NativeScript", "NS"].indexOf(Jd.product) < 0),
  Jw =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  Ww = (bh && window.location.href) || "http://localhost",
  Iw = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: bh,
        hasStandardBrowserEnv: Zw,
        hasStandardBrowserWebWorkerEnv: Jw,
        navigator: Jd,
        origin: Ww,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Bt = { ...Iw, ...kw };
function e2(a, n) {
  return Yo(a, new Bt.classes.URLSearchParams(), {
    visitor: function (i, s, u, c) {
      return Bt.isNode && Y.isBuffer(i)
        ? (this.append(s, i.toString("base64")), !1)
        : c.defaultVisitor.apply(this, arguments);
    },
    ...n,
  });
}
function t2(a) {
  return Y.matchAll(/\w+|\[(\w*)]/g, a).map((n) =>
    n[0] === "[]" ? "" : n[1] || n[0]
  );
}
function n2(a) {
  const n = {},
    i = Object.keys(a);
  let s;
  const u = i.length;
  let c;
  for (s = 0; s < u; s++) (c = i[s]), (n[c] = a[c]);
  return n;
}
function V0(a) {
  function n(i, s, u, c) {
    let d = i[c++];
    if (d === "__proto__") return !0;
    const h = Number.isFinite(+d),
      p = c >= i.length;
    return (
      (d = !d && Y.isArray(u) ? u.length : d),
      p
        ? (Y.hasOwnProp(u, d) ? (u[d] = [u[d], s]) : (u[d] = s), !h)
        : ((!u[d] || !Y.isObject(u[d])) && (u[d] = []),
          n(i, s, u[d], c) && Y.isArray(u[d]) && (u[d] = n2(u[d])),
          !h)
    );
  }
  if (Y.isFormData(a) && Y.isFunction(a.entries)) {
    const i = {};
    return (
      Y.forEachEntry(a, (s, u) => {
        n(t2(s), u, i, 0);
      }),
      i
    );
  }
  return null;
}
function a2(a, n, i) {
  if (Y.isString(a))
    try {
      return (n || JSON.parse)(a), Y.trim(a);
    } catch (s) {
      if (s.name !== "SyntaxError") throw s;
    }
  return (i || JSON.stringify)(a);
}
const Fs = {
  transitional: F0,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (n, i) {
      const s = i.getContentType() || "",
        u = s.indexOf("application/json") > -1,
        c = Y.isObject(n);
      if ((c && Y.isHTMLForm(n) && (n = new FormData(n)), Y.isFormData(n)))
        return u ? JSON.stringify(V0(n)) : n;
      if (
        Y.isArrayBuffer(n) ||
        Y.isBuffer(n) ||
        Y.isStream(n) ||
        Y.isFile(n) ||
        Y.isBlob(n) ||
        Y.isReadableStream(n)
      )
        return n;
      if (Y.isArrayBufferView(n)) return n.buffer;
      if (Y.isURLSearchParams(n))
        return (
          i.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1
          ),
          n.toString()
        );
      let h;
      if (c) {
        if (s.indexOf("application/x-www-form-urlencoded") > -1)
          return e2(n, this.formSerializer).toString();
        if ((h = Y.isFileList(n)) || s.indexOf("multipart/form-data") > -1) {
          const p = this.env && this.env.FormData;
          return Yo(
            h ? { "files[]": n } : n,
            p && new p(),
            this.formSerializer
          );
        }
      }
      return c || u ? (i.setContentType("application/json", !1), a2(n)) : n;
    },
  ],
  transformResponse: [
    function (n) {
      const i = this.transitional || Fs.transitional,
        s = i && i.forcedJSONParsing,
        u = this.responseType === "json";
      if (Y.isResponse(n) || Y.isReadableStream(n)) return n;
      if (n && Y.isString(n) && ((s && !this.responseType) || u)) {
        const d = !(i && i.silentJSONParsing) && u;
        try {
          return JSON.parse(n);
        } catch (h) {
          if (d)
            throw h.name === "SyntaxError"
              ? je.from(h, je.ERR_BAD_RESPONSE, this, null, this.response)
              : h;
        }
      }
      return n;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: Bt.classes.FormData, Blob: Bt.classes.Blob },
  validateStatus: function (n) {
    return n >= 200 && n < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
Y.forEach(["delete", "get", "head", "post", "put", "patch"], (a) => {
  Fs.headers[a] = {};
});
const r2 = Y.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent",
]),
  i2 = (a) => {
    const n = {};
    let i, s, u;
    return (
      a &&
      a
        .split(
          `
`
        )
        .forEach(function (d) {
          (u = d.indexOf(":")),
            (i = d.substring(0, u).trim().toLowerCase()),
            (s = d.substring(u + 1).trim()),
            !(!i || (n[i] && r2[i])) &&
            (i === "set-cookie"
              ? n[i]
                ? n[i].push(s)
                : (n[i] = [s])
              : (n[i] = n[i] ? n[i] + ", " + s : s));
        }),
      n
    );
  },
  gv = Symbol("internals");
function gs(a) {
  return a && String(a).trim().toLowerCase();
}
function bo(a) {
  return a === !1 || a == null ? a : Y.isArray(a) ? a.map(bo) : String(a);
}
function l2(a) {
  const n = Object.create(null),
    i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let s;
  for (; (s = i.exec(a));) n[s[1]] = s[2];
  return n;
}
const s2 = (a) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());
function Sd(a, n, i, s, u) {
  if (Y.isFunction(s)) return s.call(this, n, i);
  if ((u && (n = i), !!Y.isString(n))) {
    if (Y.isString(s)) return n.indexOf(s) !== -1;
    if (Y.isRegExp(s)) return s.test(n);
  }
}
function u2(a) {
  return a
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (n, i, s) => i.toUpperCase() + s);
}
function o2(a, n) {
  const i = Y.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((s) => {
    Object.defineProperty(a, s + i, {
      value: function (u, c, d) {
        return this[s].call(this, n, u, c, d);
      },
      configurable: !0,
    });
  });
}
let nn = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, i, s) {
    const u = this;
    function c(h, p, m) {
      const g = gs(p);
      if (!g) throw new Error("header name must be a non-empty string");
      const v = Y.findKey(u, g);
      (!v || u[v] === void 0 || m === !0 || (m === void 0 && u[v] !== !1)) &&
        (u[v || p] = bo(h));
    }
    const d = (h, p) => Y.forEach(h, (m, g) => c(m, g, p));
    if (Y.isPlainObject(n) || n instanceof this.constructor) d(n, i);
    else if (Y.isString(n) && (n = n.trim()) && !s2(n)) d(i2(n), i);
    else if (Y.isObject(n) && Y.isIterable(n)) {
      let h = {},
        p,
        m;
      for (const g of n) {
        if (!Y.isArray(g))
          throw TypeError("Object iterator must return a key-value pair");
        h[(m = g[0])] = (p = h[m])
          ? Y.isArray(p)
            ? [...p, g[1]]
            : [p, g[1]]
          : g[1];
      }
      d(h, i);
    } else n != null && c(i, n, s);
    return this;
  }
  get(n, i) {
    if (((n = gs(n)), n)) {
      const s = Y.findKey(this, n);
      if (s) {
        const u = this[s];
        if (!i) return u;
        if (i === !0) return l2(u);
        if (Y.isFunction(i)) return i.call(this, u, s);
        if (Y.isRegExp(i)) return i.exec(u);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (((n = gs(n)), n)) {
      const s = Y.findKey(this, n);
      return !!(s && this[s] !== void 0 && (!i || Sd(this, this[s], s, i)));
    }
    return !1;
  }
  delete(n, i) {
    const s = this;
    let u = !1;
    function c(d) {
      if (((d = gs(d)), d)) {
        const h = Y.findKey(s, d);
        h && (!i || Sd(s, s[h], h, i)) && (delete s[h], (u = !0));
      }
    }
    return Y.isArray(n) ? n.forEach(c) : c(n), u;
  }
  clear(n) {
    const i = Object.keys(this);
    let s = i.length,
      u = !1;
    for (; s--;) {
      const c = i[s];
      (!n || Sd(this, this[c], c, n, !0)) && (delete this[c], (u = !0));
    }
    return u;
  }
  normalize(n) {
    const i = this,
      s = {};
    return (
      Y.forEach(this, (u, c) => {
        const d = Y.findKey(s, c);
        if (d) {
          (i[d] = bo(u)), delete i[c];
          return;
        }
        const h = n ? u2(c) : String(c).trim();
        h !== c && delete i[c], (i[h] = bo(u)), (s[h] = !0);
      }),
      this
    );
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = Object.create(null);
    return (
      Y.forEach(this, (s, u) => {
        s != null && s !== !1 && (i[u] = n && Y.isArray(s) ? s.join(", ") : s);
      }),
      i
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([n, i]) => n + ": " + i).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static concat(n, ...i) {
    const s = new this(n);
    return i.forEach((u) => s.set(u)), s;
  }
  static accessor(n) {
    const s = (this[gv] = this[gv] = { accessors: {} }).accessors,
      u = this.prototype;
    function c(d) {
      const h = gs(d);
      s[h] || (o2(u, d), (s[h] = !0));
    }
    return Y.isArray(n) ? n.forEach(c) : c(n), this;
  }
};
nn.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
Y.reduceDescriptors(nn.prototype, ({ value: a }, n) => {
  let i = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => a,
    set(s) {
      this[i] = s;
    },
  };
});
Y.freezeMethods(nn);
function Ed(a, n) {
  const i = this || Fs,
    s = n || i,
    u = nn.from(s.headers);
  let c = s.data;
  return (
    Y.forEach(a, function (h) {
      c = h.call(i, c, u.normalize(), n ? n.status : void 0);
    }),
    u.normalize(),
    c
  );
}
function Q0(a) {
  return !!(a && a.__CANCEL__);
}
function fl(a, n, i) {
  je.call(this, a ?? "canceled", je.ERR_CANCELED, n, i),
    (this.name = "CanceledError");
}
Y.inherits(fl, je, { __CANCEL__: !0 });
function Y0(a, n, i) {
  const s = i.config.validateStatus;
  !i.status || !s || s(i.status)
    ? a(i)
    : n(
      new je(
        "Request failed with status code " + i.status,
        [je.ERR_BAD_REQUEST, je.ERR_BAD_RESPONSE][
        Math.floor(i.status / 100) - 4
        ],
        i.config,
        i.request,
        i
      )
    );
}
function c2(a) {
  const n = /^([-+\w]{1,25})(:?\/\/|:)/.exec(a);
  return (n && n[1]) || "";
}
function f2(a, n) {
  a = a || 10;
  const i = new Array(a),
    s = new Array(a);
  let u = 0,
    c = 0,
    d;
  return (
    (n = n !== void 0 ? n : 1e3),
    function (p) {
      const m = Date.now(),
        g = s[c];
      d || (d = m), (i[u] = p), (s[u] = m);
      let v = c,
        S = 0;
      for (; v !== u;) (S += i[v++]), (v = v % a);
      if (((u = (u + 1) % a), u === c && (c = (c + 1) % a), m - d < n)) return;
      const E = g && m - g;
      return E ? Math.round((S * 1e3) / E) : void 0;
    }
  );
}
function d2(a, n) {
  let i = 0,
    s = 1e3 / n,
    u,
    c;
  const d = (m, g = Date.now()) => {
    (i = g), (u = null), c && (clearTimeout(c), (c = null)), a(...m);
  };
  return [
    (...m) => {
      const g = Date.now(),
        v = g - i;
      v >= s
        ? d(m, g)
        : ((u = m),
          c ||
          (c = setTimeout(() => {
            (c = null), d(u);
          }, s - v)));
    },
    () => u && d(u),
  ];
}
const No = (a, n, i = 3) => {
  let s = 0;
  const u = f2(50, 250);
  return d2((c) => {
    const d = c.loaded,
      h = c.lengthComputable ? c.total : void 0,
      p = d - s,
      m = u(p),
      g = d <= h;
    s = d;
    const v = {
      loaded: d,
      total: h,
      progress: h ? d / h : void 0,
      bytes: p,
      rate: m || void 0,
      estimated: m && h && g ? (h - d) / m : void 0,
      event: c,
      lengthComputable: h != null,
      [n ? "download" : "upload"]: !0,
    };
    a(v);
  }, i);
},
  yv = (a, n) => {
    const i = a != null;
    return [(s) => n[0]({ lengthComputable: i, total: a, loaded: s }), n[1]];
  },
  vv =
    (a) =>
      (...n) =>
        Y.asap(() => a(...n)),
  h2 = Bt.hasStandardBrowserEnv
    ? ((a, n) => (i) => (
      (i = new URL(i, Bt.origin)),
      a.protocol === i.protocol &&
      a.host === i.host &&
      (n || a.port === i.port)
    ))(
      new URL(Bt.origin),
      Bt.navigator && /(msie|trident)/i.test(Bt.navigator.userAgent)
    )
    : () => !0,
  m2 = Bt.hasStandardBrowserEnv
    ? {
      write(a, n, i, s, u, c) {
        const d = [a + "=" + encodeURIComponent(n)];
        Y.isNumber(i) && d.push("expires=" + new Date(i).toGMTString()),
          Y.isString(s) && d.push("path=" + s),
          Y.isString(u) && d.push("domain=" + u),
          c === !0 && d.push("secure"),
          (document.cookie = d.join("; "));
      },
      read(a) {
        const n = document.cookie.match(
          new RegExp("(^|;\\s*)(" + a + ")=([^;]*)")
        );
        return n ? decodeURIComponent(n[3]) : null;
      },
      remove(a) {
        this.write(a, "", Date.now() - 864e5);
      },
    }
    : {
      write() { },
      read() {
        return null;
      },
      remove() { },
    };
function p2(a) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(a);
}
function g2(a, n) {
  return n ? a.replace(/\/?\/$/, "") + "/" + n.replace(/^\/+/, "") : a;
}
function P0(a, n, i) {
  let s = !p2(n);
  return a && (s || i == !1) ? g2(a, n) : n;
}
const bv = (a) => (a instanceof nn ? { ...a } : a);
function ai(a, n) {
  n = n || {};
  const i = {};
  function s(m, g, v, S) {
    return Y.isPlainObject(m) && Y.isPlainObject(g)
      ? Y.merge.call({ caseless: S }, m, g)
      : Y.isPlainObject(g)
        ? Y.merge({}, g)
        : Y.isArray(g)
          ? g.slice()
          : g;
  }
  function u(m, g, v, S) {
    if (Y.isUndefined(g)) {
      if (!Y.isUndefined(m)) return s(void 0, m, v, S);
    } else return s(m, g, v, S);
  }
  function c(m, g) {
    if (!Y.isUndefined(g)) return s(void 0, g);
  }
  function d(m, g) {
    if (Y.isUndefined(g)) {
      if (!Y.isUndefined(m)) return s(void 0, m);
    } else return s(void 0, g);
  }
  function h(m, g, v) {
    if (v in n) return s(m, g);
    if (v in a) return s(void 0, m);
  }
  const p = {
    url: c,
    method: c,
    data: c,
    baseURL: d,
    transformRequest: d,
    transformResponse: d,
    paramsSerializer: d,
    timeout: d,
    timeoutMessage: d,
    withCredentials: d,
    withXSRFToken: d,
    adapter: d,
    responseType: d,
    xsrfCookieName: d,
    xsrfHeaderName: d,
    onUploadProgress: d,
    onDownloadProgress: d,
    decompress: d,
    maxContentLength: d,
    maxBodyLength: d,
    beforeRedirect: d,
    transport: d,
    httpAgent: d,
    httpsAgent: d,
    cancelToken: d,
    socketPath: d,
    responseEncoding: d,
    validateStatus: h,
    headers: (m, g, v) => u(bv(m), bv(g), v, !0),
  };
  return (
    Y.forEach(Object.keys({ ...a, ...n }), function (g) {
      const v = p[g] || u,
        S = v(a[g], n[g], g);
      (Y.isUndefined(S) && v !== h) || (i[g] = S);
    }),
    i
  );
}
const G0 = (a) => {
  const n = ai({}, a);
  let {
    data: i,
    withXSRFToken: s,
    xsrfHeaderName: u,
    xsrfCookieName: c,
    headers: d,
    auth: h,
  } = n;
  (n.headers = d = nn.from(d)),
    (n.url = B0(
      P0(n.baseURL, n.url, n.allowAbsoluteUrls),
      a.params,
      a.paramsSerializer
    )),
    h &&
    d.set(
      "Authorization",
      "Basic " +
      btoa(
        (h.username || "") +
        ":" +
        (h.password ? unescape(encodeURIComponent(h.password)) : "")
      )
    );
  let p;
  if (Y.isFormData(i)) {
    if (Bt.hasStandardBrowserEnv || Bt.hasStandardBrowserWebWorkerEnv)
      d.setContentType(void 0);
    else if ((p = d.getContentType()) !== !1) {
      const [m, ...g] = p
        ? p
          .split(";")
          .map((v) => v.trim())
          .filter(Boolean)
        : [];
      d.setContentType([m || "multipart/form-data", ...g].join("; "));
    }
  }
  if (
    Bt.hasStandardBrowserEnv &&
    (s && Y.isFunction(s) && (s = s(n)), s || (s !== !1 && h2(n.url)))
  ) {
    const m = u && c && m2.read(c);
    m && d.set(u, m);
  }
  return n;
},
  y2 = typeof XMLHttpRequest < "u",
  v2 =
    y2 &&
    function (a) {
      return new Promise(function (i, s) {
        const u = G0(a);
        let c = u.data;
        const d = nn.from(u.headers).normalize();
        let { responseType: h, onUploadProgress: p, onDownloadProgress: m } = u,
          g,
          v,
          S,
          E,
          T;
        function j() {
          E && E(),
            T && T(),
            u.cancelToken && u.cancelToken.unsubscribe(g),
            u.signal && u.signal.removeEventListener("abort", g);
        }
        let A = new XMLHttpRequest();
        A.open(u.method.toUpperCase(), u.url, !0), (A.timeout = u.timeout);
        function U() {
          if (!A) return;
          const G = nn.from(
            "getAllResponseHeaders" in A && A.getAllResponseHeaders()
          ),
            X = {
              data:
                !h || h === "text" || h === "json"
                  ? A.responseText
                  : A.response,
              status: A.status,
              statusText: A.statusText,
              headers: G,
              config: a,
              request: A,
            };
          Y0(
            function (ae) {
              i(ae), j();
            },
            function (ae) {
              s(ae), j();
            },
            X
          ),
            (A = null);
        }
        "onloadend" in A
          ? (A.onloadend = U)
          : (A.onreadystatechange = function () {
            !A ||
              A.readyState !== 4 ||
              (A.status === 0 &&
                !(A.responseURL && A.responseURL.indexOf("file:") === 0)) ||
              setTimeout(U);
          }),
          (A.onabort = function () {
            A &&
              (s(new je("Request aborted", je.ECONNABORTED, a, A)), (A = null));
          }),
          (A.onerror = function () {
            s(new je("Network Error", je.ERR_NETWORK, a, A)), (A = null);
          }),
          (A.ontimeout = function () {
            let $ = u.timeout
              ? "timeout of " + u.timeout + "ms exceeded"
              : "timeout exceeded";
            const X = u.transitional || F0;
            u.timeoutErrorMessage && ($ = u.timeoutErrorMessage),
              s(
                new je(
                  $,
                  X.clarifyTimeoutError ? je.ETIMEDOUT : je.ECONNABORTED,
                  a,
                  A
                )
              ),
              (A = null);
          }),
          c === void 0 && d.setContentType(null),
          "setRequestHeader" in A &&
          Y.forEach(d.toJSON(), function ($, X) {
            A.setRequestHeader(X, $);
          }),
          Y.isUndefined(u.withCredentials) ||
          (A.withCredentials = !!u.withCredentials),
          h && h !== "json" && (A.responseType = u.responseType),
          m && (([S, T] = No(m, !0)), A.addEventListener("progress", S)),
          p &&
          A.upload &&
          (([v, E] = No(p)),
            A.upload.addEventListener("progress", v),
            A.upload.addEventListener("loadend", E)),
          (u.cancelToken || u.signal) &&
          ((g = (G) => {
            A &&
              (s(!G || G.type ? new fl(null, a, A) : G),
                A.abort(),
                (A = null));
          }),
            u.cancelToken && u.cancelToken.subscribe(g),
            u.signal &&
            (u.signal.aborted ? g() : u.signal.addEventListener("abort", g)));
        const Q = c2(u.url);
        if (Q && Bt.protocols.indexOf(Q) === -1) {
          s(new je("Unsupported protocol " + Q + ":", je.ERR_BAD_REQUEST, a));
          return;
        }
        A.send(c || null);
      });
    },
  b2 = (a, n) => {
    const { length: i } = (a = a ? a.filter(Boolean) : []);
    if (n || i) {
      let s = new AbortController(),
        u;
      const c = function (m) {
        if (!u) {
          (u = !0), h();
          const g = m instanceof Error ? m : this.reason;
          s.abort(
            g instanceof je ? g : new fl(g instanceof Error ? g.message : g)
          );
        }
      };
      let d =
        n &&
        setTimeout(() => {
          (d = null), c(new je(`timeout ${n} of ms exceeded`, je.ETIMEDOUT));
        }, n);
      const h = () => {
        a &&
          (d && clearTimeout(d),
            (d = null),
            a.forEach((m) => {
              m.unsubscribe
                ? m.unsubscribe(c)
                : m.removeEventListener("abort", c);
            }),
            (a = null));
      };
      a.forEach((m) => m.addEventListener("abort", c));
      const { signal: p } = s;
      return (p.unsubscribe = () => Y.asap(h)), p;
    }
  },
  S2 = function* (a, n) {
    let i = a.byteLength;
    if (i < n) {
      yield a;
      return;
    }
    let s = 0,
      u;
    for (; s < i;) (u = s + n), yield a.slice(s, u), (s = u);
  },
  E2 = async function* (a, n) {
    for await (const i of x2(a)) yield* S2(i, n);
  },
  x2 = async function* (a) {
    if (a[Symbol.asyncIterator]) {
      yield* a;
      return;
    }
    const n = a.getReader();
    try {
      for (; ;) {
        const { done: i, value: s } = await n.read();
        if (i) break;
        yield s;
      }
    } finally {
      await n.cancel();
    }
  },
  Sv = (a, n, i, s) => {
    const u = E2(a, n);
    let c = 0,
      d,
      h = (p) => {
        d || ((d = !0), s && s(p));
      };
    return new ReadableStream(
      {
        async pull(p) {
          try {
            const { done: m, value: g } = await u.next();
            if (m) {
              h(), p.close();
              return;
            }
            let v = g.byteLength;
            if (i) {
              let S = (c += v);
              i(S);
            }
            p.enqueue(new Uint8Array(g));
          } catch (m) {
            throw (h(m), m);
          }
        },
        cancel(p) {
          return h(p), u.return();
        },
      },
      { highWaterMark: 2 }
    );
  },
  Po =
    typeof fetch == "function" &&
    typeof Request == "function" &&
    typeof Response == "function",
  K0 = Po && typeof ReadableStream == "function",
  T2 =
    Po &&
    (typeof TextEncoder == "function"
      ? (
        (a) => (n) =>
          a.encode(n)
      )(new TextEncoder())
      : async (a) => new Uint8Array(await new Response(a).arrayBuffer())),
  $0 = (a, ...n) => {
    try {
      return !!a(...n);
    } catch {
      return !1;
    }
  },
  R2 =
    K0 &&
    $0(() => {
      let a = !1;
      const n = new Request(Bt.origin, {
        body: new ReadableStream(),
        method: "POST",
        get duplex() {
          return (a = !0), "half";
        },
      }).headers.has("Content-Type");
      return a && !n;
    }),
  Ev = 64 * 1024,
  Wd = K0 && $0(() => Y.isReadableStream(new Response("").body)),
  Lo = { stream: Wd && ((a) => a.body) };
Po &&
  ((a) => {
    ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((n) => {
      !Lo[n] &&
        (Lo[n] = Y.isFunction(a[n])
          ? (i) => i[n]()
          : (i, s) => {
            throw new je(
              `Response type '${n}' is not supported`,
              je.ERR_NOT_SUPPORT,
              s
            );
          });
    });
  })(new Response());
const O2 = async (a) => {
  if (a == null) return 0;
  if (Y.isBlob(a)) return a.size;
  if (Y.isSpecCompliantForm(a))
    return (
      await new Request(Bt.origin, { method: "POST", body: a }).arrayBuffer()
    ).byteLength;
  if (Y.isArrayBufferView(a) || Y.isArrayBuffer(a)) return a.byteLength;
  if ((Y.isURLSearchParams(a) && (a = a + ""), Y.isString(a)))
    return (await T2(a)).byteLength;
},
  w2 = async (a, n) => {
    const i = Y.toFiniteNumber(a.getContentLength());
    return i ?? O2(n);
  },
  A2 =
    Po &&
    (async (a) => {
      let {
        url: n,
        method: i,
        data: s,
        signal: u,
        cancelToken: c,
        timeout: d,
        onDownloadProgress: h,
        onUploadProgress: p,
        responseType: m,
        headers: g,
        withCredentials: v = "same-origin",
        fetchOptions: S,
      } = G0(a);
      m = m ? (m + "").toLowerCase() : "text";
      let E = b2([u, c && c.toAbortSignal()], d),
        T;
      const j =
        E &&
        E.unsubscribe &&
        (() => {
          E.unsubscribe();
        });
      let A;
      try {
        if (
          p &&
          R2 &&
          i !== "get" &&
          i !== "head" &&
          (A = await w2(g, s)) !== 0
        ) {
          let X = new Request(n, { method: "POST", body: s, duplex: "half" }),
            L;
          if (
            (Y.isFormData(s) &&
              (L = X.headers.get("content-type")) &&
              g.setContentType(L),
              X.body)
          ) {
            const [ae, le] = yv(A, No(vv(p)));
            s = Sv(X.body, Ev, ae, le);
          }
        }
        Y.isString(v) || (v = v ? "include" : "omit");
        const U = "credentials" in Request.prototype;
        T = new Request(n, {
          ...S,
          signal: E,
          method: i.toUpperCase(),
          headers: g.normalize().toJSON(),
          body: s,
          duplex: "half",
          credentials: U ? v : void 0,
        });
        let Q = await fetch(T, S);
        const G = Wd && (m === "stream" || m === "response");
        if (Wd && (h || (G && j))) {
          const X = {};
          ["status", "statusText", "headers"].forEach((te) => {
            X[te] = Q[te];
          });
          const L = Y.toFiniteNumber(Q.headers.get("content-length")),
            [ae, le] = (h && yv(L, No(vv(h), !0))) || [];
          Q = new Response(
            Sv(Q.body, Ev, ae, () => {
              le && le(), j && j();
            }),
            X
          );
        }
        m = m || "text";
        let $ = await Lo[Y.findKey(Lo, m) || "text"](Q, a);
        return (
          !G && j && j(),
          await new Promise((X, L) => {
            Y0(X, L, {
              data: $,
              headers: nn.from(Q.headers),
              status: Q.status,
              statusText: Q.statusText,
              config: a,
              request: T,
            });
          })
        );
      } catch (U) {
        throw (
          (j && j(),
            U && U.name === "TypeError" && /Load failed|fetch/i.test(U.message)
              ? Object.assign(new je("Network Error", je.ERR_NETWORK, a, T), {
                cause: U.cause || U,
              })
              : je.from(U, U && U.code, a, T))
        );
      }
    }),
  Id = { http: Qw, xhr: v2, fetch: A2 };
Y.forEach(Id, (a, n) => {
  if (a) {
    try {
      Object.defineProperty(a, "name", { value: n });
    } catch { }
    Object.defineProperty(a, "adapterName", { value: n });
  }
});
const xv = (a) => `- ${a}`,
  _2 = (a) => Y.isFunction(a) || a === null || a === !1,
  X0 = {
    getAdapter: (a) => {
      a = Y.isArray(a) ? a : [a];
      const { length: n } = a;
      let i, s;
      const u = {};
      for (let c = 0; c < n; c++) {
        i = a[c];
        let d;
        if (
          ((s = i),
            !_2(i) && ((s = Id[(d = String(i)).toLowerCase()]), s === void 0))
        )
          throw new je(`Unknown adapter '${d}'`);
        if (s) break;
        u[d || "#" + c] = s;
      }
      if (!s) {
        const c = Object.entries(u).map(
          ([h, p]) =>
            `adapter ${h} ` +
            (p === !1
              ? "is not supported by the environment"
              : "is not available in the build")
        );
        let d = n
          ? c.length > 1
            ? `since :
` +
            c.map(xv).join(`
`)
            : " " + xv(c[0])
          : "as no adapter specified";
        throw new je(
          "There is no suitable adapter to dispatch the request " + d,
          "ERR_NOT_SUPPORT"
        );
      }
      return s;
    },
    adapters: Id,
  };
function xd(a) {
  if (
    (a.cancelToken && a.cancelToken.throwIfRequested(),
      a.signal && a.signal.aborted)
  )
    throw new fl(null, a);
}
function Tv(a) {
  return (
    xd(a),
    (a.headers = nn.from(a.headers)),
    (a.data = Ed.call(a, a.transformRequest)),
    ["post", "put", "patch"].indexOf(a.method) !== -1 &&
    a.headers.setContentType("application/x-www-form-urlencoded", !1),
    X0.getAdapter(a.adapter || Fs.adapter)(a).then(
      function (s) {
        return (
          xd(a),
          (s.data = Ed.call(a, a.transformResponse, s)),
          (s.headers = nn.from(s.headers)),
          s
        );
      },
      function (s) {
        return (
          Q0(s) ||
          (xd(a),
            s &&
            s.response &&
            ((s.response.data = Ed.call(a, a.transformResponse, s.response)),
              (s.response.headers = nn.from(s.response.headers)))),
          Promise.reject(s)
        );
      }
    )
  );
}
const k0 = "1.11.0",
  Go = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (a, n) => {
    Go[a] = function (s) {
      return typeof s === a || "a" + (n < 1 ? "n " : " ") + a;
    };
  }
);
const Rv = {};
Go.transitional = function (n, i, s) {
  function u(c, d) {
    return (
      "[Axios v" +
      k0 +
      "] Transitional option '" +
      c +
      "'" +
      d +
      (s ? ". " + s : "")
    );
  }
  return (c, d, h) => {
    if (n === !1)
      throw new je(
        u(d, " has been removed" + (i ? " in " + i : "")),
        je.ERR_DEPRECATED
      );
    return (
      i &&
      !Rv[d] &&
      ((Rv[d] = !0),
        console.warn(
          u(
            d,
            " has been deprecated since v" +
            i +
            " and will be removed in the near future"
          )
        )),
      n ? n(c, d, h) : !0
    );
  };
};
Go.spelling = function (n) {
  return (i, s) => (console.warn(`${s} is likely a misspelling of ${n}`), !0);
};
function C2(a, n, i) {
  if (typeof a != "object")
    throw new je("options must be an object", je.ERR_BAD_OPTION_VALUE);
  const s = Object.keys(a);
  let u = s.length;
  for (; u-- > 0;) {
    const c = s[u],
      d = n[c];
    if (d) {
      const h = a[c],
        p = h === void 0 || d(h, c, a);
      if (p !== !0)
        throw new je("option " + c + " must be " + p, je.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (i !== !0) throw new je("Unknown option " + c, je.ERR_BAD_OPTION);
  }
}
const So = { assertOptions: C2, validators: Go },
  Wn = So.validators;
let ti = class {
  constructor(n) {
    (this.defaults = n || {}),
      (this.interceptors = { request: new pv(), response: new pv() });
  }
  async request(n, i) {
    try {
      return await this._request(n, i);
    } catch (s) {
      if (s instanceof Error) {
        let u = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(u)
          : (u = new Error());
        const c = u.stack ? u.stack.replace(/^.+\n/, "") : "";
        try {
          s.stack
            ? c &&
            !String(s.stack).endsWith(c.replace(/^.+\n.+\n/, "")) &&
            (s.stack +=
              `
` + c)
            : (s.stack = c);
        } catch { }
      }
      throw s;
    }
  }
  _request(n, i) {
    typeof n == "string" ? ((i = i || {}), (i.url = n)) : (i = n || {}),
      (i = ai(this.defaults, i));
    const { transitional: s, paramsSerializer: u, headers: c } = i;
    s !== void 0 &&
      So.assertOptions(
        s,
        {
          silentJSONParsing: Wn.transitional(Wn.boolean),
          forcedJSONParsing: Wn.transitional(Wn.boolean),
          clarifyTimeoutError: Wn.transitional(Wn.boolean),
        },
        !1
      ),
      u != null &&
      (Y.isFunction(u)
        ? (i.paramsSerializer = { serialize: u })
        : So.assertOptions(
          u,
          { encode: Wn.function, serialize: Wn.function },
          !0
        )),
      i.allowAbsoluteUrls !== void 0 ||
      (this.defaults.allowAbsoluteUrls !== void 0
        ? (i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
        : (i.allowAbsoluteUrls = !0)),
      So.assertOptions(
        i,
        {
          baseUrl: Wn.spelling("baseURL"),
          withXsrfToken: Wn.spelling("withXSRFToken"),
        },
        !0
      ),
      (i.method = (i.method || this.defaults.method || "get").toLowerCase());
    let d = c && Y.merge(c.common, c[i.method]);
    c &&
      Y.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (T) => {
          delete c[T];
        }
      ),
      (i.headers = nn.concat(d, c));
    const h = [];
    let p = !0;
    this.interceptors.request.forEach(function (j) {
      (typeof j.runWhen == "function" && j.runWhen(i) === !1) ||
        ((p = p && j.synchronous), h.unshift(j.fulfilled, j.rejected));
    });
    const m = [];
    this.interceptors.response.forEach(function (j) {
      m.push(j.fulfilled, j.rejected);
    });
    let g,
      v = 0,
      S;
    if (!p) {
      const T = [Tv.bind(this), void 0];
      for (
        T.unshift(...h), T.push(...m), S = T.length, g = Promise.resolve(i);
        v < S;

      )
        g = g.then(T[v++], T[v++]);
      return g;
    }
    S = h.length;
    let E = i;
    for (v = 0; v < S;) {
      const T = h[v++],
        j = h[v++];
      try {
        E = T(E);
      } catch (A) {
        j.call(this, A);
        break;
      }
    }
    try {
      g = Tv.call(this, E);
    } catch (T) {
      return Promise.reject(T);
    }
    for (v = 0, S = m.length; v < S;) g = g.then(m[v++], m[v++]);
    return g;
  }
  getUri(n) {
    n = ai(this.defaults, n);
    const i = P0(n.baseURL, n.url, n.allowAbsoluteUrls);
    return B0(i, n.params, n.paramsSerializer);
  }
};
Y.forEach(["delete", "get", "head", "options"], function (n) {
  ti.prototype[n] = function (i, s) {
    return this.request(
      ai(s || {}, { method: n, url: i, data: (s || {}).data })
    );
  };
});
Y.forEach(["post", "put", "patch"], function (n) {
  function i(s) {
    return function (c, d, h) {
      return this.request(
        ai(h || {}, {
          method: n,
          headers: s ? { "Content-Type": "multipart/form-data" } : {},
          url: c,
          data: d,
        })
      );
    };
  }
  (ti.prototype[n] = i()), (ti.prototype[n + "Form"] = i(!0));
});
let j2 = class Z0 {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function (c) {
      i = c;
    });
    const s = this;
    this.promise.then((u) => {
      if (!s._listeners) return;
      let c = s._listeners.length;
      for (; c-- > 0;) s._listeners[c](u);
      s._listeners = null;
    }),
      (this.promise.then = (u) => {
        let c;
        const d = new Promise((h) => {
          s.subscribe(h), (c = h);
        }).then(u);
        return (
          (d.cancel = function () {
            s.unsubscribe(c);
          }),
          d
        );
      }),
      n(function (c, d, h) {
        s.reason || ((s.reason = new fl(c, d, h)), i(s.reason));
      });
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(n) {
    if (this.reason) {
      n(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(n) : (this._listeners = [n]);
  }
  unsubscribe(n) {
    if (!this._listeners) return;
    const i = this._listeners.indexOf(n);
    i !== -1 && this._listeners.splice(i, 1);
  }
  toAbortSignal() {
    const n = new AbortController(),
      i = (s) => {
        n.abort(s);
      };
    return (
      this.subscribe(i),
      (n.signal.unsubscribe = () => this.unsubscribe(i)),
      n.signal
    );
  }
  static source() {
    let n;
    return {
      token: new Z0(function (u) {
        n = u;
      }),
      cancel: n,
    };
  }
};
function M2(a) {
  return function (i) {
    return a.apply(null, i);
  };
}
function N2(a) {
  return Y.isObject(a) && a.isAxiosError === !0;
}
const eh = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
};
Object.entries(eh).forEach(([a, n]) => {
  eh[n] = a;
});
function J0(a) {
  const n = new ti(a),
    i = A0(ti.prototype.request, n);
  return (
    Y.extend(i, ti.prototype, n, { allOwnKeys: !0 }),
    Y.extend(i, n, null, { allOwnKeys: !0 }),
    (i.create = function (u) {
      return J0(ai(a, u));
    }),
    i
  );
}
const yt = J0(Fs);
yt.Axios = ti;
yt.CanceledError = fl;
yt.CancelToken = j2;
yt.isCancel = Q0;
yt.VERSION = k0;
yt.toFormData = Yo;
yt.AxiosError = je;
yt.Cancel = yt.CanceledError;
yt.all = function (n) {
  return Promise.all(n);
};
yt.spread = M2;
yt.isAxiosError = N2;
yt.mergeConfig = ai;
yt.AxiosHeaders = nn;
yt.formToJSON = (a) => V0(Y.isHTMLForm(a) ? new FormData(a) : a);
yt.getAdapter = X0.getAdapter;
yt.HttpStatusCode = eh;
yt.default = yt;
const {
  Axios: JA,
  AxiosError: WA,
  CanceledError: IA,
  isCancel: e_,
  CancelToken: t_,
  VERSION: n_,
  all: a_,
  Cancel: r_,
  isAxiosError: i_,
  spread: l_,
  toFormData: s_,
  AxiosHeaders: u_,
  HttpStatusCode: o_,
  formToJSON: c_,
  getAdapter: f_,
  mergeConfig: d_,
} = yt,
  jn = yt.create({ baseURL: "https://www.in-group.iq/api" });
jn.interceptors.request.use((a) => ((a.headers.lang = Qe.language || "en"), a));
const L2 = async () => (await jn.get("/food-industry/picture")).data || [],
  U2 = async () => (await jn.get("/food-industry/picture-page")).data || [],
  D2 = () => zt({ queryKey: ["picture"], queryFn: L2 }),
  z2 = () => zt({ queryKey: ["picture-page"], queryFn: U2 }),
  ia = () =>
    x.jsx("div", {
      className:
        "fixed inset-0 bg-white z-999 flex justify-center items-center",
      children: x.jsx("div", {
        className:
          "w-16 h-16 border-4 border-[#007BA2] border-t-transparent rounded-full animate-spin",
      }),
    });
function Na() {
  const { pathname: a, hash: n } = ja();
  return (
    N.useEffect(() => {
      if (n) {
        const i = document.querySelector(n);
        if (i) {
          i.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, [a, n]),
    null
  );
}
const H2 = () => {
  var p, m;
  const { data: a, isLoading: n, error: i } = z2(),
    { data: s, isLoading: u, error: c } = D2(),
    d = u || n,
    h = c || i;
  return d
    ? x.jsx(ia, {})
    : h
      ? x.jsx(ra, {})
      : x.jsxs("div", {
        children: [
          x.jsx(Na, {}),
          x.jsx(Ma, {
            title:
              (p = a == null ? void 0 : a.data) == null ? void 0 : p.meta_title,
            description:
              (m = a == null ? void 0 : a.data) == null
                ? void 0
                : m.meta_description,
          }),
          x.jsx(nw, { pictureDataPage: a }),
          x.jsx(tw, { pictureData: s }),
        ],
      });
};
function q2(a) {
  return ol({
    attr: { viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M5.536 21.886a1.004 1.004 0 0 0 1.033-.064l13-9a1 1 0 0 0 0-1.644l-13-9A1 1 0 0 0 5 3v18a1 1 0 0 0 .536.886z",
        },
        child: [],
      },
    ],
  })(a);
}
const B2 = ({ videoData: a }) => {
  const [n, i] = N.useState(4),
    [s, u] = N.useState(null),
    c = 2,
    d = (a == null ? void 0 : a.data) ?? [],
    h = d.slice(0, n * c),
    p = () => i((S) => S + 1),
    m = (S) =>
      S
        ? S.includes("youtu.be")
          ? `https://www.youtube.com/embed/${S.split("/").pop().split("?")[0]
          }?autoplay=1`
          : S.includes("youtube.com/watch")
            ? `https://www.youtube.com/embed/${new URL(S).searchParams.get(
              "v"
            )}?autoplay=1`
            : S
        : "",
    g = (S) => u(S),
    v = () => u(null);
  return x.jsxs("div", {
    className: "container7 mx-auto mt-[2rem]",
    children: [
      x.jsx("div", {
        className: "grid md:grid-cols-2 gap-7",
        children: h.map((S) =>
          x.jsx(
            "div",
            {
              className:
                "w-full h-[25rem] rounded-xl bg-cover bg-center relative overflow-hidden",
              style: {
                backgroundImage:
                  s === S.id
                    ? "none"
                    : `linear-gradient(
                      180deg,
                      rgba(0,0,0,0) 0%,
                      rgba(0,0,0,0.5) 65.33%,
                      rgba(0,0,0,0.8) 100%
                    ), url(${S.image})`,
              },
              children:
                s === S.id
                  ? x.jsxs("div", {
                    className: "relative w-full h-full",
                    children: [
                      x.jsx("iframe", {
                        className: "w-full h-full rounded-xl",
                        src: m(S.video),
                        title: S.title,
                        frameBorder: "0",
                        allow:
                          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                        allowFullScreen: !0,
                      }),
                      x.jsx("button", {
                        onClick: v,
                        className:
                          "absolute top-4 right-4 text-white bg-red-600 w-8 h-8 rounded-full flex items-center justify-center text-[1.5rem] z-10",
                        children: "×",
                      }),
                    ],
                  })
                  : x.jsxs(x.Fragment, {
                    children: [
                      x.jsx("div", {
                        className:
                          "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[6rem] h-[6rem] rounded-full bg-[#FF000080] border-2 border-white/40 flex justify-center items-center cursor-pointer",
                        onClick: () => g(S.id),
                        children: x.jsx(q2, {
                          className: "text-white text-[2rem] ml-1",
                        }),
                      }),
                      x.jsxs("div", {
                        className: `absolute ${Qe.language === "en" ? "left-10" : "right-10"
                          } bottom-10`,
                        children: [
                          x.jsx("h1", {
                            className:
                              "text-white font-[700] text-[1.8rem]",
                            children: S.title,
                          }),
                          x.jsx("p", {
                            className: "text-white w-[85%] text-[1.1rem]",
                            children: S.description,
                          }),
                        ],
                      }),
                    ],
                  }),
            },
            S.id
          )
        ),
      }),
      h.length < d.length &&
      x.jsx("div", {
        className: "flex justify-center items-center",
        children: x.jsx("div", {
          className:
            "w-[30rem] h-[5rem] mt-[3rem] flex items-center justify-center cursor-pointer",
          style: {
            background: "linear-gradient(90deg, #3D2E13 0%, #A38533 100%)",
          },
          onClick: p,
          children: x.jsx("p", {
            className: "text-white text-[1.5rem] font-[700]",
            children: Qe.t("load_more"),
          }),
        }),
      }),
    ],
  });
},
  F2 = ({ videoDataPage: a }) => {
    var n, i, s;
    return x.jsx("div", {
      children: x.jsx(br, {
        image: (n = a == null ? void 0 : a.data) == null ? void 0 : n.banner,
        title: (i = a == null ? void 0 : a.data) == null ? void 0 : i.title,
        description:
          (s = a == null ? void 0 : a.data) == null ? void 0 : s.description,
      }),
    });
  },
  V2 = async () => (await jn.get("/food-industry/video-page")).data || [],
  Q2 = async () => (await jn.get("/food-industry/video")).data || [],
  Y2 = () => zt({ queryKey: ["video-page"], queryFn: V2 }),
  P2 = () => zt({ queryKey: ["video"], queryFn: Q2 }),
  G2 = () => {
    var p, m;
    const { data: a, isLoading: n, error: i } = Y2(),
      { data: s, isLoading: u, error: c } = P2(),
      d = u || n,
      h = c || i;
    return d
      ? x.jsx(ia, {})
      : h
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Ma, {
              title:
                (p = a == null ? void 0 : a.data) == null
                  ? void 0
                  : p.meta_title,
              description:
                (m = a == null ? void 0 : a.data) == null
                  ? void 0
                  : m.meta_description,
            }),
            x.jsx(F2, { videoDataPage: a }),
            x.jsx(B2, { videoData: s }),
          ],
        });
  };
function h_(a) {
  return ol({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M295.6 163.7c-5.1 5-5.1 13.3-.1 18.4l60.8 60.9H124.9c-7.1 0-12.9 5.8-12.9 13s5.8 13 12.9 13h231.3l-60.8 60.9c-5 5.1-4.9 13.3.1 18.4 5.1 5 13.2 5 18.3-.1l82.4-83c1.1-1.2 2-2.5 2.7-4.1.7-1.6 1-3.3 1-5 0-3.4-1.3-6.6-3.7-9.1l-82.4-83c-4.9-5.2-13.1-5.3-18.2-.3z",
        },
        child: [],
      },
    ],
  })(a);
}
function m_(a) {
  return ol({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M336 96c21.2 0 41.3 8.4 56.5 23.5S416 154.8 416 176v160c0 21.2-8.4 41.3-23.5 56.5S357.2 416 336 416H176c-21.2 0-41.3-8.4-56.5-23.5S96 357.2 96 336V176c0-21.2 8.4-41.3 23.5-56.5S154.8 96 176 96h160m0-32H176c-61.6 0-112 50.4-112 112v160c0 61.6 50.4 112 112 112h160c61.6 0 112-50.4 112-112V176c0-61.6-50.4-112-112-112z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M360 176c-13.3 0-24-10.7-24-24s10.7-24 24-24c13.2 0 24 10.7 24 24s-10.8 24-24 24zM256 192c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64m0-32c-53 0-96 43-96 96s43 96 96 96 96-43 96-96-43-96-96-96z",
        },
        child: [],
      },
    ],
  })(a);
}
function th(a) {
  return ol({
    attr: { viewBox: "0 0 512 512" },
    child: [
      { tag: "path", attr: { d: "M320 128L192 256l128 128z" }, child: [] },
    ],
  })(a);
}
function nh(a) {
  return ol({
    attr: { viewBox: "0 0 512 512" },
    child: [
      { tag: "path", attr: { d: "M192 128l128 128-128 128z" }, child: [] },
    ],
  })(a);
}
const K2 = ({ suppliersDataGrid: a, page: n, setPage: i }) => {
  const s = (a == null ? void 0 : a.data) || [],
    u = a == null ? void 0 : a.meta,
    c = [4, 3, 3],
    d = [];
  let h = 0;
  for (; h < s.length;)
    for (let p = 0; p < c.length && h < s.length; p++) {
      const m = c[p];
      d.push(s.slice(h, h + m)), (h += m);
    }
  return x.jsxs("div", {
    className: "container1 mx-auto mt-[4rem] space-y-14",
    children: [
      d.map((p, m) =>
        x.jsx(
          "div",
          {
            className: "md:flex justify-center gap-4",
            children: p.map((g, v) =>
              x.jsx(
                "img",
                {
                  className:
                    "lg:h-[7rem] lg:w-[23rem] w-[23rem] h-[7rem] md:w-[10rem] object-contain",
                  src: g.image,
                },
                g.id
              )
            ),
          },
          m
        )
      ),
      (u == null ? void 0 : u.last_page) > 1 &&
      x.jsxs("div", {
        className: "flex justify-center gap-x-4 items-center mt-[2rem]",
        children: [
          x.jsx("button", {
            disabled: n === 1,
            onClick: () => i((p) => p - 1),
            className: "flex items-center justify-center cursor-pointer",
            children:
              Qe.language == "en"
                ? x.jsx(th, {
                  className: `text-[3rem] ${n === 1 ? "text-gray-300" : "text-[#152277]"
                    }`,
                })
                : x.jsx(nh, {
                  className: `text-[3rem] ${n === 1 ? "text-gray-300" : "text-[#152277]"
                    }`,
                }),
          }),
          Array.from(
            { length: (u == null ? void 0 : u.last_page) || 1 },
            (p, m) => m + 1
          ).map((p) =>
            x.jsx(
              "div",
              {
                onClick: () => i(p),
                className: `w-[2.2rem] h-[2.2rem] flex items-center justify-center rounded cursor-pointer ${n === p ? "bg-[#FFC400]" : "bg-transparent"
                  }`,
                children: x.jsx("p", {
                  className: "font-[700] text-[1.2rem] text-[#333333]",
                  children: p,
                }),
              },
              p
            )
          ),
          x.jsx("button", {
            disabled: n === (u == null ? void 0 : u.last_page),
            onClick: () => i((p) => p + 1),
            className: "flex items-center justify-center cursor-pointer",
            children:
              Qe.language == "en"
                ? x.jsx(nh, {
                  className: `text-[3rem] ${n === (u == null ? void 0 : u.last_page)
                    ? "text-gray-300"
                    : "text-[#152277]"
                    }`,
                })
                : x.jsx(th, {
                  className: `text-[3rem] ${n === (u == null ? void 0 : u.last_page)
                    ? "text-gray-300"
                    : "text-[#152277]"
                    }`,
                }),
          }),
        ],
      }),
    ],
  });
},
  $2 = ({ suppliersData: a }) => {
    var n, i, s;
    return x.jsx("div", {
      children: x.jsx(br, {
        image: (n = a == null ? void 0 : a.data) == null ? void 0 : n.banner,
        title: (i = a == null ? void 0 : a.data) == null ? void 0 : i.title,
        description:
          (s = a == null ? void 0 : a.data) == null ? void 0 : s.description,
      }),
    });
  },
  ii = yt.create({ baseURL: "https://www.in-group.iq/api" });
ii.interceptors.request.use((a) => {
  const n = window.location.pathname.split("/")[1],
    i = n === "en" || n === "ar" ? n : Qe.language || "en";
  return (a.headers.lang = i), a;
});
const X2 = async () =>
  (await ii.get("/food-industry/supplier-page")).data || [],
  k2 = async (a) =>
    (await ii.get(`/food-industry/suppleier?page=${a}`)).data || [],
  Z2 = async () => (await ii.get("/food-industry/home/supplier")).data || [],
  J2 = () => zt({ queryKey: ["suppliers"], queryFn: X2 }),
  W2 = (a) =>
    zt({
      queryKey: ["supplierspage", a],
      queryFn: () => k2(a),
      keepPreviousData: !0,
    }),
  p_ = () =>
    zt({
      queryKey: ["suppliersHome"],
      queryFn: () => Z2(),
      keepPreviousData: !0,
    }),
  I2 = () => {
    var g, v;
    const { data: a, isLoading: n, error: i } = J2(),
      [s, u] = N.useState(1),
      { data: c, isLoading: d, error: h } = W2(s),
      p = n || d,
      m = i || h;
    return p
      ? x.jsx(ia, {})
      : m
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(Ma, {
              title:
                (g = a == null ? void 0 : a.data) == null
                  ? void 0
                  : g.meta_title,
              description:
                (v = a == null ? void 0 : a.data) == null
                  ? void 0
                  : v.meta_description,
            }),
            x.jsx($2, { suppliersData: a }),
            x.jsx(K2, { page: s, setPage: u, suppliersDataGrid: c }),
          ],
        });
  },
  eA = ({ vissionData: a }) => {
    var n, i, s;
    return x.jsx("div", {
      children: x.jsx(br, {
        image: (n = a == null ? void 0 : a.data) == null ? void 0 : n.banner,
        title: (i = a == null ? void 0 : a.data) == null ? void 0 : i.title,
        description:
          (s = a == null ? void 0 : a.data) == null ? void 0 : s.description,
      }),
    });
  },
  Vs = ({ title: a, image: n, description: i, showTitle: s = !0 }) =>
    x.jsxs("div", {
      className: "mt-[3rem]",
      children: [
        s &&
        a &&
        x.jsxs("div", {
          className: "flex items-center gap-x-4",
          children: [
            x.jsx("div", {
              className: "w-[4rem] h-[0.3rem] bg-[#FFC400] rounded-full",
            }),
            x.jsx("p", {
              className: "text-[2.3rem] font-[700] text-[#333333]",
              children: a,
            }),
          ],
        }),
        x.jsxs("div", {
          className: "grid lg:grid-cols-2 grid-cols-1 gap-x-5 mt-[2rem]",
          children: [
            x.jsx("img", {
              className: "w-full h-[15rem] object-cover",
              src: n,
            }),
            x.jsx("p", {
              className: "leading-10 text-[#333333] font-[400] text-[1.1rem]",
              children:
                i == null
                  ? void 0
                  : i
                    .split(
                      `
`
                    )
                    .map((u, c) =>
                      x.jsxs("span", { children: [u, x.jsx("br", {})] }, c)
                    ),
            }),
          ],
        }),
      ],
    }),
  Qs = ({ image: a, description: n }) =>
    x.jsxs("div", {
      className: "mt-[3rem] space-y-[1.5rem]",
      children: [
        x.jsx("p", {
          className: "leading-10 text-[#333333] font-[400] text-[1.1rem]",
          children:
            n == null
              ? void 0
              : n
                .split(
                  `
`
                )
                .map((i, s) =>
                  x.jsxs("span", { children: [i, x.jsx("br", {})] }, s)
                ),
        }),
        x.jsx("img", { className: "w-full h-[20rem] object-cover", src: a }),
      ],
    }),
  Ys = ({ description: a, image: n }) =>
    x.jsx("div", {
      className: "mt-[3rem]",
      children: x.jsxs("div", {
        className: "grid lg:grid-cols-2 grid-cols-1 gap-x-4",
        children: [
          x.jsx("p", {
            className: "leading-10 text-[#333333] font-[400] text-[1.1rem]",
            children:
              a == null
                ? void 0
                : a
                  .split(
                    `
`
                  )
                  .map((i, s) =>
                    x.jsxs("span", { children: [i, x.jsx("br", {})] }, s)
                  ),
          }),
          x.jsx("img", { className: "w-full h-[15rem] object-cover", src: n }),
        ],
      }),
    }),
  tA = async () => (await jn.get("/food-industry/our-vission")).data || [],
  nA = () => zt({ queryKey: ["our-vission"], queryFn: tA }),
  aA = () => {
    var s, u, c, d, h, p, m, g, v;
    const { data: a, isLoading: n, error: i } = nA();
    return n
      ? x.jsx(ia, {})
      : i
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(Ma, {
              description:
                (s = a == null ? void 0 : a.data) == null
                  ? void 0
                  : s.meta_description,
              title:
                (u = a == null ? void 0 : a.data) == null
                  ? void 0
                  : u.meta_title,
            }),
            x.jsx(eA, { vissionData: a }),
            x.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                x.jsx(Vs, {
                  title:
                    (c = a == null ? void 0 : a.data) == null
                      ? void 0
                      : c.title,
                  image:
                    (d = a == null ? void 0 : a.data) == null
                      ? void 0
                      : d.first_section_image,
                  description:
                    (h = a == null ? void 0 : a.data) == null
                      ? void 0
                      : h.first_section_description,
                }),
                x.jsx(Qs, {
                  image:
                    (p = a == null ? void 0 : a.data) == null
                      ? void 0
                      : p.second_section_image,
                  description:
                    (m = a == null ? void 0 : a.data) == null
                      ? void 0
                      : m.second_section_description,
                }),
                x.jsx(Ys, {
                  description:
                    (g = a == null ? void 0 : a.data) == null
                      ? void 0
                      : g.third_section_description,
                  image:
                    (v = a == null ? void 0 : a.data) == null
                      ? void 0
                      : v.third_section_image,
                }),
              ],
            }),
          ],
        });
  },
  rA = ({ missionData: a }) => {
    var n, i, s;
    return x.jsx("div", {
      children: x.jsx(br, {
        image: (n = a == null ? void 0 : a.data) == null ? void 0 : n.banner,
        title: (i = a == null ? void 0 : a.data) == null ? void 0 : i.title,
        description:
          (s = a == null ? void 0 : a.data) == null ? void 0 : s.description,
      }),
    });
  },
  iA = async () => (await jn.get("/food-industry/our-mission")).data || [],
  lA = () => zt({ queryKey: ["our-mission"], queryFn: iA }),
  sA = () => {
    var s, u, c, d, h, p, m, g, v;
    const { data: a, isLoading: n, error: i } = lA();
    return n
      ? x.jsx(ia, {})
      : i
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(Ma, {
              title:
                (s = a == null ? void 0 : a.data) == null
                  ? void 0
                  : s.meta_title,
              description:
                (u = a == null ? void 0 : a.data) == null
                  ? void 0
                  : u.meta_description,
            }),
            x.jsx(rA, { missionData: a }),
            x.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                x.jsx(Vs, {
                  title:
                    (c = a == null ? void 0 : a.data) == null
                      ? void 0
                      : c.title,
                  description:
                    (d = a == null ? void 0 : a.data) == null
                      ? void 0
                      : d.first_section_description,
                  image:
                    (h = a == null ? void 0 : a.data) == null
                      ? void 0
                      : h.first_section_image,
                }),
                x.jsx(Qs, {
                  image:
                    (p = a == null ? void 0 : a.data) == null
                      ? void 0
                      : p.second_section_image,
                  description:
                    (m = a == null ? void 0 : a.data) == null
                      ? void 0
                      : m.second_section_description,
                }),
                x.jsx(Ys, {
                  description:
                    (g = a == null ? void 0 : a.data) == null
                      ? void 0
                      : g.third_section_description,
                  image:
                    (v = a == null ? void 0 : a.data) == null
                      ? void 0
                      : v.third_section_image,
                }),
              ],
            }),
          ],
        });
  },
  uA = async (a) => (await jn.get(`/food-industry/activity?id=${a}`)).data,
  oA = (a) =>
    zt({ queryKey: ["activityById", a], queryFn: () => uA(a), enabled: !!a }),
  cA = ({ activityById: a }) =>
    x.jsx(br, {
      image: a == null ? void 0 : a.banner,
      title: a == null ? void 0 : a.banner_title,
      description: a == null ? void 0 : a.banner_description,
    }),
  fA = () => {
    const { activityId: a } = ul(),
      { data: n, isLoading: i, error: s } = oA(a);
    return i
      ? x.jsx(ia, {})
      : s
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(cA, { activityById: n }),
            x.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                x.jsx(Vs, {
                  showTitle: !1,
                  image: n == null ? void 0 : n.first_section_image,
                  description: n == null ? void 0 : n.first_section_description,
                }),
                x.jsx(Qs, {
                  image: n == null ? void 0 : n.second_section_image,
                  description:
                    n == null ? void 0 : n.second_section_description,
                }),
                x.jsx(Ys, {
                  image: n == null ? void 0 : n.third_section_image,
                  description: n == null ? void 0 : n.third_section_description,
                }),
              ],
            }),
          ],
        });
  },
  dA = async () => (await ii.get("/our-company")).data || [],
  hA = () => zt({ queryKey: ["company"], queryFn: dA }),
  mA = ({
    companyData: a,
    productsByCategoriesData: n,
    page: i,
    setPage: s,
  }) => {
    var g, v, S, E, T, j, A;
    const { lang: u } = ul(),
      c = u || Qe.language,
      d =
        (v = (g = a == null ? void 0 : a.data) == null ? void 0 : g[0]) == null
          ? void 0
          : v.link,
      h = d == null ? void 0 : d.split("/").pop(),
      p =
        ((S = n == null ? void 0 : n.data) == null ? void 0 : S.products) || [],
      m = (E = n == null ? void 0 : n.data) == null ? void 0 : E.products_meta;
    return x.jsxs("div", {
      className: "container1 mx-auto",
      children: [
        x.jsxs("div", {
          className:
            "flex flex-col justify-center items-center lg:mt-[4rem] mt-[2rem]",
          children: [
            x.jsx("h1", {
              className: "text-[2.3rem] text-[#333333] font-[700]",
              children:
                (T = n == null ? void 0 : n.data) == null ? void 0 : T.name,
            }),
            x.jsx("p", {
              className: "text-[1.1rem]",
              children:
                (A =
                  (j = n == null ? void 0 : n.data) == null
                    ? void 0
                    : j.description) == null
                  ? void 0
                  : A.split(
                    `
`
                  ).map((U, Q) =>
                    x.jsxs("span", { children: [U, x.jsx("br", {})] }, Q)
                  ),
            }),
          ],
        }),
        x.jsx("div", {
          className:
            "grid lg:grid-cols-4 grid-cols-1 md:grid-cols-2 gap-12 mt-[2.5rem]",
          children: p.map((U) => {
            const Q = x.jsxs("div", {
              style: { boxShadow: "0px 0px 12px 0px #00000040" },
              className:
                "w-full h-[27rem] rounded-lg flex flex-col justify-center cursor-pointer",
              children: [
                x.jsx("img", {
                  className: "h-[20rem] w-[20rem] object-cover mx-auto",
                  src: U.image,
                  alt: U.name,
                }),
                x.jsx("p", {
                  className:
                    "text-center text-[1.5rem] text-[#152277] font-[700] mt-[1rem]",
                  children: U.name,
                }),
              ],
            });
            return h
              ? x.jsx(
                dh,
                { to: `/${c}/${h}/product/${U.id}`, children: Q },
                U.id
              )
              : x.jsx("div", { children: Q }, U.id);
          }),
        }),
        (m == null ? void 0 : m.last_page) > 1 &&
        x.jsxs("div", {
          className: "flex justify-center gap-x-4 items-center mt-[4rem]",
          children: [
            x.jsx("button", {
              className: "cursor-pointer",
              disabled: i === 1,
              onClick: () => s((U) => U - 1),
              children: x.jsx(th, {
                className: `text-[3rem] ${i === 1 ? "text-gray-300" : "text-[#152277]"
                  }`,
              }),
            }),
            Array.from(
              { length: (m == null ? void 0 : m.last_page) || 1 },
              (U, Q) => Q + 1
            ).map((U) =>
              x.jsx(
                "div",
                {
                  onClick: () => s(U),
                  className: `w-[2.2rem] h-[2.2rem] flex items-center justify-center rounded cursor-pointer ${i === U ? "bg-[#FFC400]" : ""
                    }`,
                  children: x.jsx("p", {
                    className: "font-[700] text-[1.2rem] text-[#333333]",
                    children: U,
                  }),
                },
                U
              )
            ),
            x.jsx("button", {
              className: "cursor-pointer",
              disabled: i === (m == null ? void 0 : m.last_page),
              onClick: () => s((U) => U + 1),
              children: x.jsx(nh, {
                className: `text-[3rem] ${i === (m == null ? void 0 : m.last_page)
                  ? "text-gray-300"
                  : "text-[#152277]"
                  }`,
              }),
            }),
          ],
        }),
      ],
    });
  },
  pA = async (a, n) =>
    (await jn.get(`/food-industry/category/products?id=${a}&page=${n}`)).data,
  gA = (a, n) =>
    zt({
      queryKey: ["productsByCategory", a, n],
      queryFn: () => pA(a, n),
      enabled: !!a,
      keepPreviousData: !0,
    }),
  yA = () => {
    var v, S;
    const { id: a } = ul(),
      [n, i] = N.useState(1),
      { data: s, isLoading: u, error: c } = gA(a, n),
      { data: d, isLoading: h, error: p } = hA(),
      m = u || h,
      g = c || p;
    return m
      ? x.jsx(ia, {})
      : g
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(Ma, {
              title:
                (v = s == null ? void 0 : s.data) == null ? void 0 : v.name,
              description:
                (S = s == null ? void 0 : s.data) == null ? void 0 : S.name,
            }),
            x.jsx(mA, {
              page: n,
              setPage: i,
              companyData: d,
              productsByCategoriesData: s,
            }),
          ],
        });
  },
  vA = ({ productById: a }) => {
    var n, i;
    return x.jsxs("div", {
      className: "container1 mx-auto mt-[3rem]",
      children: [
        x.jsxs("div", {
          className: "flex items-center gap-4",
          children: [
            x.jsx("div", {
              className: "w-[4rem] h-[0.3rem] bg-[#FFC400] rounded-full",
            }),
            x.jsx("p", {
              className: "text-[2.3rem] font-[700] text-[#333333]",
              children: a == null ? void 0 : a.name,
            }),
          ],
        }),
        x.jsx("p", {
          className:
            "lg:w-[80%] w-[100%] text-[1.2rem] text-[#333333] mt-[1.3rem]",
          children:
            (n = a == null ? void 0 : a.description) == null
              ? void 0
              : n
                .split(
                  `
`
                )
                .map((s, u) =>
                  x.jsxs("span", { children: [s, x.jsx("br", {})] }, u)
                ),
        }),
        x.jsx("div", {
          className: "grid md:grid-cols-2 grid-cols-1 gap-[1rem] lg:mt-[2rem]",
          children:
            (i = a == null ? void 0 : a.images) == null
              ? void 0
              : i.map((s, u) => {
                const c = !!s.ingredient;
                return x.jsxs(
                  "div",
                  {
                    style: { boxShadow: "0px 0px 12px 0px #00000040" },
                    className:
                      "w-full h-[20rem] rounded-lg flex items-center lg:px-[4rem] px-[1rem]",
                    children: [
                      x.jsx("img", {
                        className: "w-[7rem] h-[14rem] object-contain",
                        src: s.image,
                      }),
                      x.jsx("div", {
                        className: `flex flex-col justify-between w-full ${Qe.language === "en" ? "pl-[1rem]" : "pr-[1rem]"
                          }`,
                        children: c
                          ? x.jsxs(x.Fragment, {
                            children: [
                              x.jsxs("div", {
                                className:
                                  "flex justify-between items-center",
                                children: [
                                  x.jsx("p", {
                                    className:
                                      "font-[700] text-[#152277] text-[1.5rem] text-wrap",
                                    children: s.name,
                                  }),
                                  x.jsx("p", {
                                    className:
                                      "text-[#A5882F] font-[700] text-[1.5rem]",
                                    children: s.capacity,
                                  }),
                                ],
                              }),
                              x.jsx("p", {
                                className:
                                  "text-[#152277] text-[1.3rem] whitespace-pre-line mt-[0.5rem]",
                                children: s.ingredient,
                              }),
                            ],
                          })
                          : x.jsxs(x.Fragment, {
                            children: [
                              x.jsx("p", {
                                className:
                                  "font-[700] text-[#152277] lg:text-[2.5rem] text-[1.4rem]",
                                children: s.name,
                              }),
                              x.jsx("p", {
                                className:
                                  "text-[#A5882F] font-[700] text-[1.5rem] mt-[0.5rem]",
                                children: s.capacity,
                              }),
                            ],
                          }),
                      }),
                    ],
                  },
                  u
                );
              }),
        }),
      ],
    });
  },
  bA = ({ productById: a }) =>
    x.jsx("div", {
      children: x.jsx(br, {
        image: a == null ? void 0 : a.banner,
        title: a == null ? void 0 : a.name,
      }),
    }),
  SA = async (a) => (await jn.get(`/food-industry/product?id=${a}`)).data,
  EA = (a) =>
    zt({ queryKey: ["productsById", a], queryFn: () => SA(a), enabled: !!a }),
  xA = () => {
    const { productId: a } = ul(),
      { data: n, isLoading: i, error: s } = EA(a);
    return i
      ? x.jsx(ia, {})
      : s
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Na, {}),
            x.jsx(Ma, {
              title: n == null ? void 0 : n.name,
              description: n == null ? void 0 : n.name,
            }),
            x.jsx(bA, { productById: n }),
            x.jsx(vA, { productById: n }),
          ],
        });
  },
  TA = async () => (await jn.get("/food-industry/extra-pages")).data || [],
  RA = async (a) => (await jn.get(`/food-industry/extra-page?id=${a}`)).data,
  g_ = () => zt({ queryKey: ["extra-pages"], queryFn: TA }),
  OA = (a) =>
    zt({ queryKey: ["extraPageById", a], queryFn: () => RA(a), enabled: !!a }),
  wA = () => {
    const { id: a } = ul(),
      { data: n, isLoading: i, error: s } = OA(a);
    return i
      ? x.jsx(ia, {})
      : s
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Ma, {
              title: n == null ? void 0 : n.meta_title,
              description: n == null ? void 0 : n.meta_description,
            }),
            x.jsx(Na, {}),
            x.jsx(br, {
              image: n == null ? void 0 : n.banner,
              title: n == null ? void 0 : n.title,
              description: n == null ? void 0 : n.description,
            }),
            x.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                x.jsx(Vs, {
                  title: n == null ? void 0 : n.title,
                  description: n == null ? void 0 : n.first_section_description,
                  image: n == null ? void 0 : n.first_section_image,
                }),
                x.jsx(Qs, {
                  image: n == null ? void 0 : n.second_section_image,
                  description:
                    n == null ? void 0 : n.second_section_description,
                }),
                x.jsx(Ys, {
                  description: n == null ? void 0 : n.third_section_description,
                  image: n == null ? void 0 : n.third_section_image,
                }),
              ],
            }),
          ],
        });
  },
  AA = async () => (await ii.get("/extra-pages")).data || [],
  _A = async (a) => (await ii.get(`/extra-page?id=${a}`)).data,
  y_ = () => zt({ queryKey: ["extra-pages"], queryFn: AA }),
  CA = (a) =>
    zt({ queryKey: ["extraPageById", a], queryFn: () => _A(a), enabled: !!a }),
  jA = ({ image: a, description: n, title: i }) =>
    x.jsxs("div", {
      className:
        "w-full lg:h-[50vh] h-[20rem] relative flex items-center justify-center text-center",
      children: [
        x.jsx("div", {
          className:
            "absolute w-full h-full bg-cover -z-10 transition-all duration-700",
          style: {
            backgroundImage: `
                    linear-gradient(0deg, rgba(0, 56, 74, 0.6), rgba(0, 56, 74, 0.6)),
                    url(${a})
                  `,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          },
        }),
        x.jsxs("div", {
          className: "mt-[2rem] lg:mt-0 px-[2rem]",
          children: [
            x.jsx("p", {
              className: "text-white font-[700] text-[2.5rem]",
              children: i,
            }),
            x.jsx("p", {
              className:
                "text-white font-[400] text-[1.1rem] lg:line-clamp-none line-clamp-3",
              children:
                n == null
                  ? void 0
                  : n
                    .split(
                      `
`
                    )
                    .map((s, u) =>
                      x.jsxs("span", { children: [s, x.jsx("br", {})] }, u)
                    ),
            }),
          ],
        }),
      ],
    }),

  vV = () => {
    const [a, u] = N.useState(null),
      [r, o] = N.useState([]),
      [s, f] = N.useState(true),
      [d, y] = N.useState(null),
      [p, m] = N.useState(4);

       N.useEffect(() => {
      (async () => {
        try {
          // Get language from localStorage, URL, or default to 'en'
          const lang = localStorage.getItem('lang') || 
                      localStorage.getItem('language') || 
                      (window.location.pathname.includes('/ar/') ? 'ar' : 'en') || 
                      'en';
          
          // Create headers with lang parameter
          const headers = {
            'lang': lang,
            'Accept-Language': lang
          };

          // First API call with lang header
          const b = await yt.get("https://in-group.iq/api/event-page", { headers });
          u(b.data?.data);
          
          // Second API call with lang header
          const A = await yt.get("https://in-group.iq/api/events", { headers });
          o(A.data?.data || []), f(false);
        } catch (b) {
          console.error("Error fetching events:", b), y("Failed to fetch data");
        }
      })();
    }, []);


    // Loading state
    if (s) {
      return x.jsxs(x.Fragment, {
        children: [
          // Meta tags for loading state (can use default values)
          x.jsx("title", { children: "Events | In-Group" }),
          x.jsx("meta", { name: "description", content: "Loading events..." }),
          x.jsx("link", { rel: "icon", href: KO, type: "image/png" }),

          x.jsx("div", {
            className: "fixed inset-0 bg-white z-50 flex justify-center items-center",
            children: x.jsx("div", {
              className: "w-16 h-16 border-4 border-[#005774] border-t-transparent rounded-full animate-spin"
            })
          })
        ]
      });
    }

    if (d) {
      return x.jsxs(x.Fragment, {
        children: [
          x.jsx("title", { children: "Error | In-Group" }),
          x.jsx("meta", { name: "description", content: "Error loading events" }),
          x.jsx("link", { rel: "icon", href: KO, type: "image/png" }),

          x.jsx("div", { children: d })
        ]
      });
    }

    // Get meta data from the API response
    const pageTitle = a?.meta_title || "Events | In-Group";
    const pageDescription = a?.meta_description || "Explore our events and activities";

    // Return events page content with meta tags
    return x.jsxs(x.Fragment, {
      children: [
        // Meta tags
        x.jsx("title", { children: pageTitle }),
        x.jsx("meta", { name: "description", content: pageDescription }),
        x.jsx("link", { rel: "icon", href: KO, type: "image/png" }),

        // Desktop version
        x.jsx("div", {
          className: "lg:block hidden",
          children: x.jsxs("div", {
            className: "lg:mt-[3rem] mt-0 container4 mx-auto",
            children: [
              // Banner Section - Added here
              x.jsx("div", {
                className: "w-full lg:h-[30rem] lg:hidden block h-[20rem] relative mb-[3rem] rounded-3xl",
                children: x.jsx("img", {
                  className: "w-full h-full bg-cover rounded-3xl",
                  src: a?.banner || "/default-banner.jpg",
                })
              }),

              // Page Info
              x.jsxs("div", {
                children: [
                  x.jsx("h1", {
                    className: "text-[2rem] lg:mt-[5rem] mt-[3rem]  font-bold text-\[\#002F3C\]",
                    children: Qe.t("Events")
                  }),
                  x.jsx("p", {
                    className: "text-[1.2rem] text-[#666666] w-[80%] mt-1",
                    children: a?.description
                  })
                ]
              }),

              // Events Grid
              x.jsxs("div", {
                className: "grid lg:grid-cols-4 grid-cols-1 gap-[2rem] mt-[3rem]",
                children: r.slice(0, p).map((event) =>
                  x.jsx(
                    "a",
                    {
                      href: `/event/${event.id}`,
                      children: x.jsxs("div", {
                        style: { boxShadow: "0px 0px 4px 0px #00000040" },
                        className: "w-full lg:h-[23rem] h-[24rem]  relative rounded-bl-3xl rounded-br-3xl",
                        children: [
                          x.jsx("img", {
                            className: "w-full h-[12rem] object-cover",
                            src: event?.banner,
                          }),
                          x.jsxs("div", {
                            className: "flex justify-between px-[1rem] mt-[1rem]",
                            children: [
                              x.jsx("h1", {
                                className: "font-bold text-[#002F3C] text-[1rem]",
                                children: event?.title
                              }),
                              x.jsx("p", {
                                className: "text-[#333333]",
                                style: {
                                  fontSize: '0.9rem'
                                },
                                children: event?.date
                              })
                            ]
                          }),
                          x.jsx("p", {
                            className: "px-[1rem] mt-2 text-\[0\.9rem\] text-[#959595] line-clamp-3",
                            children: event?.description
                          }),
                          x.jsxs("button", {
                            className: "overflow-hidden absolute cursor-pointer w-full px-4 bottom-0 h-[3.5rem] rounded-bl-3xl rounded-br-3xl flex justify-between items-center",
                            style: {
                              backgroundColor: '#FFC400',
                              transition: 'all 300ms ease'
                            },
                            onMouseEnter: (e) => {
                              e.currentTarget.style.backgroundColor = '#005774';

                              // Find the inner div and apply translation
                              const innerDiv = e.currentTarget.querySelector('div');
                              if (innerDiv) {
                                innerDiv.style.transform = 'translateX(13rem)';
                              }

                              // Find and update text and arrow colors
                              const textElement = e.currentTarget.querySelector('p');
                              const arrowElement = e.currentTarget.querySelector('span');
                              if (textElement) {
                                textElement.style.color = '#FFFFFF';
                              }
                              if (arrowElement) {
                                arrowElement.style.color = '#FFFFFF';
                              }
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.backgroundColor = '#FFC400';

                              // Reset translation
                              const innerDiv = e.currentTarget.querySelector('div');
                              if (innerDiv) {
                                innerDiv.style.transform = 'translateX(0)';
                              }

                              // Reset text and arrow colors
                              const textElement = e.currentTarget.querySelector('p');
                              const arrowElement = e.currentTarget.querySelector('span');
                              if (textElement) {
                                textElement.style.color = 'inherit';
                              }
                              if (arrowElement) {
                                arrowElement.style.color = 'inherit';
                              }
                            },
                            children: [
                              x.jsxs("div", {
                                style: {
                                  display: 'flex',
                                  width: '100%',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  transition: 'transform 300ms ease'
                                },
                                children: [
                                  x.jsx("p", {
                                    style: {
                                      fontWeight: 'bold',
                                      fontSize: '1.125rem',
                                      color: 'inherit'
                                    },
                                    children: Qe.t("see_more")
                                  }),
                                  x.jsx("span", {
                                    style: {
                                      fontSize: '2rem'
                                    },
                                    children: "→"
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      })
                    },
                    event.id
                  )
                )
              }),

              // Load More Button
              p < r.length && x.jsxs("div", {
                className: "flex justify-center items-center mt-[2rem]",
                children: [
                  x.jsxs("button", {
                    className: "overflow-hidden cursor-pointer w-[18rem] px-4 bottom-0 h-[2.5rem] rounded-t-md flex justify-between items-center",
                    style: {
                      backgroundColor: '#FFC400',
                      transition: 'all 300ms ease',
                      height: '3.5rem',
                      marginTop: '2rem',
                      marginBottom: '-4rem'
                    },
                    onClick: () => m(p + 4),
                    onMouseEnter: (e) => {
                      e.currentTarget.style.backgroundColor = '#005774';

                      // Apply translation to inner div
                      const innerDiv = e.currentTarget.querySelector('div');
                      if (innerDiv) {
                        innerDiv.style.transform = 'translateX(9rem)';
                      }

                      // Update text and arrow colors to white
                      const textElement = e.currentTarget.querySelector('p');
                      const arrowElement = e.currentTarget.querySelector('span');
                      if (textElement) {
                        textElement.style.color = '#FFFFFF';
                      }
                      if (arrowElement) {
                        arrowElement.style.color = '#FFFFFF';
                      }
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.backgroundColor = '#FFC400';

                      // Reset translation
                      const innerDiv = e.currentTarget.querySelector('div');
                      if (innerDiv) {
                        innerDiv.style.transform = 'translateX(0)';
                      }

                      // Reset text and arrow colors
                      const textElement = e.currentTarget.querySelector('p');
                      const arrowElement = e.currentTarget.querySelector('span');
                      if (textElement) {
                        textElement.style.color = 'inherit';
                      }
                      if (arrowElement) {
                        arrowElement.style.color = 'inherit';
                      }
                    },
                    children: [
                      x.jsxs("div", {
                        style: {
                          display: 'flex',
                          width: '100%',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'transform 300ms ease'
                        },
                        children: [
                          x.jsx("p", {
                            style: {
                              fontWeight: 'bold',
                              fontSize: '1.2rem'
                            },
                            children: Qe.t("load_more")
                          }),
                          x.jsx("span", {
                            style: {
                              fontSize: '1.5rem'
                            },
                            children: "↓"
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        }),

        // Mobile version - Same content but with lg:hidden block
        x.jsx("div", {
          className: "lg:hidden block",
          children: x.jsxs("div", {
            className: "lg:mt-[3rem] mt-0 mx-auto",
            children: [
              // Banner Section - Added here
              x.jsx("div", {
                className: "w-full lg:h-[30rem] lg:hidden block h-[20rem] relative mb-[3rem]",
                children: x.jsx("img", {
                  className: "w-full h-full bg-cover",
                  src: a?.banner || "/default-banner.jpg",
                })
              }),

              // Page Info
              x.jsxs("div", {
                className: "container4 mx-auto",
                children: [
                  x.jsx("h1", {
                    className: "text-[2rem] lg:mt-[5rem] mt-[3rem]  font-bold text-\[\#002F3C\]",
                    children: Qe.t("Events")
                  }),
                  x.jsx("p", {
                    className: "text-[0.9rem] text-[#666666] w-[80%] mt-1",
                    children: a?.description
                  })
                ]
              }),

              // Events Grid
              x.jsxs("div", {
                className: "grid lg:grid-cols-4 grid-cols-1 gap-[2rem] mt-[3rem] container4 mx-auto",
                children: r.slice(0, p).map((event) =>
                  x.jsx(
                    "a",
                    {
                      href: `/event/${event.id}`,
                      children: x.jsxs("div", {
                        style: { boxShadow: "0px 0px 4px 0px #00000040" },
                        className: "w-full lg:h-[23rem] h-[24rem]  relative rounded-bl-3xl rounded-br-3xl",
                        children: [
                          x.jsx("img", {
                            className: "w-full h-[12rem] object-cover",
                            src: event?.banner,
                          }),
                          x.jsxs("div", {
                            className: "flex justify-between px-[1rem] mt-[1rem]",
                            children: [
                              x.jsx("h1", {
                                className: "font-bold text-[#002F3C] text-[1rem]",
                                children: event?.title
                              }),
                              x.jsx("p", {
                                className: "text-[#333333]",
                                style: {
                                  fontSize: '0.9rem'
                                },
                                children: event?.date
                              })
                            ]
                          }),
                          x.jsx("p", {
                            className: "px-[1rem] mt-2 text-\[0\.9rem\] text-[#959595] line-clamp-3",
                            children: event?.description
                          }),
                          x.jsxs("button", {
                            className: "overflow-hidden absolute cursor-pointer w-full px-4 bottom-0 h-[3.5rem] rounded-bl-3xl rounded-br-3xl flex justify-between items-center",
                            style: {
                              backgroundColor: '#FFC400',
                              transition: 'all 300ms ease'
                            },
                            onMouseEnter: (e) => {
                              e.currentTarget.style.backgroundColor = '#005774';

                              // Find the inner div and apply translation
                              const innerDiv = e.currentTarget.querySelector('div');
                              if (innerDiv) {
                                innerDiv.style.transform = 'translateX(13rem)';
                              }

                              // Find and update text and arrow colors
                              const textElement = e.currentTarget.querySelector('p');
                              const arrowElement = e.currentTarget.querySelector('span');
                              if (textElement) {
                                textElement.style.color = '#FFFFFF';
                              }
                              if (arrowElement) {
                                arrowElement.style.color = '#FFFFFF';
                              }
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.backgroundColor = '#FFC400';

                              // Reset translation
                              const innerDiv = e.currentTarget.querySelector('div');
                              if (innerDiv) {
                                innerDiv.style.transform = 'translateX(0)';
                              }

                              // Reset text and arrow colors
                              const textElement = e.currentTarget.querySelector('p');
                              const arrowElement = e.currentTarget.querySelector('span');
                              if (textElement) {
                                textElement.style.color = 'inherit';
                              }
                              if (arrowElement) {
                                arrowElement.style.color = 'inherit';
                              }
                            },
                            children: [
                              x.jsxs("div", {
                                style: {
                                  display: 'flex',
                                  width: '100%',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  transition: 'transform 300ms ease'
                                },
                                children: [
                                  x.jsx("p", {
                                    style: {
                                      fontWeight: 'bold',
                                      fontSize: '1.125rem',
                                      color: 'inherit'
                                    },
                                    children: Qe.t("see_more")
                                  }),
                                  x.jsx("span", {
                                    style: {
                                      fontSize: '2rem'
                                    },
                                    children: "→"
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      })
                    },
                    event.id
                  )
                )
              }),

              // Load More Button
              p < r.length && x.jsxs("div", {
                className: "flex justify-center items-center mt-[2rem]",
                children: [
                  x.jsxs("button", {
                    className: "overflow-hidden cursor-pointer w-[18rem] px-4 bottom-0 h-[2.5rem] rounded-t-md flex justify-between items-center",
                    style: {
                      backgroundColor: '#FFC400',
                      transition: 'all 300ms ease',
                      height: '3.5rem',
                      marginTop: '2rem',
                      marginBottom: '-4rem'
                    },
                    onClick: () => m(p + 4),
                    onMouseEnter: (e) => {
                      e.currentTarget.style.backgroundColor = '#005774';

                      // Apply translation to inner div
                      const innerDiv = e.currentTarget.querySelector('div');
                      if (innerDiv) {
                        innerDiv.style.transform = 'translateX(9rem)';
                      }

                      // Update text and arrow colors to white
                      const textElement = e.currentTarget.querySelector('p');
                      const arrowElement = e.currentTarget.querySelector('span');
                      if (textElement) {
                        textElement.style.color = '#FFFFFF';
                      }
                      if (arrowElement) {
                        arrowElement.style.color = '#FFFFFF';
                      }
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.backgroundColor = '#FFC400';

                      // Reset translation
                      const innerDiv = e.currentTarget.querySelector('div');
                      if (innerDiv) {
                        innerDiv.style.transform = 'translateX(0)';
                      }

                      // Reset text and arrow colors
                      const textElement = e.currentTarget.querySelector('p');
                      const arrowElement = e.currentTarget.querySelector('span');
                      if (textElement) {
                        textElement.style.color = 'inherit';
                      }
                      if (arrowElement) {
                        arrowElement.style.color = 'inherit';
                      }
                    },
                    children: [
                      x.jsxs("div", {
                        style: {
                          display: 'flex',
                          width: '100%',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'transform 300ms ease'
                        },
                        children: [
                          x.jsx("p", {
                            style: {
                              fontWeight: 'bold',
                              fontSize: '1.2rem'
                            },
                            children: Qe.t("load_more")
                          }),
                          x.jsx("span", {
                            style: {
                              fontSize: '1.5rem'
                            },
                            children: "↓"
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
      ]
    });
  },
kk = () => {
    const path = window.location.pathname;
    const segments = path.split("/");
    const id = segments[segments.length - 1];

    const [events, setEvents] = N.useState([]);
    const [isLoading, setIsLoading] = N.useState(true);
    const [error, setError] = N.useState(null);
    const [eventId, setEventId] = N.useState(null);
    const [eventData, setEventData] = N.useState(null);
    const [currentImageIndex, setCurrentImageIndex] = N.useState(0);
    const [playingVideoIndex, setPlayingVideoIndex] = N.useState(null);
    const [iframeSources, setIframeSources] = N.useState({});

    // 1. Function to extract YouTube video ID from URL
    const getYouTubeVideoId = (url) => {
        if (!url) return null;
        
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
            /youtube\.com\/v\/([^&\n?#]+)/,
            /youtube\.com\/shorts\/([^&\n?#]+)/
        ];
        
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }
        
        return null;
    };

    // 2. Function to get YouTube embed URL
    const getYouTubeEmbedUrl = (url, autoplay = false) => {
        const videoId = getYouTubeVideoId(url);
        if (!videoId) return null;
        
        const origin = window.location.origin;
        return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1&origin=${origin}&playsinline=1${autoplay ? '&autoplay=1' : ''}&mute=1`;
    };

    // 3. Function to get YouTube thumbnail
    const getYouTubeThumbnail = (url) => {
        const videoId = getYouTubeVideoId(url);
        if (!videoId) return null;
        
        return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    };

    // 4. Function to stop YouTube video safely
    const stopYouTubeVideo = (index) => {
        // Remove iframe source from state
        setIframeSources(prev => {
            const newSources = { ...prev };
            delete newSources[index];
            return newSources;
        });
        
        // Send stop commands to iframe if it still exists
        setTimeout(() => {
            const iframe = document.getElementById(`youtube-player-${index}`);
            if (iframe && iframe.contentWindow) {
                try {
                    const stopCommands = [
                        '{"event":"command","func":"stopVideo","args":""}',
                        '{"event":"command","func":"pauseVideo","args":""}',
                        '{"event":"command","func":"mute","args":""}'
                    ];
                    
                    stopCommands.forEach(cmd => {
                        iframe.contentWindow.postMessage(cmd, '*');
                    });
                    
                    // Clear iframe src
                    iframe.src = 'about:blank';
                } catch (e) {
                    console.warn('Error stopping video:', e);
                }
            }
        }, 0);
        
        setPlayingVideoIndex(null);
    };

    // 5. Function to handle video play
    const handlePlayVideo = (index) => {
        // If clicking the same video that's playing, stop it
        if (playingVideoIndex === index) {
            stopYouTubeVideo(index);
            return;
        }
        
        // First stop any currently playing video
        if (playingVideoIndex !== null) {
            stopYouTubeVideo(playingVideoIndex);
        }
        
        // Get video URL from event data
        const videoUrl = eventData?.video?.[index]?.video;
        if (!videoUrl) return;
        
        const embedUrl = getYouTubeEmbedUrl(videoUrl, true);
        if (!embedUrl) return;
        
        // Set the iframe source in state
        setIframeSources(prev => ({
            ...prev,
            [index]: embedUrl
        }));
        
        // Set new video to play
        setPlayingVideoIndex(index);
    };

    // 6. Function to handle video stop/close
    const handleStopVideo = (index) => {
        stopYouTubeVideo(index);
    };

    // 7. Function to handle YouTube player state changes
    const handleYouTubeMessage = (event) => {
        // Security check - only accept messages from YouTube
        if (!event.origin.includes('youtube.com') && !event.origin.includes('youtu.be')) {
            return;
        }
        
        try {
            const data = JSON.parse(event.data);
            
            // Handle YouTube player state changes
            if (data.event === 'infoDelivery' && data.info && data.info.playerState !== undefined) {
                const playerState = data.info.playerState;
                
                // Player state: 1=playing, 2=paused, 0=ended
                if (playerState === 2 || playerState === 0) { // Paused or ended
                    const iframe = event.source.frameElement;
                    if (iframe && iframe.id) {
                        const match = iframe.id.match(/youtube-player-(\d+)/);
                        if (match) {
                            const index = parseInt(match[1]);
                            // Stop the video by updating state
                            setTimeout(() => {
                                setPlayingVideoIndex(null);
                                setIframeSources(prev => {
                                    const newSources = { ...prev };
                                    delete newSources[index];
                                    return newSources;
                                });
                            }, 100);
                        }
                    }
                }
            }
        } catch (e) {
            // Not a JSON message or not YouTube message
        }
    };

    // 8. Function to fetch event data
    const fetchEventData = async () => {
        if (!eventId) return;

        try {
            setIsLoading(true);
            setError(null);

            const lang = localStorage.getItem('lang') || 
                        localStorage.getItem('language') || 
                        (window.location.pathname.includes('/ar/') ? 'ar' : 'en') || 
                        'en';
            
            const headers = {
                'lang': lang,
                'Accept-Language': lang
            };

            // Fetch all events
            const eventsResponse = await yt.get("https://www.in-group.iq/api/events", { headers });
            setEvents(eventsResponse.data?.data || []);

            // Fetch specific event
            const eventResponse = await yt.get(
                `https://www.in-group.iq/api/event?id=${eventId}`,
                { headers }
            );
            setEventData(eventResponse.data);

        } catch (error) {
            console.error("Error fetching data:", error);
            setError("Failed to fetch data");
        } finally {
            setIsLoading(false);
        }
    };

    // 9. Function to go to specific image in gallery
    const goToImage = (index) => {
        setCurrentImageIndex(index);
    };

    // 10. Function to render loading state
    const renderLoading = () => {
        return x.jsx("div", {
            className: "fixed inset-0 bg-white z-50 flex justify-center items-center",
            children: x.jsx("div", {
                className: "w-16 h-16 border-4 border-[#005774] border-t-transparent rounded-full animate-spin"
            })
        });
    };

    // 11. Function to render error state
    const renderError = () => {
        return x.jsx("div", { 
            className: "p-4 text-red-600 text-center",
            children: error 
        });
    };

    // 12. Function to render not found state
    const renderNotFound = () => {
        return x.jsx("div", {
            className: "p-4 text-center text-gray-600",
            children: "Event not found"
        });
    };

    // 13. Function to render video grid for desktop
    const renderDesktopVideoGrid = () => {
        if (!eventData?.video || !Array.isArray(eventData.video) || eventData.video.length === 0) {
            return null;
        }
        
        return x.jsxs("div", {
            className: "mt-[2rem]",
            children: [
                eventData?.video_title && x.jsx("h2", {
                    className: "font-bold text-[1.5rem] text-[#333333] mb-4",
                    children: eventData.video_title
                }),
                
                x.jsx("div", {
                    className: "grid lg:grid-cols-2 grid-cols-1 gap-6",
                    children: eventData.video.map((videoItem, index) => {
                        const youtubeThumbnail = getYouTubeThumbnail(videoItem.video) || videoItem.image;
                        const isPlaying = playingVideoIndex === index;
                        const iframeSrc = iframeSources[index];
                        
                        return x.jsxs("div", {
                            key: index,
                            className: "relative overflow-hidden rounded-2xl shadow-lg",
                            children: [
                                // Display YouTube player when playing
                                isPlaying && iframeSrc ? (
                                    x.jsxs("div", {
                                        className: "relative w-full h-[20rem] bg-black",
                                        children: [
                                            x.jsx("iframe", {
                                                id: `youtube-player-${index}`,
                                                src: iframeSrc,
                                                className: "w-full h-full",
                                                frameBorder: "0",
                                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                                allowFullScreen: true,
                                                title: `YouTube video ${index + 1}`
                                            }),
                                            
                                            x.jsx("button", {
                                                onClick: () => handleStopVideo(index),
                                                className: "absolute top-3 right-3 z-10 bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-red-700 transition-all shadow-lg",
                                                style:{
                                                  width:'1.5rem',
                                                  height:'1.5rem'
                                                },
                                                children: x.jsx("span", {
                                                    className: "text-xl font-bold",
                                                    children: "✕"
                                                })
                                            })
                                        ]
                                    })
                                ) : (
                                    // Display thumbnail image
                                    x.jsxs("div", {
                                        className: "relative cursor-pointer group h-[20rem]",
                                        onClick: () => handlePlayVideo(index),
                                        children: [
                                            x.jsx("img", {
                                                src: youtubeThumbnail,
                                                alt: `Video thumbnail ${index + 1}`,
                                                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            }),
                                            
                                            x.jsx("div", {
                                                className: "absolute inset-0 flex justify-center items-center  bg-opacity-30 group-hover:bg-opacity-20 transition-all",
                                                children: x.jsx("div", {
                                                    className: "bg-white bg-opacity-90 rounded-full flex justify-center items-center shadow-xl group-hover:scale-110 transition-transform duration-300",
                                                    style:{
                                                      width:'4rem',
                                                      height:'4rem'
                                                    },
                                                    children: x.jsx("span", {
                                                        className: "text-2xl text-[#005774] ml-2",
                                                        children: "▶"
                                                    })
                                                })
                                            }),
                                            
                                            videoItem.title && x.jsx("div", {
                                                className: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4",
                                                children: x.jsx("h3", {
                                                    className: "text-white font-semibold text-lg",
                                                    children: videoItem.title
                                                })
                                            }),
                                            
                                          
                                        ]
                                    })
                                )
                            ]
                        });
                    })
                })
            ]
        });
    };

    // 14. Function to render video grid for mobile
    const renderMobileVideoGrid = () => {
        if (!eventData?.video || !Array.isArray(eventData.video) || eventData.video.length === 0) {
            return null;
        }
        
        return x.jsxs("div", {
            className: "mt-[2rem]",
            children: [
                eventData?.video_title && x.jsx("h2", {
                    className: "font-bold text-[1.5rem] text-[#333333] mb-4",
                    children: eventData.video_title
                }),
                
                x.jsx("div", {
                    className: "grid grid-cols-1 gap-6",
                    children: eventData.video.map((videoItem, index) => {
                        const youtubeThumbnail = getYouTubeThumbnail(videoItem.video) || videoItem.image;
                        const isPlaying = playingVideoIndex === index;
                        const iframeSrc = iframeSources[index];
                        
                        return x.jsxs("div", {
                            key: index,
                            className: "relative overflow-hidden rounded-2xl shadow-lg",
                            children: [
                                isPlaying && iframeSrc ? (
                                    x.jsxs("div", {
                                        className: "relative w-full h-[15rem] bg-black",
                                        children: [
                                            x.jsx("iframe", {
                                                id: `youtube-player-${index}`,
                                                src: iframeSrc,
                                                className: "w-full h-full",
                                                frameBorder: "0",
                                                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                                allowFullScreen: true,
                                                title: `YouTube video ${index + 1}`
                                            }),
                                            
                                            x.jsx("button", {
                                                onClick: () => handleStopVideo(index),
                                                className: "absolute top-2 right-2 z-10 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700 transition-all",
                                                style:{
                                                  width:'1.5rem',
                                                  height:'1.5rem'
                                                },
                                                children: x.jsx("span", {
                                                    className: "text-lg font-bold",
                                                    children: "✕"
                                                })
                                            })
                                        ]
                                    })
                                ) : (
                                    x.jsxs("div", {
                                        className: "relative cursor-pointer group h-[15rem]",
                                        onClick: () => handlePlayVideo(index),
                                        children: [
                                            x.jsx("img", {
                                                src: youtubeThumbnail,
                                                alt: `Video thumbnail ${index + 1}`,
                                                className: "w-full h-full object-cover"
                                            }),
                                            
                                            x.jsx("div", {
                                                className: "absolute inset-0 flex justify-center items-center  bg-opacity-30",
                                                children: x.jsx("div", {
                                                    className: "bg-white rounded-full flex justify-center items-center",
                                                    style:{
                                                      width:'3rem',
                                                      height:'3rem'
                                                    },
                                                    children: x.jsx("span", {
                                                        className: "text-2xl text-[#005774] ml-1",
                                                        children: "▶"
                                                    })
                                                })
                                            }),
                                          
                                        ]
                                    })
                                )
                            ]
                        });
                    })
                })
            ]
        });
    };

    // 15. Function to render related events sidebar
    const renderRelatedEvents = () => {
        const relatedEvents = Array.isArray(events) ? events.slice(-3) : [];
        
        return x.jsxs("div", {
            className: "lg:col-span-4 col-span-full mt-[-0.4rem]",
            children: [
                x.jsx("h1", {
                    className: "text-[1.3rem] text-[#333333] font-bold",
                    children: Qe.t("Events")
                }),
                x.jsx("div", {
                    style: { boxShadow: '0px -2px 4px 0px #00000040' },
                    className: "w-full h-[2rem] mt-[0.5rem] mb-[1rem] rounded-full bg-[#FFC400]"
                }),
                ...relatedEvents.map((event) =>
                    x.jsxs("div", {
                        key: event.id,
                        className: "flex flex-col space-y-2 mb-6 cursor-pointer hover:shadow-lg transition-shadow p-2 rounded-lg",
                        onClick: () => {
                            window.location.href = `/events/${event.id}`;
                        },
                        children: [
                            event?.banner && x.jsx("img", {
                                className: "w-full h-[15rem] object-cover rounded-2xl",
                                src: event.banner,
                                alt: event.title,
                                loading: "lazy"
                            }),
                            x.jsxs("div", {
                                className: "flex justify-between",
                                children: [
                                    x.jsx("h1", {
                                        className: "font-bold text-[#002F3C] text-[1rem]",
                                        children: event.title
                                    }),
                                    x.jsx("p", {
                                        className: "text-[0.8rem] text-[#333333]",
                                        children: event.date
                                    })
                                ]
                            }),
                            x.jsx("p", {
                                className: "text-[0.8rem] text-[#959595] line-clamp-3",
                                children: event.description
                            })
                        ]
                    })
                )
            ]
        });
    };

    // 16. Function to render image gallery for desktop
    const renderImageGallery = () => {
        if (!eventData?.section_image || !Array.isArray(eventData.section_image) || eventData.section_image.length === 0) {
            return null;
        }
        
        return x.jsxs("div", {
            className: "mt-[1.5rem] relative",
            children: [
                x.jsxs("div", {
                    className: "relative w-full h-[28rem] overflow-hidden rounded-3xl shadow-xl",
                    children: [
                        x.jsx("img", {
                            className: "w-full h-full object-cover transition-all duration-700",
                            src: eventData.section_image[currentImageIndex],
                            alt: `Event image ${currentImageIndex + 1}`,
                            loading: "lazy"
                        }),                    
                    ]
                }),

                eventData.section_image.length > 1 && x.jsx("div", {
                    className: "flex justify-center space-x-3 mt-4",
                    children: eventData.section_image.map((_, index) =>
                        x.jsx("button", {
                            onClick: () => goToImage(index),
                            style: {
                                backgroundColor: index === currentImageIndex ? '#005774' : '#C4C4C4',
                                transform: index === currentImageIndex ? 'scale(110%)' : 'scale(100%)'
                            },
                            className: `w-3 h-3 rounded-full transition-all duration-300 hover:scale-125`,
                            "aria-label": `Go to image ${index + 1}`,
                            key: index
                        })
                    )
                })
            ]
        });
    };

    // 17. Function to render image gallery for mobile
    const renderMobileImageGallery = () => {
        if (!eventData?.section_image || !Array.isArray(eventData.section_image) || eventData.section_image.length === 0) {
            return null;
        }
        
        return x.jsxs("div", {
            className: "mt-[1.5rem] relative",
            children: [
                x.jsxs("div", {
                    className: "relative w-full h-[20rem] overflow-hidden rounded-3xl",
                    children: [
                        x.jsx("img", {
                            className: "w-full h-full object-cover transition-all duration-700",
                            src: eventData.section_image[currentImageIndex],
                            alt: `Event image ${currentImageIndex + 1}`,
                            loading: "lazy"
                        }),                       
                    ]
                }),

                eventData.section_image.length > 1 && x.jsx("div", {
                    className: "flex justify-center items-center space-x-3 mt-4 mb-2",
                    children: eventData.section_image.map((_, index) =>
                        x.jsx("button", {
                            onClick: () => goToImage(index),
                            style: {
                                backgroundColor: index === currentImageIndex ? '#005774' : '#C4C4C4',
                                transform: index === currentImageIndex ? 'scale(1.2)' : 'scale(1)',
                                width: index === currentImageIndex ? '12px' : '10px',
                                height: index === currentImageIndex ? '12px' : '10px',
                            },
                            className: "rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#005774]",
                            "aria-label": `Go to image ${index + 1}`,
                            key: index
                        })
                    )
                })
            ]
        });
    };

    // 18. Function to render desktop content
    const renderDesktopContent = () => {
        return x.jsxs("div", {
            className: "lg:block hidden",
            children: [
                x.jsxs("div", {
                    className: "relative lg:mt-[3rem] mt-0 container4 mx-auto",
                    children: [
                        x.jsxs("div", {
                            className: "w-full lg:-h-[30rem] h-[20rem] rounded-3xl mx-auto",
                            children: [
                                x.jsx("div", {
                                    className: "absolute rounded-3xl w-full h-full bg-cover bg-center -z-10 transition-all duration-700",
                                    style: {
                                        backgroundImage: eventData?.banner ? `url(${eventData.banner})` : undefined,
                                        backgroundRepeat: "no-repeat",
                                        backgroundSize: "cover"
                                    }
                                })
                            ]
                        })
                    ]
                }),

                x.jsxs("div", {
                    className: "grid lg:grid-cols-12 grid-cols-1 gap-[2rem] mt-[3rem] container4 mx-auto",
                    children: [
                        x.jsxs("div", {
                            className: "lg:col-span-8 col-span-full",
                            children: [
                                x.jsxs("div", {
                                    className: "flex justify-between items-center mb-4",
                                    children: [
                                        x.jsx("h1", {
                                            className: "font-bold text-[1.5rem] text-[#333333]",
                                            children: eventData?.title
                                        }),
                                        x.jsx("p", {
                                            className: "text-[#333333] text-[0.8rem]",
                                            children: eventData?.date
                                        })
                                    ]
                                }),
                                x.jsx("p", {
                                    className: "text-[#333333] text-[1.1rem] leading-[2rem] mb-6",
                                    children: eventData?.description
                                }),

                                renderImageGallery(),

                                eventData?.section_title && x.jsx("h2", {
                                    className: "font-bold text-[1.5rem] text-[#333333] mt-[1.5rem] mb-4",
                                    children: eventData.section_title
                                }),
                                eventData?.section_description && x.jsx("p", {
                                    className: "text-[#333333] text-[1.1rem] mb-6",
                                    children: eventData.section_description
                                }),
                                
                                renderDesktopVideoGrid()
                            ]
                        }),

                        renderRelatedEvents()
                    ]
                })
            ]
        });
    };

    // 19. Function to render mobile content
    const renderMobileContent = () => {
        return x.jsxs("div", {
            className: "lg:hidden block",
            children: [
                x.jsxs("div", {
                    className: "relative lg:mt-[3rem] mt-0",
                    children: [
                        x.jsxs("div", {
                            className: "w-full lg:-h-[30rem] h-[20rem] mx-auto",
                            children: [
                                x.jsx("div", {
                                    className: "absolute w-full h-full bg-cover bg-center -z-10 transition-all duration-700",
                                    style: {
                                        backgroundImage: eventData?.banner ? `url(${eventData.banner})` : undefined,
                                        backgroundRepeat: "no-repeat",
                                        backgroundSize: "cover"
                                    }
                                })
                            ]
                        })
                    ]
                }),

                x.jsxs("div", {
                    className: "grid lg:grid-cols-12 grid-cols-1 gap-[2rem] mt-[3rem] container4 mx-auto",
                    children: [
                        x.jsxs("div", {
                            className: "lg:col-span-8 col-span-full",
                            children: [
                                x.jsxs("div", {
                                    className: "flex justify-between items-center mb-4",
                                    children: [
                                        x.jsx("h1", {
                                            className: "font-bold text-[1.5rem] text-[#333333]",
                                            children: eventData?.title
                                        }),
                                        x.jsx("p", {
                                            className: "text-[#333333] text-[0.8rem]",
                                            children: eventData?.date,
                                        })
                                    ]
                                }),
                                x.jsx("p", {
                                    className: "text-[#333333] text-[1.1rem] leading-[2rem] mb-6",
                                    children: eventData?.description
                                }),

                                renderMobileImageGallery(),

                                eventData?.section_title && x.jsx("h2", {
                                    className: "font-bold text-[1.5rem] text-[#333333] mt-[1.5rem] mb-4",
                                    children: eventData.section_title
                                }),
                                eventData?.section_description && x.jsx("p", {
                                    className: "text-[#333333] text-[1.1rem] mb-6",
                                    children: eventData.section_description
                                }),
                                
                                renderMobileVideoGrid()
                            ]
                        }),

                        renderRelatedEvents()
                    ]
                })
            ]
        });
    };

    // Set up message listener for YouTube API
    N.useEffect(() => {
        window.addEventListener('message', handleYouTubeMessage);
        
        return () => {
            window.removeEventListener('message', handleYouTubeMessage);
        };
    }, []);

    // Auto slide interval for images
    N.useEffect(() => {
        if (!eventData?.section_image || !Array.isArray(eventData.section_image) || eventData.section_image.length <= 1) {
            return;
        }

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === eventData.section_image.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, [eventData?.section_image]);

    // Set event ID on mount
    N.useEffect(() => {
        setEventId(id);
    }, [id]);

    // Fetch data when eventId changes
    N.useEffect(() => {
        fetchEventData();
    }, [eventId]);

    // Render based on state
    if (isLoading) {
        return renderLoading();
    }

    if (error) {
        return renderError();
    }

    if (!eventData) {
        return renderNotFound();
    }

    return x.jsxs(N.Fragment, {
        children: [renderDesktopContent(), renderMobileContent()]
    });
},
  MA = () => {
    const { id: a } = ul(),
      { data: n, isLoading: i, error: s } = CA(a);
    return i
      ? x.jsx(ia, {})
      : s
        ? x.jsx(ra, {})
        : x.jsxs("div", {
          children: [
            x.jsx(Ma, {
              title: n == null ? void 0 : n.meta_title,
              description: n == null ? void 0 : n.meta_description,
            }),
            x.jsx(Na, {}),
            x.jsx(jA, {
              image: n == null ? void 0 : n.banner,
              title: n == null ? void 0 : n.title,
              description: n == null ? void 0 : n.description,
            }),
            x.jsxs("div", {
              className: "container4 mx-auto",
              children: [
                x.jsx(Vs, {
                  title: n == null ? void 0 : n.title,
                  description: n == null ? void 0 : n.first_section_description,
                  image: n == null ? void 0 : n.first_section_image,
                }),
                x.jsx(Qs, {
                  image: n == null ? void 0 : n.second_section_image,
                  description:
                    n == null ? void 0 : n.second_section_description,
                }),
                x.jsx(Ys, {
                  description: n == null ? void 0 : n.third_section_description,
                  image: n == null ? void 0 : n.third_section_image,
                }),
              ],
            }),
          ],
        });
  },
  NA = N.lazy(() =>
    Fn(() => import("./wrapper-DD_kglGq.js"), __vite__mapDeps([0, 1, 2, 3, 4]))
  ),
  LA = N.lazy(() =>
    Fn(
      () => import("./home-D7cYx0dv.js"),
      __vite__mapDeps([5, 6, 7, 4, 3, 8, 9, 10])
    )
  ),
  UA = N.lazy(() => Fn(() => import("./Vission-DRnBiU-C.js"), [])),
  DA = N.lazy(() => Fn(() => import("./Mission-B3AdFDVe.js"), [])),
  zA = N.lazy(() =>
    Fn(() => import("./certificate-Cv4nO8g5.js"), __vite__mapDeps([11, 12]))
  ),
  HA = N.lazy(() =>
    Fn(
      () => import("./contact-CWRcD6Ad.js"),
      __vite__mapDeps([13, 2, 6, 7, 4, 3])
    )
  ),
  qA = N.lazy(() =>
    Fn(
      () => import("./wrapper-BmBLUzLw.js"),
      __vite__mapDeps([14, 1, 2, 3, 15])
    )
  ),
  BA = N.lazy(() =>
    Fn(() => import("./home-DZyrNMdb.js"), __vite__mapDeps([16, 8, 9]))
  ),
  FA = N.lazy(() =>
    Fn(
      () => import("./contact-CjLIt7oV.js"),
      __vite__mapDeps([17, 7, 18, 2, 3, 15])
    )
  ),
  VA = N.lazy(() =>
    Fn(() => import("./sales-Mlbe3-IC.js"), __vite__mapDeps([19, 18]))
  ),
  QA = N.lazy(() =>
    Fn(() => import("./certificate-B7TloRqu.js"), __vite__mapDeps([20, 12]))
  ),
  YA = new kR({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: !1,
        staleTime: 1e3 * 60 * 5,
        refetchIntervalInBackground: !0,
        retry: 2,
      },
    },
  });
function PA() {
  var m;
  const [a, n] = N.useState(Qe.language || "en"),
    i = N.useRef(null),
    [s, u] = N.useState(null),
    [c, d] = N.useState(!0),
    h = Qe.language === "en" ? "Lufga" : "Cairo, sans-serif";
  if (
    (N.useEffect(() => {
      fetch("https://www.in-group.iq/api/our-company")
        .then((g) => g.json())
        .then((g) => u(g))
        .catch((g) => console.error(g))
        .finally(() => d(!1));
    }, []),
      N.useEffect(() => {
        const g = (v) => {
          n(v);
        };
        return (
          Qe.on("languageChanged", g),
          () => {
            Qe.off("languageChanged", g);
          }
        );
      }, []),
      c)
  )
    return x.jsxs("div", {
      style: {
        fontFamily: h,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f9f9f9",
        color: "#333",
      },
      children: [
        x.jsx("style", {
          children: `
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `,
        }),
        x.jsx("div", {
          style: {
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #3498db",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            animation: "spin 1s linear infinite",
            marginBottom: "20px",
          },
        }),
      ],
    });
  const p = hx(
    PE(
      x.jsxs(x.Fragment, {
        children: [
          x.jsx(it, {
            path: "/",
            element: x.jsx(Cy, { to: `/${a}`, replace: !0 }),
          }),
          x.jsxs(it, {
            path: "/:lang",
            children: [
              x.jsxs(it, {
                element: x.jsx(NA, {}),
                children: [
                  x.jsx(it, { index: !0, element: x.jsx(LA, {}) }),
                  x.jsx(it, { path: "vission", element: x.jsx(UA, {}) }),
                  x.jsx(it, { path: "mission", element: x.jsx(DA, {}) }),
                  x.jsx(it, { path: "certificate", element: x.jsx(zA, {}) }),
                  x.jsx(it, { path: "extra-page/:id", element: x.jsx(MA, {}) }),
                  x.jsx(it, { path: "contact", element: x.jsx(HA, {}) }),
                  x.jsx(it, { path: "events", element: x.jsx(vV, {}) }),
                  x.jsx(it, { path: "event/:id", element: x.jsx(kk, {}) }),

                ],
              }),
              (m = s == null ? void 0 : s.data) == null
                ? void 0
                : m.map((g, v) =>
                  v === 0
                    ? x.jsxs(
                      it,
                      {
                        path: `${g.link}/*`,
                        element: x.jsx(qA, {}),
                        children: [
                          x.jsx(it, { index: !0, element: x.jsx(BA, {}) }),
                          x.jsx(it, {
                            path: "picture",
                            element: x.jsx(H2, {}),
                          }),
                          x.jsx(it, {
                            path: "video",
                            element: x.jsx(G2, {}),
                          }),
                          x.jsx(it, {
                            path: "suppliers",
                            element: x.jsx(I2, {}),
                          }),
                          x.jsx(it, {
                            path: "vission",
                            element: x.jsx(aA, {}),
                          }),
                          x.jsx(it, {
                            path: "mission",
                            element: x.jsx(sA, {}),
                          }),
                          x.jsx(it, {
                            path: "contact",
                            element: x.jsx(FA, {}),
                          }),
                          x.jsx(it, {
                            path: "sales",
                            element: x.jsx(VA, {}),
                          }),
                          x.jsx(it, {
                            path: "activity/:activityId",
                            element: x.jsx(fA, {}),
                          }),
                          x.jsx(it, {
                            path: "certificate",
                            element: x.jsx(QA, {}),
                          }),
                          x.jsx(it, {
                            path: "category/products/:id",
                            element: x.jsx(yA, {}),
                          }),
                          x.jsx(it, {
                            path: "product/:productId",
                            element: x.jsx(xA, {}),
                          }),
                          x.jsx(it, {
                            path: "extra-page/:id",
                            element: x.jsx(wA, {}),
                          }),
                        ],
                      },
                      g.id
                    )
                    : x.jsx(
                      it,
                      {
                        path: g.link,
                        loader: ({ params: S }) => {
                          let E = g.link;
                          return (
                            g.link.startsWith("http") ||
                            (E = `https://${g.link}`),
                            (window.location.href = E),
                            null
                          );
                        },
                      },
                      g.id
                    )
                ),
            ],
          }),
          x.jsx(it, {
            path: "*",
            element: x.jsx(Cy, { to: `/${a}`, replace: !0 }),
          }),
        ],
      })
    )
  );
  return x.jsx(JR, {
    client: YA,
    children: x.jsx("div", {
      style: { fontFamily: h },
      dir: Qe.language === "ar" ? "rtl" : "ltr",
      children: x.jsx(Ax.Provider, {
        value: { language: a, setLanguage: n, EmploymentRef: i },
        children: x.jsx(wx, { router: p }),
      }),
    }),
  });
}
fS.createRoot(document.getElementById("root")).render(x.jsx(PA, {}));
export {
  Ls as A,
  jA as B,
  p_ as C,
  h_ as D,
  ra as E,
  Vs as F,
  ol as G,
  XA as H,
  m_ as I,
  $A as J,
  th as K,
  dh as L,
  Ax as M,
  gx as N,
  KA as O,
  nh as P,
  An as R,
  Na as S,
  Ys as T,
  e0 as a,
  ja as b,
  ii as c,
  zt as d,
  hA as e,
  y_ as f,
  ia as g,
  Ma as h,
  Qe as i,
  x as j,
  Qs as k,
  KO as l,
  zs as m,
  Os as n,
  KR as o,
  Dt as p,
  ZR as q,
  N as r,
  Nd as s,
  It as t,
  ul as u,
  UR as v,
  jn as w,
  g_ as x,
  q2 as y,
  Uo as z,
};
