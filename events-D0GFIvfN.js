function C0(a, u) {
  for (var r = 0; r < u.length; r++) {
    const o = u[r];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const s in o)
        if (s !== "default" && !(s in a)) {
          const f = Object.getOwnPropertyDescriptor(o, s);
          f &&
            Object.defineProperty(
              a,
              s,
              f.get ? f : { enumerable: !0, get: () => o[s] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(a, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const u = document.createElement("link").relList;
  if (u && u.supports && u.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) o(s);
  new MutationObserver((s) => {
    for (const f of s)
      if (f.type === "childList")
        for (const d of f.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && o(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const f = {};
    return (
      s.integrity && (f.integrity = s.integrity),
      s.referrerPolicy && (f.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : s.crossOrigin === "anonymous"
        ? (f.credentials = "omit")
        : (f.credentials = "same-origin"),
      f
    );
  }
  function o(s) {
    if (s.ep) return;
    s.ep = !0;
    const f = r(s);
    fetch(s.href, f);
  }
})();
function Wr(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default")
    ? a.default
    : a;
}
var bs = { exports: {} },
  $u = {};
var ly;
function _0() {
  if (ly) return $u;
  ly = 1;
  var a = Symbol.for("react.transitional.element"),
    u = Symbol.for("react.fragment");
  function r(o, s, f) {
    var d = null;
    if (
      (f !== void 0 && (d = "" + f),
      s.key !== void 0 && (d = "" + s.key),
      "key" in s)
    ) {
      f = {};
      for (var y in s) y !== "key" && (f[y] = s[y]);
    } else f = s;
    return (
      (s = f.ref),
      { $$typeof: a, type: o, key: d, ref: s !== void 0 ? s : null, props: f }
    );
  }
  return ($u.Fragment = u), ($u.jsx = r), ($u.jsxs = r), $u;
}
var ay;
function M0() {
  return ay || ((ay = 1), (bs.exports = _0())), bs.exports;
}
var oe = M0(),
  Ss = { exports: {} },
  Se = {};
var ny;
function U0() {
  if (ny) return Se;
  ny = 1;
  var a = Symbol.for("react.transitional.element"),
    u = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    d = Symbol.for("react.context"),
    y = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    A = Symbol.iterator;
  function D(T) {
    return T === null || typeof T != "object"
      ? null
      : ((T = (A && T[A]) || T["@@iterator"]),
        typeof T == "function" ? T : null);
  }
  var O = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Y = Object.assign,
    H = {};
  function Q(T, q, F) {
    (this.props = T),
      (this.context = q),
      (this.refs = H),
      (this.updater = F || O);
  }
  (Q.prototype.isReactComponent = {}),
    (Q.prototype.setState = function (T, q) {
      if (typeof T != "object" && typeof T != "function" && T != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, T, q, "setState");
    }),
    (Q.prototype.forceUpdate = function (T) {
      this.updater.enqueueForceUpdate(this, T, "forceUpdate");
    });
  function K() {}
  K.prototype = Q.prototype;
  function W(T, q, F) {
    (this.props = T),
      (this.context = q),
      (this.refs = H),
      (this.updater = F || O);
  }
  var me = (W.prototype = new K());
  (me.constructor = W), Y(me, Q.prototype), (me.isPureReactComponent = !0);
  var fe = Array.isArray;
  function ve() {}
  var z = { H: null, A: null, T: null, S: null },
    ae = Object.prototype.hasOwnProperty;
  function pe(T, q, F) {
    var P = F.ref;
    return {
      $$typeof: a,
      type: T,
      key: q,
      ref: P !== void 0 ? P : null,
      props: F,
    };
  }
  function qe(T, q) {
    return pe(T.type, q, T.props);
  }
  function xe(T) {
    return typeof T == "object" && T !== null && T.$$typeof === a;
  }
  function ze(T) {
    var q = { "=": "=0", ":": "=2" };
    return (
      "$" +
      T.replace(/[=:]/g, function (F) {
        return q[F];
      })
    );
  }
  var ke = /\/+/g;
  function we(T, q) {
    return typeof T == "object" && T !== null && T.key != null
      ? ze("" + T.key)
      : q.toString(36);
  }
  function Ee(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (
          (typeof T.status == "string"
            ? T.then(ve, ve)
            : ((T.status = "pending"),
              T.then(
                function (q) {
                  T.status === "pending" &&
                    ((T.status = "fulfilled"), (T.value = q));
                },
                function (q) {
                  T.status === "pending" &&
                    ((T.status = "rejected"), (T.reason = q));
                }
              )),
          T.status)
        ) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function M(T, q, F, P, ie) {
    var ge = typeof T;
    (ge === "undefined" || ge === "boolean") && (T = null);
    var Ue = !1;
    if (T === null) Ue = !0;
    else
      switch (ge) {
        case "bigint":
        case "string":
        case "number":
          Ue = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case a:
            case u:
              Ue = !0;
              break;
            case g:
              return (Ue = T._init), M(Ue(T._payload), q, F, P, ie);
          }
      }
    if (Ue)
      return (
        (ie = ie(T)),
        (Ue = P === "" ? "." + we(T, 0) : P),
        fe(ie)
          ? ((F = ""),
            Ue != null && (F = Ue.replace(ke, "$&/") + "/"),
            M(ie, q, F, "", function (_a) {
              return _a;
            }))
          : ie != null &&
            (xe(ie) &&
              (ie = qe(
                ie,
                F +
                  (ie.key == null || (T && T.key === ie.key)
                    ? ""
                    : ("" + ie.key).replace(ke, "$&/") + "/") +
                  Ue
              )),
            q.push(ie)),
        1
      );
    Ue = 0;
    var ct = P === "" ? "." : P + ":";
    if (fe(T))
      for (var lt = 0; lt < T.length; lt++)
        (P = T[lt]), (ge = ct + we(P, lt)), (Ue += M(P, q, F, ge, ie));
    else if (((lt = D(T)), typeof lt == "function"))
      for (T = lt.call(T), lt = 0; !(P = T.next()).done; )
        (P = P.value), (ge = ct + we(P, lt++)), (Ue += M(P, q, F, ge, ie));
    else if (ge === "object") {
      if (typeof T.then == "function") return M(Ee(T), q, F, P, ie);
      throw (
        ((q = String(T)),
        Error(
          "Objects are not valid as a React child (found: " +
            (q === "[object Object]"
              ? "object with keys {" + Object.keys(T).join(", ") + "}"
              : q) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return Ue;
  }
  function J(T, q, F) {
    if (T == null) return T;
    var P = [],
      ie = 0;
    return (
      M(T, P, "", "", function (ge) {
        return q.call(F, ge, ie++);
      }),
      P
    );
  }
  function $(T) {
    if (T._status === -1) {
      var q = T._result;
      (q = q()),
        q.then(
          function (F) {
            (T._status === 0 || T._status === -1) &&
              ((T._status = 1), (T._result = F));
          },
          function (F) {
            (T._status === 0 || T._status === -1) &&
              ((T._status = 2), (T._result = F));
          }
        ),
        T._status === -1 && ((T._status = 0), (T._result = q));
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ye =
      typeof reportError == "function"
        ? reportError
        : function (T) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var q = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof T == "object" &&
                  T !== null &&
                  typeof T.message == "string"
                    ? String(T.message)
                    : String(T),
                error: T,
              });
              if (!window.dispatchEvent(q)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", T);
              return;
            }
            console.error(T);
          },
    be = {
      map: J,
      forEach: function (T, q, F) {
        J(
          T,
          function () {
            q.apply(this, arguments);
          },
          F
        );
      },
      count: function (T) {
        var q = 0;
        return (
          J(T, function () {
            q++;
          }),
          q
        );
      },
      toArray: function (T) {
        return (
          J(T, function (q) {
            return q;
          }) || []
        );
      },
      only: function (T) {
        if (!xe(T))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return T;
      },
    };
  return (
    (Se.Activity = b),
    (Se.Children = be),
    (Se.Component = Q),
    (Se.Fragment = r),
    (Se.Profiler = s),
    (Se.PureComponent = W),
    (Se.StrictMode = o),
    (Se.Suspense = p),
    (Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = z),
    (Se.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (T) {
        return z.H.useMemoCache(T);
      },
    }),
    (Se.cache = function (T) {
      return function () {
        return T.apply(null, arguments);
      };
    }),
    (Se.cacheSignal = function () {
      return null;
    }),
    (Se.cloneElement = function (T, q, F) {
      if (T == null)
        throw Error(
          "The argument must be a React element, but you passed " + T + "."
        );
      var P = Y({}, T.props),
        ie = T.key;
      if (q != null)
        for (ge in (q.key !== void 0 && (ie = "" + q.key), q))
          !ae.call(q, ge) ||
            ge === "key" ||
            ge === "__self" ||
            ge === "__source" ||
            (ge === "ref" && q.ref === void 0) ||
            (P[ge] = q[ge]);
      var ge = arguments.length - 2;
      if (ge === 1) P.children = F;
      else if (1 < ge) {
        for (var Ue = Array(ge), ct = 0; ct < ge; ct++)
          Ue[ct] = arguments[ct + 2];
        P.children = Ue;
      }
      return pe(T.type, ie, P);
    }),
    (Se.createContext = function (T) {
      return (
        (T = {
          $$typeof: d,
          _currentValue: T,
          _currentValue2: T,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (T.Provider = T),
        (T.Consumer = { $$typeof: f, _context: T }),
        T
      );
    }),
    (Se.createElement = function (T, q, F) {
      var P,
        ie = {},
        ge = null;
      if (q != null)
        for (P in (q.key !== void 0 && (ge = "" + q.key), q))
          ae.call(q, P) &&
            P !== "key" &&
            P !== "__self" &&
            P !== "__source" &&
            (ie[P] = q[P]);
      var Ue = arguments.length - 2;
      if (Ue === 1) ie.children = F;
      else if (1 < Ue) {
        for (var ct = Array(Ue), lt = 0; lt < Ue; lt++)
          ct[lt] = arguments[lt + 2];
        ie.children = ct;
      }
      if (T && T.defaultProps)
        for (P in ((Ue = T.defaultProps), Ue))
          ie[P] === void 0 && (ie[P] = Ue[P]);
      return pe(T, ge, ie);
    }),
    (Se.createRef = function () {
      return { current: null };
    }),
    (Se.forwardRef = function (T) {
      return { $$typeof: y, render: T };
    }),
    (Se.isValidElement = xe),
    (Se.lazy = function (T) {
      return { $$typeof: g, _payload: { _status: -1, _result: T }, _init: $ };
    }),
    (Se.memo = function (T, q) {
      return { $$typeof: m, type: T, compare: q === void 0 ? null : q };
    }),
    (Se.startTransition = function (T) {
      var q = z.T,
        F = {};
      z.T = F;
      try {
        var P = T(),
          ie = z.S;
        ie !== null && ie(F, P),
          typeof P == "object" &&
            P !== null &&
            typeof P.then == "function" &&
            P.then(ve, ye);
      } catch (ge) {
        ye(ge);
      } finally {
        q !== null && F.types !== null && (q.types = F.types), (z.T = q);
      }
    }),
    (Se.unstable_useCacheRefresh = function () {
      return z.H.useCacheRefresh();
    }),
    (Se.use = function (T) {
      return z.H.use(T);
    }),
    (Se.useActionState = function (T, q, F) {
      return z.H.useActionState(T, q, F);
    }),
    (Se.useCallback = function (T, q) {
      return z.H.useCallback(T, q);
    }),
    (Se.useContext = function (T) {
      return z.H.useContext(T);
    }),
    (Se.useDebugValue = function () {}),
    (Se.useDeferredValue = function (T, q) {
      return z.H.useDeferredValue(T, q);
    }),
    (Se.useEffect = function (T, q) {
      return z.H.useEffect(T, q);
    }),
    (Se.useEffectEvent = function (T) {
      return z.H.useEffectEvent(T);
    }),
    (Se.useId = function () {
      return z.H.useId();
    }),
    (Se.useImperativeHandle = function (T, q, F) {
      return z.H.useImperativeHandle(T, q, F);
    }),
    (Se.useInsertionEffect = function (T, q) {
      return z.H.useInsertionEffect(T, q);
    }),
    (Se.useLayoutEffect = function (T, q) {
      return z.H.useLayoutEffect(T, q);
    }),
    (Se.useMemo = function (T, q) {
      return z.H.useMemo(T, q);
    }),
    (Se.useOptimistic = function (T, q) {
      return z.H.useOptimistic(T, q);
    }),
    (Se.useReducer = function (T, q, F) {
      return z.H.useReducer(T, q, F);
    }),
    (Se.useRef = function (T) {
      return z.H.useRef(T);
    }),
    (Se.useState = function (T) {
      return z.H.useState(T);
    }),
    (Se.useSyncExternalStore = function (T, q, F) {
      return z.H.useSyncExternalStore(T, q, F);
    }),
    (Se.useTransition = function () {
      return z.H.useTransition();
    }),
    (Se.version = "19.2.3"),
    Se
  );
}
var uy;
function Is() {
  return uy || ((uy = 1), (Ss.exports = U0())), Ss.exports;
}
var U = Is();
const Mt = Wr(U),
  N0 = C0({ __proto__: null, default: Mt }, [U]);
var Es = { exports: {} },
  ku = {},
  Ts = { exports: {} },
  Rs = {};
var iy;
function j0() {
  return (
    iy ||
      ((iy = 1),
      (function (a) {
        function u(M, J) {
          var $ = M.length;
          M.push(J);
          e: for (; 0 < $; ) {
            var ye = ($ - 1) >>> 1,
              be = M[ye];
            if (0 < s(be, J)) (M[ye] = J), (M[$] = be), ($ = ye);
            else break e;
          }
        }
        function r(M) {
          return M.length === 0 ? null : M[0];
        }
        function o(M) {
          if (M.length === 0) return null;
          var J = M[0],
            $ = M.pop();
          if ($ !== J) {
            M[0] = $;
            e: for (var ye = 0, be = M.length, T = be >>> 1; ye < T; ) {
              var q = 2 * (ye + 1) - 1,
                F = M[q],
                P = q + 1,
                ie = M[P];
              if (0 > s(F, $))
                P < be && 0 > s(ie, F)
                  ? ((M[ye] = ie), (M[P] = $), (ye = P))
                  : ((M[ye] = F), (M[q] = $), (ye = q));
              else if (P < be && 0 > s(ie, $))
                (M[ye] = ie), (M[P] = $), (ye = P);
              else break e;
            }
          }
          return J;
        }
        function s(M, J) {
          var $ = M.sortIndex - J.sortIndex;
          return $ !== 0 ? $ : M.id - J.id;
        }
        if (
          ((a.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var f = performance;
          a.unstable_now = function () {
            return f.now();
          };
        } else {
          var d = Date,
            y = d.now();
          a.unstable_now = function () {
            return d.now() - y;
          };
        }
        var p = [],
          m = [],
          g = 1,
          b = null,
          A = 3,
          D = !1,
          O = !1,
          Y = !1,
          H = !1,
          Q = typeof setTimeout == "function" ? setTimeout : null,
          K = typeof clearTimeout == "function" ? clearTimeout : null,
          W = typeof setImmediate < "u" ? setImmediate : null;
        function me(M) {
          for (var J = r(m); J !== null; ) {
            if (J.callback === null) o(m);
            else if (J.startTime <= M)
              o(m), (J.sortIndex = J.expirationTime), u(p, J);
            else break;
            J = r(m);
          }
        }
        function fe(M) {
          if (((Y = !1), me(M), !O))
            if (r(p) !== null) (O = !0), ve || ((ve = !0), ze());
            else {
              var J = r(m);
              J !== null && Ee(fe, J.startTime - M);
            }
        }
        var ve = !1,
          z = -1,
          ae = 5,
          pe = -1;
        function qe() {
          return H ? !0 : !(a.unstable_now() - pe < ae);
        }
        function xe() {
          if (((H = !1), ve)) {
            var M = a.unstable_now();
            pe = M;
            var J = !0;
            try {
              e: {
                (O = !1), Y && ((Y = !1), K(z), (z = -1)), (D = !0);
                var $ = A;
                try {
                  t: {
                    for (
                      me(M), b = r(p);
                      b !== null && !(b.expirationTime > M && qe());

                    ) {
                      var ye = b.callback;
                      if (typeof ye == "function") {
                        (b.callback = null), (A = b.priorityLevel);
                        var be = ye(b.expirationTime <= M);
                        if (((M = a.unstable_now()), typeof be == "function")) {
                          (b.callback = be), me(M), (J = !0);
                          break t;
                        }
                        b === r(p) && o(p), me(M);
                      } else o(p);
                      b = r(p);
                    }
                    if (b !== null) J = !0;
                    else {
                      var T = r(m);
                      T !== null && Ee(fe, T.startTime - M), (J = !1);
                    }
                  }
                  break e;
                } finally {
                  (b = null), (A = $), (D = !1);
                }
                J = void 0;
              }
            } finally {
              J ? ze() : (ve = !1);
            }
          }
        }
        var ze;
        if (typeof W == "function")
          ze = function () {
            W(xe);
          };
        else if (typeof MessageChannel < "u") {
          var ke = new MessageChannel(),
            we = ke.port2;
          (ke.port1.onmessage = xe),
            (ze = function () {
              we.postMessage(null);
            });
        } else
          ze = function () {
            Q(xe, 0);
          };
        function Ee(M, J) {
          z = Q(function () {
            M(a.unstable_now());
          }, J);
        }
        (a.unstable_IdlePriority = 5),
          (a.unstable_ImmediatePriority = 1),
          (a.unstable_LowPriority = 4),
          (a.unstable_NormalPriority = 3),
          (a.unstable_Profiling = null),
          (a.unstable_UserBlockingPriority = 2),
          (a.unstable_cancelCallback = function (M) {
            M.callback = null;
          }),
          (a.unstable_forceFrameRate = function (M) {
            0 > M || 125 < M
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (ae = 0 < M ? Math.floor(1e3 / M) : 5);
          }),
          (a.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (a.unstable_next = function (M) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var J = 3;
                break;
              default:
                J = A;
            }
            var $ = A;
            A = J;
            try {
              return M();
            } finally {
              A = $;
            }
          }),
          (a.unstable_requestPaint = function () {
            H = !0;
          }),
          (a.unstable_runWithPriority = function (M, J) {
            switch (M) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                M = 3;
            }
            var $ = A;
            A = M;
            try {
              return J();
            } finally {
              A = $;
            }
          }),
          (a.unstable_scheduleCallback = function (M, J, $) {
            var ye = a.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? ye + $ : ye))
                : ($ = ye),
              M)
            ) {
              case 1:
                var be = -1;
                break;
              case 2:
                be = 250;
                break;
              case 5:
                be = 1073741823;
                break;
              case 4:
                be = 1e4;
                break;
              default:
                be = 5e3;
            }
            return (
              (be = $ + be),
              (M = {
                id: g++,
                callback: J,
                priorityLevel: M,
                startTime: $,
                expirationTime: be,
                sortIndex: -1,
              }),
              $ > ye
                ? ((M.sortIndex = $),
                  u(m, M),
                  r(p) === null &&
                    M === r(m) &&
                    (Y ? (K(z), (z = -1)) : (Y = !0), Ee(fe, $ - ye)))
                : ((M.sortIndex = be),
                  u(p, M),
                  O || D || ((O = !0), ve || ((ve = !0), ze()))),
              M
            );
          }),
          (a.unstable_shouldYield = qe),
          (a.unstable_wrapCallback = function (M) {
            var J = A;
            return function () {
              var $ = A;
              A = J;
              try {
                return M.apply(this, arguments);
              } finally {
                A = $;
              }
            };
          });
      })(Rs)),
    Rs
  );
}
var ry;
function L0() {
  return ry || ((ry = 1), (Ts.exports = j0())), Ts.exports;
}
var Os = { exports: {} },
  Dt = {};
var oy;
function H0() {
  if (oy) return Dt;
  oy = 1;
  var a = Is();
  function u(p) {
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
  function r() {}
  var o = {
      d: {
        f: r,
        r: function () {
          throw Error(u(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    s = Symbol.for("react.portal");
  function f(p, m, g) {
    var b =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: b == null ? null : "" + b,
      children: p,
      containerInfo: m,
      implementation: g,
    };
  }
  var d = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, m) {
    if (p === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (Dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (Dt.createPortal = function (p, m) {
      var g =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(u(299));
      return f(p, m, null, g);
    }),
    (Dt.flushSync = function (p) {
      var m = d.T,
        g = o.p;
      try {
        if (((d.T = null), (o.p = 2), p)) return p();
      } finally {
        (d.T = m), (o.p = g), o.d.f();
      }
    }),
    (Dt.preconnect = function (p, m) {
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
        o.d.C(p, m));
    }),
    (Dt.prefetchDNS = function (p) {
      typeof p == "string" && o.d.D(p);
    }),
    (Dt.preinit = function (p, m) {
      if (typeof p == "string" && m && typeof m.as == "string") {
        var g = m.as,
          b = y(g, m.crossOrigin),
          A = typeof m.integrity == "string" ? m.integrity : void 0,
          D = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        g === "style"
          ? o.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: b,
              integrity: A,
              fetchPriority: D,
            })
          : g === "script" &&
            o.d.X(p, {
              crossOrigin: b,
              integrity: A,
              fetchPriority: D,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (Dt.preinitModule = function (p, m) {
      if (typeof p == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var g = y(m.as, m.crossOrigin);
            o.d.M(p, {
              crossOrigin: g,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && o.d.M(p);
    }),
    (Dt.preload = function (p, m) {
      if (
        typeof p == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var g = m.as,
          b = y(g, m.crossOrigin);
        o.d.L(p, g, {
          crossOrigin: b,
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
    (Dt.preloadModule = function (p, m) {
      if (typeof p == "string")
        if (m) {
          var g = y(m.as, m.crossOrigin);
          o.d.m(p, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: g,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else o.d.m(p);
    }),
    (Dt.requestFormReset = function (p) {
      o.d.r(p);
    }),
    (Dt.unstable_batchedUpdates = function (p, m) {
      return p(m);
    }),
    (Dt.useFormState = function (p, m, g) {
      return d.H.useFormState(p, m, g);
    }),
    (Dt.useFormStatus = function () {
      return d.H.useHostTransitionStatus();
    }),
    (Dt.version = "19.2.3"),
    Dt
  );
}
var cy;
function dp() {
  if (cy) return Os.exports;
  cy = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (u) {
        console.error(u);
      }
  }
  return a(), (Os.exports = H0()), Os.exports;
}
var sy;
function B0() {
  if (sy) return ku;
  sy = 1;
  var a = L0(),
    u = Is(),
    r = dp();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function f(e) {
    var t = e,
      l = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (l = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? l : null;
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
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (f(e) !== e) throw Error(o(188));
  }
  function m(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = f(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, n = t; ; ) {
      var i = l.return;
      if (i === null) break;
      var c = i.alternate;
      if (c === null) {
        if (((n = i.return), n !== null)) {
          l = n;
          continue;
        }
        break;
      }
      if (i.child === c.child) {
        for (c = i.child; c; ) {
          if (c === l) return p(i), e;
          if (c === n) return p(i), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== n.return) (l = i), (n = c);
      else {
        for (var h = !1, v = i.child; v; ) {
          if (v === l) {
            (h = !0), (l = i), (n = c);
            break;
          }
          if (v === n) {
            (h = !0), (n = i), (l = c);
            break;
          }
          v = v.sibling;
        }
        if (!h) {
          for (v = c.child; v; ) {
            if (v === l) {
              (h = !0), (l = c), (n = i);
              break;
            }
            if (v === n) {
              (h = !0), (n = c), (l = i);
              break;
            }
            v = v.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (l.alternate !== n) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function g(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = g(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var b = Object.assign,
    A = Symbol.for("react.element"),
    D = Symbol.for("react.transitional.element"),
    O = Symbol.for("react.portal"),
    Y = Symbol.for("react.fragment"),
    H = Symbol.for("react.strict_mode"),
    Q = Symbol.for("react.profiler"),
    K = Symbol.for("react.consumer"),
    W = Symbol.for("react.context"),
    me = Symbol.for("react.forward_ref"),
    fe = Symbol.for("react.suspense"),
    ve = Symbol.for("react.suspense_list"),
    z = Symbol.for("react.memo"),
    ae = Symbol.for("react.lazy"),
    pe = Symbol.for("react.activity"),
    qe = Symbol.for("react.memo_cache_sentinel"),
    xe = Symbol.iterator;
  function ze(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (xe && e[xe]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ke = Symbol.for("react.client.reference");
  function we(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ke ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Y:
        return "Fragment";
      case Q:
        return "Profiler";
      case H:
        return "StrictMode";
      case fe:
        return "Suspense";
      case ve:
        return "SuspenseList";
      case pe:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case O:
          return "Portal";
        case W:
          return e.displayName || "Context";
        case K:
          return (e._context.displayName || "Context") + ".Consumer";
        case me:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case z:
          return (
            (t = e.displayName || null), t !== null ? t : we(e.type) || "Memo"
          );
        case ae:
          (t = e._payload), (e = e._init);
          try {
            return we(e(t));
          } catch {}
      }
    return null;
  }
  var Ee = Array.isArray,
    M = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    J = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    $ = { pending: !1, data: null, method: null, action: null },
    ye = [],
    be = -1;
  function T(e) {
    return { current: e };
  }
  function q(e) {
    0 > be || ((e.current = ye[be]), (ye[be] = null), be--);
  }
  function F(e, t) {
    be++, (ye[be] = e.current), (e.current = t);
  }
  var P = T(null),
    ie = T(null),
    ge = T(null),
    Ue = T(null);
  function ct(e, t) {
    switch ((F(ge, t), F(ie, e), F(P, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Am(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          (t = Am(t)), (e = xm(t, e));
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
    q(P), F(P, e);
  }
  function lt() {
    q(P), q(ie), q(ge);
  }
  function _a(e) {
    e.memoizedState !== null && F(Ue, e);
    var t = P.current,
      l = xm(t, e.type);
    t !== l && (F(ie, e), F(P, l));
  }
  function sn(e) {
    ie.current === e && (q(P), q(ie)),
      Ue.current === e && (q(Ue), (Zu._currentValue = $));
  }
  var yt, Ul;
  function Ol(e) {
    if (yt === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        (yt = (t && t[1]) || ""),
          (Ul =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      yt +
      e +
      Ul
    );
  }
  var tu = !1;
  function hl(e, t) {
    if (!e || tu) return "";
    tu = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var V = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(V.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(V, []);
                } catch (B) {
                  var N = B;
                }
                Reflect.construct(e, [], V);
              } else {
                try {
                  V.call();
                } catch (B) {
                  N = B;
                }
                e.call(V.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (B) {
                N = B;
              }
              (V = e()) &&
                typeof V.catch == "function" &&
                V.catch(function () {});
            }
          } catch (B) {
            if (B && N && typeof B.stack == "string") return [B.stack, N.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      i &&
        i.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var c = n.DetermineComponentFrameRoot(),
        h = c[0],
        v = c[1];
      if (h && v) {
        var E = h.split(`
`),
          _ = v.split(`
`);
        for (
          i = n = 0;
          n < E.length && !E[n].includes("DetermineComponentFrameRoot");

        )
          n++;
        for (; i < _.length && !_[i].includes("DetermineComponentFrameRoot"); )
          i++;
        if (n === E.length || i === _.length)
          for (
            n = E.length - 1, i = _.length - 1;
            1 <= n && 0 <= i && E[n] !== _[i];

          )
            i--;
        for (; 1 <= n && 0 <= i; n--, i--)
          if (E[n] !== _[i]) {
            if (n !== 1 || i !== 1)
              do
                if ((n--, i--, 0 > i || E[n] !== _[i])) {
                  var G =
                    `
` + E[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      G.includes("<anonymous>") &&
                      (G = G.replace("<anonymous>", e.displayName)),
                    G
                  );
                }
              while (1 <= n && 0 <= i);
            break;
          }
      }
    } finally {
      (tu = !1), (Error.prepareStackTrace = l);
    }
    return (l = e ? e.displayName || e.name : "") ? Ol(l) : "";
  }
  function io(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ol(e.type);
      case 16:
        return Ol("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Ol("Suspense Fallback")
          : Ol("Suspense");
      case 19:
        return Ol("SuspenseList");
      case 0:
      case 15:
        return hl(e.type, !1);
      case 11:
        return hl(e.type.render, !1);
      case 1:
        return hl(e.type, !0);
      case 31:
        return Ol("Activity");
      default:
        return "";
    }
  }
  function gi(e) {
    try {
      var t = "",
        l = null;
      do (t += io(e, l)), (l = e), (e = e.return);
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var fn = Object.prototype.hasOwnProperty,
    lu = a.unstable_scheduleCallback,
    au = a.unstable_cancelCallback,
    ro = a.unstable_shouldYield,
    oo = a.unstable_requestPaint,
    st = a.unstable_now,
    Ma = a.unstable_getCurrentPriorityLevel,
    nu = a.unstable_ImmediatePriority,
    dn = a.unstable_UserBlockingPriority,
    Nt = a.unstable_NormalPriority,
    ml = a.unstable_LowPriority,
    uu = a.unstable_IdlePriority,
    co = a.log,
    iu = a.unstable_setDisableYieldValue,
    Ua = null,
    at = null;
  function yl(e) {
    if (
      (typeof co == "function" && iu(e),
      at && typeof at.setStrictMode == "function")
    )
      try {
        at.setStrictMode(Ua, e);
      } catch {}
  }
  var wt = Math.clz32 ? Math.clz32 : Si,
    bi = Math.log,
    so = Math.LN2;
  function Si(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((bi(e) / so) | 0)) | 0;
  }
  var Nl = 256,
    Na = 262144,
    ta = 4194304;
  function jl(e) {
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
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
  function ja(e, t, l) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0,
      c = e.suspendedLanes,
      h = e.pingedLanes;
    e = e.warmLanes;
    var v = n & 134217727;
    return (
      v !== 0
        ? ((n = v & ~c),
          n !== 0
            ? (i = jl(n))
            : ((h &= v),
              h !== 0
                ? (i = jl(h))
                : l || ((l = v & ~e), l !== 0 && (i = jl(l)))))
        : ((v = n & ~c),
          v !== 0
            ? (i = jl(v))
            : h !== 0
            ? (i = jl(h))
            : l || ((l = n & ~e), l !== 0 && (i = jl(l)))),
      i === 0
        ? 0
        : t !== 0 &&
          t !== i &&
          (t & c) === 0 &&
          ((c = i & -i),
          (l = t & -t),
          c >= l || (c === 32 && (l & 4194048) !== 0))
        ? t
        : i
    );
  }
  function La(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ei(e, t) {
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
  function Ha() {
    var e = ta;
    return (ta <<= 1), (ta & 62914560) === 0 && (ta = 4194304), e;
  }
  function la(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function aa(e, t) {
    (e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
  }
  function fo(e, t, l, n, i, c) {
    var h = e.pendingLanes;
    (e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0);
    var v = e.entanglements,
      E = e.expirationTimes,
      _ = e.hiddenUpdates;
    for (l = h & ~l; 0 < l; ) {
      var G = 31 - wt(l),
        V = 1 << G;
      (v[G] = 0), (E[G] = -1);
      var N = _[G];
      if (N !== null)
        for (_[G] = null, G = 0; G < N.length; G++) {
          var B = N[G];
          B !== null && (B.lane &= -536870913);
        }
      l &= ~V;
    }
    n !== 0 && Ti(e, n, 0),
      c !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(h & ~t));
  }
  function Ti(e, t, l) {
    (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
    var n = 31 - wt(t);
    (e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (l & 261930));
  }
  function S(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l; ) {
      var n = 31 - wt(l),
        i = 1 << n;
      (i & t) | (e[n] & t) && (e[n] |= t), (l &= ~i);
    }
  }
  function w(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : j(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function j(e) {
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
  function Z(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function k() {
    var e = J.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : $m(e.type));
  }
  function re(e, t) {
    var l = J.p;
    try {
      return (J.p = e), t();
    } finally {
      J.p = l;
    }
  }
  var ee = Math.random().toString(36).slice(2),
    I = "__reactFiber$" + ee,
    te = "__reactProps$" + ee,
    ue = "__reactContainer$" + ee,
    de = "__reactEvents$" + ee,
    ce = "__reactListeners$" + ee,
    Ye = "__reactHandles$" + ee,
    Ne = "__reactResources$" + ee,
    nt = "__reactMarker$" + ee;
  function ut(e) {
    delete e[I], delete e[te], delete e[de], delete e[ce], delete e[Ye];
  }
  function it(e) {
    var t = e[I];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if ((t = l[ue] || l[I])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = Um(e); e !== null; ) {
            if ((l = e[I])) return l;
            e = Um(e);
          }
        return t;
      }
      (e = l), (l = e.parentNode);
    }
    return null;
  }
  function je(e) {
    if ((e = e[I] || e[ue])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Et(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function jt(e) {
    var t = e[Ne];
    return (
      t ||
        (t = e[Ne] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Ie(e) {
    e[nt] = !0;
  }
  var pl = new Set(),
    Qt = {};
  function vl(e, t) {
    It(e, t), It(e + "Capture", t);
  }
  function It(e, t) {
    for (Qt[e] = t, e = 0; e < t.length; e++) pl.add(t[e]);
  }
  var Ll = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Ba = {},
    qa = {};
  function Le(e) {
    return fn.call(qa, e)
      ? !0
      : fn.call(Ba, e)
      ? !1
      : Ll.test(e)
      ? (qa[e] = !0)
      : ((Ba[e] = !0), !1);
  }
  function ft(e, t, l) {
    if (Le(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function gl(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function Rt(e, t, l, n) {
    if (n === null) e.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + n);
    }
  }
  function He(e) {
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
  function Ya(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Ri(e, t, l) {
    var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var i = n.get,
        c = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return i.call(this);
          },
          set: function (h) {
            (l = "" + h), c.call(this, h);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (h) {
            l = "" + h;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function ru(e) {
    if (!e._valueTracker) {
      var t = Ya(e) ? "checked" : "value";
      e._valueTracker = Ri(e, t, "" + e[t]);
    }
  }
  function gf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      n = "";
    return (
      e && (n = Ya(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  function Oi(e) {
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
  var Ov = /[\n"\\]/g;
  function el(e) {
    return e.replace(Ov, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function ho(e, t, l, n, i, c, h, v) {
    (e.name = ""),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (e.type = h)
        : e.removeAttribute("type"),
      t != null
        ? h === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + He(t))
          : e.value !== "" + He(t) && (e.value = "" + He(t))
        : (h !== "submit" && h !== "reset") || e.removeAttribute("value"),
      t != null
        ? mo(e, h, He(t))
        : l != null
        ? mo(e, h, He(l))
        : n != null && e.removeAttribute("value"),
      i == null && c != null && (e.defaultChecked = !!c),
      i != null &&
        (e.checked = i && typeof i != "function" && typeof i != "symbol"),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (e.name = "" + He(v))
        : e.removeAttribute("name");
  }
  function bf(e, t, l, n, i, c, h, v) {
    if (
      (c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (e.type = c),
      t != null || l != null)
    ) {
      if (!((c !== "submit" && c !== "reset") || t != null)) {
        ru(e);
        return;
      }
      (l = l != null ? "" + He(l) : ""),
        (t = t != null ? "" + He(t) : l),
        v || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (n = n ?? i),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = v ? e.checked : !!n),
      (e.defaultChecked = !!n),
      h != null &&
        typeof h != "function" &&
        typeof h != "symbol" &&
        typeof h != "boolean" &&
        (e.name = h),
      ru(e);
  }
  function mo(e, t, l) {
    (t === "number" && Oi(e.ownerDocument) === e) ||
      e.defaultValue === "" + l ||
      (e.defaultValue = "" + l);
  }
  function hn(e, t, l, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var i = 0; i < l.length; i++) t["$" + l[i]] = !0;
      for (l = 0; l < e.length; l++)
        (i = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== i && (e[l].selected = i),
          i && n && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + He(l), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === l) {
          (e[i].selected = !0), n && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Sf(e, t, l) {
    if (
      t != null &&
      ((t = "" + He(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + He(l) : "";
  }
  function Ef(e, t, l, n) {
    if (t == null) {
      if (n != null) {
        if (l != null) throw Error(o(92));
        if (Ee(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), (t = l);
    }
    (l = He(t)),
      (e.defaultValue = l),
      (n = e.textContent),
      n === l && n !== "" && n !== null && (e.value = n),
      ru(e);
  }
  function mn(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Av = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Tf(e, t, l) {
    var n = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
        ? (e.cssFloat = "")
        : (e[t] = "")
      : n
      ? e.setProperty(t, l)
      : typeof l != "number" || l === 0 || Av.has(t)
      ? t === "float"
        ? (e.cssFloat = l)
        : (e[t] = ("" + l).trim())
      : (e[t] = l + "px");
  }
  function Rf(e, t, l) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
            ? (e.cssFloat = "")
            : (e[n] = ""));
      for (var i in t)
        (n = t[i]), t.hasOwnProperty(i) && l[i] !== n && Tf(e, i, n);
    } else for (var c in t) t.hasOwnProperty(c) && Tf(e, c, t[c]);
  }
  function yo(e) {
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
  var xv = new Map([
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
    zv =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ai(e) {
    return zv.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Hl() {}
  var po = null;
  function vo(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var yn = null,
    pn = null;
  function Of(e) {
    var t = je(e);
    if (t && (e = t.stateNode)) {
      var l = e[te] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (ho(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + el("" + t) + '"][type="radio"]'
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var n = l[t];
              if (n !== e && n.form === e.form) {
                var i = n[te] || null;
                if (!i) throw Error(o(90));
                ho(
                  n,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              (n = l[t]), n.form === e.form && gf(n);
          }
          break e;
        case "textarea":
          Sf(e, l.value, l.defaultValue);
          break e;
        case "select":
          (t = l.value), t != null && hn(e, !!l.multiple, t, !1);
      }
    }
  }
  var go = !1;
  function Af(e, t, l) {
    if (go) return e(t, l);
    go = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((go = !1),
        (yn !== null || pn !== null) &&
          (dr(), yn && ((t = yn), (e = pn), (pn = yn = null), Of(t), e)))
      )
        for (t = 0; t < e.length; t++) Of(e[t]);
    }
  }
  function ou(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var n = l[te] || null;
    if (n === null) return null;
    l = n[t];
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
        (n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(o(231, t, typeof l));
    return l;
  }
  var Bl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    bo = !1;
  if (Bl)
    try {
      var cu = {};
      Object.defineProperty(cu, "passive", {
        get: function () {
          bo = !0;
        },
      }),
        window.addEventListener("test", cu, cu),
        window.removeEventListener("test", cu, cu);
    } catch {
      bo = !1;
    }
  var na = null,
    So = null,
    xi = null;
  function xf() {
    if (xi) return xi;
    var e,
      t = So,
      l = t.length,
      n,
      i = "value" in na ? na.value : na.textContent,
      c = i.length;
    for (e = 0; e < l && t[e] === i[e]; e++);
    var h = l - e;
    for (n = 1; n <= h && t[l - n] === i[c - n]; n++);
    return (xi = i.slice(e, 1 < n ? 1 - n : void 0));
  }
  function zi(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function wi() {
    return !0;
  }
  function zf() {
    return !1;
  }
  function Lt(e) {
    function t(l, n, i, c, h) {
      (this._reactName = l),
        (this._targetInst = i),
        (this.type = n),
        (this.nativeEvent = c),
        (this.target = h),
        (this.currentTarget = null);
      for (var v in e)
        e.hasOwnProperty(v) && ((l = e[v]), (this[v] = l ? l(c) : c[v]));
      return (
        (this.isDefaultPrevented = (
          c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1
        )
          ? wi
          : zf),
        (this.isPropagationStopped = zf),
        this
      );
    }
    return (
      b(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = wi));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = wi));
        },
        persist: function () {},
        isPersistent: wi,
      }),
      t
    );
  }
  var Ga = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Di = Lt(Ga),
    su = b({}, Ga, { view: 0, detail: 0 }),
    wv = Lt(su),
    Eo,
    To,
    fu,
    Ci = b({}, su, {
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
      getModifierState: Oo,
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
          : (e !== fu &&
              (fu && e.type === "mousemove"
                ? ((Eo = e.screenX - fu.screenX), (To = e.screenY - fu.screenY))
                : (To = Eo = 0),
              (fu = e)),
            Eo);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : To;
      },
    }),
    wf = Lt(Ci),
    Dv = b({}, Ci, { dataTransfer: 0 }),
    Cv = Lt(Dv),
    _v = b({}, su, { relatedTarget: 0 }),
    Ro = Lt(_v),
    Mv = b({}, Ga, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Uv = Lt(Mv),
    Nv = b({}, Ga, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    jv = Lt(Nv),
    Lv = b({}, Ga, { data: 0 }),
    Df = Lt(Lv),
    Hv = {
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
    Bv = {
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
    qv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Yv(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = qv[e])
      ? !!t[e]
      : !1;
  }
  function Oo() {
    return Yv;
  }
  var Gv = b({}, su, {
      key: function (e) {
        if (e.key) {
          var t = Hv[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = zi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? Bv[e.keyCode] || "Unidentified"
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
      getModifierState: Oo,
      charCode: function (e) {
        return e.type === "keypress" ? zi(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? zi(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    Xv = Lt(Gv),
    Vv = b({}, Ci, {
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
    Cf = Lt(Vv),
    Qv = b({}, su, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Oo,
    }),
    Zv = Lt(Qv),
    Kv = b({}, Ga, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Jv = Lt(Kv),
    Fv = b({}, Ci, {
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
    $v = Lt(Fv),
    kv = b({}, Ga, { newState: 0, oldState: 0 }),
    Wv = Lt(kv),
    Pv = [9, 13, 27, 32],
    Ao = Bl && "CompositionEvent" in window,
    du = null;
  Bl && "documentMode" in document && (du = document.documentMode);
  var Iv = Bl && "TextEvent" in window && !du,
    _f = Bl && (!Ao || (du && 8 < du && 11 >= du)),
    Mf = " ",
    Uf = !1;
  function Nf(e, t) {
    switch (e) {
      case "keyup":
        return Pv.indexOf(t.keyCode) !== -1;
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
  function jf(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var vn = !1;
  function eg(e, t) {
    switch (e) {
      case "compositionend":
        return jf(t);
      case "keypress":
        return t.which !== 32 ? null : ((Uf = !0), Mf);
      case "textInput":
        return (e = t.data), e === Mf && Uf ? null : e;
      default:
        return null;
    }
  }
  function tg(e, t) {
    if (vn)
      return e === "compositionend" || (!Ao && Nf(e, t))
        ? ((e = xf()), (xi = So = na = null), (vn = !1), e)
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
        return _f && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lg = {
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
  function Lf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lg[e.type] : t === "textarea";
  }
  function Hf(e, t, l, n) {
    yn ? (pn ? pn.push(n) : (pn = [n])) : (yn = n),
      (t = br(t, "onChange")),
      0 < t.length &&
        ((l = new Di("onChange", "change", null, l, n)),
        e.push({ event: l, listeners: t }));
  }
  var hu = null,
    mu = null;
  function ag(e) {
    bm(e, 0);
  }
  function _i(e) {
    var t = Et(e);
    if (gf(t)) return e;
  }
  function Bf(e, t) {
    if (e === "change") return t;
  }
  var qf = !1;
  if (Bl) {
    var xo;
    if (Bl) {
      var zo = "oninput" in document;
      if (!zo) {
        var Yf = document.createElement("div");
        Yf.setAttribute("oninput", "return;"),
          (zo = typeof Yf.oninput == "function");
      }
      xo = zo;
    } else xo = !1;
    qf = xo && (!document.documentMode || 9 < document.documentMode);
  }
  function Gf() {
    hu && (hu.detachEvent("onpropertychange", Xf), (mu = hu = null));
  }
  function Xf(e) {
    if (e.propertyName === "value" && _i(mu)) {
      var t = [];
      Hf(t, mu, e, vo(e)), Af(ag, t);
    }
  }
  function ng(e, t, l) {
    e === "focusin"
      ? (Gf(), (hu = t), (mu = l), hu.attachEvent("onpropertychange", Xf))
      : e === "focusout" && Gf();
  }
  function ug(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return _i(mu);
  }
  function ig(e, t) {
    if (e === "click") return _i(t);
  }
  function rg(e, t) {
    if (e === "input" || e === "change") return _i(t);
  }
  function og(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Zt = typeof Object.is == "function" ? Object.is : og;
  function yu(e, t) {
    if (Zt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      n = Object.keys(t);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var i = l[n];
      if (!fn.call(t, i) || !Zt(e[i], t[i])) return !1;
    }
    return !0;
  }
  function Vf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Qf(e, t) {
    var l = Vf(e);
    e = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (((n = e + l.textContent.length), e <= t && n >= t))
          return { node: l, offset: t - e };
        e = n;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Vf(l);
    }
  }
  function Zf(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? Zf(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function Kf(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Oi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Oi(e.document);
    }
    return t;
  }
  function wo(e) {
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
  var cg = Bl && "documentMode" in document && 11 >= document.documentMode,
    gn = null,
    Do = null,
    pu = null,
    Co = !1;
  function Jf(e, t, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Co ||
      gn == null ||
      gn !== Oi(n) ||
      ((n = gn),
      "selectionStart" in n && wo(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (pu && yu(pu, n)) ||
        ((pu = n),
        (n = br(Do, "onSelect")),
        0 < n.length &&
          ((t = new Di("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: n }),
          (t.target = gn))));
  }
  function Xa(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var bn = {
      animationend: Xa("Animation", "AnimationEnd"),
      animationiteration: Xa("Animation", "AnimationIteration"),
      animationstart: Xa("Animation", "AnimationStart"),
      transitionrun: Xa("Transition", "TransitionRun"),
      transitionstart: Xa("Transition", "TransitionStart"),
      transitioncancel: Xa("Transition", "TransitionCancel"),
      transitionend: Xa("Transition", "TransitionEnd"),
    },
    _o = {},
    Ff = {};
  Bl &&
    ((Ff = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete bn.animationend.animation,
      delete bn.animationiteration.animation,
      delete bn.animationstart.animation),
    "TransitionEvent" in window || delete bn.transitionend.transition);
  function Va(e) {
    if (_o[e]) return _o[e];
    if (!bn[e]) return e;
    var t = bn[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in Ff) return (_o[e] = t[l]);
    return e;
  }
  var $f = Va("animationend"),
    kf = Va("animationiteration"),
    Wf = Va("animationstart"),
    sg = Va("transitionrun"),
    fg = Va("transitionstart"),
    dg = Va("transitioncancel"),
    Pf = Va("transitionend"),
    If = new Map(),
    Mo =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  Mo.push("scrollEnd");
  function bl(e, t) {
    If.set(e, t), vl(t, [e]);
  }
  var Mi =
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
          },
    tl = [],
    Sn = 0,
    Uo = 0;
  function Ui() {
    for (var e = Sn, t = (Uo = Sn = 0); t < e; ) {
      var l = tl[t];
      tl[t++] = null;
      var n = tl[t];
      tl[t++] = null;
      var i = tl[t];
      tl[t++] = null;
      var c = tl[t];
      if (((tl[t++] = null), n !== null && i !== null)) {
        var h = n.pending;
        h === null ? (i.next = i) : ((i.next = h.next), (h.next = i)),
          (n.pending = i);
      }
      c !== 0 && ed(l, i, c);
    }
  }
  function Ni(e, t, l, n) {
    (tl[Sn++] = e),
      (tl[Sn++] = t),
      (tl[Sn++] = l),
      (tl[Sn++] = n),
      (Uo |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n);
  }
  function No(e, t, l, n) {
    return Ni(e, t, l, n), ji(e);
  }
  function Qa(e, t) {
    return Ni(e, null, null, t), ji(e);
  }
  function ed(e, t, l) {
    e.lanes |= l;
    var n = e.alternate;
    n !== null && (n.lanes |= l);
    for (var i = !1, c = e.return; c !== null; )
      (c.childLanes |= l),
        (n = c.alternate),
        n !== null && (n.childLanes |= l),
        c.tag === 22 &&
          ((e = c.stateNode), e === null || e._visibility & 1 || (i = !0)),
        (e = c),
        (c = c.return);
    return e.tag === 3
      ? ((c = e.stateNode),
        i &&
          t !== null &&
          ((i = 31 - wt(l)),
          (e = c.hiddenUpdates),
          (n = e[i]),
          n === null ? (e[i] = [t]) : n.push(t),
          (t.lane = l | 536870912)),
        c)
      : null;
  }
  function ji(e) {
    if (50 < Bu) throw ((Bu = 0), (Vc = null), Error(o(185)));
    for (var t = e.return; t !== null; ) (e = t), (t = e.return);
    return e.tag === 3 ? e.stateNode : null;
  }
  var En = {};
  function hg(e, t, l, n) {
    (this.tag = e),
      (this.key = l),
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
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Kt(e, t, l, n) {
    return new hg(e, t, l, n);
  }
  function jo(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function ql(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = Kt(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 65011712),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function td(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Li(e, t, l, n, i, c) {
    var h = 0;
    if (((n = e), typeof e == "function")) jo(e) && (h = 1);
    else if (typeof e == "string")
      h = g0(e, l, P.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
        ? 27
        : 5;
    else
      e: switch (e) {
        case pe:
          return (e = Kt(31, l, t, i)), (e.elementType = pe), (e.lanes = c), e;
        case Y:
          return Za(l.children, i, c, t);
        case H:
          (h = 8), (i |= 24);
          break;
        case Q:
          return (
            (e = Kt(12, l, t, i | 2)), (e.elementType = Q), (e.lanes = c), e
          );
        case fe:
          return (e = Kt(13, l, t, i)), (e.elementType = fe), (e.lanes = c), e;
        case ve:
          return (e = Kt(19, l, t, i)), (e.elementType = ve), (e.lanes = c), e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case W:
                h = 10;
                break e;
              case K:
                h = 9;
                break e;
              case me:
                h = 11;
                break e;
              case z:
                h = 14;
                break e;
              case ae:
                (h = 16), (n = null);
                break e;
            }
          (h = 29),
            (l = Error(o(130, e === null ? "null" : typeof e, ""))),
            (n = null);
      }
    return (
      (t = Kt(h, l, t, i)), (t.elementType = e), (t.type = n), (t.lanes = c), t
    );
  }
  function Za(e, t, l, n) {
    return (e = Kt(7, e, n, t)), (e.lanes = l), e;
  }
  function Lo(e, t, l) {
    return (e = Kt(6, e, null, t)), (e.lanes = l), e;
  }
  function ld(e) {
    var t = Kt(18, null, null, 0);
    return (t.stateNode = e), t;
  }
  function Ho(e, t, l) {
    return (
      (t = Kt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var ad = new WeakMap();
  function ll(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = ad.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: gi(t) }), ad.set(e, t), t);
    }
    return { value: e, source: t, stack: gi(t) };
  }
  var Tn = [],
    Rn = 0,
    Hi = null,
    vu = 0,
    al = [],
    nl = 0,
    ua = null,
    Al = 1,
    xl = "";
  function Yl(e, t) {
    (Tn[Rn++] = vu), (Tn[Rn++] = Hi), (Hi = e), (vu = t);
  }
  function nd(e, t, l) {
    (al[nl++] = Al), (al[nl++] = xl), (al[nl++] = ua), (ua = e);
    var n = Al;
    e = xl;
    var i = 32 - wt(n) - 1;
    (n &= ~(1 << i)), (l += 1);
    var c = 32 - wt(t) + i;
    if (30 < c) {
      var h = i - (i % 5);
      (c = (n & ((1 << h) - 1)).toString(32)),
        (n >>= h),
        (i -= h),
        (Al = (1 << (32 - wt(t) + i)) | (l << i) | n),
        (xl = c + e);
    } else (Al = (1 << c) | (l << i) | n), (xl = e);
  }
  function Bo(e) {
    e.return !== null && (Yl(e, 1), nd(e, 1, 0));
  }
  function qo(e) {
    for (; e === Hi; )
      (Hi = Tn[--Rn]), (Tn[Rn] = null), (vu = Tn[--Rn]), (Tn[Rn] = null);
    for (; e === ua; )
      (ua = al[--nl]),
        (al[nl] = null),
        (xl = al[--nl]),
        (al[nl] = null),
        (Al = al[--nl]),
        (al[nl] = null);
  }
  function ud(e, t) {
    (al[nl++] = Al),
      (al[nl++] = xl),
      (al[nl++] = ua),
      (Al = t.id),
      (xl = t.overflow),
      (ua = e);
  }
  var Ot = null,
    We = null,
    Be = !1,
    ia = null,
    ul = !1,
    Yo = Error(o(519));
  function ra(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        ""
      )
    );
    throw (gu(ll(t, e)), Yo);
  }
  function id(e) {
    var t = e.stateNode,
      l = e.type,
      n = e.memoizedProps;
    switch (((t[I] = e), (t[te] = n), l)) {
      case "dialog":
        Ce("cancel", t), Ce("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ce("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Yu.length; l++) Ce(Yu[l], t);
        break;
      case "source":
        Ce("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ce("error", t), Ce("load", t);
        break;
      case "details":
        Ce("toggle", t);
        break;
      case "input":
        Ce("invalid", t),
          bf(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0
          );
        break;
      case "select":
        Ce("invalid", t);
        break;
      case "textarea":
        Ce("invalid", t), Ef(t, n.value, n.defaultValue, n.children);
    }
    (l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      Rm(t.textContent, l)
        ? (n.popover != null && (Ce("beforetoggle", t), Ce("toggle", t)),
          n.onScroll != null && Ce("scroll", t),
          n.onScrollEnd != null && Ce("scrollend", t),
          n.onClick != null && (t.onclick = Hl),
          (t = !0))
        : (t = !1),
      t || ra(e, !0);
  }
  function rd(e) {
    for (Ot = e.return; Ot; )
      switch (Ot.tag) {
        case 5:
        case 31:
        case 13:
          ul = !1;
          return;
        case 27:
        case 3:
          ul = !0;
          return;
        default:
          Ot = Ot.return;
      }
  }
  function On(e) {
    if (e !== Ot) return !1;
    if (!Be) return rd(e), (Be = !0), !1;
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || ns(e.type, e.memoizedProps))),
        (l = !l)),
      l && We && ra(e),
      rd(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      We = Mm(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      We = Mm(e);
    } else
      t === 27
        ? ((t = We), Ea(e.type) ? ((e = cs), (cs = null), (We = e)) : (We = t))
        : (We = Ot ? rl(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Ka() {
    (We = Ot = null), (Be = !1);
  }
  function Go() {
    var e = ia;
    return (
      e !== null &&
        (Yt === null ? (Yt = e) : Yt.push.apply(Yt, e), (ia = null)),
      e
    );
  }
  function gu(e) {
    ia === null ? (ia = [e]) : ia.push(e);
  }
  var Xo = T(null),
    Ja = null,
    Gl = null;
  function oa(e, t, l) {
    F(Xo, t._currentValue), (t._currentValue = l);
  }
  function Xl(e) {
    (e._currentValue = Xo.current), q(Xo);
  }
  function Vo(e, t, l) {
    for (; e !== null; ) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function Qo(e, t, l, n) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var c = i.dependencies;
      if (c !== null) {
        var h = i.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var v = c;
          c = i;
          for (var E = 0; E < t.length; E++)
            if (v.context === t[E]) {
              (c.lanes |= l),
                (v = c.alternate),
                v !== null && (v.lanes |= l),
                Vo(c.return, l, e),
                n || (h = null);
              break e;
            }
          c = v.next;
        }
      } else if (i.tag === 18) {
        if (((h = i.return), h === null)) throw Error(o(341));
        (h.lanes |= l),
          (c = h.alternate),
          c !== null && (c.lanes |= l),
          Vo(h, l, e),
          (h = null);
      } else h = i.child;
      if (h !== null) h.return = i;
      else
        for (h = i; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (((i = h.sibling), i !== null)) {
            (i.return = h.return), (h = i);
            break;
          }
          h = h.return;
        }
      i = h;
    }
  }
  function An(e, t, l, n) {
    e = null;
    for (var i = t, c = !1; i !== null; ) {
      if (!c) {
        if ((i.flags & 524288) !== 0) c = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var h = i.alternate;
        if (h === null) throw Error(o(387));
        if (((h = h.memoizedProps), h !== null)) {
          var v = i.type;
          Zt(i.pendingProps.value, h.value) ||
            (e !== null ? e.push(v) : (e = [v]));
        }
      } else if (i === Ue.current) {
        if (((h = i.alternate), h === null)) throw Error(o(387));
        h.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
          (e !== null ? e.push(Zu) : (e = [Zu]));
      }
      i = i.return;
    }
    e !== null && Qo(t, e, l, n), (t.flags |= 262144);
  }
  function Bi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Zt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Fa(e) {
    (Ja = e),
      (Gl = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null);
  }
  function At(e) {
    return od(Ja, e);
  }
  function qi(e, t) {
    return Ja === null && Fa(e), od(e, t);
  }
  function od(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), Gl === null)) {
      if (e === null) throw Error(o(308));
      (Gl = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288);
    } else Gl = Gl.next = t;
    return l;
  }
  var mg =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              (t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                });
            };
          },
    yg = a.unstable_scheduleCallback,
    pg = a.unstable_NormalPriority,
    pt = {
      $$typeof: W,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Zo() {
    return { controller: new mg(), data: new Map(), refCount: 0 };
  }
  function bu(e) {
    e.refCount--,
      e.refCount === 0 &&
        yg(pg, function () {
          e.controller.abort();
        });
  }
  var Su = null,
    Ko = 0,
    xn = 0,
    zn = null;
  function vg(e, t) {
    if (Su === null) {
      var l = (Su = []);
      (Ko = 0),
        (xn = $c()),
        (zn = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        });
    }
    return Ko++, t.then(cd, cd), t;
  }
  function cd() {
    if (--Ko === 0 && Su !== null) {
      zn !== null && (zn.status = "fulfilled");
      var e = Su;
      (Su = null), (xn = 0), (zn = null);
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function gg(e, t) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (i) {
          l.push(i);
        },
      };
    return (
      e.then(
        function () {
          (n.status = "fulfilled"), (n.value = t);
          for (var i = 0; i < l.length; i++) (0, l[i])(t);
        },
        function (i) {
          for (n.status = "rejected", n.reason = i, i = 0; i < l.length; i++)
            (0, l[i])(void 0);
        }
      ),
      n
    );
  }
  var sd = M.S;
  M.S = function (e, t) {
    (Jh = st()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        vg(e, t),
      sd !== null && sd(e, t);
  };
  var $a = T(null);
  function Jo() {
    var e = $a.current;
    return e !== null ? e : $e.pooledCache;
  }
  function Yi(e, t) {
    t === null ? F($a, $a.current) : F($a, t.pool);
  }
  function fd() {
    var e = Jo();
    return e === null ? null : { parent: pt._currentValue, pool: e };
  }
  var wn = Error(o(460)),
    Fo = Error(o(474)),
    Gi = Error(o(542)),
    Xi = { then: function () {} };
  function dd(e) {
    return (e = e.status), e === "fulfilled" || e === "rejected";
  }
  function hd(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(Hl, Hl), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), yd(e), e);
      default:
        if (typeof t.status == "string") t.then(Hl, Hl);
        else {
          if (((e = $e), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          (e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var i = t;
                  (i.status = "fulfilled"), (i.value = n);
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var i = t;
                  (i.status = "rejected"), (i.reason = n);
                }
              }
            );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), yd(e), e);
        }
        throw ((Wa = t), wn);
    }
  }
  function ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Wa = l), wn)
        : l;
    }
  }
  var Wa = null;
  function md() {
    if (Wa === null) throw Error(o(459));
    var e = Wa;
    return (Wa = null), e;
  }
  function yd(e) {
    if (e === wn || e === Gi) throw Error(o(483));
  }
  var Dn = null,
    Eu = 0;
  function Vi(e) {
    var t = Eu;
    return (Eu += 1), Dn === null && (Dn = []), hd(Dn, e, t);
  }
  function Tu(e, t) {
    (t = t.props.ref), (e.ref = t !== void 0 ? t : null);
  }
  function Qi(e, t) {
    throw t.$$typeof === A
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e
          )
        ));
  }
  function pd(e) {
    function t(x, R) {
      if (e) {
        var C = x.deletions;
        C === null ? ((x.deletions = [R]), (x.flags |= 16)) : C.push(R);
      }
    }
    function l(x, R) {
      if (!e) return null;
      for (; R !== null; ) t(x, R), (R = R.sibling);
      return null;
    }
    function n(x) {
      for (var R = new Map(); x !== null; )
        x.key !== null ? R.set(x.key, x) : R.set(x.index, x), (x = x.sibling);
      return R;
    }
    function i(x, R) {
      return (x = ql(x, R)), (x.index = 0), (x.sibling = null), x;
    }
    function c(x, R, C) {
      return (
        (x.index = C),
        e
          ? ((C = x.alternate),
            C !== null
              ? ((C = C.index), C < R ? ((x.flags |= 67108866), R) : C)
              : ((x.flags |= 67108866), R))
          : ((x.flags |= 1048576), R)
      );
    }
    function h(x) {
      return e && x.alternate === null && (x.flags |= 67108866), x;
    }
    function v(x, R, C, X) {
      return R === null || R.tag !== 6
        ? ((R = Lo(C, x.mode, X)), (R.return = x), R)
        : ((R = i(R, C)), (R.return = x), R);
    }
    function E(x, R, C, X) {
      var se = C.type;
      return se === Y
        ? G(x, R, C.props.children, X, C.key)
        : R !== null &&
          (R.elementType === se ||
            (typeof se == "object" &&
              se !== null &&
              se.$$typeof === ae &&
              ka(se) === R.type))
        ? ((R = i(R, C.props)), Tu(R, C), (R.return = x), R)
        : ((R = Li(C.type, C.key, C.props, null, x.mode, X)),
          Tu(R, C),
          (R.return = x),
          R);
    }
    function _(x, R, C, X) {
      return R === null ||
        R.tag !== 4 ||
        R.stateNode.containerInfo !== C.containerInfo ||
        R.stateNode.implementation !== C.implementation
        ? ((R = Ho(C, x.mode, X)), (R.return = x), R)
        : ((R = i(R, C.children || [])), (R.return = x), R);
    }
    function G(x, R, C, X, se) {
      return R === null || R.tag !== 7
        ? ((R = Za(C, x.mode, X, se)), (R.return = x), R)
        : ((R = i(R, C)), (R.return = x), R);
    }
    function V(x, R, C) {
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return (R = Lo("" + R, x.mode, C)), (R.return = x), R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case D:
            return (
              (C = Li(R.type, R.key, R.props, null, x.mode, C)),
              Tu(C, R),
              (C.return = x),
              C
            );
          case O:
            return (R = Ho(R, x.mode, C)), (R.return = x), R;
          case ae:
            return (R = ka(R)), V(x, R, C);
        }
        if (Ee(R) || ze(R))
          return (R = Za(R, x.mode, C, null)), (R.return = x), R;
        if (typeof R.then == "function") return V(x, Vi(R), C);
        if (R.$$typeof === W) return V(x, qi(x, R), C);
        Qi(x, R);
      }
      return null;
    }
    function N(x, R, C, X) {
      var se = R !== null ? R.key : null;
      if (
        (typeof C == "string" && C !== "") ||
        typeof C == "number" ||
        typeof C == "bigint"
      )
        return se !== null ? null : v(x, R, "" + C, X);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case D:
            return C.key === se ? E(x, R, C, X) : null;
          case O:
            return C.key === se ? _(x, R, C, X) : null;
          case ae:
            return (C = ka(C)), N(x, R, C, X);
        }
        if (Ee(C) || ze(C)) return se !== null ? null : G(x, R, C, X, null);
        if (typeof C.then == "function") return N(x, R, Vi(C), X);
        if (C.$$typeof === W) return N(x, R, qi(x, C), X);
        Qi(x, C);
      }
      return null;
    }
    function B(x, R, C, X, se) {
      if (
        (typeof X == "string" && X !== "") ||
        typeof X == "number" ||
        typeof X == "bigint"
      )
        return (x = x.get(C) || null), v(R, x, "" + X, se);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case D:
            return (
              (x = x.get(X.key === null ? C : X.key) || null), E(R, x, X, se)
            );
          case O:
            return (
              (x = x.get(X.key === null ? C : X.key) || null), _(R, x, X, se)
            );
          case ae:
            return (X = ka(X)), B(x, R, C, X, se);
        }
        if (Ee(X) || ze(X)) return (x = x.get(C) || null), G(R, x, X, se, null);
        if (typeof X.then == "function") return B(x, R, C, Vi(X), se);
        if (X.$$typeof === W) return B(x, R, C, qi(R, X), se);
        Qi(R, X);
      }
      return null;
    }
    function le(x, R, C, X) {
      for (
        var se = null, Ge = null, ne = R, Oe = (R = 0), Me = null;
        ne !== null && Oe < C.length;
        Oe++
      ) {
        ne.index > Oe ? ((Me = ne), (ne = null)) : (Me = ne.sibling);
        var Xe = N(x, ne, C[Oe], X);
        if (Xe === null) {
          ne === null && (ne = Me);
          break;
        }
        e && ne && Xe.alternate === null && t(x, ne),
          (R = c(Xe, R, Oe)),
          Ge === null ? (se = Xe) : (Ge.sibling = Xe),
          (Ge = Xe),
          (ne = Me);
      }
      if (Oe === C.length) return l(x, ne), Be && Yl(x, Oe), se;
      if (ne === null) {
        for (; Oe < C.length; Oe++)
          (ne = V(x, C[Oe], X)),
            ne !== null &&
              ((R = c(ne, R, Oe)),
              Ge === null ? (se = ne) : (Ge.sibling = ne),
              (Ge = ne));
        return Be && Yl(x, Oe), se;
      }
      for (ne = n(ne); Oe < C.length; Oe++)
        (Me = B(ne, x, Oe, C[Oe], X)),
          Me !== null &&
            (e &&
              Me.alternate !== null &&
              ne.delete(Me.key === null ? Oe : Me.key),
            (R = c(Me, R, Oe)),
            Ge === null ? (se = Me) : (Ge.sibling = Me),
            (Ge = Me));
      return (
        e &&
          ne.forEach(function (xa) {
            return t(x, xa);
          }),
        Be && Yl(x, Oe),
        se
      );
    }
    function he(x, R, C, X) {
      if (C == null) throw Error(o(151));
      for (
        var se = null,
          Ge = null,
          ne = R,
          Oe = (R = 0),
          Me = null,
          Xe = C.next();
        ne !== null && !Xe.done;
        Oe++, Xe = C.next()
      ) {
        ne.index > Oe ? ((Me = ne), (ne = null)) : (Me = ne.sibling);
        var xa = N(x, ne, Xe.value, X);
        if (xa === null) {
          ne === null && (ne = Me);
          break;
        }
        e && ne && xa.alternate === null && t(x, ne),
          (R = c(xa, R, Oe)),
          Ge === null ? (se = xa) : (Ge.sibling = xa),
          (Ge = xa),
          (ne = Me);
      }
      if (Xe.done) return l(x, ne), Be && Yl(x, Oe), se;
      if (ne === null) {
        for (; !Xe.done; Oe++, Xe = C.next())
          (Xe = V(x, Xe.value, X)),
            Xe !== null &&
              ((R = c(Xe, R, Oe)),
              Ge === null ? (se = Xe) : (Ge.sibling = Xe),
              (Ge = Xe));
        return Be && Yl(x, Oe), se;
      }
      for (ne = n(ne); !Xe.done; Oe++, Xe = C.next())
        (Xe = B(ne, x, Oe, Xe.value, X)),
          Xe !== null &&
            (e &&
              Xe.alternate !== null &&
              ne.delete(Xe.key === null ? Oe : Xe.key),
            (R = c(Xe, R, Oe)),
            Ge === null ? (se = Xe) : (Ge.sibling = Xe),
            (Ge = Xe));
      return (
        e &&
          ne.forEach(function (D0) {
            return t(x, D0);
          }),
        Be && Yl(x, Oe),
        se
      );
    }
    function Fe(x, R, C, X) {
      if (
        (typeof C == "object" &&
          C !== null &&
          C.type === Y &&
          C.key === null &&
          (C = C.props.children),
        typeof C == "object" && C !== null)
      ) {
        switch (C.$$typeof) {
          case D:
            e: {
              for (var se = C.key; R !== null; ) {
                if (R.key === se) {
                  if (((se = C.type), se === Y)) {
                    if (R.tag === 7) {
                      l(x, R.sibling),
                        (X = i(R, C.props.children)),
                        (X.return = x),
                        (x = X);
                      break e;
                    }
                  } else if (
                    R.elementType === se ||
                    (typeof se == "object" &&
                      se !== null &&
                      se.$$typeof === ae &&
                      ka(se) === R.type)
                  ) {
                    l(x, R.sibling),
                      (X = i(R, C.props)),
                      Tu(X, C),
                      (X.return = x),
                      (x = X);
                    break e;
                  }
                  l(x, R);
                  break;
                } else t(x, R);
                R = R.sibling;
              }
              C.type === Y
                ? ((X = Za(C.props.children, x.mode, X, C.key)),
                  (X.return = x),
                  (x = X))
                : ((X = Li(C.type, C.key, C.props, null, x.mode, X)),
                  Tu(X, C),
                  (X.return = x),
                  (x = X));
            }
            return h(x);
          case O:
            e: {
              for (se = C.key; R !== null; ) {
                if (R.key === se)
                  if (
                    R.tag === 4 &&
                    R.stateNode.containerInfo === C.containerInfo &&
                    R.stateNode.implementation === C.implementation
                  ) {
                    l(x, R.sibling),
                      (X = i(R, C.children || [])),
                      (X.return = x),
                      (x = X);
                    break e;
                  } else {
                    l(x, R);
                    break;
                  }
                else t(x, R);
                R = R.sibling;
              }
              (X = Ho(C, x.mode, X)), (X.return = x), (x = X);
            }
            return h(x);
          case ae:
            return (C = ka(C)), Fe(x, R, C, X);
        }
        if (Ee(C)) return le(x, R, C, X);
        if (ze(C)) {
          if (((se = ze(C)), typeof se != "function")) throw Error(o(150));
          return (C = se.call(C)), he(x, R, C, X);
        }
        if (typeof C.then == "function") return Fe(x, R, Vi(C), X);
        if (C.$$typeof === W) return Fe(x, R, qi(x, C), X);
        Qi(x, C);
      }
      return (typeof C == "string" && C !== "") ||
        typeof C == "number" ||
        typeof C == "bigint"
        ? ((C = "" + C),
          R !== null && R.tag === 6
            ? (l(x, R.sibling), (X = i(R, C)), (X.return = x), (x = X))
            : (l(x, R), (X = Lo(C, x.mode, X)), (X.return = x), (x = X)),
          h(x))
        : l(x, R);
    }
    return function (x, R, C, X) {
      try {
        Eu = 0;
        var se = Fe(x, R, C, X);
        return (Dn = null), se;
      } catch (ne) {
        if (ne === wn || ne === Gi) throw ne;
        var Ge = Kt(29, ne, null, x.mode);
        return (Ge.lanes = X), (Ge.return = x), Ge;
      }
    };
  }
  var Pa = pd(!0),
    vd = pd(!1),
    ca = !1;
  function $o(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function ko(e, t) {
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
  function sa(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function fa(e, t, l) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Ve & 2) !== 0)) {
      var i = n.pending;
      return (
        i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
        (n.pending = t),
        (t = ji(e)),
        ed(e, null, l),
        t
      );
    }
    return Ni(e, n, t, l), ji(e);
  }
  function Ru(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var n = t.lanes;
      (n &= e.pendingLanes), (l |= n), (t.lanes = l), S(e, l);
    }
  }
  function Wo(e, t) {
    var l = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var i = null,
        c = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var h = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          c === null ? (i = c = h) : (c = c.next = h), (l = l.next);
        } while (l !== null);
        c === null ? (i = c = t) : (c = c.next = t);
      } else i = c = t;
      (l = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: c,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = l);
      return;
    }
    (e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t);
  }
  var Po = !1;
  function Ou() {
    if (Po) {
      var e = zn;
      if (e !== null) throw e;
    }
  }
  function Au(e, t, l, n) {
    Po = !1;
    var i = e.updateQueue;
    ca = !1;
    var c = i.firstBaseUpdate,
      h = i.lastBaseUpdate,
      v = i.shared.pending;
    if (v !== null) {
      i.shared.pending = null;
      var E = v,
        _ = E.next;
      (E.next = null), h === null ? (c = _) : (h.next = _), (h = E);
      var G = e.alternate;
      G !== null &&
        ((G = G.updateQueue),
        (v = G.lastBaseUpdate),
        v !== h &&
          (v === null ? (G.firstBaseUpdate = _) : (v.next = _),
          (G.lastBaseUpdate = E)));
    }
    if (c !== null) {
      var V = i.baseState;
      (h = 0), (G = _ = E = null), (v = c);
      do {
        var N = v.lane & -536870913,
          B = N !== v.lane;
        if (B ? (_e & N) === N : (n & N) === N) {
          N !== 0 && N === xn && (Po = !0),
            G !== null &&
              (G = G.next =
                {
                  lane: 0,
                  tag: v.tag,
                  payload: v.payload,
                  callback: null,
                  next: null,
                });
          e: {
            var le = e,
              he = v;
            N = t;
            var Fe = l;
            switch (he.tag) {
              case 1:
                if (((le = he.payload), typeof le == "function")) {
                  V = le.call(Fe, V, N);
                  break e;
                }
                V = le;
                break e;
              case 3:
                le.flags = (le.flags & -65537) | 128;
              case 0:
                if (
                  ((le = he.payload),
                  (N = typeof le == "function" ? le.call(Fe, V, N) : le),
                  N == null)
                )
                  break e;
                V = b({}, V, N);
                break e;
              case 2:
                ca = !0;
            }
          }
          (N = v.callback),
            N !== null &&
              ((e.flags |= 64),
              B && (e.flags |= 8192),
              (B = i.callbacks),
              B === null ? (i.callbacks = [N]) : B.push(N));
        } else
          (B = {
            lane: N,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null,
          }),
            G === null ? ((_ = G = B), (E = V)) : (G = G.next = B),
            (h |= N);
        if (((v = v.next), v === null)) {
          if (((v = i.shared.pending), v === null)) break;
          (B = v),
            (v = B.next),
            (B.next = null),
            (i.lastBaseUpdate = B),
            (i.shared.pending = null);
        }
      } while (!0);
      G === null && (E = V),
        (i.baseState = E),
        (i.firstBaseUpdate = _),
        (i.lastBaseUpdate = G),
        c === null && (i.shared.lanes = 0),
        (pa |= h),
        (e.lanes = h),
        (e.memoizedState = V);
    }
  }
  function gd(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function bd(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) gd(l[e], t);
  }
  var Cn = T(null),
    Zi = T(0);
  function Sd(e, t) {
    (e = Wl), F(Zi, e), F(Cn, t), (Wl = e | t.baseLanes);
  }
  function Io() {
    F(Zi, Wl), F(Cn, Cn.current);
  }
  function ec() {
    (Wl = Zi.current), q(Cn), q(Zi);
  }
  var Jt = T(null),
    il = null;
  function da(e) {
    var t = e.alternate;
    F(dt, dt.current & 1),
      F(Jt, e),
      il === null &&
        (t === null || Cn.current !== null || t.memoizedState !== null) &&
        (il = e);
  }
  function tc(e) {
    F(dt, dt.current), F(Jt, e), il === null && (il = e);
  }
  function Ed(e) {
    e.tag === 22
      ? (F(dt, dt.current), F(Jt, e), il === null && (il = e))
      : ha();
  }
  function ha() {
    F(dt, dt.current), F(Jt, Jt.current);
  }
  function Ft(e) {
    q(Jt), il === e && (il = null), q(dt);
  }
  var dt = T(0);
  function Ki(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || rs(l) || os(l)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var Vl = 0,
    Te = null,
    Ke = null,
    vt = null,
    Ji = !1,
    _n = !1,
    Ia = !1,
    Fi = 0,
    xu = 0,
    Mn = null,
    bg = 0;
  function rt() {
    throw Error(o(321));
  }
  function lc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Zt(e[l], t[l])) return !1;
    return !0;
  }
  function ac(e, t, l, n, i, c) {
    return (
      (Vl = c),
      (Te = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (M.H = e === null || e.memoizedState === null ? nh : gc),
      (Ia = !1),
      (c = l(n, i)),
      (Ia = !1),
      _n && (c = Rd(t, l, n, i)),
      Td(e),
      c
    );
  }
  function Td(e) {
    M.H = Du;
    var t = Ke !== null && Ke.next !== null;
    if (((Vl = 0), (vt = Ke = Te = null), (Ji = !1), (xu = 0), (Mn = null), t))
      throw Error(o(300));
    e === null ||
      gt ||
      ((e = e.dependencies), e !== null && Bi(e) && (gt = !0));
  }
  function Rd(e, t, l, n) {
    Te = e;
    var i = 0;
    do {
      if ((_n && (Mn = null), (xu = 0), (_n = !1), 25 <= i))
        throw Error(o(301));
      if (((i += 1), (vt = Ke = null), e.updateQueue != null)) {
        var c = e.updateQueue;
        (c.lastEffect = null),
          (c.events = null),
          (c.stores = null),
          c.memoCache != null && (c.memoCache.index = 0);
      }
      (M.H = uh), (c = t(l, n));
    } while (_n);
    return c;
  }
  function Sg() {
    var e = M.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? zu(t) : t),
      (e = e.useState()[0]),
      (Ke !== null ? Ke.memoizedState : null) !== e && (Te.flags |= 1024),
      t
    );
  }
  function nc() {
    var e = Fi !== 0;
    return (Fi = 0), e;
  }
  function uc(e, t, l) {
    (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l);
  }
  function ic(e) {
    if (Ji) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), (e = e.next);
      }
      Ji = !1;
    }
    (Vl = 0), (vt = Ke = Te = null), (_n = !1), (xu = Fi = 0), (Mn = null);
  }
  function Ut() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return vt === null ? (Te.memoizedState = vt = e) : (vt = vt.next = e), vt;
  }
  function ht() {
    if (Ke === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ke.next;
    var t = vt === null ? Te.memoizedState : vt.next;
    if (t !== null) (vt = t), (Ke = e);
    else {
      if (e === null)
        throw Te.alternate === null ? Error(o(467)) : Error(o(310));
      (Ke = e),
        (e = {
          memoizedState: Ke.memoizedState,
          baseState: Ke.baseState,
          baseQueue: Ke.baseQueue,
          queue: Ke.queue,
          next: null,
        }),
        vt === null ? (Te.memoizedState = vt = e) : (vt = vt.next = e);
    }
    return vt;
  }
  function $i() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function zu(e) {
    var t = xu;
    return (
      (xu += 1),
      Mn === null && (Mn = []),
      (e = hd(Mn, e, t)),
      (t = Te),
      (vt === null ? t.memoizedState : vt.next) === null &&
        ((t = t.alternate),
        (M.H = t === null || t.memoizedState === null ? nh : gc)),
      e
    );
  }
  function ki(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return zu(e);
      if (e.$$typeof === W) return At(e);
    }
    throw Error(o(438, String(e)));
  }
  function rc(e) {
    var t = null,
      l = Te.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var n = Te.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (i) {
                return i.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = $i()), (Te.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), n = 0; n < e; n++) l[n] = qe;
    return t.index++, l;
  }
  function Ql(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Wi(e) {
    var t = ht();
    return oc(t, Ke, e);
  }
  function oc(e, t, l) {
    var n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = l;
    var i = e.baseQueue,
      c = n.pending;
    if (c !== null) {
      if (i !== null) {
        var h = i.next;
        (i.next = c.next), (c.next = h);
      }
      (t.baseQueue = i = c), (n.pending = null);
    }
    if (((c = e.baseState), i === null)) e.memoizedState = c;
    else {
      t = i.next;
      var v = (h = null),
        E = null,
        _ = t,
        G = !1;
      do {
        var V = _.lane & -536870913;
        if (V !== _.lane ? (_e & V) === V : (Vl & V) === V) {
          var N = _.revertLane;
          if (N === 0)
            E !== null &&
              (E = E.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: _.action,
                  hasEagerState: _.hasEagerState,
                  eagerState: _.eagerState,
                  next: null,
                }),
              V === xn && (G = !0);
          else if ((Vl & N) === N) {
            (_ = _.next), N === xn && (G = !0);
            continue;
          } else
            (V = {
              lane: 0,
              revertLane: _.revertLane,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null,
            }),
              E === null ? ((v = E = V), (h = c)) : (E = E.next = V),
              (Te.lanes |= N),
              (pa |= N);
          (V = _.action),
            Ia && l(c, V),
            (c = _.hasEagerState ? _.eagerState : l(c, V));
        } else
          (N = {
            lane: V,
            revertLane: _.revertLane,
            gesture: _.gesture,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null,
          }),
            E === null ? ((v = E = N), (h = c)) : (E = E.next = N),
            (Te.lanes |= V),
            (pa |= V);
        _ = _.next;
      } while (_ !== null && _ !== t);
      if (
        (E === null ? (h = c) : (E.next = v),
        !Zt(c, e.memoizedState) && ((gt = !0), G && ((l = zn), l !== null)))
      )
        throw l;
      (e.memoizedState = c),
        (e.baseState = h),
        (e.baseQueue = E),
        (n.lastRenderedState = c);
    }
    return i === null && (n.lanes = 0), [e.memoizedState, n.dispatch];
  }
  function cc(e) {
    var t = ht(),
      l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var n = l.dispatch,
      i = l.pending,
      c = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var h = (i = i.next);
      do (c = e(c, h.action)), (h = h.next);
      while (h !== i);
      Zt(c, t.memoizedState) || (gt = !0),
        (t.memoizedState = c),
        t.baseQueue === null && (t.baseState = c),
        (l.lastRenderedState = c);
    }
    return [c, n];
  }
  function Od(e, t, l) {
    var n = Te,
      i = ht(),
      c = Be;
    if (c) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var h = !Zt((Ke || i).memoizedState, l);
    if (
      (h && ((i.memoizedState = l), (gt = !0)),
      (i = i.queue),
      dc(zd.bind(null, n, i, e), [e]),
      i.getSnapshot !== t || h || (vt !== null && vt.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Un(9, { destroy: void 0 }, xd.bind(null, n, i, l, t), null),
        $e === null)
      )
        throw Error(o(349));
      c || (Vl & 127) !== 0 || Ad(n, t, l);
    }
    return l;
  }
  function Ad(e, t, l) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = Te.updateQueue),
      t === null
        ? ((t = $i()), (Te.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e));
  }
  function xd(e, t, l, n) {
    (t.value = l), (t.getSnapshot = n), wd(t) && Dd(e);
  }
  function zd(e, t, l) {
    return l(function () {
      wd(t) && Dd(e);
    });
  }
  function wd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Zt(e, l);
    } catch {
      return !0;
    }
  }
  function Dd(e) {
    var t = Qa(e, 2);
    t !== null && Gt(t, e, 2);
  }
  function sc(e) {
    var t = Ut();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Ia)) {
        yl(!0);
        try {
          l();
        } finally {
          yl(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ql,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Cd(e, t, l, n) {
    return (e.baseState = l), oc(e, Ke, typeof n == "function" ? n : Ql);
  }
  function Eg(e, t, l, n, i) {
    if (er(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var c = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (h) {
          c.listeners.push(h);
        },
      };
      M.T !== null ? l(!0) : (c.isTransition = !1),
        n(c),
        (l = t.pending),
        l === null
          ? ((c.next = t.pending = c), _d(t, c))
          : ((c.next = l.next), (t.pending = l.next = c));
    }
  }
  function _d(e, t) {
    var l = t.action,
      n = t.payload,
      i = e.state;
    if (t.isTransition) {
      var c = M.T,
        h = {};
      M.T = h;
      try {
        var v = l(i, n),
          E = M.S;
        E !== null && E(h, v), Md(e, t, v);
      } catch (_) {
        fc(e, t, _);
      } finally {
        c !== null && h.types !== null && (c.types = h.types), (M.T = c);
      }
    } else
      try {
        (c = l(i, n)), Md(e, t, c);
      } catch (_) {
        fc(e, t, _);
      }
  }
  function Md(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            Ud(e, t, n);
          },
          function (n) {
            return fc(e, t, n);
          }
        )
      : Ud(e, t, l);
  }
  function Ud(e, t, l) {
    (t.status = "fulfilled"),
      (t.value = l),
      Nd(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), _d(e, l)));
  }
  function fc(e, t, l) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do (t.status = "rejected"), (t.reason = l), Nd(t), (t = t.next);
      while (t !== n);
    }
    e.action = null;
  }
  function Nd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function jd(e, t) {
    return t;
  }
  function Ld(e, t) {
    if (Be) {
      var l = $e.formState;
      if (l !== null) {
        e: {
          var n = Te;
          if (Be) {
            if (We) {
              t: {
                for (var i = We, c = ul; i.nodeType !== 8; ) {
                  if (!c) {
                    i = null;
                    break t;
                  }
                  if (((i = rl(i.nextSibling)), i === null)) {
                    i = null;
                    break t;
                  }
                }
                (c = i.data), (i = c === "F!" || c === "F" ? i : null);
              }
              if (i) {
                (We = rl(i.nextSibling)), (n = i.data === "F!");
                break e;
              }
            }
            ra(n);
          }
          n = !1;
        }
        n && (t = l[0]);
      }
    }
    return (
      (l = Ut()),
      (l.memoizedState = l.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jd,
        lastRenderedState: t,
      }),
      (l.queue = n),
      (l = th.bind(null, Te, n)),
      (n.dispatch = l),
      (n = sc(!1)),
      (c = vc.bind(null, Te, !1, n.queue)),
      (n = Ut()),
      (i = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = i),
      (l = Eg.bind(null, Te, i, c, l)),
      (i.dispatch = l),
      (n.memoizedState = e),
      [t, l, !1]
    );
  }
  function Hd(e) {
    var t = ht();
    return Bd(t, Ke, e);
  }
  function Bd(e, t, l) {
    if (
      ((t = oc(e, t, jd)[0]),
      (e = Wi(Ql)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = zu(t);
      } catch (h) {
        throw h === wn ? Gi : h;
      }
    else n = t;
    t = ht();
    var i = t.queue,
      c = i.dispatch;
    return (
      l !== t.memoizedState &&
        ((Te.flags |= 2048),
        Un(9, { destroy: void 0 }, Tg.bind(null, i, l), null)),
      [n, c, e]
    );
  }
  function Tg(e, t) {
    e.action = t;
  }
  function qd(e) {
    var t = ht(),
      l = Ke;
    if (l !== null) return Bd(t, l, e);
    ht(), (t = t.memoizedState), (l = ht());
    var n = l.queue.dispatch;
    return (l.memoizedState = e), [t, n, !1];
  }
  function Un(e, t, l, n) {
    return (
      (e = { tag: e, create: l, deps: n, inst: t, next: null }),
      (t = Te.updateQueue),
      t === null && ((t = $i()), (Te.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((n = l.next), (l.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function Yd() {
    return ht().memoizedState;
  }
  function Pi(e, t, l, n) {
    var i = Ut();
    (Te.flags |= e),
      (i.memoizedState = Un(
        1 | t,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n
      ));
  }
  function Ii(e, t, l, n) {
    var i = ht();
    n = n === void 0 ? null : n;
    var c = i.memoizedState.inst;
    Ke !== null && n !== null && lc(n, Ke.memoizedState.deps)
      ? (i.memoizedState = Un(t, c, l, n))
      : ((Te.flags |= e), (i.memoizedState = Un(1 | t, c, l, n)));
  }
  function Gd(e, t) {
    Pi(8390656, 8, e, t);
  }
  function dc(e, t) {
    Ii(2048, 8, e, t);
  }
  function Rg(e) {
    Te.flags |= 4;
    var t = Te.updateQueue;
    if (t === null) (t = $i()), (Te.updateQueue = t), (t.events = [e]);
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function Xd(e) {
    var t = ht().memoizedState;
    return (
      Rg({ ref: t, nextImpl: e }),
      function () {
        if ((Ve & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Vd(e, t) {
    return Ii(4, 2, e, t);
  }
  function Qd(e, t) {
    return Ii(4, 4, e, t);
  }
  function Zd(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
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
  function Kd(e, t, l) {
    (l = l != null ? l.concat([e]) : null), Ii(4, 4, Zd.bind(null, t, e), l);
  }
  function hc() {}
  function Jd(e, t) {
    var l = ht();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    return t !== null && lc(t, n[1]) ? n[0] : ((l.memoizedState = [e, t]), e);
  }
  function Fd(e, t) {
    var l = ht();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    if (t !== null && lc(t, n[1])) return n[0];
    if (((n = e()), Ia)) {
      yl(!0);
      try {
        e();
      } finally {
        yl(!1);
      }
    }
    return (l.memoizedState = [n, t]), n;
  }
  function mc(e, t, l) {
    return l === void 0 || ((Vl & 1073741824) !== 0 && (_e & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = $h()), (Te.lanes |= e), (pa |= e), l);
  }
  function $d(e, t, l, n) {
    return Zt(l, t)
      ? l
      : Cn.current !== null
      ? ((e = mc(e, l, n)), Zt(e, t) || (gt = !0), e)
      : (Vl & 42) === 0 || ((Vl & 1073741824) !== 0 && (_e & 261930) === 0)
      ? ((gt = !0), (e.memoizedState = l))
      : ((e = $h()), (Te.lanes |= e), (pa |= e), t);
  }
  function kd(e, t, l, n, i) {
    var c = J.p;
    J.p = c !== 0 && 8 > c ? c : 8;
    var h = M.T,
      v = {};
    (M.T = v), vc(e, !1, t, l);
    try {
      var E = i(),
        _ = M.S;
      if (
        (_ !== null && _(v, E),
        E !== null && typeof E == "object" && typeof E.then == "function")
      ) {
        var G = gg(E, n);
        wu(e, t, G, Wt(e));
      } else wu(e, t, n, Wt(e));
    } catch (V) {
      wu(e, t, { then: function () {}, status: "rejected", reason: V }, Wt());
    } finally {
      (J.p = c),
        h !== null && v.types !== null && (h.types = v.types),
        (M.T = h);
    }
  }
  function Og() {}
  function yc(e, t, l, n) {
    if (e.tag !== 5) throw Error(o(476));
    var i = Wd(e).queue;
    kd(
      e,
      i,
      t,
      $,
      l === null
        ? Og
        : function () {
            return Pd(e), l(n);
          }
    );
  }
  function Wd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: $,
      baseState: $,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ql,
        lastRenderedState: $,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ql,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Pd(e) {
    var t = Wd(e);
    t.next === null && (t = e.alternate.memoizedState),
      wu(e, t.next.queue, {}, Wt());
  }
  function pc() {
    return At(Zu);
  }
  function Id() {
    return ht().memoizedState;
  }
  function eh() {
    return ht().memoizedState;
  }
  function Ag(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Wt();
          e = sa(l);
          var n = fa(t, e, l);
          n !== null && (Gt(n, t, l), Ru(n, t, l)),
            (t = { cache: Zo() }),
            (e.payload = t);
          return;
      }
      t = t.return;
    }
  }
  function xg(e, t, l) {
    var n = Wt();
    (l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      er(e)
        ? lh(t, l)
        : ((l = No(e, t, l, n)), l !== null && (Gt(l, e, n), ah(l, t, n)));
  }
  function th(e, t, l) {
    var n = Wt();
    wu(e, t, l, n);
  }
  function wu(e, t, l, n) {
    var i = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (er(e)) lh(t, i);
    else {
      var c = e.alternate;
      if (
        e.lanes === 0 &&
        (c === null || c.lanes === 0) &&
        ((c = t.lastRenderedReducer), c !== null)
      )
        try {
          var h = t.lastRenderedState,
            v = c(h, l);
          if (((i.hasEagerState = !0), (i.eagerState = v), Zt(v, h)))
            return Ni(e, t, i, 0), $e === null && Ui(), !1;
        } catch {}
      if (((l = No(e, t, i, n)), l !== null))
        return Gt(l, e, n), ah(l, t, n), !0;
    }
    return !1;
  }
  function vc(e, t, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: $c(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      er(e))
    ) {
      if (t) throw Error(o(479));
    } else (t = No(e, l, n, 2)), t !== null && Gt(t, e, 2);
  }
  function er(e) {
    var t = e.alternate;
    return e === Te || (t !== null && t === Te);
  }
  function lh(e, t) {
    _n = Ji = !0;
    var l = e.pending;
    l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t);
  }
  function ah(e, t, l) {
    if ((l & 4194048) !== 0) {
      var n = t.lanes;
      (n &= e.pendingLanes), (l |= n), (t.lanes = l), S(e, l);
    }
  }
  var Du = {
    readContext: At,
    use: ki,
    useCallback: rt,
    useContext: rt,
    useEffect: rt,
    useImperativeHandle: rt,
    useLayoutEffect: rt,
    useInsertionEffect: rt,
    useMemo: rt,
    useReducer: rt,
    useRef: rt,
    useState: rt,
    useDebugValue: rt,
    useDeferredValue: rt,
    useTransition: rt,
    useSyncExternalStore: rt,
    useId: rt,
    useHostTransitionStatus: rt,
    useFormState: rt,
    useActionState: rt,
    useOptimistic: rt,
    useMemoCache: rt,
    useCacheRefresh: rt,
  };
  Du.useEffectEvent = rt;
  var nh = {
      readContext: At,
      use: ki,
      useCallback: function (e, t) {
        return (Ut().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: At,
      useEffect: Gd,
      useImperativeHandle: function (e, t, l) {
        (l = l != null ? l.concat([e]) : null),
          Pi(4194308, 4, Zd.bind(null, t, e), l);
      },
      useLayoutEffect: function (e, t) {
        return Pi(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Pi(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = Ut();
        t = t === void 0 ? null : t;
        var n = e();
        if (Ia) {
          yl(!0);
          try {
            e();
          } finally {
            yl(!1);
          }
        }
        return (l.memoizedState = [n, t]), n;
      },
      useReducer: function (e, t, l) {
        var n = Ut();
        if (l !== void 0) {
          var i = l(t);
          if (Ia) {
            yl(!0);
            try {
              l(t);
            } finally {
              yl(!1);
            }
          }
        } else i = t;
        return (
          (n.memoizedState = n.baseState = i),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: i,
          }),
          (n.queue = e),
          (e = e.dispatch = xg.bind(null, Te, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Ut();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: function (e) {
        e = sc(e);
        var t = e.queue,
          l = th.bind(null, Te, t);
        return (t.dispatch = l), [e.memoizedState, l];
      },
      useDebugValue: hc,
      useDeferredValue: function (e, t) {
        var l = Ut();
        return mc(l, e, t);
      },
      useTransition: function () {
        var e = sc(!1);
        return (
          (e = kd.bind(null, Te, e.queue, !0, !1)),
          (Ut().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var n = Te,
          i = Ut();
        if (Be) {
          if (l === void 0) throw Error(o(407));
          l = l();
        } else {
          if (((l = t()), $e === null)) throw Error(o(349));
          (_e & 127) !== 0 || Ad(n, t, l);
        }
        i.memoizedState = l;
        var c = { value: l, getSnapshot: t };
        return (
          (i.queue = c),
          Gd(zd.bind(null, n, c, e), [e]),
          (n.flags |= 2048),
          Un(9, { destroy: void 0 }, xd.bind(null, n, c, l, t), null),
          l
        );
      },
      useId: function () {
        var e = Ut(),
          t = $e.identifierPrefix;
        if (Be) {
          var l = xl,
            n = Al;
          (l = (n & ~(1 << (32 - wt(n) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = Fi++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_");
        } else (l = bg++), (t = "_" + t + "r_" + l.toString(32) + "_");
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: pc,
      useFormState: Ld,
      useActionState: Ld,
      useOptimistic: function (e) {
        var t = Ut();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = vc.bind(null, Te, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: rc,
      useCacheRefresh: function () {
        return (Ut().memoizedState = Ag.bind(null, Te));
      },
      useEffectEvent: function (e) {
        var t = Ut(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((Ve & 2) !== 0) throw Error(o(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    gc = {
      readContext: At,
      use: ki,
      useCallback: Jd,
      useContext: At,
      useEffect: dc,
      useImperativeHandle: Kd,
      useInsertionEffect: Vd,
      useLayoutEffect: Qd,
      useMemo: Fd,
      useReducer: Wi,
      useRef: Yd,
      useState: function () {
        return Wi(Ql);
      },
      useDebugValue: hc,
      useDeferredValue: function (e, t) {
        var l = ht();
        return $d(l, Ke.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Wi(Ql)[0],
          t = ht().memoizedState;
        return [typeof e == "boolean" ? e : zu(e), t];
      },
      useSyncExternalStore: Od,
      useId: Id,
      useHostTransitionStatus: pc,
      useFormState: Hd,
      useActionState: Hd,
      useOptimistic: function (e, t) {
        var l = ht();
        return Cd(l, Ke, e, t);
      },
      useMemoCache: rc,
      useCacheRefresh: eh,
    };
  gc.useEffectEvent = Xd;
  var uh = {
    readContext: At,
    use: ki,
    useCallback: Jd,
    useContext: At,
    useEffect: dc,
    useImperativeHandle: Kd,
    useInsertionEffect: Vd,
    useLayoutEffect: Qd,
    useMemo: Fd,
    useReducer: cc,
    useRef: Yd,
    useState: function () {
      return cc(Ql);
    },
    useDebugValue: hc,
    useDeferredValue: function (e, t) {
      var l = ht();
      return Ke === null ? mc(l, e, t) : $d(l, Ke.memoizedState, e, t);
    },
    useTransition: function () {
      var e = cc(Ql)[0],
        t = ht().memoizedState;
      return [typeof e == "boolean" ? e : zu(e), t];
    },
    useSyncExternalStore: Od,
    useId: Id,
    useHostTransitionStatus: pc,
    useFormState: qd,
    useActionState: qd,
    useOptimistic: function (e, t) {
      var l = ht();
      return Ke !== null
        ? Cd(l, Ke, e, t)
        : ((l.baseState = e), [e, l.queue.dispatch]);
    },
    useMemoCache: rc,
    useCacheRefresh: eh,
  };
  uh.useEffectEvent = Xd;
  function bc(e, t, l, n) {
    (t = e.memoizedState),
      (l = l(n, t)),
      (l = l == null ? t : b({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Sc = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var n = Wt(),
        i = sa(n);
      (i.payload = t),
        l != null && (i.callback = l),
        (t = fa(e, i, n)),
        t !== null && (Gt(t, e, n), Ru(t, e, n));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var n = Wt(),
        i = sa(n);
      (i.tag = 1),
        (i.payload = t),
        l != null && (i.callback = l),
        (t = fa(e, i, n)),
        t !== null && (Gt(t, e, n), Ru(t, e, n));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = Wt(),
        n = sa(l);
      (n.tag = 2),
        t != null && (n.callback = t),
        (t = fa(e, n, l)),
        t !== null && (Gt(t, e, l), Ru(t, e, l));
    },
  };
  function ih(e, t, l, n, i, c, h) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, c, h)
        : t.prototype && t.prototype.isPureReactComponent
        ? !yu(l, n) || !yu(i, c)
        : !0
    );
  }
  function rh(e, t, l, n) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, n),
      t.state !== e && Sc.enqueueReplaceState(t, t.state, null);
  }
  function en(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var n in t) n !== "ref" && (l[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = b({}, l));
      for (var i in e) l[i] === void 0 && (l[i] = e[i]);
    }
    return l;
  }
  function oh(e) {
    Mi(e);
  }
  function ch(e) {
    console.error(e);
  }
  function sh(e) {
    Mi(e);
  }
  function tr(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function fh(e, t, l) {
    try {
      var n = e.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  function Ec(e, t, l) {
    return (
      (l = sa(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        tr(e, t);
      }),
      l
    );
  }
  function dh(e) {
    return (e = sa(e)), (e.tag = 3), e;
  }
  function hh(e, t, l, n) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var c = n.value;
      (e.payload = function () {
        return i(c);
      }),
        (e.callback = function () {
          fh(t, l, n);
        });
    }
    var h = l.stateNode;
    h !== null &&
      typeof h.componentDidCatch == "function" &&
      (e.callback = function () {
        fh(t, l, n),
          typeof i != "function" &&
            (va === null ? (va = new Set([this])) : va.add(this));
        var v = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: v !== null ? v : "",
        });
      });
  }
  function zg(e, t, l, n, i) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && An(t, l, i, !0),
        (l = Jt.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              il === null ? hr() : l.alternate === null && ot === 0 && (ot = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = i),
              n === Xi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([n])) : t.add(n),
                  Kc(e, n, i)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === Xi
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([n])) : l.add(n)),
                  Kc(e, n, i)),
              !1
            );
        }
        throw Error(o(435, l.tag));
      }
      return Kc(e, n, i), hr(), !1;
    }
    if (Be)
      return (
        (t = Jt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = i),
            n !== Yo && ((e = Error(o(422), { cause: n })), gu(ll(e, l))))
          : (n !== Yo && ((t = Error(o(423), { cause: n })), gu(ll(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (i &= -i),
            (e.lanes |= i),
            (n = ll(n, l)),
            (i = Ec(e.stateNode, n, i)),
            Wo(e, i),
            ot !== 4 && (ot = 2)),
        !1
      );
    var c = Error(o(520), { cause: n });
    if (
      ((c = ll(c, l)),
      Hu === null ? (Hu = [c]) : Hu.push(c),
      ot !== 4 && (ot = 2),
      t === null)
    )
      return !0;
    (n = ll(n, l)), (l = t);
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = i & -i),
            (l.lanes |= e),
            (e = Ec(l.stateNode, n, e)),
            Wo(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (c = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (c !== null &&
                  typeof c.componentDidCatch == "function" &&
                  (va === null || !va.has(c)))))
          )
            return (
              (l.flags |= 65536),
              (i &= -i),
              (l.lanes |= i),
              (i = dh(i)),
              hh(i, e, l, n),
              Wo(l, i),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Tc = Error(o(461)),
    gt = !1;
  function xt(e, t, l, n) {
    t.child = e === null ? vd(t, null, l, n) : Pa(t, e.child, l, n);
  }
  function mh(e, t, l, n, i) {
    l = l.render;
    var c = t.ref;
    if ("ref" in n) {
      var h = {};
      for (var v in n) v !== "ref" && (h[v] = n[v]);
    } else h = n;
    return (
      Fa(t),
      (n = ac(e, t, l, h, c, i)),
      (v = nc()),
      e !== null && !gt
        ? (uc(e, t, i), Zl(e, t, i))
        : (Be && v && Bo(t), (t.flags |= 1), xt(e, t, n, i), t.child)
    );
  }
  function yh(e, t, l, n, i) {
    if (e === null) {
      var c = l.type;
      return typeof c == "function" &&
        !jo(c) &&
        c.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = c), ph(e, t, c, n, i))
        : ((e = Li(l.type, null, n, t, t.mode, i)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((c = e.child), !Cc(e, i))) {
      var h = c.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : yu), l(h, n) && e.ref === t.ref)
      )
        return Zl(e, t, i);
    }
    return (
      (t.flags |= 1),
      (e = ql(c, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function ph(e, t, l, n, i) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (yu(c, n) && e.ref === t.ref)
        if (((gt = !1), (t.pendingProps = n = c), Cc(e, i)))
          (e.flags & 131072) !== 0 && (gt = !0);
        else return (t.lanes = e.lanes), Zl(e, t, i);
    }
    return Rc(e, t, l, n, i);
  }
  function vh(e, t, l, n) {
    var i = n.children,
      c = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((c = c !== null ? c.baseLanes | l : l), e !== null)) {
          for (n = t.child = e.child, i = 0; n !== null; )
            (i = i | n.lanes | n.childLanes), (n = n.sibling);
          n = i & ~c;
        } else (n = 0), (t.child = null);
        return gh(e, t, c, l, n);
      }
      if ((l & 536870912) !== 0)
        (t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Yi(t, c !== null ? c.cachePool : null),
          c !== null ? Sd(t, c) : Io(),
          Ed(t);
      else
        return (
          (n = t.lanes = 536870912),
          gh(e, t, c !== null ? c.baseLanes | l : l, l, n)
        );
    } else
      c !== null
        ? (Yi(t, c.cachePool), Sd(t, c), ha(), (t.memoizedState = null))
        : (e !== null && Yi(t, null), Io(), ha());
    return xt(e, t, i, l), t.child;
  }
  function Cu(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function gh(e, t, l, n, i) {
    var c = Jo();
    return (
      (c = c === null ? null : { parent: pt._currentValue, pool: c }),
      (t.memoizedState = { baseLanes: l, cachePool: c }),
      e !== null && Yi(t, null),
      Io(),
      Ed(t),
      e !== null && An(e, t, n, !0),
      (t.childLanes = i),
      null
    );
  }
  function lr(e, t) {
    return (
      (t = nr({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function bh(e, t, l) {
    return (
      Pa(t, e.child, null, l),
      (e = lr(t, t.pendingProps)),
      (e.flags |= 2),
      Ft(t),
      (t.memoizedState = null),
      e
    );
  }
  function wg(e, t, l) {
    var n = t.pendingProps,
      i = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (Be) {
        if (n.mode === "hidden")
          return (e = lr(t, n)), (t.lanes = 536870912), Cu(null, e);
        if (
          (tc(t),
          (e = We)
            ? ((e = _m(e, ul)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ua !== null ? { id: Al, overflow: xl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = ld(e)),
                (l.return = t),
                (t.child = l),
                (Ot = t),
                (We = null)))
            : (e = null),
          e === null)
        )
          throw ra(t);
        return (t.lanes = 536870912), null;
      }
      return lr(t, n);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var h = c.dehydrated;
      if ((tc(t), i))
        if (t.flags & 256) (t.flags &= -257), (t = bh(e, t, l));
        else if (t.memoizedState !== null)
          (t.child = e.child), (t.flags |= 128), (t = null);
        else throw Error(o(558));
      else if (
        (gt || An(e, t, l, !1), (i = (l & e.childLanes) !== 0), gt || i)
      ) {
        if (
          ((n = $e),
          n !== null && ((h = w(n, l)), h !== 0 && h !== c.retryLane))
        )
          throw ((c.retryLane = h), Qa(e, h), Gt(n, e, h), Tc);
        hr(), (t = bh(e, t, l));
      } else
        (e = c.treeContext),
          (We = rl(h.nextSibling)),
          (Ot = t),
          (Be = !0),
          (ia = null),
          (ul = !1),
          e !== null && ud(t, e),
          (t = lr(t, n)),
          (t.flags |= 4096);
      return t;
    }
    return (
      (e = ql(e.child, { mode: n.mode, children: n.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function ar(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Rc(e, t, l, n, i) {
    return (
      Fa(t),
      (l = ac(e, t, l, n, void 0, i)),
      (n = nc()),
      e !== null && !gt
        ? (uc(e, t, i), Zl(e, t, i))
        : (Be && n && Bo(t), (t.flags |= 1), xt(e, t, l, i), t.child)
    );
  }
  function Sh(e, t, l, n, i, c) {
    return (
      Fa(t),
      (t.updateQueue = null),
      (l = Rd(t, n, l, i)),
      Td(e),
      (n = nc()),
      e !== null && !gt
        ? (uc(e, t, c), Zl(e, t, c))
        : (Be && n && Bo(t), (t.flags |= 1), xt(e, t, l, c), t.child)
    );
  }
  function Eh(e, t, l, n, i) {
    if ((Fa(t), t.stateNode === null)) {
      var c = En,
        h = l.contextType;
      typeof h == "object" && h !== null && (c = At(h)),
        (c = new l(n, c)),
        (t.memoizedState =
          c.state !== null && c.state !== void 0 ? c.state : null),
        (c.updater = Sc),
        (t.stateNode = c),
        (c._reactInternals = t),
        (c = t.stateNode),
        (c.props = n),
        (c.state = t.memoizedState),
        (c.refs = {}),
        $o(t),
        (h = l.contextType),
        (c.context = typeof h == "object" && h !== null ? At(h) : En),
        (c.state = t.memoizedState),
        (h = l.getDerivedStateFromProps),
        typeof h == "function" && (bc(t, l, h, n), (c.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function" ||
          (typeof c.UNSAFE_componentWillMount != "function" &&
            typeof c.componentWillMount != "function") ||
          ((h = c.state),
          typeof c.componentWillMount == "function" && c.componentWillMount(),
          typeof c.UNSAFE_componentWillMount == "function" &&
            c.UNSAFE_componentWillMount(),
          h !== c.state && Sc.enqueueReplaceState(c, c.state, null),
          Au(t, n, c, i),
          Ou(),
          (c.state = t.memoizedState)),
        typeof c.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0);
    } else if (e === null) {
      c = t.stateNode;
      var v = t.memoizedProps,
        E = en(l, v);
      c.props = E;
      var _ = c.context,
        G = l.contextType;
      (h = En), typeof G == "object" && G !== null && (h = At(G));
      var V = l.getDerivedStateFromProps;
      (G =
        typeof V == "function" ||
        typeof c.getSnapshotBeforeUpdate == "function"),
        (v = t.pendingProps !== v),
        G ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((v || _ !== h) && rh(t, c, n, h)),
        (ca = !1);
      var N = t.memoizedState;
      (c.state = N),
        Au(t, n, c, i),
        Ou(),
        (_ = t.memoizedState),
        v || N !== _ || ca
          ? (typeof V == "function" && (bc(t, l, V, n), (_ = t.memoizedState)),
            (E = ca || ih(t, l, E, n, N, _, h))
              ? (G ||
                  (typeof c.UNSAFE_componentWillMount != "function" &&
                    typeof c.componentWillMount != "function") ||
                  (typeof c.componentWillMount == "function" &&
                    c.componentWillMount(),
                  typeof c.UNSAFE_componentWillMount == "function" &&
                    c.UNSAFE_componentWillMount()),
                typeof c.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof c.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = _)),
            (c.props = n),
            (c.state = _),
            (c.context = h),
            (n = E))
          : (typeof c.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1));
    } else {
      (c = t.stateNode),
        ko(e, t),
        (h = t.memoizedProps),
        (G = en(l, h)),
        (c.props = G),
        (V = t.pendingProps),
        (N = c.context),
        (_ = l.contextType),
        (E = En),
        typeof _ == "object" && _ !== null && (E = At(_)),
        (v = l.getDerivedStateFromProps),
        (_ =
          typeof v == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function") ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((h !== V || N !== E) && rh(t, c, n, E)),
        (ca = !1),
        (N = t.memoizedState),
        (c.state = N),
        Au(t, n, c, i),
        Ou();
      var B = t.memoizedState;
      h !== V ||
      N !== B ||
      ca ||
      (e !== null && e.dependencies !== null && Bi(e.dependencies))
        ? (typeof v == "function" && (bc(t, l, v, n), (B = t.memoizedState)),
          (G =
            ca ||
            ih(t, l, G, n, N, B, E) ||
            (e !== null && e.dependencies !== null && Bi(e.dependencies)))
            ? (_ ||
                (typeof c.UNSAFE_componentWillUpdate != "function" &&
                  typeof c.componentWillUpdate != "function") ||
                (typeof c.componentWillUpdate == "function" &&
                  c.componentWillUpdate(n, B, E),
                typeof c.UNSAFE_componentWillUpdate == "function" &&
                  c.UNSAFE_componentWillUpdate(n, B, E)),
              typeof c.componentDidUpdate == "function" && (t.flags |= 4),
              typeof c.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof c.componentDidUpdate != "function" ||
                (h === e.memoizedProps && N === e.memoizedState) ||
                (t.flags |= 4),
              typeof c.getSnapshotBeforeUpdate != "function" ||
                (h === e.memoizedProps && N === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = B)),
          (c.props = n),
          (c.state = B),
          (c.context = E),
          (n = G))
        : (typeof c.componentDidUpdate != "function" ||
            (h === e.memoizedProps && N === e.memoizedState) ||
            (t.flags |= 4),
          typeof c.getSnapshotBeforeUpdate != "function" ||
            (h === e.memoizedProps && N === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (c = n),
      ar(e, t),
      (n = (t.flags & 128) !== 0),
      c || n
        ? ((c = t.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : c.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = Pa(t, e.child, null, i)),
              (t.child = Pa(t, null, l, i)))
            : xt(e, t, l, i),
          (t.memoizedState = c.state),
          (e = t.child))
        : (e = Zl(e, t, i)),
      e
    );
  }
  function Th(e, t, l, n) {
    return Ka(), (t.flags |= 256), xt(e, t, l, n), t.child;
  }
  var Oc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Ac(e) {
    return { baseLanes: e, cachePool: fd() };
  }
  function xc(e, t, l) {
    return (e = e !== null ? e.childLanes & ~l : 0), t && (e |= kt), e;
  }
  function Rh(e, t, l) {
    var n = t.pendingProps,
      i = !1,
      c = (t.flags & 128) !== 0,
      h;
    if (
      ((h = c) ||
        (h =
          e !== null && e.memoizedState === null ? !1 : (dt.current & 2) !== 0),
      h && ((i = !0), (t.flags &= -129)),
      (h = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Be) {
        if (
          (i ? da(t) : ha(),
          (e = We)
            ? ((e = _m(e, ul)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ua !== null ? { id: Al, overflow: xl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = ld(e)),
                (l.return = t),
                (t.child = l),
                (Ot = t),
                (We = null)))
            : (e = null),
          e === null)
        )
          throw ra(t);
        return os(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
      }
      var v = n.children;
      return (
        (n = n.fallback),
        i
          ? (ha(),
            (i = t.mode),
            (v = nr({ mode: "hidden", children: v }, i)),
            (n = Za(n, i, l, null)),
            (v.return = t),
            (n.return = t),
            (v.sibling = n),
            (t.child = v),
            (n = t.child),
            (n.memoizedState = Ac(l)),
            (n.childLanes = xc(e, h, l)),
            (t.memoizedState = Oc),
            Cu(null, n))
          : (da(t), zc(t, v))
      );
    }
    var E = e.memoizedState;
    if (E !== null && ((v = E.dehydrated), v !== null)) {
      if (c)
        t.flags & 256
          ? (da(t), (t.flags &= -257), (t = wc(e, t, l)))
          : t.memoizedState !== null
          ? (ha(), (t.child = e.child), (t.flags |= 128), (t = null))
          : (ha(),
            (v = n.fallback),
            (i = t.mode),
            (n = nr({ mode: "visible", children: n.children }, i)),
            (v = Za(v, i, l, null)),
            (v.flags |= 2),
            (n.return = t),
            (v.return = t),
            (n.sibling = v),
            (t.child = n),
            Pa(t, e.child, null, l),
            (n = t.child),
            (n.memoizedState = Ac(l)),
            (n.childLanes = xc(e, h, l)),
            (t.memoizedState = Oc),
            (t = Cu(null, n)));
      else if ((da(t), os(v))) {
        if (((h = v.nextSibling && v.nextSibling.dataset), h)) var _ = h.dgst;
        (h = _),
          (n = Error(o(419))),
          (n.stack = ""),
          (n.digest = h),
          gu({ value: n, source: null, stack: null }),
          (t = wc(e, t, l));
      } else if (
        (gt || An(e, t, l, !1), (h = (l & e.childLanes) !== 0), gt || h)
      ) {
        if (
          ((h = $e),
          h !== null && ((n = w(h, l)), n !== 0 && n !== E.retryLane))
        )
          throw ((E.retryLane = n), Qa(e, n), Gt(h, e, n), Tc);
        rs(v) || hr(), (t = wc(e, t, l));
      } else
        rs(v)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = E.treeContext),
            (We = rl(v.nextSibling)),
            (Ot = t),
            (Be = !0),
            (ia = null),
            (ul = !1),
            e !== null && ud(t, e),
            (t = zc(t, n.children)),
            (t.flags |= 4096));
      return t;
    }
    return i
      ? (ha(),
        (v = n.fallback),
        (i = t.mode),
        (E = e.child),
        (_ = E.sibling),
        (n = ql(E, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = E.subtreeFlags & 65011712),
        _ !== null ? (v = ql(_, v)) : ((v = Za(v, i, l, null)), (v.flags |= 2)),
        (v.return = t),
        (n.return = t),
        (n.sibling = v),
        (t.child = n),
        Cu(null, n),
        (n = t.child),
        (v = e.child.memoizedState),
        v === null
          ? (v = Ac(l))
          : ((i = v.cachePool),
            i !== null
              ? ((E = pt._currentValue),
                (i = i.parent !== E ? { parent: E, pool: E } : i))
              : (i = fd()),
            (v = { baseLanes: v.baseLanes | l, cachePool: i })),
        (n.memoizedState = v),
        (n.childLanes = xc(e, h, l)),
        (t.memoizedState = Oc),
        Cu(e.child, n))
      : (da(t),
        (l = e.child),
        (e = l.sibling),
        (l = ql(l, { mode: "visible", children: n.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((h = t.deletions),
          h === null ? ((t.deletions = [e]), (t.flags |= 16)) : h.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function zc(e, t) {
    return (
      (t = nr({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function nr(e, t) {
    return (e = Kt(22, e, null, t)), (e.lanes = 0), e;
  }
  function wc(e, t, l) {
    return (
      Pa(t, e.child, null, l),
      (e = zc(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Oh(e, t, l) {
    e.lanes |= t;
    var n = e.alternate;
    n !== null && (n.lanes |= t), Vo(e.return, t, l);
  }
  function Dc(e, t, l, n, i, c) {
    var h = e.memoizedState;
    h === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: i,
          treeForkCount: c,
        })
      : ((h.isBackwards = t),
        (h.rendering = null),
        (h.renderingStartTime = 0),
        (h.last = n),
        (h.tail = l),
        (h.tailMode = i),
        (h.treeForkCount = c));
  }
  function Ah(e, t, l) {
    var n = t.pendingProps,
      i = n.revealOrder,
      c = n.tail;
    n = n.children;
    var h = dt.current,
      v = (h & 2) !== 0;
    if (
      (v ? ((h = (h & 1) | 2), (t.flags |= 128)) : (h &= 1),
      F(dt, h),
      xt(e, t, n, l),
      (n = Be ? vu : 0),
      !v && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Oh(e, l, t);
        else if (e.tag === 19) Oh(e, l, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    switch (i) {
      case "forwards":
        for (l = t.child, i = null; l !== null; )
          (e = l.alternate),
            e !== null && Ki(e) === null && (i = l),
            (l = l.sibling);
        (l = i),
          l === null
            ? ((i = t.child), (t.child = null))
            : ((i = l.sibling), (l.sibling = null)),
          Dc(t, !1, i, l, c, n);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && Ki(e) === null)) {
            t.child = i;
            break;
          }
          (e = i.sibling), (i.sibling = l), (l = i), (i = e);
        }
        Dc(t, !0, l, null, c, n);
        break;
      case "together":
        Dc(t, !1, null, null, void 0, n);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Zl(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (pa |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((An(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, l = ql(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (l = l.sibling = ql(e, e.pendingProps)),
          (l.return = t);
      l.sibling = null;
    }
    return t.child;
  }
  function Cc(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Bi(e)));
  }
  function Dg(e, t, l) {
    switch (t.tag) {
      case 3:
        ct(t, t.stateNode.containerInfo),
          oa(t, pt, e.memoizedState.cache),
          Ka();
        break;
      case 27:
      case 5:
        _a(t);
        break;
      case 4:
        ct(t, t.stateNode.containerInfo);
        break;
      case 10:
        oa(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return (t.flags |= 128), tc(t), null;
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (da(t), (t.flags |= 128), null)
            : (l & t.child.childLanes) !== 0
            ? Rh(e, t, l)
            : (da(t), (e = Zl(e, t, l)), e !== null ? e.sibling : null);
        da(t);
        break;
      case 19:
        var i = (e.flags & 128) !== 0;
        if (
          ((n = (l & t.childLanes) !== 0),
          n || (An(e, t, l, !1), (n = (l & t.childLanes) !== 0)),
          i)
        ) {
          if (n) return Ah(e, t, l);
          t.flags |= 128;
        }
        if (
          ((i = t.memoizedState),
          i !== null &&
            ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
          F(dt, dt.current),
          n)
        )
          break;
        return null;
      case 22:
        return (t.lanes = 0), vh(e, t, l, t.pendingProps);
      case 24:
        oa(t, pt, e.memoizedState.cache);
    }
    return Zl(e, t, l);
  }
  function xh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) gt = !0;
      else {
        if (!Cc(e, l) && (t.flags & 128) === 0) return (gt = !1), Dg(e, t, l);
        gt = (e.flags & 131072) !== 0;
      }
    else (gt = !1), Be && (t.flags & 1048576) !== 0 && nd(t, vu, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (((e = ka(t.elementType)), (t.type = e), typeof e == "function"))
            jo(e)
              ? ((n = en(e, n)), (t.tag = 1), (t = Eh(null, t, e, n, l)))
              : ((t.tag = 0), (t = Rc(null, t, e, n, l)));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === me) {
                (t.tag = 11), (t = mh(null, t, e, n, l));
                break e;
              } else if (i === z) {
                (t.tag = 14), (t = yh(null, t, e, n, l));
                break e;
              }
            }
            throw ((t = we(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return Rc(e, t, t.type, t.pendingProps, l);
      case 1:
        return (n = t.type), (i = en(n, t.pendingProps)), Eh(e, t, n, i, l);
      case 3:
        e: {
          if ((ct(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          n = t.pendingProps;
          var c = t.memoizedState;
          (i = c.element), ko(e, t), Au(t, n, null, l);
          var h = t.memoizedState;
          if (
            ((n = h.cache),
            oa(t, pt, n),
            n !== c.cache && Qo(t, [pt], l, !0),
            Ou(),
            (n = h.element),
            c.isDehydrated)
          )
            if (
              ((c = { element: n, isDehydrated: !1, cache: h.cache }),
              (t.updateQueue.baseState = c),
              (t.memoizedState = c),
              t.flags & 256)
            ) {
              t = Th(e, t, n, l);
              break e;
            } else if (n !== i) {
              (i = ll(Error(o(424)), t)), gu(i), (t = Th(e, t, n, l));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  We = rl(e.firstChild),
                  Ot = t,
                  Be = !0,
                  ia = null,
                  ul = !0,
                  l = vd(t, null, n, l),
                  t.child = l;
                l;

              )
                (l.flags = (l.flags & -3) | 4096), (l = l.sibling);
          else {
            if ((Ka(), n === i)) {
              t = Zl(e, t, l);
              break e;
            }
            xt(e, t, n, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          ar(e, t),
          e === null
            ? (l = Hm(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : Be ||
                ((l = t.type),
                (e = t.pendingProps),
                (n = Sr(ge.current).createElement(l)),
                (n[I] = t),
                (n[te] = e),
                zt(n, l, e),
                Ie(n),
                (t.stateNode = n))
            : (t.memoizedState = Hm(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState
              )),
          null
        );
      case 27:
        return (
          _a(t),
          e === null &&
            Be &&
            ((n = t.stateNode = Nm(t.type, t.pendingProps, ge.current)),
            (Ot = t),
            (ul = !0),
            (i = We),
            Ea(t.type) ? ((cs = i), (We = rl(n.firstChild))) : (We = i)),
          xt(e, t, t.pendingProps.children, l),
          ar(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Be &&
            ((i = n = We) &&
              ((n = u0(n, t.type, t.pendingProps, ul)),
              n !== null
                ? ((t.stateNode = n),
                  (Ot = t),
                  (We = rl(n.firstChild)),
                  (ul = !1),
                  (i = !0))
                : (i = !1)),
            i || ra(t)),
          _a(t),
          (i = t.type),
          (c = t.pendingProps),
          (h = e !== null ? e.memoizedProps : null),
          (n = c.children),
          ns(i, c) ? (n = null) : h !== null && ns(i, h) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((i = ac(e, t, Sg, null, null, l)), (Zu._currentValue = i)),
          ar(e, t),
          xt(e, t, n, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            Be &&
            ((e = l = We) &&
              ((l = i0(l, t.pendingProps, ul)),
              l !== null
                ? ((t.stateNode = l), (Ot = t), (We = null), (e = !0))
                : (e = !1)),
            e || ra(t)),
          null
        );
      case 13:
        return Rh(e, t, l);
      case 4:
        return (
          ct(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = Pa(t, null, n, l)) : xt(e, t, n, l),
          t.child
        );
      case 11:
        return mh(e, t, t.type, t.pendingProps, l);
      case 7:
        return xt(e, t, t.pendingProps, l), t.child;
      case 8:
        return xt(e, t, t.pendingProps.children, l), t.child;
      case 12:
        return xt(e, t, t.pendingProps.children, l), t.child;
      case 10:
        return (
          (n = t.pendingProps),
          oa(t, t.type, n.value),
          xt(e, t, n.children, l),
          t.child
        );
      case 9:
        return (
          (i = t.type._context),
          (n = t.pendingProps.children),
          Fa(t),
          (i = At(i)),
          (n = n(i)),
          (t.flags |= 1),
          xt(e, t, n, l),
          t.child
        );
      case 14:
        return yh(e, t, t.type, t.pendingProps, l);
      case 15:
        return ph(e, t, t.type, t.pendingProps, l);
      case 19:
        return Ah(e, t, l);
      case 31:
        return wg(e, t, l);
      case 22:
        return vh(e, t, l, t.pendingProps);
      case 24:
        return (
          Fa(t),
          (n = At(pt)),
          e === null
            ? ((i = Jo()),
              i === null &&
                ((i = $e),
                (c = Zo()),
                (i.pooledCache = c),
                c.refCount++,
                c !== null && (i.pooledCacheLanes |= l),
                (i = c)),
              (t.memoizedState = { parent: n, cache: i }),
              $o(t),
              oa(t, pt, i))
            : ((e.lanes & l) !== 0 && (ko(e, t), Au(t, null, null, l), Ou()),
              (i = e.memoizedState),
              (c = t.memoizedState),
              i.parent !== n
                ? ((i = { parent: n, cache: n }),
                  (t.memoizedState = i),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = i),
                  oa(t, pt, n))
                : ((n = c.cache),
                  oa(t, pt, n),
                  n !== i.cache && Qo(t, [pt], l, !0))),
          xt(e, t, t.pendingProps.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Kl(e) {
    e.flags |= 4;
  }
  function _c(e, t, l, n, i) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (i & 335544128) === i))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Ih()) e.flags |= 8192;
        else throw ((Wa = Xi), Fo);
    } else e.flags &= -16777217;
  }
  function zh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Xm(t)))
      if (Ih()) e.flags |= 8192;
      else throw ((Wa = Xi), Fo);
  }
  function ur(e, t) {
    t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? Ha() : 536870912), (e.lanes |= t), (Hn |= t));
  }
  function _u(e, t) {
    if (!Be)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; )
            t.alternate !== null && (l = t), (t = t.sibling);
          l === null ? (e.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = e.tail;
          for (var n = null; l !== null; )
            l.alternate !== null && (n = l), (l = l.sibling);
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function Pe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      n = 0;
    if (t)
      for (var i = e.child; i !== null; )
        (l |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags & 65011712),
          (n |= i.flags & 65011712),
          (i.return = e),
          (i = i.sibling);
    else
      for (i = e.child; i !== null; )
        (l |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags),
          (n |= i.flags),
          (i.return = e),
          (i = i.sibling);
    return (e.subtreeFlags |= n), (e.childLanes = l), t;
  }
  function Cg(e, t, l) {
    var n = t.pendingProps;
    switch ((qo(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Pe(t), null;
      case 1:
        return Pe(t), null;
      case 3:
        return (
          (l = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          Xl(pt),
          lt(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            (On(t)
              ? Kl(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Go())),
          Pe(t),
          null
        );
      case 26:
        var i = t.type,
          c = t.memoizedState;
        return (
          e === null
            ? (Kl(t),
              c !== null ? (Pe(t), zh(t, c)) : (Pe(t), _c(t, i, null, n, l)))
            : c
            ? c !== e.memoizedState
              ? (Kl(t), Pe(t), zh(t, c))
              : (Pe(t), (t.flags &= -16777217))
            : ((e = e.memoizedProps),
              e !== n && Kl(t),
              Pe(t),
              _c(t, i, e, n, l)),
          null
        );
      case 27:
        if (
          (sn(t),
          (l = ge.current),
          (i = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== n && Kl(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(o(166));
            return Pe(t), null;
          }
          (e = P.current),
            On(t) ? id(t) : ((e = Nm(i, n, l)), (t.stateNode = e), Kl(t));
        }
        return Pe(t), null;
      case 5:
        if ((sn(t), (i = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && Kl(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(o(166));
            return Pe(t), null;
          }
          if (((c = P.current), On(t))) id(t);
          else {
            var h = Sr(ge.current);
            switch (c) {
              case 1:
                c = h.createElementNS("http://www.w3.org/2000/svg", i);
                break;
              case 2:
                c = h.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                break;
              default:
                switch (i) {
                  case "svg":
                    c = h.createElementNS("http://www.w3.org/2000/svg", i);
                    break;
                  case "math":
                    c = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    (c = h.createElement("div")),
                      (c.innerHTML = "<script></script>"),
                      (c = c.removeChild(c.firstChild));
                    break;
                  case "select":
                    (c =
                      typeof n.is == "string"
                        ? h.createElement("select", { is: n.is })
                        : h.createElement("select")),
                      n.multiple
                        ? (c.multiple = !0)
                        : n.size && (c.size = n.size);
                    break;
                  default:
                    c =
                      typeof n.is == "string"
                        ? h.createElement(i, { is: n.is })
                        : h.createElement(i);
                }
            }
            (c[I] = t), (c[te] = n);
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6) c.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                (h.child.return = h), (h = h.child);
                continue;
              }
              if (h === t) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === t) break e;
                h = h.return;
              }
              (h.sibling.return = h.return), (h = h.sibling);
            }
            t.stateNode = c;
            e: switch ((zt(c, i, n), i)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && Kl(t);
          }
        }
        return (
          Pe(t),
          _c(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && Kl(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = ge.current), On(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (n = null),
              (i = Ot),
              i !== null)
            )
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps;
              }
            (e[I] = t),
              (e = !!(
                e.nodeValue === l ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Rm(e.nodeValue, l)
              )),
              e || ra(t, !0);
          } else (e = Sr(e).createTextNode(n)), (e[I] = t), (t.stateNode = e);
        }
        return Pe(t), null;
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((n = On(t)), l !== null)) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(o(557));
              e[I] = t;
            } else
              Ka(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Pe(t), (e = !1);
          } else
            (l = Go()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0);
          if (!e) return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return Pe(t), null;
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((i = On(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(o(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(o(317));
              i[I] = t;
            } else
              Ka(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Pe(t), (i = !1);
          } else
            (i = Go()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = i),
              (i = !0);
          if (!i) return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
        }
        return (
          Ft(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = n !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((n = t.child),
                (i = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (i = n.alternate.memoizedState.cachePool.pool),
                (c = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (c = n.memoizedState.cachePool.pool),
                c !== i && (n.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              ur(t, t.updateQueue),
              Pe(t),
              null)
        );
      case 4:
        return lt(), e === null && Ic(t.stateNode.containerInfo), Pe(t), null;
      case 10:
        return Xl(t.type), Pe(t), null;
      case 19:
        if ((q(dt), (n = t.memoizedState), n === null)) return Pe(t), null;
        if (((i = (t.flags & 128) !== 0), (c = n.rendering), c === null))
          if (i) _u(n, !1);
          else {
            if (ot !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((c = Ki(e)), c !== null)) {
                  for (
                    t.flags |= 128,
                      _u(n, !1),
                      e = c.updateQueue,
                      t.updateQueue = e,
                      ur(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;

                  )
                    td(l, e), (l = l.sibling);
                  return (
                    F(dt, (dt.current & 1) | 2),
                    Be && Yl(t, n.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            n.tail !== null &&
              st() > sr &&
              ((t.flags |= 128), (i = !0), _u(n, !1), (t.lanes = 4194304));
          }
        else {
          if (!i)
            if (((e = Ki(c)), e !== null)) {
              if (
                ((t.flags |= 128),
                (i = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                ur(t, e),
                _u(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !c.alternate &&
                  !Be)
              )
                return Pe(t), null;
            } else
              2 * st() - n.renderingStartTime > sr &&
                l !== 536870912 &&
                ((t.flags |= 128), (i = !0), _u(n, !1), (t.lanes = 4194304));
          n.isBackwards
            ? ((c.sibling = t.child), (t.child = c))
            : ((e = n.last),
              e !== null ? (e.sibling = c) : (t.child = c),
              (n.last = c));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = st()),
            (e.sibling = null),
            (l = dt.current),
            F(dt, i ? (l & 1) | 2 : l & 1),
            Be && Yl(t, n.treeForkCount),
            e)
          : (Pe(t), null);
      case 22:
      case 23:
        return (
          Ft(t),
          ec(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Pe(t),
          (l = t.updateQueue),
          l !== null && ur(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== l && (t.flags |= 2048),
          e !== null && q($a),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          Xl(pt),
          Pe(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function _g(e, t) {
    switch ((qo(t), t.tag)) {
      case 1:
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Xl(pt),
          lt(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if ((Ft(t), t.alternate === null)) throw Error(o(340));
          Ka();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (Ft(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Ka();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return q(dt), null;
      case 4:
        return lt(), null;
      case 10:
        return Xl(t.type), null;
      case 22:
      case 23:
        return (
          Ft(t),
          ec(),
          e !== null && q($a),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return Xl(pt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wh(e, t) {
    switch ((qo(t), t.tag)) {
      case 3:
        Xl(pt), lt();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        lt();
        break;
      case 31:
        t.memoizedState !== null && Ft(t);
        break;
      case 13:
        Ft(t);
        break;
      case 19:
        q(dt);
        break;
      case 10:
        Xl(t.type);
        break;
      case 22:
      case 23:
        Ft(t), ec(), e !== null && q($a);
        break;
      case 24:
        Xl(pt);
    }
  }
  function Mu(e, t) {
    try {
      var l = t.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            n = void 0;
            var c = l.create,
              h = l.inst;
            (n = c()), (h.destroy = n);
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (v) {
      Ze(t, t.return, v);
    }
  }
  function ma(e, t, l) {
    try {
      var n = t.updateQueue,
        i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var c = i.next;
        n = c;
        do {
          if ((n.tag & e) === e) {
            var h = n.inst,
              v = h.destroy;
            if (v !== void 0) {
              (h.destroy = void 0), (i = t);
              var E = l,
                _ = v;
              try {
                _();
              } catch (G) {
                Ze(i, E, G);
              }
            }
          }
          n = n.next;
        } while (n !== c);
      }
    } catch (G) {
      Ze(t, t.return, G);
    }
  }
  function Dh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        bd(t, l);
      } catch (n) {
        Ze(e, e.return, n);
      }
    }
  }
  function Ch(e, t, l) {
    (l.props = en(e.type, e.memoizedProps)), (l.state = e.memoizedState);
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ze(e, t, n);
    }
  }
  function Uu(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(n)) : (l.current = n);
      }
    } catch (i) {
      Ze(e, t, i);
    }
  }
  function zl(e, t) {
    var l = e.ref,
      n = e.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (i) {
          Ze(e, t, i);
        } finally {
          (e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Ze(e, t, i);
        }
      else l.current = null;
  }
  function _h(e) {
    var t = e.type,
      l = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break e;
        case "img":
          l.src ? (n.src = l.src) : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (i) {
      Ze(e, e.return, i);
    }
  }
  function Mc(e, t, l) {
    try {
      var n = e.stateNode;
      Ig(n, e.type, l, t), (n[te] = t);
    } catch (i) {
      Ze(e, e.return, i);
    }
  }
  function Mh(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Ea(e.type)) ||
      e.tag === 4
    );
  }
  function Uc(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Mh(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && Ea(e.type)) ||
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
  function Nc(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      (e = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
              ? l.ownerDocument.body
              : l
            ).insertBefore(e, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l),
            t.appendChild(e),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = Hl));
    else if (
      n !== 4 &&
      (n === 27 && Ea(e.type) && ((l = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Nc(e, t, l), e = e.sibling; e !== null; )
        Nc(e, t, l), (e = e.sibling);
  }
  function ir(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      (e = e.stateNode), t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (
      n !== 4 &&
      (n === 27 && Ea(e.type) && (l = e.stateNode), (e = e.child), e !== null)
    )
      for (ir(e, t, l), e = e.sibling; e !== null; )
        ir(e, t, l), (e = e.sibling);
  }
  function Uh(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var n = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      zt(t, n, l), (t[I] = e), (t[te] = l);
    } catch (c) {
      Ze(e, e.return, c);
    }
  }
  var Jl = !1,
    bt = !1,
    jc = !1,
    Nh = typeof WeakSet == "function" ? WeakSet : Set,
    Tt = null;
  function Mg(e, t) {
    if (((e = e.containerInfo), (ls = zr), (e = Kf(e)), wo(e))) {
      if ("selectionStart" in e)
        var l = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          l = ((l = e.ownerDocument) && l.defaultView) || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var i = n.anchorOffset,
              c = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, c.nodeType;
            } catch {
              l = null;
              break e;
            }
            var h = 0,
              v = -1,
              E = -1,
              _ = 0,
              G = 0,
              V = e,
              N = null;
            t: for (;;) {
              for (
                var B;
                V !== l || (i !== 0 && V.nodeType !== 3) || (v = h + i),
                  V !== c || (n !== 0 && V.nodeType !== 3) || (E = h + n),
                  V.nodeType === 3 && (h += V.nodeValue.length),
                  (B = V.firstChild) !== null;

              )
                (N = V), (V = B);
              for (;;) {
                if (V === e) break t;
                if (
                  (N === l && ++_ === i && (v = h),
                  N === c && ++G === n && (E = h),
                  (B = V.nextSibling) !== null)
                )
                  break;
                (V = N), (N = V.parentNode);
              }
              V = B;
            }
            l = v === -1 || E === -1 ? null : { start: v, end: E };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      as = { focusedElem: e, selectionRange: l }, zr = !1, Tt = t;
      Tt !== null;

    )
      if (
        ((t = Tt), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        (e.return = t), (Tt = e);
      else
        for (; Tt !== null; ) {
          switch (((t = Tt), (c = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (l = 0; l < e.length; l++)
                  (i = e[l]), (i.ref.impl = i.nextImpl);
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                (e = void 0),
                  (l = t),
                  (i = c.memoizedProps),
                  (c = c.memoizedState),
                  (n = l.stateNode);
                try {
                  var le = en(l.type, i);
                  (e = n.getSnapshotBeforeUpdate(le, c)),
                    (n.__reactInternalSnapshotBeforeUpdate = e);
                } catch (he) {
                  Ze(l, l.return, he);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (l = e.nodeType), l === 9)
                )
                  is(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      is(e);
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
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (Tt = e);
            break;
          }
          Tt = t.return;
        }
  }
  function jh(e, t, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        $l(e, l), n & 4 && Mu(5, l);
        break;
      case 1:
        if (($l(e, l), n & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (h) {
              Ze(l, l.return, h);
            }
          else {
            var i = en(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (h) {
              Ze(l, l.return, h);
            }
          }
        n & 64 && Dh(l), n & 512 && Uu(l, l.return);
        break;
      case 3:
        if (($l(e, l), n & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            bd(e, t);
          } catch (h) {
            Ze(l, l.return, h);
          }
        }
        break;
      case 27:
        t === null && n & 4 && Uh(l);
      case 26:
      case 5:
        $l(e, l), t === null && n & 4 && _h(l), n & 512 && Uu(l, l.return);
        break;
      case 12:
        $l(e, l);
        break;
      case 31:
        $l(e, l), n & 4 && Bh(e, l);
        break;
      case 13:
        $l(e, l),
          n & 4 && qh(e, l),
          n & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = Gg.bind(null, l)), r0(e, l))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Jl), !n)) {
          (t = (t !== null && t.memoizedState !== null) || bt), (i = Jl);
          var c = bt;
          (Jl = n),
            (bt = t) && !c ? kl(e, l, (l.subtreeFlags & 8772) !== 0) : $l(e, l),
            (Jl = i),
            (bt = c);
        }
        break;
      case 30:
        break;
      default:
        $l(e, l);
    }
  }
  function Lh(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), Lh(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && ut(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  var et = null,
    Ht = !1;
  function Fl(e, t, l) {
    for (l = l.child; l !== null; ) Hh(e, t, l), (l = l.sibling);
  }
  function Hh(e, t, l) {
    if (at && typeof at.onCommitFiberUnmount == "function")
      try {
        at.onCommitFiberUnmount(Ua, l);
      } catch {}
    switch (l.tag) {
      case 26:
        bt || zl(l, t),
          Fl(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l));
        break;
      case 27:
        bt || zl(l, t);
        var n = et,
          i = Ht;
        Ea(l.type) && ((et = l.stateNode), (Ht = !1)),
          Fl(e, t, l),
          Xu(l.stateNode),
          (et = n),
          (Ht = i);
        break;
      case 5:
        bt || zl(l, t);
      case 6:
        if (
          ((n = et),
          (i = Ht),
          (et = null),
          Fl(e, t, l),
          (et = n),
          (Ht = i),
          et !== null)
        )
          if (Ht)
            try {
              (et.nodeType === 9
                ? et.body
                : et.nodeName === "HTML"
                ? et.ownerDocument.body
                : et
              ).removeChild(l.stateNode);
            } catch (c) {
              Ze(l, t, c);
            }
          else
            try {
              et.removeChild(l.stateNode);
            } catch (c) {
              Ze(l, t, c);
            }
        break;
      case 18:
        et !== null &&
          (Ht
            ? ((e = et),
              Dm(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e,
                l.stateNode
              ),
              Zn(e))
            : Dm(et, l.stateNode));
        break;
      case 4:
        (n = et),
          (i = Ht),
          (et = l.stateNode.containerInfo),
          (Ht = !0),
          Fl(e, t, l),
          (et = n),
          (Ht = i);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ma(2, l, t), bt || ma(4, l, t), Fl(e, t, l);
        break;
      case 1:
        bt ||
          (zl(l, t),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && Ch(l, t, n)),
          Fl(e, t, l);
        break;
      case 21:
        Fl(e, t, l);
        break;
      case 22:
        (bt = (n = bt) || l.memoizedState !== null), Fl(e, t, l), (bt = n);
        break;
      default:
        Fl(e, t, l);
    }
  }
  function Bh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Zn(e);
      } catch (l) {
        Ze(t, t.return, l);
      }
    }
  }
  function qh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Zn(e);
      } catch (l) {
        Ze(t, t.return, l);
      }
  }
  function Ug(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Nh()), t;
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Nh()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function rr(e, t) {
    var l = Ug(e);
    t.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var i = Xg.bind(null, e, n);
        n.then(i, i);
      }
    });
  }
  function Bt(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var i = l[n],
          c = e,
          h = t,
          v = h;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (Ea(v.type)) {
                (et = v.stateNode), (Ht = !1);
                break e;
              }
              break;
            case 5:
              (et = v.stateNode), (Ht = !1);
              break e;
            case 3:
            case 4:
              (et = v.stateNode.containerInfo), (Ht = !0);
              break e;
          }
          v = v.return;
        }
        if (et === null) throw Error(o(160));
        Hh(c, h, i),
          (et = null),
          (Ht = !1),
          (c = i.alternate),
          c !== null && (c.return = null),
          (i.return = null);
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) Yh(t, e), (t = t.sibling);
  }
  var Sl = null;
  function Yh(e, t) {
    var l = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Bt(t, e),
          qt(e),
          n & 4 && (ma(3, e, e.return), Mu(3, e), ma(5, e, e.return));
        break;
      case 1:
        Bt(t, e),
          qt(e),
          n & 512 && (bt || l === null || zl(l, l.return)),
          n & 64 &&
            Jl &&
            ((e = e.updateQueue),
            e !== null &&
              ((n = e.callbacks),
              n !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? n : l.concat(n)))));
        break;
      case 26:
        var i = Sl;
        if (
          (Bt(t, e),
          qt(e),
          n & 512 && (bt || l === null || zl(l, l.return)),
          n & 4)
        ) {
          var c = l !== null ? l.memoizedState : null;
          if (((n = e.memoizedState), l === null))
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  (n = e.type),
                    (l = e.memoizedProps),
                    (i = i.ownerDocument || i);
                  t: switch (n) {
                    case "title":
                      (c = i.getElementsByTagName("title")[0]),
                        (!c ||
                          c[nt] ||
                          c[I] ||
                          c.namespaceURI === "http://www.w3.org/2000/svg" ||
                          c.hasAttribute("itemprop")) &&
                          ((c = i.createElement(n)),
                          i.head.insertBefore(
                            c,
                            i.querySelector("head > title")
                          )),
                        zt(c, n, l),
                        (c[I] = e),
                        Ie(c),
                        (n = c);
                      break e;
                    case "link":
                      var h = Ym("link", "href", i).get(n + (l.href || ""));
                      if (h) {
                        for (var v = 0; v < h.length; v++)
                          if (
                            ((c = h[v]),
                            c.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              c.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              c.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              c.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            h.splice(v, 1);
                            break t;
                          }
                      }
                      (c = i.createElement(n)),
                        zt(c, n, l),
                        i.head.appendChild(c);
                      break;
                    case "meta":
                      if (
                        (h = Ym("meta", "content", i).get(
                          n + (l.content || "")
                        ))
                      ) {
                        for (v = 0; v < h.length; v++)
                          if (
                            ((c = h[v]),
                            c.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              c.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              c.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              c.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              c.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            h.splice(v, 1);
                            break t;
                          }
                      }
                      (c = i.createElement(n)),
                        zt(c, n, l),
                        i.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, n));
                  }
                  (c[I] = e), Ie(c), (n = c);
                }
                e.stateNode = n;
              } else Gm(i, e.type, e.stateNode);
            else e.stateNode = qm(i, n, e.memoizedProps);
          else
            c !== n
              ? (c === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : c.count--,
                n === null
                  ? Gm(i, e.type, e.stateNode)
                  : qm(i, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                Mc(e, e.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        Bt(t, e),
          qt(e),
          n & 512 && (bt || l === null || zl(l, l.return)),
          l !== null && n & 4 && Mc(e, e.memoizedProps, l.memoizedProps);
        break;
      case 5:
        if (
          (Bt(t, e),
          qt(e),
          n & 512 && (bt || l === null || zl(l, l.return)),
          e.flags & 32)
        ) {
          i = e.stateNode;
          try {
            mn(i, "");
          } catch (le) {
            Ze(e, e.return, le);
          }
        }
        n & 4 &&
          e.stateNode != null &&
          ((i = e.memoizedProps), Mc(e, i, l !== null ? l.memoizedProps : i)),
          n & 1024 && (jc = !0);
        break;
      case 6:
        if ((Bt(t, e), qt(e), n & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          (n = e.memoizedProps), (l = e.stateNode);
          try {
            l.nodeValue = n;
          } catch (le) {
            Ze(e, e.return, le);
          }
        }
        break;
      case 3:
        if (
          ((Rr = null),
          (i = Sl),
          (Sl = Er(t.containerInfo)),
          Bt(t, e),
          (Sl = i),
          qt(e),
          n & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Zn(t.containerInfo);
          } catch (le) {
            Ze(e, e.return, le);
          }
        jc && ((jc = !1), Gh(e));
        break;
      case 4:
        (n = Sl),
          (Sl = Er(e.stateNode.containerInfo)),
          Bt(t, e),
          qt(e),
          (Sl = n);
        break;
      case 12:
        Bt(t, e), qt(e);
        break;
      case 31:
        Bt(t, e),
          qt(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), rr(e, n)));
        break;
      case 13:
        Bt(t, e),
          qt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (cr = st()),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), rr(e, n)));
        break;
      case 22:
        i = e.memoizedState !== null;
        var E = l !== null && l.memoizedState !== null,
          _ = Jl,
          G = bt;
        if (
          ((Jl = _ || i),
          (bt = G || E),
          Bt(t, e),
          (bt = G),
          (Jl = _),
          qt(e),
          n & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = i ? t._visibility & -2 : t._visibility | 1,
              i && (l === null || E || Jl || bt || tn(e)),
              l = null,
              t = e;
            ;

          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                E = l = t;
                try {
                  if (((c = E.stateNode), i))
                    (h = c.style),
                      typeof h.setProperty == "function"
                        ? h.setProperty("display", "none", "important")
                        : (h.display = "none");
                  else {
                    v = E.stateNode;
                    var V = E.memoizedProps.style,
                      N =
                        V != null && V.hasOwnProperty("display")
                          ? V.display
                          : null;
                    v.style.display =
                      N == null || typeof N == "boolean" ? "" : ("" + N).trim();
                  }
                } catch (le) {
                  Ze(E, E.return, le);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                E = t;
                try {
                  E.stateNode.nodeValue = i ? "" : E.memoizedProps;
                } catch (le) {
                  Ze(E, E.return, le);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                E = t;
                try {
                  var B = E.stateNode;
                  i ? Cm(B, !0) : Cm(E.stateNode, !1);
                } catch (le) {
                  Ze(E, E.return, le);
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
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              l === t && (l = null), (t = t.return);
            }
            l === t && (l = null),
              (t.sibling.return = t.return),
              (t = t.sibling);
          }
        n & 4 &&
          ((n = e.updateQueue),
          n !== null &&
            ((l = n.retryQueue),
            l !== null && ((n.retryQueue = null), rr(e, l))));
        break;
      case 19:
        Bt(t, e),
          qt(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), rr(e, n)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Bt(t, e), qt(e);
    }
  }
  function qt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, n = e.return; n !== null; ) {
          if (Mh(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var i = l.stateNode,
              c = Uc(e);
            ir(e, c, i);
            break;
          case 5:
            var h = l.stateNode;
            l.flags & 32 && (mn(h, ""), (l.flags &= -33));
            var v = Uc(e);
            ir(e, v, h);
            break;
          case 3:
          case 4:
            var E = l.stateNode.containerInfo,
              _ = Uc(e);
            Nc(e, _, E);
            break;
          default:
            throw Error(o(161));
        }
      } catch (G) {
        Ze(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Gh(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling);
      }
  }
  function $l(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) jh(e, t.alternate, t), (t = t.sibling);
  }
  function tn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ma(4, t, t.return), tn(t);
          break;
        case 1:
          zl(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && Ch(t, t.return, l),
            tn(t);
          break;
        case 27:
          Xu(t.stateNode);
        case 26:
        case 5:
          zl(t, t.return), tn(t);
          break;
        case 22:
          t.memoizedState === null && tn(t);
          break;
        case 30:
          tn(t);
          break;
        default:
          tn(t);
      }
      e = e.sibling;
    }
  }
  function kl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var n = t.alternate,
        i = e,
        c = t,
        h = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          kl(i, c, l), Mu(4, c);
          break;
        case 1:
          if (
            (kl(i, c, l),
            (n = c),
            (i = n.stateNode),
            typeof i.componentDidMount == "function")
          )
            try {
              i.componentDidMount();
            } catch (_) {
              Ze(n, n.return, _);
            }
          if (((n = c), (i = n.updateQueue), i !== null)) {
            var v = n.stateNode;
            try {
              var E = i.shared.hiddenCallbacks;
              if (E !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < E.length; i++)
                  gd(E[i], v);
            } catch (_) {
              Ze(n, n.return, _);
            }
          }
          l && h & 64 && Dh(c), Uu(c, c.return);
          break;
        case 27:
          Uh(c);
        case 26:
        case 5:
          kl(i, c, l), l && n === null && h & 4 && _h(c), Uu(c, c.return);
          break;
        case 12:
          kl(i, c, l);
          break;
        case 31:
          kl(i, c, l), l && h & 4 && Bh(i, c);
          break;
        case 13:
          kl(i, c, l), l && h & 4 && qh(i, c);
          break;
        case 22:
          c.memoizedState === null && kl(i, c, l), Uu(c, c.return);
          break;
        case 30:
          break;
        default:
          kl(i, c, l);
      }
      t = t.sibling;
    }
  }
  function Lc(e, t) {
    var l = null;
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && bu(l));
  }
  function Hc(e, t) {
    (e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && bu(e));
  }
  function El(e, t, l, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Xh(e, t, l, n), (t = t.sibling);
  }
  function Xh(e, t, l, n) {
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        El(e, t, l, n), i & 2048 && Mu(9, t);
        break;
      case 1:
        El(e, t, l, n);
        break;
      case 3:
        El(e, t, l, n),
          i & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && bu(e)));
        break;
      case 12:
        if (i & 2048) {
          El(e, t, l, n), (e = t.stateNode);
          try {
            var c = t.memoizedProps,
              h = c.id,
              v = c.onPostCommit;
            typeof v == "function" &&
              v(
                h,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0
              );
          } catch (E) {
            Ze(t, t.return, E);
          }
        } else El(e, t, l, n);
        break;
      case 31:
        El(e, t, l, n);
        break;
      case 13:
        El(e, t, l, n);
        break;
      case 23:
        break;
      case 22:
        (c = t.stateNode),
          (h = t.alternate),
          t.memoizedState !== null
            ? c._visibility & 2
              ? El(e, t, l, n)
              : Nu(e, t)
            : c._visibility & 2
            ? El(e, t, l, n)
            : ((c._visibility |= 2),
              Nn(e, t, l, n, (t.subtreeFlags & 10256) !== 0 || !1)),
          i & 2048 && Lc(h, t);
        break;
      case 24:
        El(e, t, l, n), i & 2048 && Hc(t.alternate, t);
        break;
      default:
        El(e, t, l, n);
    }
  }
  function Nn(e, t, l, n, i) {
    for (
      i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;

    ) {
      var c = e,
        h = t,
        v = l,
        E = n,
        _ = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          Nn(c, h, v, E, i), Mu(8, h);
          break;
        case 23:
          break;
        case 22:
          var G = h.stateNode;
          h.memoizedState !== null
            ? G._visibility & 2
              ? Nn(c, h, v, E, i)
              : Nu(c, h)
            : ((G._visibility |= 2), Nn(c, h, v, E, i)),
            i && _ & 2048 && Lc(h.alternate, h);
          break;
        case 24:
          Nn(c, h, v, E, i), i && _ & 2048 && Hc(h.alternate, h);
          break;
        default:
          Nn(c, h, v, E, i);
      }
      t = t.sibling;
    }
  }
  function Nu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e,
          n = t,
          i = n.flags;
        switch (n.tag) {
          case 22:
            Nu(l, n), i & 2048 && Lc(n.alternate, n);
            break;
          case 24:
            Nu(l, n), i & 2048 && Hc(n.alternate, n);
            break;
          default:
            Nu(l, n);
        }
        t = t.sibling;
      }
  }
  var ju = 8192;
  function jn(e, t, l) {
    if (e.subtreeFlags & ju)
      for (e = e.child; e !== null; ) Vh(e, t, l), (e = e.sibling);
  }
  function Vh(e, t, l) {
    switch (e.tag) {
      case 26:
        jn(e, t, l),
          e.flags & ju &&
            e.memoizedState !== null &&
            b0(l, Sl, e.memoizedState, e.memoizedProps);
        break;
      case 5:
        jn(e, t, l);
        break;
      case 3:
      case 4:
        var n = Sl;
        (Sl = Er(e.stateNode.containerInfo)), jn(e, t, l), (Sl = n);
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = ju), (ju = 16777216), jn(e, t, l), (ju = n))
            : jn(e, t, l));
        break;
      default:
        jn(e, t, l);
    }
  }
  function Qh(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do (t = e.sibling), (e.sibling = null), (e = t);
      while (e !== null);
    }
  }
  function Lu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          (Tt = n), Kh(n, e);
        }
      Qh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) Zh(e), (e = e.sibling);
  }
  function Zh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Lu(e), e.flags & 2048 && ma(9, e, e.return);
        break;
      case 3:
        Lu(e);
        break;
      case 12:
        Lu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), or(e))
          : Lu(e);
        break;
      default:
        Lu(e);
    }
  }
  function or(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          (Tt = n), Kh(n, e);
        }
      Qh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          ma(8, t, t.return), or(t);
          break;
        case 22:
          (l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), or(t));
          break;
        default:
          or(t);
      }
      e = e.sibling;
    }
  }
  function Kh(e, t) {
    for (; Tt !== null; ) {
      var l = Tt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ma(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          bu(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) (n.return = l), (Tt = n);
      else
        e: for (l = e; Tt !== null; ) {
          n = Tt;
          var i = n.sibling,
            c = n.return;
          if ((Lh(n), n === l)) {
            Tt = null;
            break e;
          }
          if (i !== null) {
            (i.return = c), (Tt = i);
            break e;
          }
          Tt = c;
        }
    }
  }
  var Ng = {
      getCacheForType: function (e) {
        var t = At(pt),
          l = t.data.get(e);
        return l === void 0 && ((l = e()), t.data.set(e, l)), l;
      },
      cacheSignal: function () {
        return At(pt).controller.signal;
      },
    },
    jg = typeof WeakMap == "function" ? WeakMap : Map,
    Ve = 0,
    $e = null,
    De = null,
    _e = 0,
    Qe = 0,
    $t = null,
    ya = !1,
    Ln = !1,
    Bc = !1,
    Wl = 0,
    ot = 0,
    pa = 0,
    ln = 0,
    qc = 0,
    kt = 0,
    Hn = 0,
    Hu = null,
    Yt = null,
    Yc = !1,
    cr = 0,
    Jh = 0,
    sr = 1 / 0,
    fr = null,
    va = null,
    St = 0,
    ga = null,
    Bn = null,
    Pl = 0,
    Gc = 0,
    Xc = null,
    Fh = null,
    Bu = 0,
    Vc = null;
  function Wt() {
    return (Ve & 2) !== 0 && _e !== 0 ? _e & -_e : M.T !== null ? $c() : k();
  }
  function $h() {
    if (kt === 0)
      if ((_e & 536870912) === 0 || Be) {
        var e = Na;
        (Na <<= 1), (Na & 3932160) === 0 && (Na = 262144), (kt = e);
      } else kt = 536870912;
    return (e = Jt.current), e !== null && (e.flags |= 32), kt;
  }
  function Gt(e, t, l) {
    ((e === $e && (Qe === 2 || Qe === 9)) || e.cancelPendingCommit !== null) &&
      (qn(e, 0), ba(e, _e, kt, !1)),
      aa(e, l),
      ((Ve & 2) === 0 || e !== $e) &&
        (e === $e &&
          ((Ve & 2) === 0 && (ln |= l), ot === 4 && ba(e, _e, kt, !1)),
        wl(e));
  }
  function kh(e, t, l) {
    if ((Ve & 6) !== 0) throw Error(o(327));
    var n = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || La(e, t),
      i = n ? Bg(e, t) : Zc(e, t, !0),
      c = n;
    do {
      if (i === 0) {
        Ln && !n && ba(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), c && !Lg(l))) {
          (i = Zc(e, t, !1)), (c = !1);
          continue;
        }
        if (i === 2) {
          if (((c = t), e.errorRecoveryDisabledLanes & c)) var h = 0;
          else
            (h = e.pendingLanes & -536870913),
              (h = h !== 0 ? h : h & 536870912 ? 536870912 : 0);
          if (h !== 0) {
            t = h;
            e: {
              var v = e;
              i = Hu;
              var E = v.current.memoizedState.isDehydrated;
              if ((E && (qn(v, h).flags |= 256), (h = Zc(v, h, !1)), h !== 2)) {
                if (Bc && !E) {
                  (v.errorRecoveryDisabledLanes |= c), (ln |= c), (i = 4);
                  break e;
                }
                (c = Yt),
                  (Yt = i),
                  c !== null && (Yt === null ? (Yt = c) : Yt.push.apply(Yt, c));
              }
              i = h;
            }
            if (((c = !1), i !== 2)) continue;
          }
        }
        if (i === 1) {
          qn(e, 0), ba(e, t, 0, !0);
          break;
        }
        e: {
          switch (((n = e), (c = i), c)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              ba(n, t, kt, !ya);
              break e;
            case 2:
              Yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((i = cr + 300 - st()), 10 < i)) {
            if ((ba(n, t, kt, !ya), ja(n, 0, !0) !== 0)) break e;
            (Pl = t),
              (n.timeoutHandle = zm(
                Wh.bind(
                  null,
                  n,
                  l,
                  Yt,
                  fr,
                  Yc,
                  t,
                  kt,
                  ln,
                  Hn,
                  ya,
                  c,
                  "Throttled",
                  -0,
                  0
                ),
                i
              ));
            break e;
          }
          Wh(n, l, Yt, fr, Yc, t, kt, ln, Hn, ya, c, null, -0, 0);
        }
      }
      break;
    } while (!0);
    wl(e);
  }
  function Wh(e, t, l, n, i, c, h, v, E, _, G, V, N, B) {
    if (
      ((e.timeoutHandle = -1),
      (V = t.subtreeFlags),
      V & 8192 || (V & 16785408) === 16785408)
    ) {
      (V = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Hl,
      }),
        Vh(t, c, V);
      var le =
        (c & 62914560) === c ? cr - st() : (c & 4194048) === c ? Jh - st() : 0;
      if (((le = S0(V, le)), le !== null)) {
        (Pl = c),
          (e.cancelPendingCommit = le(
            um.bind(null, e, t, c, l, n, i, h, v, E, G, V, null, N, B)
          )),
          ba(e, c, h, !_);
        return;
      }
    }
    um(e, t, c, l, n, i, h, v, E);
  }
  function Lg(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var n = 0; n < l.length; n++) {
          var i = l[n],
            c = i.getSnapshot;
          i = i.value;
          try {
            if (!Zt(c(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        (l.return = t), (t = l);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function ba(e, t, l, n) {
    (t &= ~qc),
      (t &= ~ln),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes);
    for (var i = t; 0 < i; ) {
      var c = 31 - wt(i),
        h = 1 << c;
      (n[c] = -1), (i &= ~h);
    }
    l !== 0 && Ti(e, l, t);
  }
  function dr() {
    return (Ve & 6) === 0 ? (qu(0), !1) : !0;
  }
  function Qc() {
    if (De !== null) {
      if (Qe === 0) var e = De.return;
      else (e = De), (Gl = Ja = null), ic(e), (Dn = null), (Eu = 0), (e = De);
      for (; e !== null; ) wh(e.alternate, e), (e = e.return);
      De = null;
    }
  }
  function qn(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && ((e.timeoutHandle = -1), l0(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (Pl = 0),
      Qc(),
      ($e = e),
      (De = l = ql(e.current, null)),
      (_e = t),
      (Qe = 0),
      ($t = null),
      (ya = !1),
      (Ln = La(e, t)),
      (Bc = !1),
      (Hn = kt = qc = ln = pa = ot = 0),
      (Yt = Hu = null),
      (Yc = !1),
      (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - wt(n),
          c = 1 << i;
        (t |= e[i]), (n &= ~c);
      }
    return (Wl = t), Ui(), l;
  }
  function Ph(e, t) {
    (Te = null),
      (M.H = Du),
      t === wn || t === Gi
        ? ((t = md()), (Qe = 3))
        : t === Fo
        ? ((t = md()), (Qe = 4))
        : (Qe =
            t === Tc
              ? 8
              : t !== null &&
                typeof t == "object" &&
                typeof t.then == "function"
              ? 6
              : 1),
      ($t = t),
      De === null && ((ot = 1), tr(e, ll(t, e.current)));
  }
  function Ih() {
    var e = Jt.current;
    return e === null
      ? !0
      : (_e & 4194048) === _e
      ? il === null
      : (_e & 62914560) === _e || (_e & 536870912) !== 0
      ? e === il
      : !1;
  }
  function em() {
    var e = M.H;
    return (M.H = Du), e === null ? Du : e;
  }
  function tm() {
    var e = M.A;
    return (M.A = Ng), e;
  }
  function hr() {
    (ot = 4),
      ya || ((_e & 4194048) !== _e && Jt.current !== null) || (Ln = !0),
      ((pa & 134217727) === 0 && (ln & 134217727) === 0) ||
        $e === null ||
        ba($e, _e, kt, !1);
  }
  function Zc(e, t, l) {
    var n = Ve;
    Ve |= 2;
    var i = em(),
      c = tm();
    ($e !== e || _e !== t) && ((fr = null), qn(e, t)), (t = !1);
    var h = ot;
    e: do
      try {
        if (Qe !== 0 && De !== null) {
          var v = De,
            E = $t;
          switch (Qe) {
            case 8:
              Qc(), (h = 6);
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Jt.current === null && (t = !0);
              var _ = Qe;
              if (((Qe = 0), ($t = null), Yn(e, v, E, _), l && Ln)) {
                h = 0;
                break e;
              }
              break;
            default:
              (_ = Qe), (Qe = 0), ($t = null), Yn(e, v, E, _);
          }
        }
        Hg(), (h = ot);
        break;
      } catch (G) {
        Ph(e, G);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Gl = Ja = null),
      (Ve = n),
      (M.H = i),
      (M.A = c),
      De === null && (($e = null), (_e = 0), Ui()),
      h
    );
  }
  function Hg() {
    for (; De !== null; ) lm(De);
  }
  function Bg(e, t) {
    var l = Ve;
    Ve |= 2;
    var n = em(),
      i = tm();
    $e !== e || _e !== t
      ? ((fr = null), (sr = st() + 500), qn(e, t))
      : (Ln = La(e, t));
    e: do
      try {
        if (Qe !== 0 && De !== null) {
          t = De;
          var c = $t;
          t: switch (Qe) {
            case 1:
              (Qe = 0), ($t = null), Yn(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (dd(c)) {
                (Qe = 0), ($t = null), am(t);
                break;
              }
              (t = function () {
                (Qe !== 2 && Qe !== 9) || $e !== e || (Qe = 7), wl(e);
              }),
                c.then(t, t);
              break e;
            case 3:
              Qe = 7;
              break e;
            case 4:
              Qe = 5;
              break e;
            case 7:
              dd(c)
                ? ((Qe = 0), ($t = null), am(t))
                : ((Qe = 0), ($t = null), Yn(e, t, c, 7));
              break;
            case 5:
              var h = null;
              switch (De.tag) {
                case 26:
                  h = De.memoizedState;
                case 5:
                case 27:
                  var v = De;
                  if (h ? Xm(h) : v.stateNode.complete) {
                    (Qe = 0), ($t = null);
                    var E = v.sibling;
                    if (E !== null) De = E;
                    else {
                      var _ = v.return;
                      _ !== null ? ((De = _), mr(_)) : (De = null);
                    }
                    break t;
                  }
              }
              (Qe = 0), ($t = null), Yn(e, t, c, 5);
              break;
            case 6:
              (Qe = 0), ($t = null), Yn(e, t, c, 6);
              break;
            case 8:
              Qc(), (ot = 6);
              break e;
            default:
              throw Error(o(462));
          }
        }
        qg();
        break;
      } catch (G) {
        Ph(e, G);
      }
    while (!0);
    return (
      (Gl = Ja = null),
      (M.H = n),
      (M.A = i),
      (Ve = l),
      De !== null ? 0 : (($e = null), (_e = 0), Ui(), ot)
    );
  }
  function qg() {
    for (; De !== null && !ro(); ) lm(De);
  }
  function lm(e) {
    var t = xh(e.alternate, e, Wl);
    (e.memoizedProps = e.pendingProps), t === null ? mr(e) : (De = t);
  }
  function am(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Sh(l, t, t.pendingProps, t.type, void 0, _e);
        break;
      case 11:
        t = Sh(l, t, t.pendingProps, t.type.render, t.ref, _e);
        break;
      case 5:
        ic(t);
      default:
        wh(l, t), (t = De = td(t, Wl)), (t = xh(l, t, Wl));
    }
    (e.memoizedProps = e.pendingProps), t === null ? mr(e) : (De = t);
  }
  function Yn(e, t, l, n) {
    (Gl = Ja = null), ic(t), (Dn = null), (Eu = 0);
    var i = t.return;
    try {
      if (zg(e, i, t, l, _e)) {
        (ot = 1), tr(e, ll(l, e.current)), (De = null);
        return;
      }
    } catch (c) {
      if (i !== null) throw ((De = i), c);
      (ot = 1), tr(e, ll(l, e.current)), (De = null);
      return;
    }
    t.flags & 32768
      ? (Be || n === 1
          ? (e = !0)
          : Ln || (_e & 536870912) !== 0
          ? (e = !1)
          : ((ya = e = !0),
            (n === 2 || n === 9 || n === 3 || n === 6) &&
              ((n = Jt.current),
              n !== null && n.tag === 13 && (n.flags |= 16384))),
        nm(t, e))
      : mr(t);
  }
  function mr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        nm(t, ya);
        return;
      }
      e = t.return;
      var l = Cg(t.alternate, t, Wl);
      if (l !== null) {
        De = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        De = t;
        return;
      }
      De = t = e;
    } while (t !== null);
    ot === 0 && (ot = 5);
  }
  function nm(e, t) {
    do {
      var l = _g(e.alternate, e);
      if (l !== null) {
        (l.flags &= 32767), (De = l);
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        De = e;
        return;
      }
      De = e = l;
    } while (e !== null);
    (ot = 6), (De = null);
  }
  function um(e, t, l, n, i, c, h, v, E) {
    e.cancelPendingCommit = null;
    do yr();
    while (St !== 0);
    if ((Ve & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((c = t.lanes | t.childLanes),
        (c |= Uo),
        fo(e, l, c, h, v, E),
        e === $e && ((De = $e = null), (_e = 0)),
        (Bn = t),
        (ga = e),
        (Pl = l),
        (Gc = c),
        (Xc = i),
        (Fh = n),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Vg(Nt, function () {
              return sm(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (n = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || n)
      ) {
        (n = M.T), (M.T = null), (i = J.p), (J.p = 2), (h = Ve), (Ve |= 4);
        try {
          Mg(e, t, l);
        } finally {
          (Ve = h), (J.p = i), (M.T = n);
        }
      }
      (St = 1), im(), rm(), om();
    }
  }
  function im() {
    if (St === 1) {
      St = 0;
      var e = ga,
        t = Bn,
        l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        (l = M.T), (M.T = null);
        var n = J.p;
        J.p = 2;
        var i = Ve;
        Ve |= 4;
        try {
          Yh(t, e);
          var c = as,
            h = Kf(e.containerInfo),
            v = c.focusedElem,
            E = c.selectionRange;
          if (
            h !== v &&
            v &&
            v.ownerDocument &&
            Zf(v.ownerDocument.documentElement, v)
          ) {
            if (E !== null && wo(v)) {
              var _ = E.start,
                G = E.end;
              if ((G === void 0 && (G = _), "selectionStart" in v))
                (v.selectionStart = _),
                  (v.selectionEnd = Math.min(G, v.value.length));
              else {
                var V = v.ownerDocument || document,
                  N = (V && V.defaultView) || window;
                if (N.getSelection) {
                  var B = N.getSelection(),
                    le = v.textContent.length,
                    he = Math.min(E.start, le),
                    Fe = E.end === void 0 ? he : Math.min(E.end, le);
                  !B.extend && he > Fe && ((h = Fe), (Fe = he), (he = h));
                  var x = Qf(v, he),
                    R = Qf(v, Fe);
                  if (
                    x &&
                    R &&
                    (B.rangeCount !== 1 ||
                      B.anchorNode !== x.node ||
                      B.anchorOffset !== x.offset ||
                      B.focusNode !== R.node ||
                      B.focusOffset !== R.offset)
                  ) {
                    var C = V.createRange();
                    C.setStart(x.node, x.offset),
                      B.removeAllRanges(),
                      he > Fe
                        ? (B.addRange(C), B.extend(R.node, R.offset))
                        : (C.setEnd(R.node, R.offset), B.addRange(C));
                  }
                }
              }
            }
            for (V = [], B = v; (B = B.parentNode); )
              B.nodeType === 1 &&
                V.push({ element: B, left: B.scrollLeft, top: B.scrollTop });
            for (
              typeof v.focus == "function" && v.focus(), v = 0;
              v < V.length;
              v++
            ) {
              var X = V[v];
              (X.element.scrollLeft = X.left), (X.element.scrollTop = X.top);
            }
          }
          (zr = !!ls), (as = ls = null);
        } finally {
          (Ve = i), (J.p = n), (M.T = l);
        }
      }
      (e.current = t), (St = 2);
    }
  }
  function rm() {
    if (St === 2) {
      St = 0;
      var e = ga,
        t = Bn,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        (l = M.T), (M.T = null);
        var n = J.p;
        J.p = 2;
        var i = Ve;
        Ve |= 4;
        try {
          jh(e, t.alternate, t);
        } finally {
          (Ve = i), (J.p = n), (M.T = l);
        }
      }
      St = 3;
    }
  }
  function om() {
    if (St === 4 || St === 3) {
      (St = 0), oo();
      var e = ga,
        t = Bn,
        l = Pl,
        n = Fh;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (St = 5)
        : ((St = 0), (Bn = ga = null), cm(e, e.pendingLanes));
      var i = e.pendingLanes;
      if (
        (i === 0 && (va = null),
        Z(l),
        (t = t.stateNode),
        at && typeof at.onCommitFiberRoot == "function")
      )
        try {
          at.onCommitFiberRoot(Ua, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        (t = M.T), (i = J.p), (J.p = 2), (M.T = null);
        try {
          for (var c = e.onRecoverableError, h = 0; h < n.length; h++) {
            var v = n[h];
            c(v.value, { componentStack: v.stack });
          }
        } finally {
          (M.T = t), (J.p = i);
        }
      }
      (Pl & 3) !== 0 && yr(),
        wl(e),
        (i = e.pendingLanes),
        (l & 261930) !== 0 && (i & 42) !== 0
          ? e === Vc
            ? Bu++
            : ((Bu = 0), (Vc = e))
          : (Bu = 0),
        qu(0);
    }
  }
  function cm(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), bu(t)));
  }
  function yr() {
    return im(), rm(), om(), sm();
  }
  function sm() {
    if (St !== 5) return !1;
    var e = ga,
      t = Gc;
    Gc = 0;
    var l = Z(Pl),
      n = M.T,
      i = J.p;
    try {
      (J.p = 32 > l ? 32 : l), (M.T = null), (l = Xc), (Xc = null);
      var c = ga,
        h = Pl;
      if (((St = 0), (Bn = ga = null), (Pl = 0), (Ve & 6) !== 0))
        throw Error(o(331));
      var v = Ve;
      if (
        ((Ve |= 4),
        Zh(c.current),
        Xh(c, c.current, h, l),
        (Ve = v),
        qu(0, !1),
        at && typeof at.onPostCommitFiberRoot == "function")
      )
        try {
          at.onPostCommitFiberRoot(Ua, c);
        } catch {}
      return !0;
    } finally {
      (J.p = i), (M.T = n), cm(e, t);
    }
  }
  function fm(e, t, l) {
    (t = ll(l, t)),
      (t = Ec(e.stateNode, t, 2)),
      (e = fa(e, t, 2)),
      e !== null && (aa(e, 2), wl(e));
  }
  function Ze(e, t, l) {
    if (e.tag === 3) fm(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          fm(t, e, l);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (va === null || !va.has(n)))
          ) {
            (e = ll(l, e)),
              (l = dh(2)),
              (n = fa(t, l, 2)),
              n !== null && (hh(l, n, t, e), aa(n, 2), wl(n));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kc(e, t, l) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new jg();
      var i = new Set();
      n.set(t, i);
    } else (i = n.get(t)), i === void 0 && ((i = new Set()), n.set(t, i));
    i.has(l) ||
      ((Bc = !0), i.add(l), (e = Yg.bind(null, e, t, l)), t.then(e, e));
  }
  function Yg(e, t, l) {
    var n = e.pingCache;
    n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      $e === e &&
        (_e & l) === l &&
        (ot === 4 || (ot === 3 && (_e & 62914560) === _e && 300 > st() - cr)
          ? (Ve & 2) === 0 && qn(e, 0)
          : (qc |= l),
        Hn === _e && (Hn = 0)),
      wl(e);
  }
  function dm(e, t) {
    t === 0 && (t = Ha()), (e = Qa(e, t)), e !== null && (aa(e, t), wl(e));
  }
  function Gg(e) {
    var t = e.memoizedState,
      l = 0;
    t !== null && (l = t.retryLane), dm(e, l);
  }
  function Xg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode,
          i = e.memoizedState;
        i !== null && (l = i.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    n !== null && n.delete(t), dm(e, l);
  }
  function Vg(e, t) {
    return lu(e, t);
  }
  var pr = null,
    Gn = null,
    Jc = !1,
    vr = !1,
    Fc = !1,
    Sa = 0;
  function wl(e) {
    e !== Gn &&
      e.next === null &&
      (Gn === null ? (pr = Gn = e) : (Gn = Gn.next = e)),
      (vr = !0),
      Jc || ((Jc = !0), Zg());
  }
  function qu(e, t) {
    if (!Fc && vr) {
      Fc = !0;
      do
        for (var l = !1, n = pr; n !== null; ) {
          if (e !== 0) {
            var i = n.pendingLanes;
            if (i === 0) var c = 0;
            else {
              var h = n.suspendedLanes,
                v = n.pingedLanes;
              (c = (1 << (31 - wt(42 | e) + 1)) - 1),
                (c &= i & ~(h & ~v)),
                (c = c & 201326741 ? (c & 201326741) | 1 : c ? c | 2 : 0);
            }
            c !== 0 && ((l = !0), pm(n, c));
          } else
            (c = _e),
              (c = ja(
                n,
                n === $e ? c : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1
              )),
              (c & 3) === 0 || La(n, c) || ((l = !0), pm(n, c));
          n = n.next;
        }
      while (l);
      Fc = !1;
    }
  }
  function Qg() {
    hm();
  }
  function hm() {
    vr = Jc = !1;
    var e = 0;
    Sa !== 0 && t0() && (e = Sa);
    for (var t = st(), l = null, n = pr; n !== null; ) {
      var i = n.next,
        c = mm(n, t);
      c === 0
        ? ((n.next = null),
          l === null ? (pr = i) : (l.next = i),
          i === null && (Gn = l))
        : ((l = n), (e !== 0 || (c & 3) !== 0) && (vr = !0)),
        (n = i);
    }
    (St !== 0 && St !== 5) || qu(e), Sa !== 0 && (Sa = 0);
  }
  function mm(e, t) {
    for (
      var l = e.suspendedLanes,
        n = e.pingedLanes,
        i = e.expirationTimes,
        c = e.pendingLanes & -62914561;
      0 < c;

    ) {
      var h = 31 - wt(c),
        v = 1 << h,
        E = i[h];
      E === -1
        ? ((v & l) === 0 || (v & n) !== 0) && (i[h] = Ei(v, t))
        : E <= t && (e.expiredLanes |= v),
        (c &= ~v);
    }
    if (
      ((t = $e),
      (l = _e),
      (l = ja(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      (n = e.callbackNode),
      l === 0 ||
        (e === t && (Qe === 2 || Qe === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && au(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || La(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((n !== null && au(n), Z(l))) {
        case 2:
        case 8:
          l = dn;
          break;
        case 32:
          l = Nt;
          break;
        case 268435456:
          l = uu;
          break;
        default:
          l = Nt;
      }
      return (
        (n = ym.bind(null, e)),
        (l = lu(l, n)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      n !== null && n !== null && au(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function ym(e, t) {
    if (St !== 0 && St !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null;
    var l = e.callbackNode;
    if (yr() && e.callbackNode !== l) return null;
    var n = _e;
    return (
      (n = ja(
        e,
        e === $e ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      n === 0
        ? null
        : (kh(e, n, t),
          mm(e, st()),
          e.callbackNode != null && e.callbackNode === l
            ? ym.bind(null, e)
            : null)
    );
  }
  function pm(e, t) {
    if (yr()) return null;
    kh(e, t, !0);
  }
  function Zg() {
    a0(function () {
      (Ve & 6) !== 0 ? lu(nu, Qg) : hm();
    });
  }
  function $c() {
    if (Sa === 0) {
      var e = xn;
      e === 0 && ((e = Nl), (Nl <<= 1), (Nl & 261888) === 0 && (Nl = 256)),
        (Sa = e);
    }
    return Sa;
  }
  function vm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
      ? e
      : Ai("" + e);
  }
  function gm(e, t) {
    var l = t.ownerDocument.createElement("input");
    return (
      (l.name = t.name),
      (l.value = t.value),
      e.id && l.setAttribute("form", e.id),
      t.parentNode.insertBefore(l, t),
      (e = new FormData(e)),
      l.parentNode.removeChild(l),
      e
    );
  }
  function Kg(e, t, l, n, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var c = vm((i[te] || null).action),
        h = n.submitter;
      h &&
        ((t = (t = h[te] || null)
          ? vm(t.formAction)
          : h.getAttribute("formAction")),
        t !== null && ((c = t), (h = null)));
      var v = new Di("action", "action", null, n, i);
      e.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (Sa !== 0) {
                  var E = h ? gm(i, h) : new FormData(i);
                  yc(
                    l,
                    { pending: !0, data: E, method: i.method, action: c },
                    null,
                    E
                  );
                }
              } else
                typeof c == "function" &&
                  (v.preventDefault(),
                  (E = h ? gm(i, h) : new FormData(i)),
                  yc(
                    l,
                    { pending: !0, data: E, method: i.method, action: c },
                    c,
                    E
                  ));
            },
            currentTarget: i,
          },
        ],
      });
    }
  }
  for (var kc = 0; kc < Mo.length; kc++) {
    var Wc = Mo[kc],
      Jg = Wc.toLowerCase(),
      Fg = Wc[0].toUpperCase() + Wc.slice(1);
    bl(Jg, "on" + Fg);
  }
  bl($f, "onAnimationEnd"),
    bl(kf, "onAnimationIteration"),
    bl(Wf, "onAnimationStart"),
    bl("dblclick", "onDoubleClick"),
    bl("focusin", "onFocus"),
    bl("focusout", "onBlur"),
    bl(sg, "onTransitionRun"),
    bl(fg, "onTransitionStart"),
    bl(dg, "onTransitionCancel"),
    bl(Pf, "onTransitionEnd"),
    It("onMouseEnter", ["mouseout", "mouseover"]),
    It("onMouseLeave", ["mouseout", "mouseover"]),
    It("onPointerEnter", ["pointerout", "pointerover"]),
    It("onPointerLeave", ["pointerout", "pointerover"]),
    vl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    vl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    vl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    vl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    vl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    vl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Yu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    $g = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Yu)
    );
  function bm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var n = e[l],
        i = n.event;
      n = n.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var h = n.length - 1; 0 <= h; h--) {
            var v = n[h],
              E = v.instance,
              _ = v.currentTarget;
            if (((v = v.listener), E !== c && i.isPropagationStopped()))
              break e;
            (c = v), (i.currentTarget = _);
            try {
              c(i);
            } catch (G) {
              Mi(G);
            }
            (i.currentTarget = null), (c = E);
          }
        else
          for (h = 0; h < n.length; h++) {
            if (
              ((v = n[h]),
              (E = v.instance),
              (_ = v.currentTarget),
              (v = v.listener),
              E !== c && i.isPropagationStopped())
            )
              break e;
            (c = v), (i.currentTarget = _);
            try {
              c(i);
            } catch (G) {
              Mi(G);
            }
            (i.currentTarget = null), (c = E);
          }
      }
    }
  }
  function Ce(e, t) {
    var l = t[de];
    l === void 0 && (l = t[de] = new Set());
    var n = e + "__bubble";
    l.has(n) || (Sm(t, e, 2, !1), l.add(n));
  }
  function Pc(e, t, l) {
    var n = 0;
    t && (n |= 4), Sm(l, e, n, t);
  }
  var gr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ic(e) {
    if (!e[gr]) {
      (e[gr] = !0),
        pl.forEach(function (l) {
          l !== "selectionchange" && ($g.has(l) || Pc(l, !1, e), Pc(l, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[gr] || ((t[gr] = !0), Pc("selectionchange", !1, t));
    }
  }
  function Sm(e, t, l, n) {
    switch ($m(t)) {
      case 2:
        var i = R0;
        break;
      case 8:
        i = O0;
        break;
      default:
        i = ms;
    }
    (l = i.bind(null, t, l, e)),
      (i = void 0),
      !bo ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (i = !0),
      n
        ? i !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: i })
          : e.addEventListener(t, l, !0)
        : i !== void 0
        ? e.addEventListener(t, l, { passive: i })
        : e.addEventListener(t, l, !1);
  }
  function es(e, t, l, n, i) {
    var c = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var h = n.tag;
        if (h === 3 || h === 4) {
          var v = n.stateNode.containerInfo;
          if (v === i) break;
          if (h === 4)
            for (h = n.return; h !== null; ) {
              var E = h.tag;
              if ((E === 3 || E === 4) && h.stateNode.containerInfo === i)
                return;
              h = h.return;
            }
          for (; v !== null; ) {
            if (((h = it(v)), h === null)) return;
            if (((E = h.tag), E === 5 || E === 6 || E === 26 || E === 27)) {
              n = c = h;
              continue e;
            }
            v = v.parentNode;
          }
        }
        n = n.return;
      }
    Af(function () {
      var _ = c,
        G = vo(l),
        V = [];
      e: {
        var N = If.get(e);
        if (N !== void 0) {
          var B = Di,
            le = e;
          switch (e) {
            case "keypress":
              if (zi(l) === 0) break e;
            case "keydown":
            case "keyup":
              B = Xv;
              break;
            case "focusin":
              (le = "focus"), (B = Ro);
              break;
            case "focusout":
              (le = "blur"), (B = Ro);
              break;
            case "beforeblur":
            case "afterblur":
              B = Ro;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              B = wf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = Cv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Zv;
              break;
            case $f:
            case kf:
            case Wf:
              B = Uv;
              break;
            case Pf:
              B = Jv;
              break;
            case "scroll":
            case "scrollend":
              B = wv;
              break;
            case "wheel":
              B = $v;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = jv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Cf;
              break;
            case "toggle":
            case "beforetoggle":
              B = Wv;
          }
          var he = (t & 4) !== 0,
            Fe = !he && (e === "scroll" || e === "scrollend"),
            x = he ? (N !== null ? N + "Capture" : null) : N;
          he = [];
          for (var R = _, C; R !== null; ) {
            var X = R;
            if (
              ((C = X.stateNode),
              (X = X.tag),
              (X !== 5 && X !== 26 && X !== 27) ||
                C === null ||
                x === null ||
                ((X = ou(R, x)), X != null && he.push(Gu(R, X, C))),
              Fe)
            )
              break;
            R = R.return;
          }
          0 < he.length &&
            ((N = new B(N, le, null, l, G)),
            V.push({ event: N, listeners: he }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((N = e === "mouseover" || e === "pointerover"),
            (B = e === "mouseout" || e === "pointerout"),
            N &&
              l !== po &&
              (le = l.relatedTarget || l.fromElement) &&
              (it(le) || le[ue]))
          )
            break e;
          if (
            (B || N) &&
            ((N =
              G.window === G
                ? G
                : (N = G.ownerDocument)
                ? N.defaultView || N.parentWindow
                : window),
            B
              ? ((le = l.relatedTarget || l.toElement),
                (B = _),
                (le = le ? it(le) : null),
                le !== null &&
                  ((Fe = f(le)),
                  (he = le.tag),
                  le !== Fe || (he !== 5 && he !== 27 && he !== 6)) &&
                  (le = null))
              : ((B = null), (le = _)),
            B !== le)
          ) {
            if (
              ((he = wf),
              (X = "onMouseLeave"),
              (x = "onMouseEnter"),
              (R = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((he = Cf),
                (X = "onPointerLeave"),
                (x = "onPointerEnter"),
                (R = "pointer")),
              (Fe = B == null ? N : Et(B)),
              (C = le == null ? N : Et(le)),
              (N = new he(X, R + "leave", B, l, G)),
              (N.target = Fe),
              (N.relatedTarget = C),
              (X = null),
              it(G) === _ &&
                ((he = new he(x, R + "enter", le, l, G)),
                (he.target = C),
                (he.relatedTarget = Fe),
                (X = he)),
              (Fe = X),
              B && le)
            )
              t: {
                for (he = kg, x = B, R = le, C = 0, X = x; X; X = he(X)) C++;
                X = 0;
                for (var se = R; se; se = he(se)) X++;
                for (; 0 < C - X; ) (x = he(x)), C--;
                for (; 0 < X - C; ) (R = he(R)), X--;
                for (; C--; ) {
                  if (x === R || (R !== null && x === R.alternate)) {
                    he = x;
                    break t;
                  }
                  (x = he(x)), (R = he(R));
                }
                he = null;
              }
            else he = null;
            B !== null && Em(V, N, B, he, !1),
              le !== null && Fe !== null && Em(V, Fe, le, he, !0);
          }
        }
        e: {
          if (
            ((N = _ ? Et(_) : window),
            (B = N.nodeName && N.nodeName.toLowerCase()),
            B === "select" || (B === "input" && N.type === "file"))
          )
            var Ge = Bf;
          else if (Lf(N))
            if (qf) Ge = rg;
            else {
              Ge = ug;
              var ne = ng;
            }
          else
            (B = N.nodeName),
              !B ||
              B.toLowerCase() !== "input" ||
              (N.type !== "checkbox" && N.type !== "radio")
                ? _ && yo(_.elementType) && (Ge = Bf)
                : (Ge = ig);
          if (Ge && (Ge = Ge(e, _))) {
            Hf(V, Ge, l, G);
            break e;
          }
          ne && ne(e, N, _),
            e === "focusout" &&
              _ &&
              N.type === "number" &&
              _.memoizedProps.value != null &&
              mo(N, "number", N.value);
        }
        switch (((ne = _ ? Et(_) : window), e)) {
          case "focusin":
            (Lf(ne) || ne.contentEditable === "true") &&
              ((gn = ne), (Do = _), (pu = null));
            break;
          case "focusout":
            pu = Do = gn = null;
            break;
          case "mousedown":
            Co = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Co = !1), Jf(V, l, G);
            break;
          case "selectionchange":
            if (cg) break;
          case "keydown":
          case "keyup":
            Jf(V, l, G);
        }
        var Oe;
        if (Ao)
          e: {
            switch (e) {
              case "compositionstart":
                var Me = "onCompositionStart";
                break e;
              case "compositionend":
                Me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Me = "onCompositionUpdate";
                break e;
            }
            Me = void 0;
          }
        else
          vn
            ? Nf(e, l) && (Me = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (Me = "onCompositionStart");
        Me &&
          (_f &&
            l.locale !== "ko" &&
            (vn || Me !== "onCompositionStart"
              ? Me === "onCompositionEnd" && vn && (Oe = xf())
              : ((na = G),
                (So = "value" in na ? na.value : na.textContent),
                (vn = !0))),
          (ne = br(_, Me)),
          0 < ne.length &&
            ((Me = new Df(Me, e, null, l, G)),
            V.push({ event: Me, listeners: ne }),
            Oe
              ? (Me.data = Oe)
              : ((Oe = jf(l)), Oe !== null && (Me.data = Oe)))),
          (Oe = Iv ? eg(e, l) : tg(e, l)) &&
            ((Me = br(_, "onBeforeInput")),
            0 < Me.length &&
              ((ne = new Df("onBeforeInput", "beforeinput", null, l, G)),
              V.push({ event: ne, listeners: Me }),
              (ne.data = Oe))),
          Kg(V, e, _, l, G);
      }
      bm(V, t);
    });
  }
  function Gu(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function br(e, t) {
    for (var l = t + "Capture", n = []; e !== null; ) {
      var i = e,
        c = i.stateNode;
      if (
        ((i = i.tag),
        (i !== 5 && i !== 26 && i !== 27) ||
          c === null ||
          ((i = ou(e, l)),
          i != null && n.unshift(Gu(e, i, c)),
          (i = ou(e, t)),
          i != null && n.push(Gu(e, i, c))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function kg(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Em(e, t, l, n, i) {
    for (var c = t._reactName, h = []; l !== null && l !== n; ) {
      var v = l,
        E = v.alternate,
        _ = v.stateNode;
      if (((v = v.tag), E !== null && E === n)) break;
      (v !== 5 && v !== 26 && v !== 27) ||
        _ === null ||
        ((E = _),
        i
          ? ((_ = ou(l, c)), _ != null && h.unshift(Gu(l, _, E)))
          : i || ((_ = ou(l, c)), _ != null && h.push(Gu(l, _, E)))),
        (l = l.return);
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Wg = /\r\n?/g,
    Pg = /\u0000|\uFFFD/g;
  function Tm(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Wg,
        `
`
      )
      .replace(Pg, "");
  }
  function Rm(e, t) {
    return (t = Tm(t)), Tm(e) === t;
  }
  function Je(e, t, l, n, i, c) {
    switch (l) {
      case "children":
        typeof n == "string"
          ? t === "body" || (t === "textarea" && n === "") || mn(e, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            t !== "body" &&
            mn(e, "" + n);
        break;
      case "className":
        gl(e, "class", n);
        break;
      case "tabIndex":
        gl(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gl(e, l, n);
        break;
      case "style":
        Rf(e, n, c);
        break;
      case "data":
        if (t !== "object") {
          gl(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        (n = Ai("" + n)), e.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" &&
            (l === "formAction"
              ? (t !== "input" && Je(e, t, "name", i.name, i, null),
                Je(e, t, "formEncType", i.formEncType, i, null),
                Je(e, t, "formMethod", i.formMethod, i, null),
                Je(e, t, "formTarget", i.formTarget, i, null))
              : (Je(e, t, "encType", i.encType, i, null),
                Je(e, t, "method", i.method, i, null),
                Je(e, t, "target", i.target, i, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(l);
          break;
        }
        (n = Ai("" + n)), e.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (e.onclick = Hl);
        break;
      case "onScroll":
        n != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Ce("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((l = n.__html), l != null)) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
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
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        (l = Ai("" + n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(l, "" + n)
          : e.removeAttribute(l);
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
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(l, "")
          : n !== !1 &&
            n != null &&
            typeof n != "function" &&
            typeof n != "symbol"
          ? e.setAttribute(l, n)
          : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(l, n)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(l)
          : e.setAttribute(l, n);
        break;
      case "popover":
        Ce("beforetoggle", e), Ce("toggle", e), ft(e, "popover", n);
        break;
      case "xlinkActuate":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Rt(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        ft(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = xv.get(l) || l), ft(e, l, n));
    }
  }
  function ts(e, t, l, n, i, c) {
    switch (l) {
      case "style":
        Rf(e, n, c);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(o(61));
          if (((l = n.__html), l != null)) {
            if (i.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? mn(e, n)
          : (typeof n == "number" || typeof n == "bigint") && mn(e, "" + n);
        break;
      case "onScroll":
        n != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        n != null && Ce("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = Hl);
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
        if (!Qt.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((i = l.endsWith("Capture")),
              (t = l.slice(2, i ? l.length - 7 : void 0)),
              (c = e[te] || null),
              (c = c != null ? c[l] : null),
              typeof c == "function" && e.removeEventListener(t, c, i),
              typeof n == "function")
            ) {
              typeof c != "function" &&
                c !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(t, n, i);
              break e;
            }
            l in e
              ? (e[l] = n)
              : n === !0
              ? e.setAttribute(l, "")
              : ft(e, l, n);
          }
    }
  }
  function zt(e, t, l) {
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
        Ce("error", e), Ce("load", e);
        var n = !1,
          i = !1,
          c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var h = l[c];
            if (h != null)
              switch (c) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Je(e, t, c, h, l, null);
              }
          }
        i && Je(e, t, "srcSet", l.srcSet, l, null),
          n && Je(e, t, "src", l.src, l, null);
        return;
      case "input":
        Ce("invalid", e);
        var v = (c = h = i = null),
          E = null,
          _ = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var G = l[n];
            if (G != null)
              switch (n) {
                case "name":
                  i = G;
                  break;
                case "type":
                  h = G;
                  break;
                case "checked":
                  E = G;
                  break;
                case "defaultChecked":
                  _ = G;
                  break;
                case "value":
                  c = G;
                  break;
                case "defaultValue":
                  v = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null) throw Error(o(137, t));
                  break;
                default:
                  Je(e, t, n, G, l, null);
              }
          }
        bf(e, c, v, E, _, h, i, !1);
        return;
      case "select":
        Ce("invalid", e), (n = h = c = null);
        for (i in l)
          if (l.hasOwnProperty(i) && ((v = l[i]), v != null))
            switch (i) {
              case "value":
                c = v;
                break;
              case "defaultValue":
                h = v;
                break;
              case "multiple":
                n = v;
              default:
                Je(e, t, i, v, l, null);
            }
        (t = c),
          (l = h),
          (e.multiple = !!n),
          t != null ? hn(e, !!n, t, !1) : l != null && hn(e, !!n, l, !0);
        return;
      case "textarea":
        Ce("invalid", e), (c = i = n = null);
        for (h in l)
          if (l.hasOwnProperty(h) && ((v = l[h]), v != null))
            switch (h) {
              case "value":
                n = v;
                break;
              case "defaultValue":
                i = v;
                break;
              case "children":
                c = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(o(91));
                break;
              default:
                Je(e, t, h, v, l, null);
            }
        Ef(e, n, i, c);
        return;
      case "option":
        for (E in l)
          l.hasOwnProperty(E) &&
            ((n = l[E]), n != null) &&
            (E === "selected"
              ? (e.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Je(e, t, E, n, l, null));
        return;
      case "dialog":
        Ce("beforetoggle", e), Ce("toggle", e), Ce("cancel", e), Ce("close", e);
        break;
      case "iframe":
      case "object":
        Ce("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Yu.length; n++) Ce(Yu[n], e);
        break;
      case "image":
        Ce("error", e), Ce("load", e);
        break;
      case "details":
        Ce("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ce("error", e), Ce("load", e);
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
        for (_ in l)
          if (l.hasOwnProperty(_) && ((n = l[_]), n != null))
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Je(e, t, _, n, l, null);
            }
        return;
      default:
        if (yo(t)) {
          for (G in l)
            l.hasOwnProperty(G) &&
              ((n = l[G]), n !== void 0 && ts(e, t, G, n, l, void 0));
          return;
        }
    }
    for (v in l)
      l.hasOwnProperty(v) && ((n = l[v]), n != null && Je(e, t, v, n, l, null));
  }
  function Ig(e, t, l, n) {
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
        var i = null,
          c = null,
          h = null,
          v = null,
          E = null,
          _ = null,
          G = null;
        for (B in l) {
          var V = l[B];
          if (l.hasOwnProperty(B) && V != null)
            switch (B) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = V;
              default:
                n.hasOwnProperty(B) || Je(e, t, B, null, n, V);
            }
        }
        for (var N in n) {
          var B = n[N];
          if (((V = l[N]), n.hasOwnProperty(N) && (B != null || V != null)))
            switch (N) {
              case "type":
                c = B;
                break;
              case "name":
                i = B;
                break;
              case "checked":
                _ = B;
                break;
              case "defaultChecked":
                G = B;
                break;
              case "value":
                h = B;
                break;
              case "defaultValue":
                v = B;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null) throw Error(o(137, t));
                break;
              default:
                B !== V && Je(e, t, N, B, n, V);
            }
        }
        ho(e, h, v, E, _, G, c, i);
        return;
      case "select":
        B = h = v = N = null;
        for (c in l)
          if (((E = l[c]), l.hasOwnProperty(c) && E != null))
            switch (c) {
              case "value":
                break;
              case "multiple":
                B = E;
              default:
                n.hasOwnProperty(c) || Je(e, t, c, null, n, E);
            }
        for (i in n)
          if (
            ((c = n[i]),
            (E = l[i]),
            n.hasOwnProperty(i) && (c != null || E != null))
          )
            switch (i) {
              case "value":
                N = c;
                break;
              case "defaultValue":
                v = c;
                break;
              case "multiple":
                h = c;
              default:
                c !== E && Je(e, t, i, c, n, E);
            }
        (t = v),
          (l = h),
          (n = B),
          N != null
            ? hn(e, !!l, N, !1)
            : !!n != !!l &&
              (t != null ? hn(e, !!l, t, !0) : hn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        B = N = null;
        for (v in l)
          if (
            ((i = l[v]),
            l.hasOwnProperty(v) && i != null && !n.hasOwnProperty(v))
          )
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Je(e, t, v, null, n, i);
            }
        for (h in n)
          if (
            ((i = n[h]),
            (c = l[h]),
            n.hasOwnProperty(h) && (i != null || c != null))
          )
            switch (h) {
              case "value":
                N = i;
                break;
              case "defaultValue":
                B = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(o(91));
                break;
              default:
                i !== c && Je(e, t, h, i, n, c);
            }
        Sf(e, N, B);
        return;
      case "option":
        for (var le in l)
          (N = l[le]),
            l.hasOwnProperty(le) &&
              N != null &&
              !n.hasOwnProperty(le) &&
              (le === "selected"
                ? (e.selected = !1)
                : Je(e, t, le, null, n, N));
        for (E in n)
          (N = n[E]),
            (B = l[E]),
            n.hasOwnProperty(E) &&
              N !== B &&
              (N != null || B != null) &&
              (E === "selected"
                ? (e.selected =
                    N && typeof N != "function" && typeof N != "symbol")
                : Je(e, t, E, N, n, B));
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
        for (var he in l)
          (N = l[he]),
            l.hasOwnProperty(he) &&
              N != null &&
              !n.hasOwnProperty(he) &&
              Je(e, t, he, null, n, N);
        for (_ in n)
          if (
            ((N = n[_]),
            (B = l[_]),
            n.hasOwnProperty(_) && N !== B && (N != null || B != null))
          )
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(o(137, t));
                break;
              default:
                Je(e, t, _, N, n, B);
            }
        return;
      default:
        if (yo(t)) {
          for (var Fe in l)
            (N = l[Fe]),
              l.hasOwnProperty(Fe) &&
                N !== void 0 &&
                !n.hasOwnProperty(Fe) &&
                ts(e, t, Fe, void 0, n, N);
          for (G in n)
            (N = n[G]),
              (B = l[G]),
              !n.hasOwnProperty(G) ||
                N === B ||
                (N === void 0 && B === void 0) ||
                ts(e, t, G, N, n, B);
          return;
        }
    }
    for (var x in l)
      (N = l[x]),
        l.hasOwnProperty(x) &&
          N != null &&
          !n.hasOwnProperty(x) &&
          Je(e, t, x, null, n, N);
    for (V in n)
      (N = n[V]),
        (B = l[V]),
        !n.hasOwnProperty(V) ||
          N === B ||
          (N == null && B == null) ||
          Je(e, t, V, N, n, B);
  }
  function Om(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function e0() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var i = l[n],
          c = i.transferSize,
          h = i.initiatorType,
          v = i.duration;
        if (c && v && Om(h)) {
          for (h = 0, v = i.responseEnd, n += 1; n < l.length; n++) {
            var E = l[n],
              _ = E.startTime;
            if (_ > v) break;
            var G = E.transferSize,
              V = E.initiatorType;
            G &&
              Om(V) &&
              ((E = E.responseEnd), (h += G * (E < v ? 1 : (v - _) / (E - _))));
          }
          if ((--n, (t += (8 * (c + h)) / (i.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var ls = null,
    as = null;
  function Sr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Am(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function xm(e, t) {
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
  function ns(e, t) {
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
  var us = null;
  function t0() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === us
        ? !1
        : ((us = e), !0)
      : ((us = null), !1);
  }
  var zm = typeof setTimeout == "function" ? setTimeout : void 0,
    l0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    wm = typeof Promise == "function" ? Promise : void 0,
    a0 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof wm < "u"
        ? function (e) {
            return wm.resolve(null).then(e).catch(n0);
          }
        : zm;
  function n0(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Ea(e) {
    return e === "head";
  }
  function Dm(e, t) {
    var l = t,
      n = 0;
    do {
      var i = l.nextSibling;
      if ((e.removeChild(l), i && i.nodeType === 8))
        if (((l = i.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            e.removeChild(i), Zn(t);
            return;
          }
          n--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          n++;
        else if (l === "html") Xu(e.ownerDocument.documentElement);
        else if (l === "head") {
          (l = e.ownerDocument.head), Xu(l);
          for (var c = l.firstChild; c; ) {
            var h = c.nextSibling,
              v = c.nodeName;
            c[nt] ||
              v === "SCRIPT" ||
              v === "STYLE" ||
              (v === "LINK" && c.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(c),
              (c = h);
          }
        } else l === "body" && Xu(e.ownerDocument.body);
      l = i;
    } while (l);
    Zn(t);
  }
  function Cm(e, t) {
    var l = e;
    e = 0;
    do {
      var n = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((l = n.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = n;
    } while (l);
  }
  function is(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          is(l), ut(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function u0(e, t, l, n) {
    for (; e.nodeType === 1; ) {
      var i = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[nt])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((c = e.getAttribute("rel")),
                c === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                c !== i.rel ||
                e.getAttribute("href") !==
                  (i.href == null || i.href === "" ? null : i.href) ||
                e.getAttribute("crossorigin") !==
                  (i.crossOrigin == null ? null : i.crossOrigin) ||
                e.getAttribute("title") !== (i.title == null ? null : i.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((c = e.getAttribute("src")),
                (c !== (i.src == null ? null : i.src) ||
                  e.getAttribute("type") !== (i.type == null ? null : i.type) ||
                  e.getAttribute("crossorigin") !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  c &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === c) return e;
      } else return e;
      if (((e = rl(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function i0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = rl(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function _m(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = rl(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function rs(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function os(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function r0(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var n = function () {
        t(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), (e._reactRetry = n);
    }
  }
  function rl(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var cs = null;
  function Mm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return rl(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Um(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Nm(e, t, l) {
    switch (((t = Sr(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Xu(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    ut(e);
  }
  var ol = new Map(),
    jm = new Set();
  function Er(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
      ? e
      : e.ownerDocument;
  }
  var Il = J.d;
  J.d = { f: o0, r: c0, D: s0, C: f0, L: d0, m: h0, X: y0, S: m0, M: p0 };
  function o0() {
    var e = Il.f(),
      t = dr();
    return e || t;
  }
  function c0(e) {
    var t = je(e);
    t !== null && t.tag === 5 && t.type === "form" ? Pd(t) : Il.r(e);
  }
  var Xn = typeof document > "u" ? null : document;
  function Lm(e, t, l) {
    var n = Xn;
    if (n && typeof t == "string" && t) {
      var i = el(t);
      (i = 'link[rel="' + e + '"][href="' + i + '"]'),
        typeof l == "string" && (i += '[crossorigin="' + l + '"]'),
        jm.has(i) ||
          (jm.add(i),
          (e = { rel: e, crossOrigin: l, href: t }),
          n.querySelector(i) === null &&
            ((t = n.createElement("link")),
            zt(t, "link", e),
            Ie(t),
            n.head.appendChild(t)));
    }
  }
  function s0(e) {
    Il.D(e), Lm("dns-prefetch", e, null);
  }
  function f0(e, t) {
    Il.C(e, t), Lm("preconnect", e, t);
  }
  function d0(e, t, l) {
    Il.L(e, t, l);
    var n = Xn;
    if (n && e && t) {
      var i = 'link[rel="preload"][as="' + el(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((i += '[imagesrcset="' + el(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (i += '[imagesizes="' + el(l.imageSizes) + '"]'))
        : (i += '[href="' + el(e) + '"]');
      var c = i;
      switch (t) {
        case "style":
          c = Vn(e);
          break;
        case "script":
          c = Qn(e);
      }
      ol.has(c) ||
        ((e = b(
          {
            rel: "preload",
            href: t === "image" && l && l.imageSrcSet ? void 0 : e,
            as: t,
          },
          l
        )),
        ol.set(c, e),
        n.querySelector(i) !== null ||
          (t === "style" && n.querySelector(Vu(c))) ||
          (t === "script" && n.querySelector(Qu(c))) ||
          ((t = n.createElement("link")),
          zt(t, "link", e),
          Ie(t),
          n.head.appendChild(t)));
    }
  }
  function h0(e, t) {
    Il.m(e, t);
    var l = Xn;
    if (l && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        i =
          'link[rel="modulepreload"][as="' + el(n) + '"][href="' + el(e) + '"]',
        c = i;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Qn(e);
      }
      if (
        !ol.has(c) &&
        ((e = b({ rel: "modulepreload", href: e }, t)),
        ol.set(c, e),
        l.querySelector(i) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Qu(c))) return;
        }
        (n = l.createElement("link")),
          zt(n, "link", e),
          Ie(n),
          l.head.appendChild(n);
      }
    }
  }
  function m0(e, t, l) {
    Il.S(e, t, l);
    var n = Xn;
    if (n && e) {
      var i = jt(n).hoistableStyles,
        c = Vn(e);
      t = t || "default";
      var h = i.get(c);
      if (!h) {
        var v = { loading: 0, preload: null };
        if ((h = n.querySelector(Vu(c)))) v.loading = 5;
        else {
          (e = b({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = ol.get(c)) && ss(e, l);
          var E = (h = n.createElement("link"));
          Ie(E),
            zt(E, "link", e),
            (E._p = new Promise(function (_, G) {
              (E.onload = _), (E.onerror = G);
            })),
            E.addEventListener("load", function () {
              v.loading |= 1;
            }),
            E.addEventListener("error", function () {
              v.loading |= 2;
            }),
            (v.loading |= 4),
            Tr(h, t, n);
        }
        (h = { type: "stylesheet", instance: h, count: 1, state: v }),
          i.set(c, h);
      }
    }
  }
  function y0(e, t) {
    Il.X(e, t);
    var l = Xn;
    if (l && e) {
      var n = jt(l).hoistableScripts,
        i = Qn(e),
        c = n.get(i);
      c ||
        ((c = l.querySelector(Qu(i))),
        c ||
          ((e = b({ src: e, async: !0 }, t)),
          (t = ol.get(i)) && fs(e, t),
          (c = l.createElement("script")),
          Ie(c),
          zt(c, "link", e),
          l.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        n.set(i, c));
    }
  }
  function p0(e, t) {
    Il.M(e, t);
    var l = Xn;
    if (l && e) {
      var n = jt(l).hoistableScripts,
        i = Qn(e),
        c = n.get(i);
      c ||
        ((c = l.querySelector(Qu(i))),
        c ||
          ((e = b({ src: e, async: !0, type: "module" }, t)),
          (t = ol.get(i)) && fs(e, t),
          (c = l.createElement("script")),
          Ie(c),
          zt(c, "link", e),
          l.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        n.set(i, c));
    }
  }
  function Hm(e, t, l, n) {
    var i = (i = ge.current) ? Er(i) : null;
    if (!i) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((t = Vn(l.href)),
            (l = jt(i).hoistableStyles),
            (n = l.get(t)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              l.set(t, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = Vn(l.href);
          var c = jt(i).hoistableStyles,
            h = c.get(e);
          if (
            (h ||
              ((i = i.ownerDocument || i),
              (h = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              c.set(e, h),
              (c = i.querySelector(Vu(e))) &&
                !c._p &&
                ((h.instance = c), (h.state.loading = 5)),
              ol.has(e) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                ol.set(e, l),
                c || v0(i, e, l, h.state))),
            t && n === null)
          )
            throw Error(o(528, ""));
          return h;
        }
        if (t && n !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Qn(l)),
              (l = jt(i).hoistableScripts),
              (n = l.get(t)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(t, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function Vn(e) {
    return 'href="' + el(e) + '"';
  }
  function Vu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Bm(e) {
    return b({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function v0(e, t, l, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (n.loading = 1)
      : ((t = e.createElement("link")),
        (n.preload = t),
        t.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        zt(t, "link", l),
        Ie(t),
        e.head.appendChild(t));
  }
  function Qn(e) {
    return '[src="' + el(e) + '"]';
  }
  function Qu(e) {
    return "script[async]" + e;
  }
  function qm(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + el(l.href) + '"]');
          if (n) return (t.instance = n), Ie(n), n;
          var i = b({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            Ie(n),
            zt(n, "style", i),
            Tr(n, l.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          i = Vn(l.href);
          var c = e.querySelector(Vu(i));
          if (c) return (t.state.loading |= 4), (t.instance = c), Ie(c), c;
          (n = Bm(l)),
            (i = ol.get(i)) && ss(n, i),
            (c = (e.ownerDocument || e).createElement("link")),
            Ie(c);
          var h = c;
          return (
            (h._p = new Promise(function (v, E) {
              (h.onload = v), (h.onerror = E);
            })),
            zt(c, "link", n),
            (t.state.loading |= 4),
            Tr(c, l.precedence, e),
            (t.instance = c)
          );
        case "script":
          return (
            (c = Qn(l.src)),
            (i = e.querySelector(Qu(c)))
              ? ((t.instance = i), Ie(i), i)
              : ((n = l),
                (i = ol.get(c)) && ((n = b({}, l)), fs(n, i)),
                (e = e.ownerDocument || e),
                (i = e.createElement("script")),
                Ie(i),
                zt(i, "link", n),
                e.head.appendChild(i),
                (t.instance = i))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), Tr(n, l.precedence, e));
    return t.instance;
  }
  function Tr(e, t, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        i = n.length ? n[n.length - 1] : null,
        c = i,
        h = 0;
      h < n.length;
      h++
    ) {
      var v = n[h];
      if (v.dataset.precedence === t) c = v;
      else if (c !== i) break;
    }
    c
      ? c.parentNode.insertBefore(e, c.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function ss(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title);
  }
  function fs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity);
  }
  var Rr = null;
  function Ym(e, t, l) {
    if (Rr === null) {
      var n = new Map(),
        i = (Rr = new Map());
      i.set(l, n);
    } else (i = Rr), (n = i.get(l)), n || ((n = new Map()), i.set(l, n));
    if (n.has(e)) return n;
    for (
      n.set(e, null), l = l.getElementsByTagName(e), i = 0;
      i < l.length;
      i++
    ) {
      var c = l[i];
      if (
        !(
          c[nt] ||
          c[I] ||
          (e === "link" && c.getAttribute("rel") === "stylesheet")
        ) &&
        c.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var h = c.getAttribute(t) || "";
        h = e + h;
        var v = n.get(h);
        v ? v.push(c) : n.set(h, [c]);
      }
    }
    return n;
  }
  function Gm(e, t, l) {
    (e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null
      );
  }
  function g0(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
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
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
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
  function Xm(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function b0(e, t, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var i = Vn(n.href),
          c = t.querySelector(Vu(i));
        if (c) {
          (t = c._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Or.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = c),
            Ie(c);
          return;
        }
        (c = t.ownerDocument || t),
          (n = Bm(n)),
          (i = ol.get(i)) && ss(n, i),
          (c = c.createElement("link")),
          Ie(c);
        var h = c;
        (h._p = new Promise(function (v, E) {
          (h.onload = v), (h.onerror = E);
        })),
          zt(c, "link", n),
          (l.instance = c);
      }
      e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = Or.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l));
    }
  }
  var ds = 0;
  function S0(e, t) {
    return (
      e.stylesheets && e.count === 0 && xr(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((e.stylesheets && xr(e, e.stylesheets), e.unsuspend)) {
                var c = e.unsuspend;
                (e.unsuspend = null), c();
              }
            }, 6e4 + t);
            0 < e.imgBytes && ds === 0 && (ds = 62500 * e0());
            var i = setTimeout(function () {
              if (
                ((e.waitingForImages = !1),
                e.count === 0 &&
                  (e.stylesheets && xr(e, e.stylesheets), e.unsuspend))
              ) {
                var c = e.unsuspend;
                (e.unsuspend = null), c();
              }
            }, (e.imgBytes > ds ? 50 : 800) + t);
            return (
              (e.unsuspend = l),
              function () {
                (e.unsuspend = null), clearTimeout(n), clearTimeout(i);
              }
            );
          }
        : null
    );
  }
  function Or() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) xr(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        (this.unsuspend = null), e();
      }
    }
  }
  var Ar = null;
  function xr(e, t) {
    (e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Ar = new Map()),
        t.forEach(E0, e),
        (Ar = null),
        Or.call(e));
  }
  function E0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ar.get(e);
      if (l) var n = l.get(null);
      else {
        (l = new Map()), Ar.set(e, l);
        for (
          var i = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            c = 0;
          c < i.length;
          c++
        ) {
          var h = i[c];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") &&
            (l.set(h.dataset.precedence, h), (n = h));
        }
        n && l.set(null, n);
      }
      (i = t.instance),
        (h = i.getAttribute("data-precedence")),
        (c = l.get(h) || n),
        c === n && l.set(null, i),
        l.set(h, i),
        this.count++,
        (n = Or.bind(this)),
        i.addEventListener("load", n),
        i.addEventListener("error", n),
        c
          ? c.parentNode.insertBefore(i, c.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(i, e.firstChild)),
        (t.state.loading |= 4);
    }
  }
  var Zu = {
    $$typeof: W,
    Provider: null,
    Consumer: null,
    _currentValue: $,
    _currentValue2: $,
    _threadCount: 0,
  };
  function T0(e, t, l, n, i, c, h, v, E) {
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
      (this.expirationTimes = la(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = la(0)),
      (this.hiddenUpdates = la(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = i),
      (this.onCaughtError = c),
      (this.onRecoverableError = h),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = E),
      (this.incompleteTransitions = new Map());
  }
  function Vm(e, t, l, n, i, c, h, v, E, _, G, V) {
    return (
      (e = new T0(e, t, l, h, E, _, G, V, v)),
      (t = 1),
      c === !0 && (t |= 24),
      (c = Kt(3, null, null, t)),
      (e.current = c),
      (c.stateNode = e),
      (t = Zo()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (c.memoizedState = { element: n, isDehydrated: l, cache: t }),
      $o(c),
      e
    );
  }
  function Qm(e) {
    return e ? ((e = En), e) : En;
  }
  function Zm(e, t, l, n, i, c) {
    (i = Qm(i)),
      n.context === null ? (n.context = i) : (n.pendingContext = i),
      (n = sa(t)),
      (n.payload = { element: l }),
      (c = c === void 0 ? null : c),
      c !== null && (n.callback = c),
      (l = fa(e, n, t)),
      l !== null && (Gt(l, e, t), Ru(l, e, t));
  }
  function Km(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function hs(e, t) {
    Km(e, t), (e = e.alternate) && Km(e, t);
  }
  function Jm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qa(e, 67108864);
      t !== null && Gt(t, e, 67108864), hs(e, 67108864);
    }
  }
  function Fm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Wt();
      t = j(t);
      var l = Qa(e, t);
      l !== null && Gt(l, e, t), hs(e, t);
    }
  }
  var zr = !0;
  function R0(e, t, l, n) {
    var i = M.T;
    M.T = null;
    var c = J.p;
    try {
      (J.p = 2), ms(e, t, l, n);
    } finally {
      (J.p = c), (M.T = i);
    }
  }
  function O0(e, t, l, n) {
    var i = M.T;
    M.T = null;
    var c = J.p;
    try {
      (J.p = 8), ms(e, t, l, n);
    } finally {
      (J.p = c), (M.T = i);
    }
  }
  function ms(e, t, l, n) {
    if (zr) {
      var i = ys(n);
      if (i === null) es(e, t, n, wr, l), km(e, n);
      else if (x0(i, e, t, l, n)) n.stopPropagation();
      else if ((km(e, n), t & 4 && -1 < A0.indexOf(e))) {
        for (; i !== null; ) {
          var c = je(i);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (((c = c.stateNode), c.current.memoizedState.isDehydrated)) {
                  var h = jl(c.pendingLanes);
                  if (h !== 0) {
                    var v = c;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; h; ) {
                      var E = 1 << (31 - wt(h));
                      (v.entanglements[1] |= E), (h &= ~E);
                    }
                    wl(c), (Ve & 6) === 0 && ((sr = st() + 500), qu(0));
                  }
                }
                break;
              case 31:
              case 13:
                (v = Qa(c, 2)), v !== null && Gt(v, c, 2), dr(), hs(c, 2);
            }
          if (((c = ys(n)), c === null && es(e, t, n, wr, l), c === i)) break;
          i = c;
        }
        i !== null && n.stopPropagation();
      } else es(e, t, n, null, l);
    }
  }
  function ys(e) {
    return (e = vo(e)), ps(e);
  }
  var wr = null;
  function ps(e) {
    if (((wr = null), (e = it(e)), e !== null)) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = d(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = y(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return (wr = e), null;
  }
  function $m(e) {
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
        switch (Ma()) {
          case nu:
            return 2;
          case dn:
            return 8;
          case Nt:
          case ml:
            return 32;
          case uu:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vs = !1,
    Ta = null,
    Ra = null,
    Oa = null,
    Ku = new Map(),
    Ju = new Map(),
    Aa = [],
    A0 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function km(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ta = null;
        break;
      case "dragenter":
      case "dragleave":
        Ra = null;
        break;
      case "mouseover":
      case "mouseout":
        Oa = null;
        break;
      case "pointerover":
      case "pointerout":
        Ku.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ju.delete(t.pointerId);
    }
  }
  function Fu(e, t, l, n, i, c) {
    return e === null || e.nativeEvent !== c
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: c,
          targetContainers: [i],
        }),
        t !== null && ((t = je(t)), t !== null && Jm(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e);
  }
  function x0(e, t, l, n, i) {
    switch (t) {
      case "focusin":
        return (Ta = Fu(Ta, e, t, l, n, i)), !0;
      case "dragenter":
        return (Ra = Fu(Ra, e, t, l, n, i)), !0;
      case "mouseover":
        return (Oa = Fu(Oa, e, t, l, n, i)), !0;
      case "pointerover":
        var c = i.pointerId;
        return Ku.set(c, Fu(Ku.get(c) || null, e, t, l, n, i)), !0;
      case "gotpointercapture":
        return (
          (c = i.pointerId), Ju.set(c, Fu(Ju.get(c) || null, e, t, l, n, i)), !0
        );
    }
    return !1;
  }
  function Wm(e) {
    var t = it(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = d(l)), t !== null)) {
            (e.blockedOn = t),
              re(e.priority, function () {
                Fm(l);
              });
            return;
          }
        } else if (t === 31) {
          if (((t = y(l)), t !== null)) {
            (e.blockedOn = t),
              re(e.priority, function () {
                Fm(l);
              });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Dr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = ys(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var n = new l.constructor(l.type, l);
        (po = n), l.target.dispatchEvent(n), (po = null);
      } else return (t = je(l)), t !== null && Jm(t), (e.blockedOn = l), !1;
      t.shift();
    }
    return !0;
  }
  function Pm(e, t, l) {
    Dr(e) && l.delete(t);
  }
  function z0() {
    (vs = !1),
      Ta !== null && Dr(Ta) && (Ta = null),
      Ra !== null && Dr(Ra) && (Ra = null),
      Oa !== null && Dr(Oa) && (Oa = null),
      Ku.forEach(Pm),
      Ju.forEach(Pm);
  }
  function Cr(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      vs ||
        ((vs = !0),
        a.unstable_scheduleCallback(a.unstable_NormalPriority, z0)));
  }
  var _r = null;
  function Im(e) {
    _r !== e &&
      ((_r = e),
      a.unstable_scheduleCallback(a.unstable_NormalPriority, function () {
        _r === e && (_r = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            n = e[t + 1],
            i = e[t + 2];
          if (typeof n != "function") {
            if (ps(n || l) === null) continue;
            break;
          }
          var c = je(l);
          c !== null &&
            (e.splice(t, 3),
            (t -= 3),
            yc(c, { pending: !0, data: i, method: l.method, action: n }, n, i));
        }
      }));
  }
  function Zn(e) {
    function t(E) {
      return Cr(E, e);
    }
    Ta !== null && Cr(Ta, e),
      Ra !== null && Cr(Ra, e),
      Oa !== null && Cr(Oa, e),
      Ku.forEach(t),
      Ju.forEach(t);
    for (var l = 0; l < Aa.length; l++) {
      var n = Aa[l];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < Aa.length && ((l = Aa[0]), l.blockedOn === null); )
      Wm(l), l.blockedOn === null && Aa.shift();
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var i = l[n],
          c = l[n + 1],
          h = i[te] || null;
        if (typeof c == "function") h || Im(l);
        else if (h) {
          var v = null;
          if (c && c.hasAttribute("formAction")) {
            if (((i = c), (h = c[te] || null))) v = h.formAction;
            else if (ps(i) !== null) continue;
          } else v = h.action;
          typeof v == "function" ? (l[n + 1] = v) : (l.splice(n, 3), (n -= 3)),
            Im(l);
        }
      }
  }
  function ey() {
    function e(c) {
      c.canIntercept &&
        c.info === "react-transition" &&
        c.intercept({
          handler: function () {
            return new Promise(function (h) {
              return (i = h);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      i !== null && (i(), (i = null)), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var c = navigation.currentEntry;
        c &&
          c.url != null &&
          navigation.navigate(c.url, {
            state: c.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        i = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          (n = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            i !== null && (i(), (i = null));
        }
      );
    }
  }
  function gs(e) {
    this._internalRoot = e;
  }
  (Mr.prototype.render = gs.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var l = t.current,
        n = Wt();
      Zm(l, n, e, t, null, null);
    }),
    (Mr.prototype.unmount = gs.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          Zm(e.current, 2, null, e, null, null), dr(), (t[ue] = null);
        }
      });
  function Mr(e) {
    this._internalRoot = e;
  }
  Mr.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = k();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Aa.length && t !== 0 && t < Aa[l].priority; l++);
      Aa.splice(l, 0, e), l === 0 && Wm(e);
    }
  };
  var ty = u.version;
  if (ty !== "19.2.3") throw Error(o(527, ty, "19.2.3"));
  J.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = m(t)),
      (e = e !== null ? g(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var w0 = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.2.3",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ur = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ur.isDisabled && Ur.supportsFiber)
      try {
        (Ua = Ur.inject(w0)), (at = Ur);
      } catch {}
  }
  return (
    (ku.createRoot = function (e, t) {
      if (!s(e)) throw Error(o(299));
      var l = !1,
        n = "",
        i = oh,
        c = ch,
        h = sh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (c = t.onCaughtError),
          t.onRecoverableError !== void 0 && (h = t.onRecoverableError)),
        (t = Vm(e, 1, !1, null, null, l, n, null, i, c, h, ey)),
        (e[ue] = t.current),
        Ic(e),
        new gs(t)
      );
    }),
    (ku.hydrateRoot = function (e, t, l) {
      if (!s(e)) throw Error(o(299));
      var n = !1,
        i = "",
        c = oh,
        h = ch,
        v = sh,
        E = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (i = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (c = l.onUncaughtError),
          l.onCaughtError !== void 0 && (h = l.onCaughtError),
          l.onRecoverableError !== void 0 && (v = l.onRecoverableError),
          l.formState !== void 0 && (E = l.formState)),
        (t = Vm(e, 1, !0, t, l ?? null, n, i, E, c, h, v, ey)),
        (t.context = Qm(null)),
        (l = t.current),
        (n = Wt()),
        (n = j(n)),
        (i = sa(n)),
        (i.callback = null),
        fa(l, i, n),
        (l = n),
        (t.current.lanes = l),
        aa(t, l),
        wl(t),
        (e[ue] = t.current),
        Ic(e),
        new Mr(t)
      );
    }),
    (ku.version = "19.2.3"),
    ku
  );
}
var fy;
function q0() {
  if (fy) return Es.exports;
  fy = 1;
  function a() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (u) {
        console.error(u);
      }
  }
  return a(), (Es.exports = B0()), Es.exports;
}
var Y0 = q0();
var hp = (a) => {
    throw TypeError(a);
  },
  G0 = (a, u, r) => u.has(a) || hp("Cannot " + r),
  As = (a, u, r) => (
    G0(a, u, "read from private field"), r ? r.call(a) : u.get(a)
  ),
  X0 = (a, u, r) =>
    u.has(a)
      ? hp("Cannot add the same private member more than once")
      : u instanceof WeakSet
      ? u.add(a)
      : u.set(a, r),
  dy = "popstate";
function V0(a = {}) {
  function u(o, s) {
    let { pathname: f, search: d, hash: y } = o.location;
    return ii(
      "",
      { pathname: f, search: d, hash: y },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || "default"
    );
  }
  function r(o, s) {
    return typeof s == "string" ? s : _l(s);
  }
  return Z0(u, r, null, a);
}
function Ae(a, u) {
  if (a === !1 || a === null || typeof a > "u") throw new Error(u);
}
function mt(a, u) {
  if (!a) {
    typeof console < "u" && console.warn(u);
    try {
      throw new Error(u);
    } catch {}
  }
}
function Q0() {
  return Math.random().toString(36).substring(2, 10);
}
function hy(a, u) {
  return { usr: a.state, key: a.key, idx: u };
}
function ii(a, u, r = null, o) {
  return {
    pathname: typeof a == "string" ? a : a.pathname,
    search: "",
    hash: "",
    ...(typeof u == "string" ? Ca(u) : u),
    state: r,
    key: (u && u.key) || o || Q0(),
  };
}
function _l({ pathname: a = "/", search: u = "", hash: r = "" }) {
  return (
    u && u !== "?" && (a += u.charAt(0) === "?" ? u : "?" + u),
    r && r !== "#" && (a += r.charAt(0) === "#" ? r : "#" + r),
    a
  );
}
function Ca(a) {
  let u = {};
  if (a) {
    let r = a.indexOf("#");
    r >= 0 && ((u.hash = a.substring(r)), (a = a.substring(0, r)));
    let o = a.indexOf("?");
    o >= 0 && ((u.search = a.substring(o)), (a = a.substring(0, o))),
      a && (u.pathname = a);
  }
  return u;
}
function Z0(a, u, r, o = {}) {
  let { window: s = document.defaultView, v5Compat: f = !1 } = o,
    d = s.history,
    y = "POP",
    p = null,
    m = g();
  m == null && ((m = 0), d.replaceState({ ...d.state, idx: m }, ""));
  function g() {
    return (d.state || { idx: null }).idx;
  }
  function b() {
    y = "POP";
    let H = g(),
      Q = H == null ? null : H - m;
    (m = H), p && p({ action: y, location: Y.location, delta: Q });
  }
  function A(H, Q) {
    y = "PUSH";
    let K = ii(Y.location, H, Q);
    m = g() + 1;
    let W = hy(K, m),
      me = Y.createHref(K);
    try {
      d.pushState(W, "", me);
    } catch (fe) {
      if (fe instanceof DOMException && fe.name === "DataCloneError") throw fe;
      s.location.assign(me);
    }
    f && p && p({ action: y, location: Y.location, delta: 1 });
  }
  function D(H, Q) {
    y = "REPLACE";
    let K = ii(Y.location, H, Q);
    m = g();
    let W = hy(K, m),
      me = Y.createHref(K);
    d.replaceState(W, "", me),
      f && p && p({ action: y, location: Y.location, delta: 0 });
  }
  function O(H) {
    return mp(H);
  }
  let Y = {
    get action() {
      return y;
    },
    get location() {
      return a(s, d);
    },
    listen(H) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        s.addEventListener(dy, b),
        (p = H),
        () => {
          s.removeEventListener(dy, b), (p = null);
        }
      );
    },
    createHref(H) {
      return u(s, H);
    },
    createURL: O,
    encodeLocation(H) {
      let Q = O(H);
      return { pathname: Q.pathname, search: Q.search, hash: Q.hash };
    },
    push: A,
    replace: D,
    go(H) {
      return d.go(H);
    },
  };
  return Y;
}
function mp(a, u = !1) {
  let r = "http://localhost";
  typeof window < "u" &&
    (r =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Ae(r, "No window.location.(origin|href) available to create URL");
  let o = typeof a == "string" ? a : _l(a);
  return (
    (o = o.replace(/ $/, "%20")),
    !u && o.startsWith("//") && (o = r + o),
    new URL(o, r)
  );
}
var ai,
  my = class {
    constructor(a) {
      if ((X0(this, ai, new Map()), a)) for (let [u, r] of a) this.set(u, r);
    }
    get(a) {
      if (As(this, ai).has(a)) return As(this, ai).get(a);
      if (a.defaultValue !== void 0) return a.defaultValue;
      throw new Error("No value found for context");
    }
    set(a, u) {
      As(this, ai).set(a, u);
    }
  };
ai = new WeakMap();
var K0 = new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function J0(a) {
  return K0.has(a);
}
var F0 = new Set([
  "lazy",
  "caseSensitive",
  "path",
  "id",
  "index",
  "middleware",
  "children",
]);
function $0(a) {
  return F0.has(a);
}
function k0(a) {
  return a.index === !0;
}
function ri(a, u, r = [], o = {}, s = !1) {
  return a.map((f, d) => {
    let y = [...r, String(d)],
      p = typeof f.id == "string" ? f.id : y.join("-");
    if (
      (Ae(
        f.index !== !0 || !f.children,
        "Cannot specify children on an index route"
      ),
      Ae(
        s || !o[p],
        `Found a route id collision on id "${p}".  Route id's must be globally unique within Data Router usages`
      ),
      k0(f))
    ) {
      let m = { ...f, id: p };
      return (o[p] = yy(m, u(m))), m;
    } else {
      let m = { ...f, id: p, children: void 0 };
      return (
        (o[p] = yy(m, u(m))),
        f.children && (m.children = ri(f.children, u, y, o, s)),
        m
      );
    }
  });
}
function yy(a, u) {
  return Object.assign(a, {
    ...u,
    ...(typeof u.lazy == "object" && u.lazy != null
      ? { lazy: { ...a.lazy, ...u.lazy } }
      : {}),
  });
}
function za(a, u, r = "/") {
  return ni(a, u, r, !1);
}
function ni(a, u, r, o) {
  let s = typeof u == "string" ? Ca(u) : u,
    f = fl(s.pathname || "/", r);
  if (f == null) return null;
  let d = yp(a);
  P0(d);
  let y = null;
  for (let p = 0; y == null && p < d.length; ++p) {
    let m = cb(f);
    y = rb(d[p], m, o);
  }
  return y;
}
function W0(a, u) {
  let { route: r, pathname: o, params: s } = a;
  return {
    id: r.id,
    pathname: o,
    params: s,
    data: u[r.id],
    loaderData: u[r.id],
    handle: r.handle,
  };
}
function yp(a, u = [], r = [], o = "", s = !1) {
  let f = (d, y, p = s, m) => {
    let g = {
      relativePath: m === void 0 ? d.path || "" : m,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: y,
      route: d,
    };
    if (g.relativePath.startsWith("/")) {
      if (!g.relativePath.startsWith(o) && p) return;
      Ae(
        g.relativePath.startsWith(o),
        `Absolute route path "${g.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ),
        (g.relativePath = g.relativePath.slice(o.length));
    }
    let b = Cl([o, g.relativePath]),
      A = r.concat(g);
    d.children &&
      d.children.length > 0 &&
      (Ae(
        d.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${b}".`
      ),
      yp(d.children, u, A, b, p)),
      !(d.path == null && !d.index) &&
        u.push({ path: b, score: ub(b, d.index), routesMeta: A });
  };
  return (
    a.forEach((d, y) => {
      if (d.path === "" || !d.path?.includes("?")) f(d, y);
      else for (let p of pp(d.path)) f(d, y, !0, p);
    }),
    u
  );
}
function pp(a) {
  let u = a.split("/");
  if (u.length === 0) return [];
  let [r, ...o] = u,
    s = r.endsWith("?"),
    f = r.replace(/\?$/, "");
  if (o.length === 0) return s ? [f, ""] : [f];
  let d = pp(o.join("/")),
    y = [];
  return (
    y.push(...d.map((p) => (p === "" ? f : [f, p].join("/")))),
    s && y.push(...d),
    y.map((p) => (a.startsWith("/") && p === "" ? "/" : p))
  );
}
function P0(a) {
  a.sort((u, r) =>
    u.score !== r.score
      ? r.score - u.score
      : ib(
          u.routesMeta.map((o) => o.childrenIndex),
          r.routesMeta.map((o) => o.childrenIndex)
        )
  );
}
var I0 = /^:[\w-]+$/,
  eb = 3,
  tb = 2,
  lb = 1,
  ab = 10,
  nb = -2,
  py = (a) => a === "*";
function ub(a, u) {
  let r = a.split("/"),
    o = r.length;
  return (
    r.some(py) && (o += nb),
    u && (o += tb),
    r
      .filter((s) => !py(s))
      .reduce((s, f) => s + (I0.test(f) ? eb : f === "" ? lb : ab), o)
  );
}
function ib(a, u) {
  return a.length === u.length && a.slice(0, -1).every((o, s) => o === u[s])
    ? a[a.length - 1] - u[u.length - 1]
    : 0;
}
function rb(a, u, r = !1) {
  let { routesMeta: o } = a,
    s = {},
    f = "/",
    d = [];
  for (let y = 0; y < o.length; ++y) {
    let p = o[y],
      m = y === o.length - 1,
      g = f === "/" ? u : u.slice(f.length) || "/",
      b = Jr(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: m },
        g
      ),
      A = p.route;
    if (
      (!b &&
        m &&
        r &&
        !o[o.length - 1].route.index &&
        (b = Jr(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          g
        )),
      !b)
    )
      return null;
    Object.assign(s, b.params),
      d.push({
        params: s,
        pathname: Cl([f, b.pathname]),
        pathnameBase: db(Cl([f, b.pathnameBase])),
        route: A,
      }),
      b.pathnameBase !== "/" && (f = Cl([f, b.pathnameBase]));
  }
  return d;
}
function Jr(a, u) {
  typeof a == "string" && (a = { path: a, caseSensitive: !1, end: !0 });
  let [r, o] = ob(a.path, a.caseSensitive, a.end),
    s = u.match(r);
  if (!s) return null;
  let f = s[0],
    d = f.replace(/(.)\/+$/, "$1"),
    y = s.slice(1);
  return {
    params: o.reduce((m, { paramName: g, isOptional: b }, A) => {
      if (g === "*") {
        let O = y[A] || "";
        d = f.slice(0, f.length - O.length).replace(/(.)\/+$/, "$1");
      }
      const D = y[A];
      return (
        b && !D ? (m[g] = void 0) : (m[g] = (D || "").replace(/%2F/g, "/")), m
      );
    }, {}),
    pathname: f,
    pathnameBase: d,
    pattern: a,
  };
}
function ob(a, u = !1, r = !0) {
  mt(
    a === "*" || !a.endsWith("*") || a.endsWith("/*"),
    `Route path "${a}" will be treated as if it were "${a.replace(
      /\*$/,
      "/*"
    )}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(
      /\*$/,
      "/*"
    )}".`
  );
  let o = [],
    s =
      "^" +
      a
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (d, y, p) => (
            o.push({ paramName: y, isOptional: p != null }),
            p ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    a.endsWith("*")
      ? (o.push({ paramName: "*" }),
        (s += a === "*" || a === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : r
      ? (s += "\\/*$")
      : a !== "" && a !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s, u ? void 0 : "i"), o]
  );
}
function cb(a) {
  try {
    return a
      .split("/")
      .map((u) => decodeURIComponent(u).replace(/\//g, "%2F"))
      .join("/");
  } catch (u) {
    return (
      mt(
        !1,
        `The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${u}).`
      ),
      a
    );
  }
}
function fl(a, u) {
  if (u === "/") return a;
  if (!a.toLowerCase().startsWith(u.toLowerCase())) return null;
  let r = u.endsWith("/") ? u.length - 1 : u.length,
    o = a.charAt(r);
  return o && o !== "/" ? null : a.slice(r) || "/";
}
function sb({ basename: a, pathname: u }) {
  return u === "/" ? a : Cl([a, u]);
}
var vp = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Pr = (a) => vp.test(a);
function fb(a, u = "/") {
  let {
      pathname: r,
      search: o = "",
      hash: s = "",
    } = typeof a == "string" ? Ca(a) : a,
    f;
  if (r)
    if (Pr(r)) f = r;
    else {
      if (r.includes("//")) {
        let d = r;
        (r = r.replace(/\/\/+/g, "/")),
          mt(
            !1,
            `Pathnames cannot have embedded double slashes - normalizing ${d} -> ${r}`
          );
      }
      r.startsWith("/") ? (f = vy(r.substring(1), "/")) : (f = vy(r, u));
    }
  else f = u;
  return { pathname: f, search: hb(o), hash: mb(s) };
}
function vy(a, u) {
  let r = u.replace(/\/+$/, "").split("/");
  return (
    a.split("/").forEach((s) => {
      s === ".." ? r.length > 1 && r.pop() : s !== "." && r.push(s);
    }),
    r.length > 1 ? r.join("/") : "/"
  );
}
function xs(a, u, r, o) {
  return `Cannot include a '${a}' character in a manually specified \`to.${u}\` field [${JSON.stringify(
    o
  )}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function gp(a) {
  return a.filter(
    (u, r) => r === 0 || (u.route.path && u.route.path.length > 0)
  );
}
function ef(a) {
  let u = gp(a);
  return u.map((r, o) => (o === u.length - 1 ? r.pathname : r.pathnameBase));
}
function tf(a, u, r, o = !1) {
  let s;
  typeof a == "string"
    ? (s = Ca(a))
    : ((s = { ...a }),
      Ae(
        !s.pathname || !s.pathname.includes("?"),
        xs("?", "pathname", "search", s)
      ),
      Ae(
        !s.pathname || !s.pathname.includes("#"),
        xs("#", "pathname", "hash", s)
      ),
      Ae(!s.search || !s.search.includes("#"), xs("#", "search", "hash", s)));
  let f = a === "" || s.pathname === "",
    d = f ? "/" : s.pathname,
    y;
  if (d == null) y = r;
  else {
    let b = u.length - 1;
    if (!o && d.startsWith("..")) {
      let A = d.split("/");
      for (; A[0] === ".."; ) A.shift(), (b -= 1);
      s.pathname = A.join("/");
    }
    y = b >= 0 ? u[b] : "/";
  }
  let p = fb(s, y),
    m = d && d !== "/" && d.endsWith("/"),
    g = (f || d === ".") && r.endsWith("/");
  return !p.pathname.endsWith("/") && (m || g) && (p.pathname += "/"), p;
}
var Cl = (a) => a.join("/").replace(/\/\/+/g, "/"),
  db = (a) => a.replace(/\/+$/, "").replace(/^\/*/, "/"),
  hb = (a) => (!a || a === "?" ? "" : a.startsWith("?") ? a : "?" + a),
  mb = (a) => (!a || a === "#" ? "" : a.startsWith("#") ? a : "#" + a),
  ci = class {
    constructor(a, u, r, o = !1) {
      (this.status = a),
        (this.statusText = u || ""),
        (this.internal = o),
        r instanceof Error
          ? ((this.data = r.toString()), (this.error = r))
          : (this.data = r);
    }
  };
function oi(a) {
  return (
    a != null &&
    typeof a.status == "number" &&
    typeof a.statusText == "string" &&
    typeof a.internal == "boolean" &&
    "data" in a
  );
}
function si(a) {
  return (
    a
      .map((u) => u.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var bp =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function Sp(a, u) {
  let r = a;
  if (typeof r != "string" || !vp.test(r))
    return { absoluteURL: void 0, isExternal: !1, to: r };
  let o = r,
    s = !1;
  if (bp)
    try {
      let f = new URL(window.location.href),
        d = r.startsWith("//") ? new URL(f.protocol + r) : new URL(r),
        y = fl(d.pathname, u);
      d.origin === f.origin && y != null
        ? (r = y + d.search + d.hash)
        : (s = !0);
    } catch {
      mt(
        !1,
        `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return { absoluteURL: o, isExternal: s, to: r };
}
var Da = Symbol("Uninstrumented");
function yb(a, u) {
  let r = {
    lazy: [],
    "lazy.loader": [],
    "lazy.action": [],
    "lazy.middleware": [],
    middleware: [],
    loader: [],
    action: [],
  };
  a.forEach((s) =>
    s({
      id: u.id,
      index: u.index,
      path: u.path,
      instrument(f) {
        let d = Object.keys(r);
        for (let y of d) f[y] && r[y].push(f[y]);
      },
    })
  );
  let o = {};
  if (typeof u.lazy == "function" && r.lazy.length > 0) {
    let s = Fn(r.lazy, u.lazy, () => {});
    s && (o.lazy = s);
  }
  if (typeof u.lazy == "object") {
    let s = u.lazy;
    ["middleware", "loader", "action"].forEach((f) => {
      let d = s[f],
        y = r[`lazy.${f}`];
      if (typeof d == "function" && y.length > 0) {
        let p = Fn(y, d, () => {});
        p && (o.lazy = Object.assign(o.lazy || {}, { [f]: p }));
      }
    });
  }
  return (
    ["loader", "action"].forEach((s) => {
      let f = u[s];
      if (typeof f == "function" && r[s].length > 0) {
        let d = f[Da] ?? f,
          y = Fn(r[s], d, (...p) => gy(p[0]));
        y && ((y[Da] = d), (o[s] = y));
      }
    }),
    u.middleware &&
      u.middleware.length > 0 &&
      r.middleware.length > 0 &&
      (o.middleware = u.middleware.map((s) => {
        let f = s[Da] ?? s,
          d = Fn(r.middleware, f, (...y) => gy(y[0]));
        return d ? ((d[Da] = f), d) : s;
      })),
    o
  );
}
function pb(a, u) {
  let r = { navigate: [], fetch: [] };
  if (
    (u.forEach((o) =>
      o({
        instrument(s) {
          let f = Object.keys(s);
          for (let d of f) s[d] && r[d].push(s[d]);
        },
      })
    ),
    r.navigate.length > 0)
  ) {
    let o = a.navigate[Da] ?? a.navigate,
      s = Fn(r.navigate, o, (...f) => {
        let [d, y] = f;
        return {
          to:
            typeof d == "number" || typeof d == "string" ? d : d ? _l(d) : ".",
          ...by(a, y ?? {}),
        };
      });
    s && ((s[Da] = o), (a.navigate = s));
  }
  if (r.fetch.length > 0) {
    let o = a.fetch[Da] ?? a.fetch,
      s = Fn(r.fetch, o, (...f) => {
        let [d, , y, p] = f;
        return { href: y ?? ".", fetcherKey: d, ...by(a, p ?? {}) };
      });
    s && ((s[Da] = o), (a.fetch = s));
  }
  return a;
}
function Fn(a, u, r) {
  return a.length === 0
    ? null
    : async (...o) => {
        let s = await Ep(a, r(...o), () => u(...o), a.length - 1);
        if (s.type === "error") throw s.value;
        return s.value;
      };
}
async function Ep(a, u, r, o) {
  let s = a[o],
    f;
  if (s) {
    let d,
      y = async () => (
        d
          ? console.error(
              "You cannot call instrumented handlers more than once"
            )
          : (d = Ep(a, u, r, o - 1)),
        (f = await d),
        Ae(f, "Expected a result"),
        f.type === "error" && f.value instanceof Error
          ? { status: "error", error: f.value }
          : { status: "success", error: void 0 }
      );
    try {
      await s(y, u);
    } catch (p) {
      console.error("An instrumentation function threw an error:", p);
    }
    d || (await y()), await d;
  } else
    try {
      f = { type: "success", value: await r() };
    } catch (d) {
      f = { type: "error", value: d };
    }
  return (
    f || {
      type: "error",
      value: new Error("No result assigned in instrumentation chain."),
    }
  );
}
function gy(a) {
  let { request: u, context: r, params: o, unstable_pattern: s } = a;
  return {
    request: vb(u),
    params: { ...o },
    unstable_pattern: s,
    context: gb(r),
  };
}
function by(a, u) {
  return {
    currentUrl: _l(a.state.location),
    ...("formMethod" in u ? { formMethod: u.formMethod } : {}),
    ...("formEncType" in u ? { formEncType: u.formEncType } : {}),
    ...("formData" in u ? { formData: u.formData } : {}),
    ...("body" in u ? { body: u.body } : {}),
  };
}
function vb(a) {
  return {
    method: a.method,
    url: a.url,
    headers: { get: (...u) => a.headers.get(...u) },
  };
}
function gb(a) {
  if (Sb(a)) {
    let u = { ...a };
    return Object.freeze(u), u;
  } else return { get: (u) => a.get(u) };
}
var bb = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Sb(a) {
  if (a === null || typeof a != "object") return !1;
  const u = Object.getPrototypeOf(a);
  return (
    u === Object.prototype ||
    u === null ||
    Object.getOwnPropertyNames(u).sort().join("\0") === bb
  );
}
var Tp = ["POST", "PUT", "PATCH", "DELETE"],
  Eb = new Set(Tp),
  Tb = ["GET", ...Tp],
  Rb = new Set(Tb),
  Rp = new Set([301, 302, 303, 307, 308]),
  Ob = new Set([307, 308]),
  zs = {
    state: "idle",
    location: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Ab = {
    state: "idle",
    data: void 0,
    formMethod: void 0,
    formAction: void 0,
    formEncType: void 0,
    formData: void 0,
    json: void 0,
    text: void 0,
  },
  Wu = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 },
  xb = (a) => ({ hasErrorBoundary: !!a.hasErrorBoundary }),
  Op = "remix-router-transitions",
  Ap = Symbol("ResetLoaderData");
function zb(a) {
  const u = a.window ? a.window : typeof window < "u" ? window : void 0,
    r =
      typeof u < "u" &&
      typeof u.document < "u" &&
      typeof u.document.createElement < "u";
  Ae(
    a.routes.length > 0,
    "You must provide a non-empty routes array to createRouter"
  );
  let o = a.hydrationRouteProperties || [],
    s = a.mapRouteProperties || xb,
    f = s;
  if (a.unstable_instrumentations) {
    let S = a.unstable_instrumentations;
    f = (w) => ({ ...s(w), ...yb(S.map((j) => j.route).filter(Boolean), w) });
  }
  let d = {},
    y = ri(a.routes, f, void 0, d),
    p,
    m = a.basename || "/";
  m.startsWith("/") || (m = `/${m}`);
  let g = a.dataStrategy || Mb,
    b = { ...a.future },
    A = null,
    D = new Set(),
    O = null,
    Y = null,
    H = null,
    Q = a.hydrationData != null,
    K = za(y, a.history.location, m),
    W = !1,
    me = null,
    fe;
  if (K == null && !a.patchRoutesOnNavigation) {
    let S = sl(404, { pathname: a.history.location.pathname }),
      { matches: w, route: j } = Nr(y);
    (fe = !0), (K = w), (me = { [j.id]: S });
  } else if (
    (K &&
      !a.hydrationData &&
      Ha(K, y, a.history.location.pathname).active &&
      (K = null),
    K)
  )
    if (K.some((S) => S.route.lazy)) fe = !1;
    else if (!K.some((S) => lf(S.route))) fe = !0;
    else {
      let S = a.hydrationData ? a.hydrationData.loaderData : null,
        w = a.hydrationData ? a.hydrationData.errors : null;
      if (w) {
        let j = K.findIndex((Z) => w[Z.route.id] !== void 0);
        fe = K.slice(0, j + 1).every((Z) => !Gs(Z.route, S, w));
      } else fe = K.every((j) => !Gs(j.route, S, w));
    }
  else {
    (fe = !1), (K = []);
    let S = Ha(null, y, a.history.location.pathname);
    S.active && S.matches && ((W = !0), (K = S.matches));
  }
  let ve,
    z = {
      historyAction: a.history.action,
      location: a.history.location,
      matches: K,
      initialized: fe,
      navigation: zs,
      restoreScrollPosition: a.hydrationData != null ? !1 : null,
      preventScrollReset: !1,
      revalidation: "idle",
      loaderData: (a.hydrationData && a.hydrationData.loaderData) || {},
      actionData: (a.hydrationData && a.hydrationData.actionData) || null,
      errors: (a.hydrationData && a.hydrationData.errors) || me,
      fetchers: new Map(),
      blockers: new Map(),
    },
    ae = "POP",
    pe = null,
    qe = !1,
    xe,
    ze = !1,
    ke = new Map(),
    we = null,
    Ee = !1,
    M = !1,
    J = new Set(),
    $ = new Map(),
    ye = 0,
    be = -1,
    T = new Map(),
    q = new Set(),
    F = new Map(),
    P = new Map(),
    ie = new Set(),
    ge = new Map(),
    Ue,
    ct = null;
  function lt() {
    if (
      ((A = a.history.listen(({ action: S, location: w, delta: j }) => {
        if (Ue) {
          Ue(), (Ue = void 0);
          return;
        }
        mt(
          ge.size === 0 || j != null,
          "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL."
        );
        let Z = Na({
          currentLocation: z.location,
          nextLocation: w,
          historyAction: S,
        });
        if (Z && j != null) {
          let k = new Promise((re) => {
            Ue = re;
          });
          a.history.go(j * -1),
            Nl(Z, {
              state: "blocked",
              location: w,
              proceed() {
                Nl(Z, {
                  state: "proceeding",
                  proceed: void 0,
                  reset: void 0,
                  location: w,
                }),
                  k.then(() => a.history.go(j));
              },
              reset() {
                let re = new Map(z.blockers);
                re.set(Z, Wu), yt({ blockers: re });
              },
            }),
            pe?.resolve(),
            (pe = null);
          return;
        }
        return hl(S, w);
      })),
      r)
    ) {
      kb(u, ke);
      let S = () => Wb(u, ke);
      u.addEventListener("pagehide", S),
        (we = () => u.removeEventListener("pagehide", S));
    }
    return z.initialized || hl("POP", z.location, { initialHydration: !0 }), ve;
  }
  function _a() {
    A && A(),
      we && we(),
      D.clear(),
      xe && xe.abort(),
      z.fetchers.forEach((S, w) => iu(w)),
      z.blockers.forEach((S, w) => Si(w));
  }
  function sn(S) {
    return D.add(S), () => D.delete(S);
  }
  function yt(S, w = {}) {
    S.matches &&
      (S.matches = S.matches.map((k) => {
        let re = d[k.route.id],
          ee = k.route;
        return ee.element !== re.element ||
          ee.errorElement !== re.errorElement ||
          ee.hydrateFallbackElement !== re.hydrateFallbackElement
          ? { ...k, route: re }
          : k;
      })),
      (z = { ...z, ...S });
    let j = [],
      Z = [];
    z.fetchers.forEach((k, re) => {
      k.state === "idle" && (ie.has(re) ? j.push(re) : Z.push(re));
    }),
      ie.forEach((k) => {
        !z.fetchers.has(k) && !$.has(k) && j.push(k);
      }),
      [...D].forEach((k) =>
        k(z, {
          deletedFetchers: j,
          newErrors: S.errors ?? null,
          viewTransitionOpts: w.viewTransitionOpts,
          flushSync: w.flushSync === !0,
        })
      ),
      j.forEach((k) => iu(k)),
      Z.forEach((k) => z.fetchers.delete(k));
  }
  function Ul(S, w, { flushSync: j } = {}) {
    let Z =
        z.actionData != null &&
        z.navigation.formMethod != null &&
        Ct(z.navigation.formMethod) &&
        z.navigation.state === "loading" &&
        S.state?._isRedirect !== !0,
      k;
    w.actionData
      ? Object.keys(w.actionData).length > 0
        ? (k = w.actionData)
        : (k = null)
      : Z
      ? (k = z.actionData)
      : (k = null);
    let re = w.loaderData
        ? Dy(z.loaderData, w.loaderData, w.matches || [], w.errors)
        : z.loaderData,
      ee = z.blockers;
    ee.size > 0 && ((ee = new Map(ee)), ee.forEach((de, ce) => ee.set(ce, Wu)));
    let I = Ee ? !1 : Ei(S, w.matches || z.matches),
      te =
        qe === !0 ||
        (z.navigation.formMethod != null &&
          Ct(z.navigation.formMethod) &&
          S.state?._isRedirect !== !0);
    p && ((y = p), (p = void 0)),
      Ee ||
        ae === "POP" ||
        (ae === "PUSH"
          ? a.history.push(S, S.state)
          : ae === "REPLACE" && a.history.replace(S, S.state));
    let ue;
    if (ae === "POP") {
      let de = ke.get(z.location.pathname);
      de && de.has(S.pathname)
        ? (ue = { currentLocation: z.location, nextLocation: S })
        : ke.has(S.pathname) &&
          (ue = { currentLocation: S, nextLocation: z.location });
    } else if (ze) {
      let de = ke.get(z.location.pathname);
      de
        ? de.add(S.pathname)
        : ((de = new Set([S.pathname])), ke.set(z.location.pathname, de)),
        (ue = { currentLocation: z.location, nextLocation: S });
    }
    yt(
      {
        ...w,
        actionData: k,
        loaderData: re,
        historyAction: ae,
        location: S,
        initialized: !0,
        navigation: zs,
        revalidation: "idle",
        restoreScrollPosition: I,
        preventScrollReset: te,
        blockers: ee,
      },
      { viewTransitionOpts: ue, flushSync: j === !0 }
    ),
      (ae = "POP"),
      (qe = !1),
      (ze = !1),
      (Ee = !1),
      (M = !1),
      pe?.resolve(),
      (pe = null),
      ct?.resolve(),
      (ct = null);
  }
  async function Ol(S, w) {
    if ((pe?.resolve(), (pe = null), typeof S == "number")) {
      pe || (pe = Uy());
      let Ne = pe.promise;
      return a.history.go(S), Ne;
    }
    let j = Ys(z.location, z.matches, m, S, w?.fromRouteId, w?.relative),
      { path: Z, submission: k, error: re } = Sy(!1, j, w),
      ee = z.location,
      I = ii(z.location, Z, w && w.state);
    I = { ...I, ...a.history.encodeLocation(I) };
    let te = w && w.replace != null ? w.replace : void 0,
      ue = "PUSH";
    te === !0
      ? (ue = "REPLACE")
      : te === !1 ||
        (k != null &&
          Ct(k.formMethod) &&
          k.formAction === z.location.pathname + z.location.search &&
          (ue = "REPLACE"));
    let de =
        w && "preventScrollReset" in w ? w.preventScrollReset === !0 : void 0,
      ce = (w && w.flushSync) === !0,
      Ye = Na({ currentLocation: ee, nextLocation: I, historyAction: ue });
    if (Ye) {
      Nl(Ye, {
        state: "blocked",
        location: I,
        proceed() {
          Nl(Ye, {
            state: "proceeding",
            proceed: void 0,
            reset: void 0,
            location: I,
          }),
            Ol(S, w);
        },
        reset() {
          let Ne = new Map(z.blockers);
          Ne.set(Ye, Wu), yt({ blockers: Ne });
        },
      });
      return;
    }
    await hl(ue, I, {
      submission: k,
      pendingError: re,
      preventScrollReset: de,
      replace: w && w.replace,
      enableViewTransition: w && w.viewTransition,
      flushSync: ce,
      callSiteDefaultShouldRevalidate: w && w.unstable_defaultShouldRevalidate,
    });
  }
  function tu() {
    ct || (ct = Uy()), dn(), yt({ revalidation: "loading" });
    let S = ct.promise;
    return z.navigation.state === "submitting"
      ? S
      : z.navigation.state === "idle"
      ? (hl(z.historyAction, z.location, {
          startUninterruptedRevalidation: !0,
        }),
        S)
      : (hl(ae || z.historyAction, z.navigation.location, {
          overrideNavigation: z.navigation,
          enableViewTransition: ze === !0,
        }),
        S);
  }
  async function hl(S, w, j) {
    xe && xe.abort(),
      (xe = null),
      (ae = S),
      (Ee = (j && j.startUninterruptedRevalidation) === !0),
      La(z.location, z.matches),
      (qe = (j && j.preventScrollReset) === !0),
      (ze = (j && j.enableViewTransition) === !0);
    let Z = p || y,
      k = j && j.overrideNavigation,
      re =
        j?.initialHydration && z.matches && z.matches.length > 0 && !W
          ? z.matches
          : za(Z, w, m),
      ee = (j && j.flushSync) === !0;
    if (
      re &&
      z.initialized &&
      !M &&
      Yb(z.location, w) &&
      !(j && j.submission && Ct(j.submission.formMethod))
    ) {
      Ul(w, { matches: re }, { flushSync: ee });
      return;
    }
    let I = Ha(re, Z, w.pathname);
    if ((I.active && I.matches && (re = I.matches), !re)) {
      let { error: ut, notFoundMatches: it, route: je } = ta(w.pathname);
      Ul(
        w,
        { matches: it, loaderData: {}, errors: { [je.id]: ut } },
        { flushSync: ee }
      );
      return;
    }
    xe = new AbortController();
    let te = Jn(a.history, w, xe.signal, j && j.submission),
      ue = a.getContext ? await a.getContext() : new my(),
      de;
    if (j && j.pendingError)
      de = [wa(re).route.id, { type: "error", error: j.pendingError }];
    else if (j && j.submission && Ct(j.submission.formMethod)) {
      let ut = await io(
        te,
        w,
        j.submission,
        re,
        ue,
        I.active,
        j && j.initialHydration === !0,
        { replace: j.replace, flushSync: ee }
      );
      if (ut.shortCircuited) return;
      if (ut.pendingActionResult) {
        let [it, je] = ut.pendingActionResult;
        if (Pt(je) && oi(je.error) && je.error.status === 404) {
          (xe = null),
            Ul(w, {
              matches: ut.matches,
              loaderData: {},
              errors: { [it]: je.error },
            });
          return;
        }
      }
      (re = ut.matches || re),
        (de = ut.pendingActionResult),
        (k = ws(w, j.submission)),
        (ee = !1),
        (I.active = !1),
        (te = Jn(a.history, te.url, te.signal));
    }
    let {
      shortCircuited: ce,
      matches: Ye,
      loaderData: Ne,
      errors: nt,
    } = await gi(
      te,
      w,
      re,
      ue,
      I.active,
      k,
      j && j.submission,
      j && j.fetcherSubmission,
      j && j.replace,
      j && j.initialHydration === !0,
      ee,
      de,
      j && j.callSiteDefaultShouldRevalidate
    );
    ce ||
      ((xe = null),
      Ul(w, { matches: Ye || re, ...Cy(de), loaderData: Ne, errors: nt }));
  }
  async function io(S, w, j, Z, k, re, ee, I = {}) {
    dn();
    let te = Fb(w, j);
    if ((yt({ navigation: te }, { flushSync: I.flushSync === !0 }), re)) {
      let ce = await la(Z, w.pathname, S.signal);
      if (ce.type === "aborted") return { shortCircuited: !0 };
      if (ce.type === "error") {
        if (ce.partialMatches.length === 0) {
          let { matches: Ne, route: nt } = Nr(y);
          return {
            matches: Ne,
            pendingActionResult: [nt.id, { type: "error", error: ce.error }],
          };
        }
        let Ye = wa(ce.partialMatches).route.id;
        return {
          matches: ce.partialMatches,
          pendingActionResult: [Ye, { type: "error", error: ce.error }],
        };
      } else if (ce.matches) Z = ce.matches;
      else {
        let { notFoundMatches: Ye, error: Ne, route: nt } = ta(w.pathname);
        return {
          matches: Ye,
          pendingActionResult: [nt.id, { type: "error", error: Ne }],
        };
      }
    }
    let ue,
      de = qr(Z, w);
    if (!de.route.action && !de.route.lazy)
      ue = {
        type: "error",
        error: sl(405, {
          method: S.method,
          pathname: w.pathname,
          routeId: de.route.id,
        }),
      };
    else {
      let ce = $n(f, d, S, Z, de, ee ? [] : o, k),
        Ye = await Ma(S, ce, k, null);
      if (((ue = Ye[de.route.id]), !ue)) {
        for (let Ne of Z)
          if (Ye[Ne.route.id]) {
            ue = Ye[Ne.route.id];
            break;
          }
      }
      if (S.signal.aborted) return { shortCircuited: !0 };
    }
    if (an(ue)) {
      let ce;
      return (
        I && I.replace != null
          ? (ce = I.replace)
          : (ce =
              xy(ue.response.headers.get("Location"), new URL(S.url), m) ===
              z.location.pathname + z.location.search),
        await st(S, ue, !0, { submission: j, replace: ce }),
        { shortCircuited: !0 }
      );
    }
    if (Pt(ue)) {
      let ce = wa(Z, de.route.id);
      return (
        (I && I.replace) !== !0 && (ae = "PUSH"),
        { matches: Z, pendingActionResult: [ce.route.id, ue, de.route.id] }
      );
    }
    return { matches: Z, pendingActionResult: [de.route.id, ue] };
  }
  async function gi(S, w, j, Z, k, re, ee, I, te, ue, de, ce, Ye) {
    let Ne = re || ws(w, ee),
      nt = ee || I || My(Ne),
      ut = !Ee && !ue;
    if (k) {
      if (ut) {
        let ft = fn(ce);
        yt(
          { navigation: Ne, ...(ft !== void 0 ? { actionData: ft } : {}) },
          { flushSync: de }
        );
      }
      let Le = await la(j, w.pathname, S.signal);
      if (Le.type === "aborted") return { shortCircuited: !0 };
      if (Le.type === "error") {
        if (Le.partialMatches.length === 0) {
          let { matches: gl, route: Rt } = Nr(y);
          return { matches: gl, loaderData: {}, errors: { [Rt.id]: Le.error } };
        }
        let ft = wa(Le.partialMatches).route.id;
        return {
          matches: Le.partialMatches,
          loaderData: {},
          errors: { [ft]: Le.error },
        };
      } else if (Le.matches) j = Le.matches;
      else {
        let { error: ft, notFoundMatches: gl, route: Rt } = ta(w.pathname);
        return { matches: gl, loaderData: {}, errors: { [Rt.id]: ft } };
      }
    }
    let it = p || y,
      { dsMatches: je, revalidatingFetchers: Et } = Ey(
        S,
        Z,
        f,
        d,
        a.history,
        z,
        j,
        nt,
        w,
        ue ? [] : o,
        ue === !0,
        M,
        J,
        ie,
        F,
        q,
        it,
        m,
        a.patchRoutesOnNavigation != null,
        ce,
        Ye
      );
    if (
      ((be = ++ye),
      !a.dataStrategy &&
        !je.some((Le) => Le.shouldLoad) &&
        !je.some(
          (Le) => Le.route.middleware && Le.route.middleware.length > 0
        ) &&
        Et.length === 0)
    ) {
      let Le = wt();
      return (
        Ul(
          w,
          {
            matches: j,
            loaderData: {},
            errors: ce && Pt(ce[1]) ? { [ce[0]]: ce[1].error } : null,
            ...Cy(ce),
            ...(Le ? { fetchers: new Map(z.fetchers) } : {}),
          },
          { flushSync: de }
        ),
        { shortCircuited: !0 }
      );
    }
    if (ut) {
      let Le = {};
      if (!k) {
        Le.navigation = Ne;
        let ft = fn(ce);
        ft !== void 0 && (Le.actionData = ft);
      }
      Et.length > 0 && (Le.fetchers = lu(Et)), yt(Le, { flushSync: de });
    }
    Et.forEach((Le) => {
      at(Le.key), Le.controller && $.set(Le.key, Le.controller);
    });
    let jt = () => Et.forEach((Le) => at(Le.key));
    xe && xe.signal.addEventListener("abort", jt);
    let { loaderResults: Ie, fetcherResults: pl } = await nu(je, Et, S, Z);
    if (S.signal.aborted) return { shortCircuited: !0 };
    xe && xe.signal.removeEventListener("abort", jt),
      Et.forEach((Le) => $.delete(Le.key));
    let Qt = jr(Ie);
    if (Qt)
      return (
        await st(S, Qt.result, !0, { replace: te }), { shortCircuited: !0 }
      );
    if (((Qt = jr(pl)), Qt))
      return (
        q.add(Qt.key),
        await st(S, Qt.result, !0, { replace: te }),
        { shortCircuited: !0 }
      );
    let { loaderData: vl, errors: It } = wy(z, j, Ie, ce, Et, pl);
    ue && z.errors && (It = { ...z.errors, ...It });
    let Ll = wt(),
      Ba = bi(be),
      qa = Ll || Ba || Et.length > 0;
    return {
      matches: j,
      loaderData: vl,
      errors: It,
      ...(qa ? { fetchers: new Map(z.fetchers) } : {}),
    };
  }
  function fn(S) {
    if (S && !Pt(S[1])) return { [S[0]]: S[1].data };
    if (z.actionData)
      return Object.keys(z.actionData).length === 0 ? null : z.actionData;
  }
  function lu(S) {
    return (
      S.forEach((w) => {
        let j = z.fetchers.get(w.key),
          Z = Pu(void 0, j ? j.data : void 0);
        z.fetchers.set(w.key, Z);
      }),
      new Map(z.fetchers)
    );
  }
  async function au(S, w, j, Z) {
    at(S);
    let k = (Z && Z.flushSync) === !0,
      re = p || y,
      ee = Ys(z.location, z.matches, m, j, w, Z?.relative),
      I = za(re, ee, m),
      te = Ha(I, re, ee);
    if ((te.active && te.matches && (I = te.matches), !I)) {
      ml(S, w, sl(404, { pathname: ee }), { flushSync: k });
      return;
    }
    let { path: ue, submission: de, error: ce } = Sy(!0, ee, Z);
    if (ce) {
      ml(S, w, ce, { flushSync: k });
      return;
    }
    let Ye = a.getContext ? await a.getContext() : new my(),
      Ne = (Z && Z.preventScrollReset) === !0;
    if (de && Ct(de.formMethod)) {
      await ro(
        S,
        w,
        ue,
        I,
        Ye,
        te.active,
        k,
        Ne,
        de,
        Z && Z.unstable_defaultShouldRevalidate
      );
      return;
    }
    F.set(S, { routeId: w, path: ue }),
      await oo(S, w, ue, I, Ye, te.active, k, Ne, de);
  }
  async function ro(S, w, j, Z, k, re, ee, I, te, ue) {
    dn(), F.delete(S);
    let de = z.fetchers.get(S);
    Nt(S, $b(te, de), { flushSync: ee });
    let ce = new AbortController(),
      Ye = Jn(a.history, j, ce.signal, te);
    if (re) {
      let He = await la(Z, new URL(Ye.url).pathname, Ye.signal, S);
      if (He.type === "aborted") return;
      if (He.type === "error") {
        ml(S, w, He.error, { flushSync: ee });
        return;
      } else if (He.matches) Z = He.matches;
      else {
        ml(S, w, sl(404, { pathname: j }), { flushSync: ee });
        return;
      }
    }
    let Ne = qr(Z, j);
    if (!Ne.route.action && !Ne.route.lazy) {
      let He = sl(405, { method: te.formMethod, pathname: j, routeId: w });
      ml(S, w, He, { flushSync: ee });
      return;
    }
    $.set(S, ce);
    let nt = ye,
      ut = $n(f, d, Ye, Z, Ne, o, k),
      it = await Ma(Ye, ut, k, S),
      je = it[Ne.route.id];
    if (!je) {
      for (let He of ut)
        if (it[He.route.id]) {
          je = it[He.route.id];
          break;
        }
    }
    if (Ye.signal.aborted) {
      $.get(S) === ce && $.delete(S);
      return;
    }
    if (ie.has(S)) {
      if (an(je) || Pt(je)) {
        Nt(S, ea(void 0));
        return;
      }
    } else {
      if (an(je))
        if (($.delete(S), be > nt)) {
          Nt(S, ea(void 0));
          return;
        } else
          return (
            q.add(S),
            Nt(S, Pu(te)),
            st(Ye, je, !1, { fetcherSubmission: te, preventScrollReset: I })
          );
      if (Pt(je)) {
        ml(S, w, je.error);
        return;
      }
    }
    let Et = z.navigation.location || z.location,
      jt = Jn(a.history, Et, ce.signal),
      Ie = p || y,
      pl =
        z.navigation.state !== "idle"
          ? za(Ie, z.navigation.location, m)
          : z.matches;
    Ae(pl, "Didn't find any matches after fetcher action");
    let Qt = ++ye;
    T.set(S, Qt);
    let vl = Pu(te, je.data);
    z.fetchers.set(S, vl);
    let { dsMatches: It, revalidatingFetchers: Ll } = Ey(
      jt,
      k,
      f,
      d,
      a.history,
      z,
      pl,
      te,
      Et,
      o,
      !1,
      M,
      J,
      ie,
      F,
      q,
      Ie,
      m,
      a.patchRoutesOnNavigation != null,
      [Ne.route.id, je],
      ue
    );
    Ll.filter((He) => He.key !== S).forEach((He) => {
      let Ya = He.key,
        Ri = z.fetchers.get(Ya),
        ru = Pu(void 0, Ri ? Ri.data : void 0);
      z.fetchers.set(Ya, ru), at(Ya), He.controller && $.set(Ya, He.controller);
    }),
      yt({ fetchers: new Map(z.fetchers) });
    let Ba = () => Ll.forEach((He) => at(He.key));
    ce.signal.addEventListener("abort", Ba);
    let { loaderResults: qa, fetcherResults: Le } = await nu(It, Ll, jt, k);
    if (ce.signal.aborted) return;
    if (
      (ce.signal.removeEventListener("abort", Ba),
      T.delete(S),
      $.delete(S),
      Ll.forEach((He) => $.delete(He.key)),
      z.fetchers.has(S))
    ) {
      let He = ea(je.data);
      z.fetchers.set(S, He);
    }
    let ft = jr(qa);
    if (ft) return st(jt, ft.result, !1, { preventScrollReset: I });
    if (((ft = jr(Le)), ft))
      return q.add(ft.key), st(jt, ft.result, !1, { preventScrollReset: I });
    let { loaderData: gl, errors: Rt } = wy(z, pl, qa, void 0, Ll, Le);
    bi(Qt),
      z.navigation.state === "loading" && Qt > be
        ? (Ae(ae, "Expected pending action"),
          xe && xe.abort(),
          Ul(z.navigation.location, {
            matches: pl,
            loaderData: gl,
            errors: Rt,
            fetchers: new Map(z.fetchers),
          }))
        : (yt({
            errors: Rt,
            loaderData: Dy(z.loaderData, gl, pl, Rt),
            fetchers: new Map(z.fetchers),
          }),
          (M = !1));
  }
  async function oo(S, w, j, Z, k, re, ee, I, te) {
    let ue = z.fetchers.get(S);
    Nt(S, Pu(te, ue ? ue.data : void 0), { flushSync: ee });
    let de = new AbortController(),
      ce = Jn(a.history, j, de.signal);
    if (re) {
      let je = await la(Z, new URL(ce.url).pathname, ce.signal, S);
      if (je.type === "aborted") return;
      if (je.type === "error") {
        ml(S, w, je.error, { flushSync: ee });
        return;
      } else if (je.matches) Z = je.matches;
      else {
        ml(S, w, sl(404, { pathname: j }), { flushSync: ee });
        return;
      }
    }
    let Ye = qr(Z, j);
    $.set(S, de);
    let Ne = ye,
      nt = $n(f, d, ce, Z, Ye, o, k),
      it = (await Ma(ce, nt, k, S))[Ye.route.id];
    if (($.get(S) === de && $.delete(S), !ce.signal.aborted)) {
      if (ie.has(S)) {
        Nt(S, ea(void 0));
        return;
      }
      if (an(it))
        if (be > Ne) {
          Nt(S, ea(void 0));
          return;
        } else {
          q.add(S), await st(ce, it, !1, { preventScrollReset: I });
          return;
        }
      if (Pt(it)) {
        ml(S, w, it.error);
        return;
      }
      Nt(S, ea(it.data));
    }
  }
  async function st(
    S,
    w,
    j,
    {
      submission: Z,
      fetcherSubmission: k,
      preventScrollReset: re,
      replace: ee,
    } = {}
  ) {
    j || (pe?.resolve(), (pe = null)),
      w.response.headers.has("X-Remix-Revalidate") && (M = !0);
    let I = w.response.headers.get("Location");
    Ae(I, "Expected a Location header on the redirect Response"),
      (I = xy(I, new URL(S.url), m));
    let te = ii(z.location, I, { _isRedirect: !0 });
    if (r) {
      let nt = !1;
      if (w.response.headers.has("X-Remix-Reload-Document")) nt = !0;
      else if (Pr(I)) {
        const ut = mp(I, !0);
        nt = ut.origin !== u.location.origin || fl(ut.pathname, m) == null;
      }
      if (nt) {
        ee ? u.location.replace(I) : u.location.assign(I);
        return;
      }
    }
    xe = null;
    let ue =
        ee === !0 || w.response.headers.has("X-Remix-Replace")
          ? "REPLACE"
          : "PUSH",
      { formMethod: de, formAction: ce, formEncType: Ye } = z.navigation;
    !Z && !k && de && ce && Ye && (Z = My(z.navigation));
    let Ne = Z || k;
    if (Ob.has(w.response.status) && Ne && Ct(Ne.formMethod))
      await hl(ue, te, {
        submission: { ...Ne, formAction: I },
        preventScrollReset: re || qe,
        enableViewTransition: j ? ze : void 0,
      });
    else {
      let nt = ws(te, Z);
      await hl(ue, te, {
        overrideNavigation: nt,
        fetcherSubmission: k,
        preventScrollReset: re || qe,
        enableViewTransition: j ? ze : void 0,
      });
    }
  }
  async function Ma(S, w, j, Z) {
    let k,
      re = {};
    try {
      k = await Nb(g, S, w, Z, j, !1);
    } catch (ee) {
      return (
        w
          .filter((I) => I.shouldLoad)
          .forEach((I) => {
            re[I.route.id] = { type: "error", error: ee };
          }),
        re
      );
    }
    if (S.signal.aborted) return re;
    if (!Ct(S.method))
      for (let ee of w) {
        if (k[ee.route.id]?.type === "error") break;
        !k.hasOwnProperty(ee.route.id) &&
          !z.loaderData.hasOwnProperty(ee.route.id) &&
          (!z.errors || !z.errors.hasOwnProperty(ee.route.id)) &&
          ee.shouldCallHandler() &&
          (k[ee.route.id] = {
            type: "error",
            result: new Error(
              `No result returned from dataStrategy for route ${ee.route.id}`
            ),
          });
      }
    for (let [ee, I] of Object.entries(k))
      if (Qb(I)) {
        let te = I.result;
        re[ee] = { type: "redirect", response: Bb(te, S, ee, w, m) };
      } else re[ee] = await Hb(I);
    return re;
  }
  async function nu(S, w, j, Z) {
    let k = Ma(j, S, Z, null),
      re = Promise.all(
        w.map(async (te) => {
          if (te.matches && te.match && te.request && te.controller) {
            let de = (await Ma(te.request, te.matches, Z, te.key))[
              te.match.route.id
            ];
            return { [te.key]: de };
          } else
            return Promise.resolve({
              [te.key]: {
                type: "error",
                error: sl(404, { pathname: te.path }),
              },
            });
        })
      ),
      ee = await k,
      I = (await re).reduce((te, ue) => Object.assign(te, ue), {});
    return { loaderResults: ee, fetcherResults: I };
  }
  function dn() {
    (M = !0),
      F.forEach((S, w) => {
        $.has(w) && J.add(w), at(w);
      });
  }
  function Nt(S, w, j = {}) {
    z.fetchers.set(S, w),
      yt(
        { fetchers: new Map(z.fetchers) },
        { flushSync: (j && j.flushSync) === !0 }
      );
  }
  function ml(S, w, j, Z = {}) {
    let k = wa(z.matches, w);
    iu(S),
      yt(
        { errors: { [k.route.id]: j }, fetchers: new Map(z.fetchers) },
        { flushSync: (Z && Z.flushSync) === !0 }
      );
  }
  function uu(S) {
    return (
      P.set(S, (P.get(S) || 0) + 1),
      ie.has(S) && ie.delete(S),
      z.fetchers.get(S) || Ab
    );
  }
  function co(S, w) {
    at(S, w?.reason), Nt(S, ea(null));
  }
  function iu(S) {
    let w = z.fetchers.get(S);
    $.has(S) && !(w && w.state === "loading" && T.has(S)) && at(S),
      F.delete(S),
      T.delete(S),
      q.delete(S),
      ie.delete(S),
      J.delete(S),
      z.fetchers.delete(S);
  }
  function Ua(S) {
    let w = (P.get(S) || 0) - 1;
    w <= 0 ? (P.delete(S), ie.add(S)) : P.set(S, w),
      yt({ fetchers: new Map(z.fetchers) });
  }
  function at(S, w) {
    let j = $.get(S);
    j && (j.abort(w), $.delete(S));
  }
  function yl(S) {
    for (let w of S) {
      let j = uu(w),
        Z = ea(j.data);
      z.fetchers.set(w, Z);
    }
  }
  function wt() {
    let S = [],
      w = !1;
    for (let j of q) {
      let Z = z.fetchers.get(j);
      Ae(Z, `Expected fetcher: ${j}`),
        Z.state === "loading" && (q.delete(j), S.push(j), (w = !0));
    }
    return yl(S), w;
  }
  function bi(S) {
    let w = [];
    for (let [j, Z] of T)
      if (Z < S) {
        let k = z.fetchers.get(j);
        Ae(k, `Expected fetcher: ${j}`),
          k.state === "loading" && (at(j), T.delete(j), w.push(j));
      }
    return yl(w), w.length > 0;
  }
  function so(S, w) {
    let j = z.blockers.get(S) || Wu;
    return ge.get(S) !== w && ge.set(S, w), j;
  }
  function Si(S) {
    z.blockers.delete(S), ge.delete(S);
  }
  function Nl(S, w) {
    let j = z.blockers.get(S) || Wu;
    Ae(
      (j.state === "unblocked" && w.state === "blocked") ||
        (j.state === "blocked" && w.state === "blocked") ||
        (j.state === "blocked" && w.state === "proceeding") ||
        (j.state === "blocked" && w.state === "unblocked") ||
        (j.state === "proceeding" && w.state === "unblocked"),
      `Invalid blocker state transition: ${j.state} -> ${w.state}`
    );
    let Z = new Map(z.blockers);
    Z.set(S, w), yt({ blockers: Z });
  }
  function Na({ currentLocation: S, nextLocation: w, historyAction: j }) {
    if (ge.size === 0) return;
    ge.size > 1 && mt(!1, "A router only supports one blocker at a time");
    let Z = Array.from(ge.entries()),
      [k, re] = Z[Z.length - 1],
      ee = z.blockers.get(k);
    if (
      !(ee && ee.state === "proceeding") &&
      re({ currentLocation: S, nextLocation: w, historyAction: j })
    )
      return k;
  }
  function ta(S) {
    let w = sl(404, { pathname: S }),
      j = p || y,
      { matches: Z, route: k } = Nr(j);
    return { notFoundMatches: Z, route: k, error: w };
  }
  function jl(S, w, j) {
    if (((O = S), (H = w), (Y = j || null), !Q && z.navigation === zs)) {
      Q = !0;
      let Z = Ei(z.location, z.matches);
      Z != null && yt({ restoreScrollPosition: Z });
    }
    return () => {
      (O = null), (H = null), (Y = null);
    };
  }
  function ja(S, w) {
    return (
      (Y &&
        Y(
          S,
          w.map((Z) => W0(Z, z.loaderData))
        )) ||
      S.key
    );
  }
  function La(S, w) {
    if (O && H) {
      let j = ja(S, w);
      O[j] = H();
    }
  }
  function Ei(S, w) {
    if (O) {
      let j = ja(S, w),
        Z = O[j];
      if (typeof Z == "number") return Z;
    }
    return null;
  }
  function Ha(S, w, j) {
    if (a.patchRoutesOnNavigation)
      if (S) {
        if (Object.keys(S[0].params).length > 0)
          return { active: !0, matches: ni(w, j, m, !0) };
      } else return { active: !0, matches: ni(w, j, m, !0) || [] };
    return { active: !1, matches: null };
  }
  async function la(S, w, j, Z) {
    if (!a.patchRoutesOnNavigation) return { type: "success", matches: S };
    let k = S;
    for (;;) {
      let re = p == null,
        ee = p || y,
        I = d;
      try {
        await a.patchRoutesOnNavigation({
          signal: j,
          path: w,
          matches: k,
          fetcherKey: Z,
          patch: (de, ce) => {
            j.aborted || Ty(de, ce, ee, I, f, !1);
          },
        });
      } catch (de) {
        return { type: "error", error: de, partialMatches: k };
      } finally {
        re && !j.aborted && (y = [...y]);
      }
      if (j.aborted) return { type: "aborted" };
      let te = za(ee, w, m),
        ue = null;
      if (te) {
        if (Object.keys(te[0].params).length === 0)
          return { type: "success", matches: te };
        if (
          ((ue = ni(ee, w, m, !0)),
          !(ue && k.length < ue.length && aa(k, ue.slice(0, k.length))))
        )
          return { type: "success", matches: te };
      }
      if ((ue || (ue = ni(ee, w, m, !0)), !ue || aa(k, ue)))
        return { type: "success", matches: null };
      k = ue;
    }
  }
  function aa(S, w) {
    return (
      S.length === w.length && S.every((j, Z) => j.route.id === w[Z].route.id)
    );
  }
  function fo(S) {
    (d = {}), (p = ri(S, f, void 0, d));
  }
  function Ti(S, w, j = !1) {
    let Z = p == null;
    Ty(S, w, p || y, d, f, j), Z && ((y = [...y]), yt({}));
  }
  return (
    (ve = {
      get basename() {
        return m;
      },
      get future() {
        return b;
      },
      get state() {
        return z;
      },
      get routes() {
        return y;
      },
      get window() {
        return u;
      },
      initialize: lt,
      subscribe: sn,
      enableScrollRestoration: jl,
      navigate: Ol,
      fetch: au,
      revalidate: tu,
      createHref: (S) => a.history.createHref(S),
      encodeLocation: (S) => a.history.encodeLocation(S),
      getFetcher: uu,
      resetFetcher: co,
      deleteFetcher: Ua,
      dispose: _a,
      getBlocker: so,
      deleteBlocker: Si,
      patchRoutes: Ti,
      _internalFetchControllers: $,
      _internalSetRoutes: fo,
      _internalSetStateDoNotUseOrYouWillBreakYourApp(S) {
        yt(S);
      },
    }),
    a.unstable_instrumentations &&
      (ve = pb(
        ve,
        a.unstable_instrumentations.map((S) => S.router).filter(Boolean)
      )),
    ve
  );
}
function wb(a) {
  return (
    a != null &&
    (("formData" in a && a.formData != null) ||
      ("body" in a && a.body !== void 0))
  );
}
function Ys(a, u, r, o, s, f) {
  let d, y;
  if (s) {
    d = [];
    for (let m of u)
      if ((d.push(m), m.route.id === s)) {
        y = m;
        break;
      }
  } else (d = u), (y = u[u.length - 1]);
  let p = tf(o || ".", ef(d), fl(a.pathname, r) || a.pathname, f === "path");
  if (
    (o == null && ((p.search = a.search), (p.hash = a.hash)),
    (o == null || o === "" || o === ".") && y)
  ) {
    let m = nf(p.search);
    if (y.route.index && !m)
      p.search = p.search ? p.search.replace(/^\?/, "?index&") : "?index";
    else if (!y.route.index && m) {
      let g = new URLSearchParams(p.search),
        b = g.getAll("index");
      g.delete("index"),
        b.filter((D) => D).forEach((D) => g.append("index", D));
      let A = g.toString();
      p.search = A ? `?${A}` : "";
    }
  }
  return (
    r !== "/" && (p.pathname = sb({ basename: r, pathname: p.pathname })), _l(p)
  );
}
function Sy(a, u, r) {
  if (!r || !wb(r)) return { path: u };
  if (r.formMethod && !Jb(r.formMethod))
    return { path: u, error: sl(405, { method: r.formMethod }) };
  let o = () => ({ path: u, error: sl(400, { type: "invalid-body" }) }),
    f = (r.formMethod || "get").toUpperCase(),
    d = _p(u);
  if (r.body !== void 0) {
    if (r.formEncType === "text/plain") {
      if (!Ct(f)) return o();
      let b =
        typeof r.body == "string"
          ? r.body
          : r.body instanceof FormData || r.body instanceof URLSearchParams
          ? Array.from(r.body.entries()).reduce(
              (A, [D, O]) => `${A}${D}=${O}
`,
              ""
            )
          : String(r.body);
      return {
        path: u,
        submission: {
          formMethod: f,
          formAction: d,
          formEncType: r.formEncType,
          formData: void 0,
          json: void 0,
          text: b,
        },
      };
    } else if (r.formEncType === "application/json") {
      if (!Ct(f)) return o();
      try {
        let b = typeof r.body == "string" ? JSON.parse(r.body) : r.body;
        return {
          path: u,
          submission: {
            formMethod: f,
            formAction: d,
            formEncType: r.formEncType,
            formData: void 0,
            json: b,
            text: void 0,
          },
        };
      } catch {
        return o();
      }
    }
  }
  Ae(
    typeof FormData == "function",
    "FormData is not available in this environment"
  );
  let y, p;
  if (r.formData) (y = Vs(r.formData)), (p = r.formData);
  else if (r.body instanceof FormData) (y = Vs(r.body)), (p = r.body);
  else if (r.body instanceof URLSearchParams) (y = r.body), (p = zy(y));
  else if (r.body == null) (y = new URLSearchParams()), (p = new FormData());
  else
    try {
      (y = new URLSearchParams(r.body)), (p = zy(y));
    } catch {
      return o();
    }
  let m = {
    formMethod: f,
    formAction: d,
    formEncType: (r && r.formEncType) || "application/x-www-form-urlencoded",
    formData: p,
    json: void 0,
    text: void 0,
  };
  if (Ct(m.formMethod)) return { path: u, submission: m };
  let g = Ca(u);
  return (
    a && g.search && nf(g.search) && y.append("index", ""),
    (g.search = `?${y}`),
    { path: _l(g), submission: m }
  );
}
function Ey(a, u, r, o, s, f, d, y, p, m, g, b, A, D, O, Y, H, Q, K, W, me) {
  let fe = W ? (Pt(W[1]) ? W[1].error : W[1].data) : void 0,
    ve = s.createURL(f.location),
    z = s.createURL(p),
    ae;
  if (g && f.errors) {
    let Ee = Object.keys(f.errors)[0];
    ae = d.findIndex((M) => M.route.id === Ee);
  } else if (W && Pt(W[1])) {
    let Ee = W[0];
    ae = d.findIndex((M) => M.route.id === Ee) - 1;
  }
  let pe = W ? W[1].statusCode : void 0,
    qe = pe && pe >= 400,
    xe = {
      currentUrl: ve,
      currentParams: f.matches[0]?.params || {},
      nextUrl: z,
      nextParams: d[0].params,
      ...y,
      actionResult: fe,
      actionStatus: pe,
    },
    ze = si(d),
    ke = d.map((Ee, M) => {
      let { route: J } = Ee,
        $ = null;
      if (
        (ae != null && M > ae
          ? ($ = !1)
          : J.lazy
          ? ($ = !0)
          : lf(J)
          ? g
            ? ($ = Gs(J, f.loaderData, f.errors))
            : Db(f.loaderData, f.matches[M], Ee) && ($ = !0)
          : ($ = !1),
        $ !== null)
      )
        return Xs(r, o, a, ze, Ee, m, u, $);
      let ye = !1;
      typeof me == "boolean"
        ? (ye = me)
        : qe
        ? (ye = !1)
        : (b ||
            ve.pathname + ve.search === z.pathname + z.search ||
            ve.search !== z.search ||
            Cb(f.matches[M], Ee)) &&
          (ye = !0);
      let be = { ...xe, defaultShouldRevalidate: ye },
        T = ui(Ee, be);
      return Xs(r, o, a, ze, Ee, m, u, T, be, me);
    }),
    we = [];
  return (
    O.forEach((Ee, M) => {
      if (g || !d.some((P) => P.route.id === Ee.routeId) || D.has(M)) return;
      let J = f.fetchers.get(M),
        $ = J && J.state !== "idle" && J.data === void 0,
        ye = za(H, Ee.path, Q);
      if (!ye) {
        if (K && $) return;
        we.push({
          key: M,
          routeId: Ee.routeId,
          path: Ee.path,
          matches: null,
          match: null,
          request: null,
          controller: null,
        });
        return;
      }
      if (Y.has(M)) return;
      let be = qr(ye, Ee.path),
        T = new AbortController(),
        q = Jn(s, Ee.path, T.signal),
        F = null;
      if (A.has(M)) A.delete(M), (F = $n(r, o, q, ye, be, m, u));
      else if ($) b && (F = $n(r, o, q, ye, be, m, u));
      else {
        let P;
        typeof me == "boolean" ? (P = me) : qe ? (P = !1) : (P = b);
        let ie = { ...xe, defaultShouldRevalidate: P };
        ui(be, ie) && (F = $n(r, o, q, ye, be, m, u, ie));
      }
      F &&
        we.push({
          key: M,
          routeId: Ee.routeId,
          path: Ee.path,
          matches: F,
          match: be,
          request: q,
          controller: T,
        });
    }),
    { dsMatches: ke, revalidatingFetchers: we }
  );
}
function lf(a) {
  return a.loader != null || (a.middleware != null && a.middleware.length > 0);
}
function Gs(a, u, r) {
  if (a.lazy) return !0;
  if (!lf(a)) return !1;
  let o = u != null && a.id in u,
    s = r != null && r[a.id] !== void 0;
  return !o && s
    ? !1
    : typeof a.loader == "function" && a.loader.hydrate === !0
    ? !0
    : !o && !s;
}
function Db(a, u, r) {
  let o = !u || r.route.id !== u.route.id,
    s = !a.hasOwnProperty(r.route.id);
  return o || s;
}
function Cb(a, u) {
  let r = a.route.path;
  return (
    a.pathname !== u.pathname ||
    (r != null && r.endsWith("*") && a.params["*"] !== u.params["*"])
  );
}
function ui(a, u) {
  if (a.route.shouldRevalidate) {
    let r = a.route.shouldRevalidate(u);
    if (typeof r == "boolean") return r;
  }
  return u.defaultShouldRevalidate;
}
function Ty(a, u, r, o, s, f) {
  let d;
  if (a) {
    let m = o[a];
    Ae(m, `No route found to patch children into: routeId = ${a}`),
      m.children || (m.children = []),
      (d = m.children);
  } else d = r;
  let y = [],
    p = [];
  if (
    (u.forEach((m) => {
      let g = d.find((b) => xp(m, b));
      g ? p.push({ existingRoute: g, newRoute: m }) : y.push(m);
    }),
    y.length > 0)
  ) {
    let m = ri(y, s, [a || "_", "patch", String(d?.length || "0")], o);
    d.push(...m);
  }
  if (f && p.length > 0)
    for (let m = 0; m < p.length; m++) {
      let { existingRoute: g, newRoute: b } = p[m],
        A = g,
        [D] = ri([b], s, [], {}, !0);
      Object.assign(A, {
        element: D.element ? D.element : A.element,
        errorElement: D.errorElement ? D.errorElement : A.errorElement,
        hydrateFallbackElement: D.hydrateFallbackElement
          ? D.hydrateFallbackElement
          : A.hydrateFallbackElement,
      });
    }
}
function xp(a, u) {
  return "id" in a && "id" in u && a.id === u.id
    ? !0
    : a.index === u.index &&
      a.path === u.path &&
      a.caseSensitive === u.caseSensitive
    ? (!a.children || a.children.length === 0) &&
      (!u.children || u.children.length === 0)
      ? !0
      : a.children.every((r, o) => u.children?.some((s) => xp(r, s)))
    : !1;
}
var Ry = new WeakMap(),
  zp = ({ key: a, route: u, manifest: r, mapRouteProperties: o }) => {
    let s = r[u.id];
    if (
      (Ae(s, "No route found in manifest"),
      !s.lazy || typeof s.lazy != "object")
    )
      return;
    let f = s.lazy[a];
    if (!f) return;
    let d = Ry.get(s);
    d || ((d = {}), Ry.set(s, d));
    let y = d[a];
    if (y) return y;
    let p = (async () => {
      let m = J0(a),
        b = s[a] !== void 0 && a !== "hasErrorBoundary";
      if (m)
        mt(
          !m,
          "Route property " +
            a +
            " is not a supported lazy route property. This property will be ignored."
        ),
          (d[a] = Promise.resolve());
      else if (b)
        mt(
          !1,
          `Route "${s.id}" has a static property "${a}" defined. The lazy property will be ignored.`
        );
      else {
        let A = await f();
        A != null && (Object.assign(s, { [a]: A }), Object.assign(s, o(s)));
      }
      typeof s.lazy == "object" &&
        ((s.lazy[a] = void 0),
        Object.values(s.lazy).every((A) => A === void 0) && (s.lazy = void 0));
    })();
    return (d[a] = p), p;
  },
  Oy = new WeakMap();
function _b(a, u, r, o, s) {
  let f = r[a.id];
  if ((Ae(f, "No route found in manifest"), !a.lazy))
    return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
  if (typeof a.lazy == "function") {
    let g = Oy.get(f);
    if (g) return { lazyRoutePromise: g, lazyHandlerPromise: g };
    let b = (async () => {
      Ae(typeof a.lazy == "function", "No lazy route function found");
      let A = await a.lazy(),
        D = {};
      for (let O in A) {
        let Y = A[O];
        if (Y === void 0) continue;
        let H = $0(O),
          K = f[O] !== void 0 && O !== "hasErrorBoundary";
        H
          ? mt(
              !H,
              "Route property " +
                O +
                " is not a supported property to be returned from a lazy route function. This property will be ignored."
            )
          : K
          ? mt(
              !K,
              `Route "${f.id}" has a static property "${O}" defined but its lazy function is also returning a value for this property. The lazy route property "${O}" will be ignored.`
            )
          : (D[O] = Y);
      }
      Object.assign(f, D), Object.assign(f, { ...o(f), lazy: void 0 });
    })();
    return (
      Oy.set(f, b),
      b.catch(() => {}),
      { lazyRoutePromise: b, lazyHandlerPromise: b }
    );
  }
  let d = Object.keys(a.lazy),
    y = [],
    p;
  for (let g of d) {
    if (s && s.includes(g)) continue;
    let b = zp({ key: g, route: a, manifest: r, mapRouteProperties: o });
    b && (y.push(b), g === u && (p = b));
  }
  let m = y.length > 0 ? Promise.all(y).then(() => {}) : void 0;
  return (
    m?.catch(() => {}),
    p?.catch(() => {}),
    { lazyRoutePromise: m, lazyHandlerPromise: p }
  );
}
async function Ay(a) {
  let u = a.matches.filter((s) => s.shouldLoad),
    r = {};
  return (
    (await Promise.all(u.map((s) => s.resolve()))).forEach((s, f) => {
      r[u[f].route.id] = s;
    }),
    r
  );
}
async function Mb(a) {
  return a.matches.some((u) => u.route.middleware) ? wp(a, () => Ay(a)) : Ay(a);
}
function wp(a, u) {
  return Ub(
    a,
    u,
    (o) => {
      if (Kb(o)) throw o;
      return o;
    },
    Xb,
    r
  );
  function r(o, s, f) {
    if (f)
      return Promise.resolve(
        Object.assign(f.value, { [s]: { type: "error", result: o } })
      );
    {
      let { matches: d } = a,
        y = Math.min(
          Math.max(
            d.findIndex((m) => m.route.id === s),
            0
          ),
          Math.max(
            d.findIndex((m) => m.shouldCallHandler()),
            0
          )
        ),
        p = wa(d, d[y].route.id).route.id;
      return Promise.resolve({ [p]: { type: "error", result: o } });
    }
  }
}
async function Ub(a, u, r, o, s) {
  let {
      matches: f,
      request: d,
      params: y,
      context: p,
      unstable_pattern: m,
    } = a,
    g = f.flatMap((A) =>
      A.route.middleware ? A.route.middleware.map((D) => [A.route.id, D]) : []
    );
  return await Dp(
    { request: d, params: y, context: p, unstable_pattern: m },
    g,
    u,
    r,
    o,
    s
  );
}
async function Dp(a, u, r, o, s, f, d = 0) {
  let { request: y } = a;
  if (y.signal.aborted)
    throw y.signal.reason ?? new Error(`Request aborted: ${y.method} ${y.url}`);
  let p = u[d];
  if (!p) return await r();
  let [m, g] = p,
    b,
    A = async () => {
      if (b) throw new Error("You may only call `next()` once per middleware");
      try {
        return (b = { value: await Dp(a, u, r, o, s, f, d + 1) }), b.value;
      } catch (D) {
        return (b = { value: await f(D, m, b) }), b.value;
      }
    };
  try {
    let D = await g(a, A),
      O = D != null ? o(D) : void 0;
    return s(O) ? O : b ? O ?? b.value : ((b = { value: await A() }), b.value);
  } catch (D) {
    return await f(D, m, b);
  }
}
function Cp(a, u, r, o, s) {
  let f = zp({
      key: "middleware",
      route: o.route,
      manifest: u,
      mapRouteProperties: a,
    }),
    d = _b(o.route, Ct(r.method) ? "action" : "loader", u, a, s);
  return {
    middleware: f,
    route: d.lazyRoutePromise,
    handler: d.lazyHandlerPromise,
  };
}
function Xs(a, u, r, o, s, f, d, y, p = null, m) {
  let g = !1,
    b = Cp(a, u, r, s, f);
  return {
    ...s,
    _lazyPromises: b,
    shouldLoad: y,
    shouldRevalidateArgs: p,
    shouldCallHandler(A) {
      return (
        (g = !0),
        p
          ? typeof m == "boolean"
            ? ui(s, { ...p, defaultShouldRevalidate: m })
            : typeof A == "boolean"
            ? ui(s, { ...p, defaultShouldRevalidate: A })
            : ui(s, p)
          : y
      );
    },
    resolve(A) {
      let { lazy: D, loader: O, middleware: Y } = s.route,
        H = g || y || (A && !Ct(r.method) && (D || O)),
        Q = Y && Y.length > 0 && !O && !D;
      return H && (Ct(r.method) || !Q)
        ? jb({
            request: r,
            unstable_pattern: o,
            match: s,
            lazyHandlerPromise: b?.handler,
            lazyRoutePromise: b?.route,
            handlerOverride: A,
            scopedContext: d,
          })
        : Promise.resolve({ type: "data", result: void 0 });
    },
  };
}
function $n(a, u, r, o, s, f, d, y = null) {
  return o.map((p) =>
    p.route.id !== s.route.id
      ? {
          ...p,
          shouldLoad: !1,
          shouldRevalidateArgs: y,
          shouldCallHandler: () => !1,
          _lazyPromises: Cp(a, u, r, p, f),
          resolve: () => Promise.resolve({ type: "data", result: void 0 }),
        }
      : Xs(a, u, r, si(o), p, f, d, !0, y)
  );
}
async function Nb(a, u, r, o, s, f) {
  r.some((m) => m._lazyPromises?.middleware) &&
    (await Promise.all(r.map((m) => m._lazyPromises?.middleware)));
  let d = {
      request: u,
      unstable_pattern: si(r),
      params: r[0].params,
      context: s,
      matches: r,
    },
    p = await a({
      ...d,
      fetcherKey: o,
      runClientMiddleware: (m) => {
        let g = d;
        return wp(g, () =>
          m({
            ...g,
            fetcherKey: o,
            runClientMiddleware: () => {
              throw new Error(
                "Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler"
              );
            },
          })
        );
      },
    });
  try {
    await Promise.all(
      r.flatMap((m) => [m._lazyPromises?.handler, m._lazyPromises?.route])
    );
  } catch {}
  return p;
}
async function jb({
  request: a,
  unstable_pattern: u,
  match: r,
  lazyHandlerPromise: o,
  lazyRoutePromise: s,
  handlerOverride: f,
  scopedContext: d,
}) {
  let y,
    p,
    m = Ct(a.method),
    g = m ? "action" : "loader",
    b = (A) => {
      let D,
        O = new Promise((Q, K) => (D = K));
      (p = () => D()), a.signal.addEventListener("abort", p);
      let Y = (Q) =>
          typeof A != "function"
            ? Promise.reject(
                new Error(
                  `You cannot call the handler for a route which defines a boolean "${g}" [routeId: ${r.route.id}]`
                )
              )
            : A(
                {
                  request: a,
                  unstable_pattern: u,
                  params: r.params,
                  context: d,
                },
                ...(Q !== void 0 ? [Q] : [])
              ),
        H = (async () => {
          try {
            return { type: "data", result: await (f ? f((K) => Y(K)) : Y()) };
          } catch (Q) {
            return { type: "error", result: Q };
          }
        })();
      return Promise.race([H, O]);
    };
  try {
    let A = m ? r.route.action : r.route.loader;
    if (o || s)
      if (A) {
        let D,
          [O] = await Promise.all([
            b(A).catch((Y) => {
              D = Y;
            }),
            o,
            s,
          ]);
        if (D !== void 0) throw D;
        y = O;
      } else {
        await o;
        let D = m ? r.route.action : r.route.loader;
        if (D) [y] = await Promise.all([b(D), s]);
        else if (g === "action") {
          let O = new URL(a.url),
            Y = O.pathname + O.search;
          throw sl(405, { method: a.method, pathname: Y, routeId: r.route.id });
        } else return { type: "data", result: void 0 };
      }
    else if (A) y = await b(A);
    else {
      let D = new URL(a.url),
        O = D.pathname + D.search;
      throw sl(404, { pathname: O });
    }
  } catch (A) {
    return { type: "error", result: A };
  } finally {
    p && a.signal.removeEventListener("abort", p);
  }
  return y;
}
async function Lb(a) {
  let u = a.headers.get("Content-Type");
  return u && /\bapplication\/json\b/.test(u)
    ? a.body == null
      ? null
      : a.json()
    : a.text();
}
async function Hb(a) {
  let { result: u, type: r } = a;
  if (af(u)) {
    let o;
    try {
      o = await Lb(u);
    } catch (s) {
      return { type: "error", error: s };
    }
    return r === "error"
      ? {
          type: "error",
          error: new ci(u.status, u.statusText, o),
          statusCode: u.status,
          headers: u.headers,
        }
      : { type: "data", data: o, statusCode: u.status, headers: u.headers };
  }
  return r === "error"
    ? _y(u)
      ? u.data instanceof Error
        ? {
            type: "error",
            error: u.data,
            statusCode: u.init?.status,
            headers: u.init?.headers ? new Headers(u.init.headers) : void 0,
          }
        : {
            type: "error",
            error: Gb(u),
            statusCode: oi(u) ? u.status : void 0,
            headers: u.init?.headers ? new Headers(u.init.headers) : void 0,
          }
      : { type: "error", error: u, statusCode: oi(u) ? u.status : void 0 }
    : _y(u)
    ? {
        type: "data",
        data: u.data,
        statusCode: u.init?.status,
        headers: u.init?.headers ? new Headers(u.init.headers) : void 0,
      }
    : { type: "data", data: u };
}
function Bb(a, u, r, o, s) {
  let f = a.headers.get("Location");
  if (
    (Ae(
      f,
      "Redirects returned/thrown from loaders/actions must have a Location header"
    ),
    !Pr(f))
  ) {
    let d = o.slice(0, o.findIndex((y) => y.route.id === r) + 1);
    (f = Ys(new URL(u.url), d, s, f)), a.headers.set("Location", f);
  }
  return a;
}
function xy(a, u, r) {
  if (Pr(a)) {
    let o = a,
      s = o.startsWith("//") ? new URL(u.protocol + o) : new URL(o),
      f = fl(s.pathname, r) != null;
    if (s.origin === u.origin && f) return s.pathname + s.search + s.hash;
  }
  return a;
}
function Jn(a, u, r, o) {
  let s = a.createURL(_p(u)).toString(),
    f = { signal: r };
  if (o && Ct(o.formMethod)) {
    let { formMethod: d, formEncType: y } = o;
    (f.method = d.toUpperCase()),
      y === "application/json"
        ? ((f.headers = new Headers({ "Content-Type": y })),
          (f.body = JSON.stringify(o.json)))
        : y === "text/plain"
        ? (f.body = o.text)
        : y === "application/x-www-form-urlencoded" && o.formData
        ? (f.body = Vs(o.formData))
        : (f.body = o.formData);
  }
  return new Request(s, f);
}
function Vs(a) {
  let u = new URLSearchParams();
  for (let [r, o] of a.entries())
    u.append(r, typeof o == "string" ? o : o.name);
  return u;
}
function zy(a) {
  let u = new FormData();
  for (let [r, o] of a.entries()) u.append(r, o);
  return u;
}
function qb(a, u, r, o = !1, s = !1) {
  let f = {},
    d = null,
    y,
    p = !1,
    m = {},
    g = r && Pt(r[1]) ? r[1].error : void 0;
  return (
    a.forEach((b) => {
      if (!(b.route.id in u)) return;
      let A = b.route.id,
        D = u[A];
      if (
        (Ae(!an(D), "Cannot handle redirect results in processLoaderData"),
        Pt(D))
      ) {
        let O = D.error;
        if ((g !== void 0 && ((O = g), (g = void 0)), (d = d || {}), s))
          d[A] = O;
        else {
          let Y = wa(a, A);
          d[Y.route.id] == null && (d[Y.route.id] = O);
        }
        o || (f[A] = Ap),
          p || ((p = !0), (y = oi(D.error) ? D.error.status : 500)),
          D.headers && (m[A] = D.headers);
      } else
        (f[A] = D.data),
          D.statusCode && D.statusCode !== 200 && !p && (y = D.statusCode),
          D.headers && (m[A] = D.headers);
    }),
    g !== void 0 && r && ((d = { [r[0]]: g }), r[2] && (f[r[2]] = void 0)),
    { loaderData: f, errors: d, statusCode: y || 200, loaderHeaders: m }
  );
}
function wy(a, u, r, o, s, f) {
  let { loaderData: d, errors: y } = qb(u, r, o);
  return (
    s
      .filter((p) => !p.matches || p.matches.some((m) => m.shouldLoad))
      .forEach((p) => {
        let { key: m, match: g, controller: b } = p;
        if (b && b.signal.aborted) return;
        let A = f[m];
        if ((Ae(A, "Did not find corresponding fetcher result"), Pt(A))) {
          let D = wa(a.matches, g?.route.id);
          (y && y[D.route.id]) || (y = { ...y, [D.route.id]: A.error }),
            a.fetchers.delete(m);
        } else if (an(A)) Ae(!1, "Unhandled fetcher revalidation redirect");
        else {
          let D = ea(A.data);
          a.fetchers.set(m, D);
        }
      }),
    { loaderData: d, errors: y }
  );
}
function Dy(a, u, r, o) {
  let s = Object.entries(u)
    .filter(([, f]) => f !== Ap)
    .reduce((f, [d, y]) => ((f[d] = y), f), {});
  for (let f of r) {
    let d = f.route.id;
    if (
      (!u.hasOwnProperty(d) &&
        a.hasOwnProperty(d) &&
        f.route.loader &&
        (s[d] = a[d]),
      o && o.hasOwnProperty(d))
    )
      break;
  }
  return s;
}
function Cy(a) {
  return a
    ? Pt(a[1])
      ? { actionData: {} }
      : { actionData: { [a[0]]: a[1].data } }
    : {};
}
function wa(a, u) {
  return (
    (u ? a.slice(0, a.findIndex((o) => o.route.id === u) + 1) : [...a])
      .reverse()
      .find((o) => o.route.hasErrorBoundary === !0) || a[0]
  );
}
function Nr(a) {
  let u =
    a.length === 1
      ? a[0]
      : a.find((r) => r.index || !r.path || r.path === "/") || {
          id: "__shim-error-route__",
        };
  return {
    matches: [{ params: {}, pathname: "", pathnameBase: "", route: u }],
    route: u,
  };
}
function sl(
  a,
  { pathname: u, routeId: r, method: o, type: s, message: f } = {}
) {
  let d = "Unknown Server Error",
    y = "Unknown @remix-run/router error";
  return (
    a === 400
      ? ((d = "Bad Request"),
        o && u && r
          ? (y = `You made a ${o} request to "${u}" but did not provide a \`loader\` for route "${r}", so there is no way to handle the request.`)
          : s === "invalid-body" && (y = "Unable to encode submission body"))
      : a === 403
      ? ((d = "Forbidden"), (y = `Route "${r}" does not match URL "${u}"`))
      : a === 404
      ? ((d = "Not Found"), (y = `No route matches URL "${u}"`))
      : a === 405 &&
        ((d = "Method Not Allowed"),
        o && u && r
          ? (y = `You made a ${o.toUpperCase()} request to "${u}" but did not provide an \`action\` for route "${r}", so there is no way to handle the request.`)
          : o && (y = `Invalid request method "${o.toUpperCase()}"`)),
    new ci(a || 500, d, new Error(y), !0)
  );
}
function jr(a) {
  let u = Object.entries(a);
  for (let r = u.length - 1; r >= 0; r--) {
    let [o, s] = u[r];
    if (an(s)) return { key: o, result: s };
  }
}
function _p(a) {
  let u = typeof a == "string" ? Ca(a) : a;
  return _l({ ...u, hash: "" });
}
function Yb(a, u) {
  return a.pathname !== u.pathname || a.search !== u.search
    ? !1
    : a.hash === ""
    ? u.hash !== ""
    : a.hash === u.hash
    ? !0
    : u.hash !== "";
}
function Gb(a) {
  return new ci(
    a.init?.status ?? 500,
    a.init?.statusText ?? "Internal Server Error",
    a.data
  );
}
function Xb(a) {
  return (
    a != null &&
    typeof a == "object" &&
    Object.entries(a).every(([u, r]) => typeof u == "string" && Vb(r))
  );
}
function Vb(a) {
  return (
    a != null &&
    typeof a == "object" &&
    "type" in a &&
    "result" in a &&
    (a.type === "data" || a.type === "error")
  );
}
function Qb(a) {
  return af(a.result) && Rp.has(a.result.status);
}
function Pt(a) {
  return a.type === "error";
}
function an(a) {
  return (a && a.type) === "redirect";
}
function _y(a) {
  return (
    typeof a == "object" &&
    a != null &&
    "type" in a &&
    "data" in a &&
    "init" in a &&
    a.type === "DataWithResponseInit"
  );
}
function af(a) {
  return (
    a != null &&
    typeof a.status == "number" &&
    typeof a.statusText == "string" &&
    typeof a.headers == "object" &&
    typeof a.body < "u"
  );
}
function Zb(a) {
  return Rp.has(a);
}
function Kb(a) {
  return af(a) && Zb(a.status) && a.headers.has("Location");
}
function Jb(a) {
  return Rb.has(a.toUpperCase());
}
function Ct(a) {
  return Eb.has(a.toUpperCase());
}
function nf(a) {
  return new URLSearchParams(a).getAll("index").some((u) => u === "");
}
function qr(a, u) {
  let r = typeof u == "string" ? Ca(u).search : u.search;
  if (a[a.length - 1].route.index && nf(r || "")) return a[a.length - 1];
  let o = gp(a);
  return o[o.length - 1];
}
function My(a) {
  let {
    formMethod: u,
    formAction: r,
    formEncType: o,
    text: s,
    formData: f,
    json: d,
  } = a;
  if (!(!u || !r || !o)) {
    if (s != null)
      return {
        formMethod: u,
        formAction: r,
        formEncType: o,
        formData: void 0,
        json: void 0,
        text: s,
      };
    if (f != null)
      return {
        formMethod: u,
        formAction: r,
        formEncType: o,
        formData: f,
        json: void 0,
        text: void 0,
      };
    if (d !== void 0)
      return {
        formMethod: u,
        formAction: r,
        formEncType: o,
        formData: void 0,
        json: d,
        text: void 0,
      };
  }
}
function ws(a, u) {
  return u
    ? {
        state: "loading",
        location: a,
        formMethod: u.formMethod,
        formAction: u.formAction,
        formEncType: u.formEncType,
        formData: u.formData,
        json: u.json,
        text: u.text,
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
function Fb(a, u) {
  return {
    state: "submitting",
    location: a,
    formMethod: u.formMethod,
    formAction: u.formAction,
    formEncType: u.formEncType,
    formData: u.formData,
    json: u.json,
    text: u.text,
  };
}
function Pu(a, u) {
  return a
    ? {
        state: "loading",
        formMethod: a.formMethod,
        formAction: a.formAction,
        formEncType: a.formEncType,
        formData: a.formData,
        json: a.json,
        text: a.text,
        data: u,
      }
    : {
        state: "loading",
        formMethod: void 0,
        formAction: void 0,
        formEncType: void 0,
        formData: void 0,
        json: void 0,
        text: void 0,
        data: u,
      };
}
function $b(a, u) {
  return {
    state: "submitting",
    formMethod: a.formMethod,
    formAction: a.formAction,
    formEncType: a.formEncType,
    formData: a.formData,
    json: a.json,
    text: a.text,
    data: u ? u.data : void 0,
  };
}
function ea(a) {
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
function kb(a, u) {
  try {
    let r = a.sessionStorage.getItem(Op);
    if (r) {
      let o = JSON.parse(r);
      for (let [s, f] of Object.entries(o || {}))
        f && Array.isArray(f) && u.set(s, new Set(f || []));
    }
  } catch {}
}
function Wb(a, u) {
  if (u.size > 0) {
    let r = {};
    for (let [o, s] of u) r[o] = [...s];
    try {
      a.sessionStorage.setItem(Op, JSON.stringify(r));
    } catch (o) {
      mt(
        !1,
        `Failed to save applied view transitions in sessionStorage (${o}).`
      );
    }
  }
}
function Uy() {
  let a,
    u,
    r = new Promise((o, s) => {
      (a = async (f) => {
        o(f);
        try {
          await r;
        } catch {}
      }),
        (u = async (f) => {
          s(f);
          try {
            await r;
          } catch {}
        });
    });
  return { promise: r, resolve: a, reject: u };
}
var on = U.createContext(null);
on.displayName = "DataRouter";
var fi = U.createContext(null);
fi.displayName = "DataRouterState";
var Mp = U.createContext(!1);
function Pb() {
  return U.useContext(Mp);
}
var uf = U.createContext({ isTransitioning: !1 });
uf.displayName = "ViewTransition";
var Up = U.createContext(new Map());
Up.displayName = "Fetchers";
var Ib = U.createContext(null);
Ib.displayName = "Await";
var dl = U.createContext(null);
dl.displayName = "Navigation";
var Ir = U.createContext(null);
Ir.displayName = "Location";
var Ml = U.createContext({ outlet: null, matches: [], isDataRoute: !1 });
Ml.displayName = "Route";
var rf = U.createContext(null);
rf.displayName = "RouteError";
var Np = "REACT_ROUTER_ERROR",
  eS = "REDIRECT",
  tS = "ROUTE_ERROR_RESPONSE";
function lS(a) {
  if (a.startsWith(`${Np}:${eS}:{`))
    try {
      let u = JSON.parse(a.slice(28));
      if (
        typeof u == "object" &&
        u &&
        typeof u.status == "number" &&
        typeof u.statusText == "string" &&
        typeof u.location == "string" &&
        typeof u.reloadDocument == "boolean" &&
        typeof u.replace == "boolean"
      )
        return u;
    } catch {}
}
function aS(a) {
  if (a.startsWith(`${Np}:${tS}:{`))
    try {
      let u = JSON.parse(a.slice(40));
      if (
        typeof u == "object" &&
        u &&
        typeof u.status == "number" &&
        typeof u.statusText == "string"
      )
        return new ci(u.status, u.statusText, u.data);
    } catch {}
}
function nS(a, { relative: u } = {}) {
  Ae(
    di(),
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: r, navigator: o } = U.useContext(dl),
    { hash: s, pathname: f, search: d } = hi(a, { relative: u }),
    y = f;
  return (
    r !== "/" && (y = f === "/" ? r : Cl([r, f])),
    o.createHref({ pathname: y, search: d, hash: s })
  );
}
function di() {
  return U.useContext(Ir) != null;
}
function cn() {
  return (
    Ae(
      di(),
      "useLocation() may be used only in the context of a <Router> component."
    ),
    U.useContext(Ir).location
  );
}
var jp =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Lp(a) {
  U.useContext(dl).static || U.useLayoutEffect(a);
}
function uS() {
  let { isDataRoute: a } = U.useContext(Ml);
  return a ? bS() : iS();
}
function iS() {
  Ae(
    di(),
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let a = U.useContext(on),
    { basename: u, navigator: r } = U.useContext(dl),
    { matches: o } = U.useContext(Ml),
    { pathname: s } = cn(),
    f = JSON.stringify(ef(o)),
    d = U.useRef(!1);
  return (
    Lp(() => {
      d.current = !0;
    }),
    U.useCallback(
      (p, m = {}) => {
        if ((mt(d.current, jp), !d.current)) return;
        if (typeof p == "number") {
          r.go(p);
          return;
        }
        let g = tf(p, JSON.parse(f), s, m.relative === "path");
        a == null &&
          u !== "/" &&
          (g.pathname = g.pathname === "/" ? u : Cl([u, g.pathname])),
          (m.replace ? r.replace : r.push)(g, m.state, m);
      },
      [u, r, f, s, a]
    )
  );
}
U.createContext(null);
function rS() {
  let { matches: a } = U.useContext(Ml),
    u = a[a.length - 1];
  return u ? u.params : {};
}
function hi(a, { relative: u } = {}) {
  let { matches: r } = U.useContext(Ml),
    { pathname: o } = cn(),
    s = JSON.stringify(ef(r));
  return U.useMemo(() => tf(a, JSON.parse(s), o, u === "path"), [a, s, o, u]);
}
function oS(a, u, r, o, s) {
  Ae(
    di(),
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: f } = U.useContext(dl),
    { matches: d } = U.useContext(Ml),
    y = d[d.length - 1],
    p = y ? y.params : {},
    m = y ? y.pathname : "/",
    g = y ? y.pathnameBase : "/",
    b = y && y.route;
  {
    let K = (b && b.path) || "";
    Bp(
      m,
      !b || K.endsWith("*") || K.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${K}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${K}"> to <Route path="${
        K === "/" ? "*" : `${K}/*`
      }">.`
    );
  }
  let A = cn(),
    D;
  D = A;
  let O = D.pathname || "/",
    Y = O;
  if (g !== "/") {
    let K = g.replace(/^\//, "").split("/");
    Y = "/" + O.replace(/^\//, "").split("/").slice(K.length).join("/");
  }
  let H = za(a, { pathname: Y });
  return (
    mt(
      b || H != null,
      `No routes matched location "${D.pathname}${D.search}${D.hash}" `
    ),
    mt(
      H == null ||
        H[H.length - 1].route.element !== void 0 ||
        H[H.length - 1].route.Component !== void 0 ||
        H[H.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${D.pathname}${D.search}${D.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
    ),
    hS(
      H &&
        H.map((K) =>
          Object.assign({}, K, {
            params: Object.assign({}, p, K.params),
            pathname: Cl([
              g,
              f.encodeLocation
                ? f.encodeLocation(
                    K.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")
                  ).pathname
                : K.pathname,
            ]),
            pathnameBase:
              K.pathnameBase === "/"
                ? g
                : Cl([
                    g,
                    f.encodeLocation
                      ? f.encodeLocation(
                          K.pathnameBase
                            .replace(/\?/g, "%3F")
                            .replace(/#/g, "%23")
                        ).pathname
                      : K.pathnameBase,
                  ]),
          })
        ),
      d,
      r,
      o,
      s
    )
  );
}
function cS() {
  let a = gS(),
    u = oi(a)
      ? `${a.status} ${a.statusText}`
      : a instanceof Error
      ? a.message
      : JSON.stringify(a),
    r = a instanceof Error ? a.stack : null,
    o = "rgba(200,200,200, 0.5)",
    s = { padding: "0.5rem", backgroundColor: o },
    f = { padding: "2px 4px", backgroundColor: o },
    d = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", a),
    (d = U.createElement(
      U.Fragment,
      null,
      U.createElement("p", null, "💿 Hey developer 👋"),
      U.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        U.createElement("code", { style: f }, "ErrorBoundary"),
        " or",
        " ",
        U.createElement("code", { style: f }, "errorElement"),
        " prop on your route."
      )
    )),
    U.createElement(
      U.Fragment,
      null,
      U.createElement("h2", null, "Unexpected Application Error!"),
      U.createElement("h3", { style: { fontStyle: "italic" } }, u),
      r ? U.createElement("pre", { style: s }, r) : null,
      d
    )
  );
}
var sS = U.createElement(cS, null),
  Hp = class extends U.Component {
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
    static getDerivedStateFromProps(a, u) {
      return u.location !== a.location ||
        (u.revalidation !== "idle" && a.revalidation === "idle")
        ? { error: a.error, location: a.location, revalidation: a.revalidation }
        : {
            error: a.error !== void 0 ? a.error : u.error,
            location: u.location,
            revalidation: a.revalidation || u.revalidation,
          };
    }
    componentDidCatch(a, u) {
      this.props.onError
        ? this.props.onError(a, u)
        : console.error(
            "React Router caught the following error during render",
            a
          );
    }
    render() {
      let a = this.state.error;
      if (
        this.context &&
        typeof a == "object" &&
        a &&
        "digest" in a &&
        typeof a.digest == "string"
      ) {
        const r = aS(a.digest);
        r && (a = r);
      }
      let u =
        a !== void 0
          ? U.createElement(
              Ml.Provider,
              { value: this.props.routeContext },
              U.createElement(rf.Provider, {
                value: a,
                children: this.props.component,
              })
            )
          : this.props.children;
      return this.context ? U.createElement(fS, { error: a }, u) : u;
    }
  };
Hp.contextType = Mp;
var Ds = new WeakMap();
function fS({ children: a, error: u }) {
  let { basename: r } = U.useContext(dl);
  if (
    typeof u == "object" &&
    u &&
    "digest" in u &&
    typeof u.digest == "string"
  ) {
    let o = lS(u.digest);
    if (o) {
      let s = Ds.get(u);
      if (s) throw s;
      let f = Sp(o.location, r);
      if (bp && !Ds.get(u))
        if (f.isExternal || o.reloadDocument)
          window.location.href = f.absoluteURL || f.to;
        else {
          const d = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(f.to, {
              replace: o.replace,
            })
          );
          throw (Ds.set(u, d), d);
        }
      return U.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${f.absoluteURL || f.to}`,
      });
    }
  }
  return a;
}
function dS({ routeContext: a, match: u, children: r }) {
  let o = U.useContext(on);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (u.route.errorElement || u.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = u.route.id),
    U.createElement(Ml.Provider, { value: a }, r)
  );
}
function hS(a, u = [], r = null, o = null, s = null) {
  if (a == null) {
    if (!r) return null;
    if (r.errors) a = r.matches;
    else if (u.length === 0 && !r.initialized && r.matches.length > 0)
      a = r.matches;
    else return null;
  }
  let f = a,
    d = r?.errors;
  if (d != null) {
    let g = f.findIndex((b) => b.route.id && d?.[b.route.id] !== void 0);
    Ae(
      g >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        d
      ).join(",")}`
    ),
      (f = f.slice(0, Math.min(f.length, g + 1)));
  }
  let y = !1,
    p = -1;
  if (r)
    for (let g = 0; g < f.length; g++) {
      let b = f[g];
      if (
        ((b.route.HydrateFallback || b.route.hydrateFallbackElement) && (p = g),
        b.route.id)
      ) {
        let { loaderData: A, errors: D } = r,
          O =
            b.route.loader &&
            !A.hasOwnProperty(b.route.id) &&
            (!D || D[b.route.id] === void 0);
        if (b.route.lazy || O) {
          (y = !0), p >= 0 ? (f = f.slice(0, p + 1)) : (f = [f[0]]);
          break;
        }
      }
    }
  let m =
    r && o
      ? (g, b) => {
          o(g, {
            location: r.location,
            params: r.matches?.[0]?.params ?? {},
            unstable_pattern: si(r.matches),
            errorInfo: b,
          });
        }
      : void 0;
  return f.reduceRight((g, b, A) => {
    let D,
      O = !1,
      Y = null,
      H = null;
    r &&
      ((D = d && b.route.id ? d[b.route.id] : void 0),
      (Y = b.route.errorElement || sS),
      y &&
        (p < 0 && A === 0
          ? (Bp(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration"
            ),
            (O = !0),
            (H = null))
          : p === A &&
            ((O = !0), (H = b.route.hydrateFallbackElement || null))));
    let Q = u.concat(f.slice(0, A + 1)),
      K = () => {
        let W;
        return (
          D
            ? (W = Y)
            : O
            ? (W = H)
            : b.route.Component
            ? (W = U.createElement(b.route.Component, null))
            : b.route.element
            ? (W = b.route.element)
            : (W = g),
          U.createElement(dS, {
            match: b,
            routeContext: { outlet: g, matches: Q, isDataRoute: r != null },
            children: W,
          })
        );
      };
    return r && (b.route.ErrorBoundary || b.route.errorElement || A === 0)
      ? U.createElement(Hp, {
          location: r.location,
          revalidation: r.revalidation,
          component: Y,
          error: D,
          children: K(),
          routeContext: { outlet: null, matches: Q, isDataRoute: !0 },
          onError: m,
        })
      : K();
  }, null);
}
function of(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function mS(a) {
  let u = U.useContext(on);
  return Ae(u, of(a)), u;
}
function yS(a) {
  let u = U.useContext(fi);
  return Ae(u, of(a)), u;
}
function pS(a) {
  let u = U.useContext(Ml);
  return Ae(u, of(a)), u;
}
function cf(a) {
  let u = pS(a),
    r = u.matches[u.matches.length - 1];
  return (
    Ae(
      r.route.id,
      `${a} can only be used on routes that contain a unique "id"`
    ),
    r.route.id
  );
}
function vS() {
  return cf("useRouteId");
}
function gS() {
  let a = U.useContext(rf),
    u = yS("useRouteError"),
    r = cf("useRouteError");
  return a !== void 0 ? a : u.errors?.[r];
}
function bS() {
  let { router: a } = mS("useNavigate"),
    u = cf("useNavigate"),
    r = U.useRef(!1);
  return (
    Lp(() => {
      r.current = !0;
    }),
    U.useCallback(
      async (s, f = {}) => {
        mt(r.current, jp),
          r.current &&
            (typeof s == "number"
              ? await a.navigate(s)
              : await a.navigate(s, { fromRouteId: u, ...f }));
      },
      [a, u]
    )
  );
}
var Ny = {};
function Bp(a, u, r) {
  !u && !Ny[a] && ((Ny[a] = !0), mt(!1, r));
}
var jy = {};
function Ly(a, u) {
  !a && !jy[u] && ((jy[u] = !0), console.warn(u));
}
var SS = "useOptimistic",
  Hy = N0[SS],
  ES = () => {};
function TS(a) {
  return Hy ? Hy(a) : [a, ES];
}
function RS(a) {
  let u = {
    hasErrorBoundary:
      a.hasErrorBoundary || a.ErrorBoundary != null || a.errorElement != null,
  };
  return (
    a.Component &&
      (a.element &&
        mt(
          !1,
          "You should not include both `Component` and `element` on your route - `Component` will be used."
        ),
      Object.assign(u, {
        element: U.createElement(a.Component),
        Component: void 0,
      })),
    a.HydrateFallback &&
      (a.hydrateFallbackElement &&
        mt(
          !1,
          "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."
        ),
      Object.assign(u, {
        hydrateFallbackElement: U.createElement(a.HydrateFallback),
        HydrateFallback: void 0,
      })),
    a.ErrorBoundary &&
      (a.errorElement &&
        mt(
          !1,
          "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."
        ),
      Object.assign(u, {
        errorElement: U.createElement(a.ErrorBoundary),
        ErrorBoundary: void 0,
      })),
    u
  );
}
var OS = ["HydrateFallback", "hydrateFallbackElement"],
  AS = class {
    constructor() {
      (this.status = "pending"),
        (this.promise = new Promise((a, u) => {
          (this.resolve = (r) => {
            this.status === "pending" && ((this.status = "resolved"), a(r));
          }),
            (this.reject = (r) => {
              this.status === "pending" && ((this.status = "rejected"), u(r));
            });
        }));
    }
  };
function xS({
  router: a,
  flushSync: u,
  onError: r,
  unstable_useTransitions: o,
}) {
  o = Pb() || o;
  let [f, d] = U.useState(a.state),
    [y, p] = TS(f),
    [m, g] = U.useState(),
    [b, A] = U.useState({ isTransitioning: !1 }),
    [D, O] = U.useState(),
    [Y, H] = U.useState(),
    [Q, K] = U.useState(),
    W = U.useRef(new Map()),
    me = U.useCallback(
      (
        ae,
        {
          deletedFetchers: pe,
          newErrors: qe,
          flushSync: xe,
          viewTransitionOpts: ze,
        }
      ) => {
        qe &&
          r &&
          Object.values(qe).forEach((we) =>
            r(we, {
              location: ae.location,
              params: ae.matches[0]?.params ?? {},
              unstable_pattern: si(ae.matches),
            })
          ),
          ae.fetchers.forEach((we, Ee) => {
            we.data !== void 0 && W.current.set(Ee, we.data);
          }),
          pe.forEach((we) => W.current.delete(we)),
          Ly(
            xe === !1 || u != null,
            'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.'
          );
        let ke =
          a.window != null &&
          a.window.document != null &&
          typeof a.window.document.startViewTransition == "function";
        if (
          (Ly(
            ze == null || ke,
            "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."
          ),
          !ze || !ke)
        ) {
          u && xe
            ? u(() => d(ae))
            : o === !1
            ? d(ae)
            : U.startTransition(() => {
                o === !0 && p((we) => By(we, ae)), d(ae);
              });
          return;
        }
        if (u && xe) {
          u(() => {
            Y && (D?.resolve(), Y.skipTransition()),
              A({
                isTransitioning: !0,
                flushSync: !0,
                currentLocation: ze.currentLocation,
                nextLocation: ze.nextLocation,
              });
          });
          let we = a.window.document.startViewTransition(() => {
            u(() => d(ae));
          });
          we.finished.finally(() => {
            u(() => {
              O(void 0), H(void 0), g(void 0), A({ isTransitioning: !1 });
            });
          }),
            u(() => H(we));
          return;
        }
        Y
          ? (D?.resolve(),
            Y.skipTransition(),
            K({
              state: ae,
              currentLocation: ze.currentLocation,
              nextLocation: ze.nextLocation,
            }))
          : (g(ae),
            A({
              isTransitioning: !0,
              flushSync: !1,
              currentLocation: ze.currentLocation,
              nextLocation: ze.nextLocation,
            }));
      },
      [a.window, u, Y, D, o, p, r]
    );
  U.useLayoutEffect(() => a.subscribe(me), [a, me]),
    U.useEffect(() => {
      b.isTransitioning && !b.flushSync && O(new AS());
    }, [b]),
    U.useEffect(() => {
      if (D && m && a.window) {
        let ae = m,
          pe = D.promise,
          qe = a.window.document.startViewTransition(async () => {
            o === !1
              ? d(ae)
              : U.startTransition(() => {
                  o === !0 && p((xe) => By(xe, ae)), d(ae);
                }),
              await pe;
          });
        qe.finished.finally(() => {
          O(void 0), H(void 0), g(void 0), A({ isTransitioning: !1 });
        }),
          H(qe);
      }
    }, [m, D, a.window, o, p]),
    U.useEffect(() => {
      D && m && y.location.key === m.location.key && D.resolve();
    }, [D, Y, y.location, m]),
    U.useEffect(() => {
      !b.isTransitioning &&
        Q &&
        (g(Q.state),
        A({
          isTransitioning: !0,
          flushSync: !1,
          currentLocation: Q.currentLocation,
          nextLocation: Q.nextLocation,
        }),
        K(void 0));
    }, [b.isTransitioning, Q]);
  let fe = U.useMemo(
      () => ({
        createHref: a.createHref,
        encodeLocation: a.encodeLocation,
        go: (ae) => a.navigate(ae),
        push: (ae, pe, qe) =>
          a.navigate(ae, {
            state: pe,
            preventScrollReset: qe?.preventScrollReset,
          }),
        replace: (ae, pe, qe) =>
          a.navigate(ae, {
            replace: !0,
            state: pe,
            preventScrollReset: qe?.preventScrollReset,
          }),
      }),
      [a]
    ),
    ve = a.basename || "/",
    z = U.useMemo(
      () => ({
        router: a,
        navigator: fe,
        static: !1,
        basename: ve,
        onError: r,
      }),
      [a, fe, ve, r]
    );
  return U.createElement(
    U.Fragment,
    null,
    U.createElement(
      on.Provider,
      { value: z },
      U.createElement(
        fi.Provider,
        { value: y },
        U.createElement(
          Up.Provider,
          { value: W.current },
          U.createElement(
            uf.Provider,
            { value: b },
            U.createElement(
              DS,
              {
                basename: ve,
                location: y.location,
                navigationType: y.historyAction,
                navigator: fe,
                unstable_useTransitions: o,
              },
              U.createElement(zS, {
                routes: a.routes,
                future: a.future,
                state: y,
                onError: r,
              })
            )
          )
        )
      )
    ),
    null
  );
}
function By(a, u) {
  return {
    ...a,
    navigation: u.navigation.state !== "idle" ? u.navigation : a.navigation,
    revalidation: u.revalidation !== "idle" ? u.revalidation : a.revalidation,
    actionData:
      u.navigation.state !== "submitting" ? u.actionData : a.actionData,
    fetchers: u.fetchers,
  };
}
var zS = U.memo(wS);
function wS({ routes: a, future: u, state: r, onError: o }) {
  return oS(a, void 0, r, o, u);
}
function Yr(a) {
  Ae(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function DS({
  basename: a = "/",
  children: u = null,
  location: r,
  navigationType: o = "POP",
  navigator: s,
  static: f = !1,
  unstable_useTransitions: d,
}) {
  Ae(
    !di(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let y = a.replace(/^\/*/, "/"),
    p = U.useMemo(
      () => ({
        basename: y,
        navigator: s,
        static: f,
        unstable_useTransitions: d,
        future: {},
      }),
      [y, s, f, d]
    );
  typeof r == "string" && (r = Ca(r));
  let {
      pathname: m = "/",
      search: g = "",
      hash: b = "",
      state: A = null,
      key: D = "default",
    } = r,
    O = U.useMemo(() => {
      let Y = fl(m, y);
      return Y == null
        ? null
        : {
            location: { pathname: Y, search: g, hash: b, state: A, key: D },
            navigationType: o,
          };
    }, [y, m, g, b, A, D, o]);
  return (
    mt(
      O != null,
      `<Router basename="${y}"> is not able to match the URL "${m}${g}${b}" because it does not start with the basename, so the <Router> won't render anything.`
    ),
    O == null
      ? null
      : U.createElement(
          dl.Provider,
          { value: p },
          U.createElement(Ir.Provider, { children: u, value: O })
        )
  );
}
function Qs(a, u = []) {
  let r = [];
  return (
    U.Children.forEach(a, (o, s) => {
      if (!U.isValidElement(o)) return;
      let f = [...u, s];
      if (o.type === U.Fragment) {
        r.push.apply(r, Qs(o.props.children, f));
        return;
      }
      Ae(
        o.type === Yr,
        `[${
          typeof o.type == "string" ? o.type : o.type.name
        }] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
      ),
        Ae(
          !o.props.index || !o.props.children,
          "An index route cannot have child routes."
        );
      let d = {
        id: o.props.id || f.join("-"),
        caseSensitive: o.props.caseSensitive,
        element: o.props.element,
        Component: o.props.Component,
        index: o.props.index,
        path: o.props.path,
        middleware: o.props.middleware,
        loader: o.props.loader,
        action: o.props.action,
        hydrateFallbackElement: o.props.hydrateFallbackElement,
        HydrateFallback: o.props.HydrateFallback,
        errorElement: o.props.errorElement,
        ErrorBoundary: o.props.ErrorBoundary,
        hasErrorBoundary:
          o.props.hasErrorBoundary === !0 ||
          o.props.ErrorBoundary != null ||
          o.props.errorElement != null,
        shouldRevalidate: o.props.shouldRevalidate,
        handle: o.props.handle,
        lazy: o.props.lazy,
      };
      o.props.children && (d.children = Qs(o.props.children, f)), r.push(d);
    }),
    r
  );
}
var CS = Qs,
  Gr = "get",
  Xr = "application/x-www-form-urlencoded";
function eo(a) {
  return typeof HTMLElement < "u" && a instanceof HTMLElement;
}
function _S(a) {
  return eo(a) && a.tagName.toLowerCase() === "button";
}
function MS(a) {
  return eo(a) && a.tagName.toLowerCase() === "form";
}
function US(a) {
  return eo(a) && a.tagName.toLowerCase() === "input";
}
function NS(a) {
  return !!(a.metaKey || a.altKey || a.ctrlKey || a.shiftKey);
}
function jS(a, u) {
  return a.button === 0 && (!u || u === "_self") && !NS(a);
}
var Lr = null;
function LS() {
  if (Lr === null)
    try {
      new FormData(document.createElement("form"), 0), (Lr = !1);
    } catch {
      Lr = !0;
    }
  return Lr;
}
var HS = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Cs(a) {
  return a != null && !HS.has(a)
    ? (mt(
        !1,
        `"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Xr}"`
      ),
      null)
    : a;
}
function BS(a, u) {
  let r, o, s, f, d;
  if (MS(a)) {
    let y = a.getAttribute("action");
    (o = y ? fl(y, u) : null),
      (r = a.getAttribute("method") || Gr),
      (s = Cs(a.getAttribute("enctype")) || Xr),
      (f = new FormData(a));
  } else if (_S(a) || (US(a) && (a.type === "submit" || a.type === "image"))) {
    let y = a.form;
    if (y == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let p = a.getAttribute("formaction") || y.getAttribute("action");
    if (
      ((o = p ? fl(p, u) : null),
      (r = a.getAttribute("formmethod") || y.getAttribute("method") || Gr),
      (s =
        Cs(a.getAttribute("formenctype")) ||
        Cs(y.getAttribute("enctype")) ||
        Xr),
      (f = new FormData(y, a)),
      !LS())
    ) {
      let { name: m, type: g, value: b } = a;
      if (g === "image") {
        let A = m ? `${m}.` : "";
        f.append(`${A}x`, "0"), f.append(`${A}y`, "0");
      } else m && f.append(m, b);
    }
  } else {
    if (eo(a))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    (r = Gr), (o = null), (s = Xr), (d = a);
  }
  return (
    f && s === "text/plain" && ((d = f), (f = void 0)),
    { action: o, method: r.toLowerCase(), encType: s, formData: f, body: d }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function sf(a, u) {
  if (a === !1 || a === null || typeof a > "u") throw new Error(u);
}
function qS(a, u, r) {
  let o =
    typeof a == "string"
      ? new URL(
          a,
          typeof window > "u" ? "server://singlefetch/" : window.location.origin
        )
      : a;
  return (
    o.pathname === "/"
      ? (o.pathname = `_root.${r}`)
      : u && fl(o.pathname, u) === "/"
      ? (o.pathname = `${u.replace(/\/$/, "")}/_root.${r}`)
      : (o.pathname = `${o.pathname.replace(/\/$/, "")}.${r}`),
    o
  );
}
async function YS(a, u) {
  if (a.id in u) return u[a.id];
  try {
    let r = await import(a.module);
    return (u[a.id] = r), r;
  } catch (r) {
    return (
      console.error(
        `Error loading route module \`${a.module}\`, reloading page...`
      ),
      console.error(r),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function GS(a) {
  return a == null
    ? !1
    : a.href == null
    ? a.rel === "preload" &&
      typeof a.imageSrcSet == "string" &&
      typeof a.imageSizes == "string"
    : typeof a.rel == "string" && typeof a.href == "string";
}
async function XS(a, u, r) {
  let o = await Promise.all(
    a.map(async (s) => {
      let f = u.routes[s.route.id];
      if (f) {
        let d = await YS(f, r);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return KS(
    o
      .flat(1)
      .filter(GS)
      .filter((s) => s.rel === "stylesheet" || s.rel === "preload")
      .map((s) =>
        s.rel === "stylesheet"
          ? { ...s, rel: "prefetch", as: "style" }
          : { ...s, rel: "prefetch" }
      )
  );
}
function qy(a, u, r, o, s, f) {
  let d = (p, m) => (r[m] ? p.route.id !== r[m].route.id : !0),
    y = (p, m) =>
      r[m].pathname !== p.pathname ||
      (r[m].route.path?.endsWith("*") && r[m].params["*"] !== p.params["*"]);
  return f === "assets"
    ? u.filter((p, m) => d(p, m) || y(p, m))
    : f === "data"
    ? u.filter((p, m) => {
        let g = o.routes[p.route.id];
        if (!g || !g.hasLoader) return !1;
        if (d(p, m) || y(p, m)) return !0;
        if (p.route.shouldRevalidate) {
          let b = p.route.shouldRevalidate({
            currentUrl: new URL(s.pathname + s.search + s.hash, window.origin),
            currentParams: r[0]?.params || {},
            nextUrl: new URL(a, window.origin),
            nextParams: p.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof b == "boolean") return b;
        }
        return !0;
      })
    : [];
}
function VS(a, u, { includeHydrateFallback: r } = {}) {
  return QS(
    a
      .map((o) => {
        let s = u.routes[o.route.id];
        if (!s) return [];
        let f = [s.module];
        return (
          s.clientActionModule && (f = f.concat(s.clientActionModule)),
          s.clientLoaderModule && (f = f.concat(s.clientLoaderModule)),
          r &&
            s.hydrateFallbackModule &&
            (f = f.concat(s.hydrateFallbackModule)),
          s.imports && (f = f.concat(s.imports)),
          f
        );
      })
      .flat(1)
  );
}
function QS(a) {
  return [...new Set(a)];
}
function ZS(a) {
  let u = {},
    r = Object.keys(a).sort();
  for (let o of r) u[o] = a[o];
  return u;
}
function KS(a, u) {
  let r = new Set();
  return (
    new Set(u),
    a.reduce((o, s) => {
      let f = JSON.stringify(ZS(s));
      return r.has(f) || (r.add(f), o.push({ key: f, link: s })), o;
    }, [])
  );
}
function qp() {
  let a = U.useContext(on);
  return (
    sf(
      a,
      "You must render this element inside a <DataRouterContext.Provider> element"
    ),
    a
  );
}
function JS() {
  let a = U.useContext(fi);
  return (
    sf(
      a,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    ),
    a
  );
}
var ff = U.createContext(void 0);
ff.displayName = "FrameworkContext";
function Yp() {
  let a = U.useContext(ff);
  return (
    sf(a, "You must render this element inside a <HydratedRouter> element"), a
  );
}
function FS(a, u) {
  let r = U.useContext(ff),
    [o, s] = U.useState(!1),
    [f, d] = U.useState(!1),
    {
      onFocus: y,
      onBlur: p,
      onMouseEnter: m,
      onMouseLeave: g,
      onTouchStart: b,
    } = u,
    A = U.useRef(null);
  U.useEffect(() => {
    if ((a === "render" && d(!0), a === "viewport")) {
      let Y = (Q) => {
          Q.forEach((K) => {
            d(K.isIntersecting);
          });
        },
        H = new IntersectionObserver(Y, { threshold: 0.5 });
      return (
        A.current && H.observe(A.current),
        () => {
          H.disconnect();
        }
      );
    }
  }, [a]),
    U.useEffect(() => {
      if (o) {
        let Y = setTimeout(() => {
          d(!0);
        }, 100);
        return () => {
          clearTimeout(Y);
        };
      }
    }, [o]);
  let D = () => {
      s(!0);
    },
    O = () => {
      s(!1), d(!1);
    };
  return r
    ? a !== "intent"
      ? [f, A, {}]
      : [
          f,
          A,
          {
            onFocus: Iu(y, D),
            onBlur: Iu(p, O),
            onMouseEnter: Iu(m, D),
            onMouseLeave: Iu(g, O),
            onTouchStart: Iu(b, D),
          },
        ]
    : [!1, A, {}];
}
function Iu(a, u) {
  return (r) => {
    a && a(r), r.defaultPrevented || u(r);
  };
}
function $S({ page: a, ...u }) {
  let { router: r } = qp(),
    o = U.useMemo(() => za(r.routes, a, r.basename), [r.routes, a, r.basename]);
  return o ? U.createElement(WS, { page: a, matches: o, ...u }) : null;
}
function kS(a) {
  let { manifest: u, routeModules: r } = Yp(),
    [o, s] = U.useState([]);
  return (
    U.useEffect(() => {
      let f = !1;
      return (
        XS(a, u, r).then((d) => {
          f || s(d);
        }),
        () => {
          f = !0;
        }
      );
    }, [a, u, r]),
    o
  );
}
function WS({ page: a, matches: u, ...r }) {
  let o = cn(),
    { manifest: s, routeModules: f } = Yp(),
    { basename: d } = qp(),
    { loaderData: y, matches: p } = JS(),
    m = U.useMemo(() => qy(a, u, p, s, o, "data"), [a, u, p, s, o]),
    g = U.useMemo(() => qy(a, u, p, s, o, "assets"), [a, u, p, s, o]),
    b = U.useMemo(() => {
      if (a === o.pathname + o.search + o.hash) return [];
      let O = new Set(),
        Y = !1;
      if (
        (u.forEach((Q) => {
          let K = s.routes[Q.route.id];
          !K ||
            !K.hasLoader ||
            ((!m.some((W) => W.route.id === Q.route.id) &&
              Q.route.id in y &&
              f[Q.route.id]?.shouldRevalidate) ||
            K.hasClientLoader
              ? (Y = !0)
              : O.add(Q.route.id));
        }),
        O.size === 0)
      )
        return [];
      let H = qS(a, d, "data");
      return (
        Y &&
          O.size > 0 &&
          H.searchParams.set(
            "_routes",
            u
              .filter((Q) => O.has(Q.route.id))
              .map((Q) => Q.route.id)
              .join(",")
          ),
        [H.pathname + H.search]
      );
    }, [d, y, o, s, m, u, a, f]),
    A = U.useMemo(() => VS(g, s), [g, s]),
    D = kS(g);
  return U.createElement(
    U.Fragment,
    null,
    b.map((O) =>
      U.createElement("link", {
        key: O,
        rel: "prefetch",
        as: "fetch",
        href: O,
        ...r,
      })
    ),
    A.map((O) =>
      U.createElement("link", { key: O, rel: "modulepreload", href: O, ...r })
    ),
    D.map(({ key: O, link: Y }) =>
      U.createElement("link", { key: O, nonce: r.nonce, ...Y })
    )
  );
}
function PS(...a) {
  return (u) => {
    a.forEach((r) => {
      typeof r == "function" ? r(u) : r != null && (r.current = u);
    });
  };
}
var IS =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  IS && (window.__reactRouterVersion = "7.11.0");
} catch {}
function e1(a, u) {
  return zb({
    basename: u?.basename,
    getContext: u?.getContext,
    future: u?.future,
    history: V0({ window: u?.window }),
    hydrationData: t1(),
    routes: a,
    mapRouteProperties: RS,
    hydrationRouteProperties: OS,
    dataStrategy: u?.dataStrategy,
    patchRoutesOnNavigation: u?.patchRoutesOnNavigation,
    window: u?.window,
    unstable_instrumentations: u?.unstable_instrumentations,
  }).initialize();
}
function t1() {
  let a = window?.__staticRouterHydrationData;
  return a && a.errors && (a = { ...a, errors: l1(a.errors) }), a;
}
function l1(a) {
  if (!a) return null;
  let u = Object.entries(a),
    r = {};
  for (let [o, s] of u)
    if (s && s.__type === "RouteErrorResponse")
      r[o] = new ci(s.status, s.statusText, s.data, s.internal === !0);
    else if (s && s.__type === "Error") {
      if (s.__subType) {
        let f = window[s.__subType];
        if (typeof f == "function")
          try {
            let d = new f(s.message);
            (d.stack = ""), (r[o] = d);
          } catch {}
      }
      if (r[o] == null) {
        let f = new Error(s.message);
        (f.stack = ""), (r[o] = f);
      }
    } else r[o] = s;
  return r;
}
var Gp = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  df = U.forwardRef(function (
    {
      onClick: u,
      discover: r = "render",
      prefetch: o = "none",
      relative: s,
      reloadDocument: f,
      replace: d,
      state: y,
      target: p,
      to: m,
      preventScrollReset: g,
      viewTransition: b,
      unstable_defaultShouldRevalidate: A,
      ...D
    },
    O
  ) {
    let { basename: Y, unstable_useTransitions: H } = U.useContext(dl),
      Q = typeof m == "string" && Gp.test(m),
      K = Sp(m, Y);
    m = K.to;
    let W = nS(m, { relative: s }),
      [me, fe, ve] = FS(o, D),
      z = i1(m, {
        replace: d,
        state: y,
        target: p,
        preventScrollReset: g,
        relative: s,
        viewTransition: b,
        unstable_defaultShouldRevalidate: A,
        unstable_useTransitions: H,
      });
    function ae(qe) {
      u && u(qe), qe.defaultPrevented || z(qe);
    }
    let pe = U.createElement("a", {
      ...D,
      ...ve,
      href: K.absoluteURL || W,
      onClick: K.isExternal || f ? u : ae,
      ref: PS(O, fe),
      target: p,
      "data-discover": !Q && r === "render" ? "true" : void 0,
    });
    return me && !Q
      ? U.createElement(U.Fragment, null, pe, U.createElement($S, { page: W }))
      : pe;
  });
df.displayName = "Link";
var a1 = U.forwardRef(function (
  {
    "aria-current": u = "page",
    caseSensitive: r = !1,
    className: o = "",
    end: s = !1,
    style: f,
    to: d,
    viewTransition: y,
    children: p,
    ...m
  },
  g
) {
  let b = hi(d, { relative: m.relative }),
    A = cn(),
    D = U.useContext(fi),
    { navigator: O, basename: Y } = U.useContext(dl),
    H = D != null && f1(b) && y === !0,
    Q = O.encodeLocation ? O.encodeLocation(b).pathname : b.pathname,
    K = A.pathname,
    W =
      D && D.navigation && D.navigation.location
        ? D.navigation.location.pathname
        : null;
  r ||
    ((K = K.toLowerCase()),
    (W = W ? W.toLowerCase() : null),
    (Q = Q.toLowerCase())),
    W && Y && (W = fl(W, Y) || W);
  const me = Q !== "/" && Q.endsWith("/") ? Q.length - 1 : Q.length;
  let fe = K === Q || (!s && K.startsWith(Q) && K.charAt(me) === "/"),
    ve =
      W != null &&
      (W === Q || (!s && W.startsWith(Q) && W.charAt(Q.length) === "/")),
    z = { isActive: fe, isPending: ve, isTransitioning: H },
    ae = fe ? u : void 0,
    pe;
  typeof o == "function"
    ? (pe = o(z))
    : (pe = [
        o,
        fe ? "active" : null,
        ve ? "pending" : null,
        H ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let qe = typeof f == "function" ? f(z) : f;
  return U.createElement(
    df,
    {
      ...m,
      "aria-current": ae,
      className: pe,
      ref: g,
      style: qe,
      to: d,
      viewTransition: y,
    },
    typeof p == "function" ? p(z) : p
  );
});
a1.displayName = "NavLink";
var n1 = U.forwardRef(
  (
    {
      discover: a = "render",
      fetcherKey: u,
      navigate: r,
      reloadDocument: o,
      replace: s,
      state: f,
      method: d = Gr,
      action: y,
      onSubmit: p,
      relative: m,
      preventScrollReset: g,
      viewTransition: b,
      unstable_defaultShouldRevalidate: A,
      ...D
    },
    O
  ) => {
    let { unstable_useTransitions: Y } = U.useContext(dl),
      H = c1(),
      Q = s1(y, { relative: m }),
      K = d.toLowerCase() === "get" ? "get" : "post",
      W = typeof y == "string" && Gp.test(y),
      me = (fe) => {
        if ((p && p(fe), fe.defaultPrevented)) return;
        fe.preventDefault();
        let ve = fe.nativeEvent.submitter,
          z = ve?.getAttribute("formmethod") || d,
          ae = () =>
            H(ve || fe.currentTarget, {
              fetcherKey: u,
              method: z,
              navigate: r,
              replace: s,
              state: f,
              relative: m,
              preventScrollReset: g,
              viewTransition: b,
              unstable_defaultShouldRevalidate: A,
            });
        Y && r !== !1 ? U.startTransition(() => ae()) : ae();
      };
    return U.createElement("form", {
      ref: O,
      method: K,
      action: Q,
      onSubmit: o ? p : me,
      ...D,
      "data-discover": !W && a === "render" ? "true" : void 0,
    });
  }
);
n1.displayName = "Form";
function u1(a) {
  return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Xp(a) {
  let u = U.useContext(on);
  return Ae(u, u1(a)), u;
}
function i1(
  a,
  {
    target: u,
    replace: r,
    state: o,
    preventScrollReset: s,
    relative: f,
    viewTransition: d,
    unstable_defaultShouldRevalidate: y,
    unstable_useTransitions: p,
  } = {}
) {
  let m = uS(),
    g = cn(),
    b = hi(a, { relative: f });
  return U.useCallback(
    (A) => {
      if (jS(A, u)) {
        A.preventDefault();
        let D = r !== void 0 ? r : _l(g) === _l(b),
          O = () =>
            m(a, {
              replace: D,
              state: o,
              preventScrollReset: s,
              relative: f,
              viewTransition: d,
              unstable_defaultShouldRevalidate: y,
            });
        p ? U.startTransition(() => O()) : O();
      }
    },
    [g, m, b, r, o, u, a, s, f, d, y, p]
  );
}
var r1 = 0,
  o1 = () => `__${String(++r1)}__`;
function c1() {
  let { router: a } = Xp("useSubmit"),
    { basename: u } = U.useContext(dl),
    r = vS(),
    o = a.fetch,
    s = a.navigate;
  return U.useCallback(
    async (f, d = {}) => {
      let { action: y, method: p, encType: m, formData: g, body: b } = BS(f, u);
      if (d.navigate === !1) {
        let A = d.fetcherKey || o1();
        await o(A, r, d.action || y, {
          unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: g,
          body: b,
          formMethod: d.method || p,
          formEncType: d.encType || m,
          flushSync: d.flushSync,
        });
      } else
        await s(d.action || y, {
          unstable_defaultShouldRevalidate: d.unstable_defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: g,
          body: b,
          formMethod: d.method || p,
          formEncType: d.encType || m,
          replace: d.replace,
          state: d.state,
          fromRouteId: r,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition,
        });
    },
    [o, s, u, r]
  );
}
function s1(a, { relative: u } = {}) {
  let { basename: r } = U.useContext(dl),
    o = U.useContext(Ml);
  Ae(o, "useFormAction must be used inside a RouteContext");
  let [s] = o.matches.slice(-1),
    f = { ...hi(a || ".", { relative: u }) },
    d = cn();
  if (a == null) {
    f.search = d.search;
    let y = new URLSearchParams(f.search),
      p = y.getAll("index");
    if (p.some((g) => g === "")) {
      y.delete("index"),
        p.filter((b) => b).forEach((b) => y.append("index", b));
      let g = y.toString();
      f.search = g ? `?${g}` : "";
    }
  }
  return (
    (!a || a === ".") &&
      s.route.index &&
      (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"),
    r !== "/" && (f.pathname = f.pathname === "/" ? r : Cl([r, f.pathname])),
    _l(f)
  );
}
function f1(a, { relative: u } = {}) {
  let r = U.useContext(uf);
  Ae(
    r != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: o } = Xp("useViewTransitionState"),
    s = hi(a, { relative: u });
  if (!r.isTransitioning) return !1;
  let f = fl(r.currentLocation.pathname, o) || r.currentLocation.pathname,
    d = fl(r.nextLocation.pathname, o) || r.nextLocation.pathname;
  return Jr(s.pathname, d) != null || Jr(s.pathname, f) != null;
}
var d1 = dp();
function h1(a) {
  return U.createElement(xS, { flushSync: d1.flushSync, ...a });
}
function Vp(a, u) {
  return function () {
    return a.apply(u, arguments);
  };
}
const { toString: m1 } = Object.prototype,
  { getPrototypeOf: hf } = Object,
  { iterator: to, toStringTag: Qp } = Symbol,
  lo = ((a) => (u) => {
    const r = m1.call(u);
    return a[r] || (a[r] = r.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  Rl = (a) => ((a = a.toLowerCase()), (u) => lo(u) === a),
  ao = (a) => (u) => typeof u === a,
  { isArray: In } = Array,
  Pn = ao("undefined");
function mi(a) {
  return (
    a !== null &&
    !Pn(a) &&
    a.constructor !== null &&
    !Pn(a.constructor) &&
    Xt(a.constructor.isBuffer) &&
    a.constructor.isBuffer(a)
  );
}
const Zp = Rl("ArrayBuffer");
function y1(a) {
  let u;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (u = ArrayBuffer.isView(a))
      : (u = a && a.buffer && Zp(a.buffer)),
    u
  );
}
const p1 = ao("string"),
  Xt = ao("function"),
  Kp = ao("number"),
  yi = (a) => a !== null && typeof a == "object",
  v1 = (a) => a === !0 || a === !1,
  Vr = (a) => {
    if (lo(a) !== "object") return !1;
    const u = hf(a);
    return (
      (u === null ||
        u === Object.prototype ||
        Object.getPrototypeOf(u) === null) &&
      !(Qp in a) &&
      !(to in a)
    );
  },
  g1 = (a) => {
    if (!yi(a) || mi(a)) return !1;
    try {
      return (
        Object.keys(a).length === 0 &&
        Object.getPrototypeOf(a) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  b1 = Rl("Date"),
  S1 = Rl("File"),
  E1 = Rl("Blob"),
  T1 = Rl("FileList"),
  R1 = (a) => yi(a) && Xt(a.pipe),
  O1 = (a) => {
    let u;
    return (
      a &&
      ((typeof FormData == "function" && a instanceof FormData) ||
        (Xt(a.append) &&
          ((u = lo(a)) === "formdata" ||
            (u === "object" &&
              Xt(a.toString) &&
              a.toString() === "[object FormData]"))))
    );
  },
  A1 = Rl("URLSearchParams"),
  [x1, z1, w1, D1] = ["ReadableStream", "Request", "Response", "Headers"].map(
    Rl
  ),
  C1 = (a) =>
    a.trim ? a.trim() : a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function pi(a, u, { allOwnKeys: r = !1 } = {}) {
  if (a === null || typeof a > "u") return;
  let o, s;
  if ((typeof a != "object" && (a = [a]), In(a)))
    for (o = 0, s = a.length; o < s; o++) u.call(null, a[o], o, a);
  else {
    if (mi(a)) return;
    const f = r ? Object.getOwnPropertyNames(a) : Object.keys(a),
      d = f.length;
    let y;
    for (o = 0; o < d; o++) (y = f[o]), u.call(null, a[y], y, a);
  }
}
function Jp(a, u) {
  if (mi(a)) return null;
  u = u.toLowerCase();
  const r = Object.keys(a);
  let o = r.length,
    s;
  for (; o-- > 0; ) if (((s = r[o]), u === s.toLowerCase())) return s;
  return null;
}
const nn =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
      ? self
      : typeof window < "u"
      ? window
      : global,
  Fp = (a) => !Pn(a) && a !== nn;
function Zs() {
  const { caseless: a, skipUndefined: u } = (Fp(this) && this) || {},
    r = {},
    o = (s, f) => {
      const d = (a && Jp(r, f)) || f;
      Vr(r[d]) && Vr(s)
        ? (r[d] = Zs(r[d], s))
        : Vr(s)
        ? (r[d] = Zs({}, s))
        : In(s)
        ? (r[d] = s.slice())
        : (!u || !Pn(s)) && (r[d] = s);
    };
  for (let s = 0, f = arguments.length; s < f; s++)
    arguments[s] && pi(arguments[s], o);
  return r;
}
const _1 = (a, u, r, { allOwnKeys: o } = {}) => (
    pi(
      u,
      (s, f) => {
        r && Xt(s) ? (a[f] = Vp(s, r)) : (a[f] = s);
      },
      { allOwnKeys: o }
    ),
    a
  ),
  M1 = (a) => (a.charCodeAt(0) === 65279 && (a = a.slice(1)), a),
  U1 = (a, u, r, o) => {
    (a.prototype = Object.create(u.prototype, o)),
      (a.prototype.constructor = a),
      Object.defineProperty(a, "super", { value: u.prototype }),
      r && Object.assign(a.prototype, r);
  },
  N1 = (a, u, r, o) => {
    let s, f, d;
    const y = {};
    if (((u = u || {}), a == null)) return u;
    do {
      for (s = Object.getOwnPropertyNames(a), f = s.length; f-- > 0; )
        (d = s[f]), (!o || o(d, a, u)) && !y[d] && ((u[d] = a[d]), (y[d] = !0));
      a = r !== !1 && hf(a);
    } while (a && (!r || r(a, u)) && a !== Object.prototype);
    return u;
  },
  j1 = (a, u, r) => {
    (a = String(a)),
      (r === void 0 || r > a.length) && (r = a.length),
      (r -= u.length);
    const o = a.indexOf(u, r);
    return o !== -1 && o === r;
  },
  L1 = (a) => {
    if (!a) return null;
    if (In(a)) return a;
    let u = a.length;
    if (!Kp(u)) return null;
    const r = new Array(u);
    for (; u-- > 0; ) r[u] = a[u];
    return r;
  },
  H1 = (
    (a) => (u) =>
      a && u instanceof a
  )(typeof Uint8Array < "u" && hf(Uint8Array)),
  B1 = (a, u) => {
    const o = (a && a[to]).call(a);
    let s;
    for (; (s = o.next()) && !s.done; ) {
      const f = s.value;
      u.call(a, f[0], f[1]);
    }
  },
  q1 = (a, u) => {
    let r;
    const o = [];
    for (; (r = a.exec(u)) !== null; ) o.push(r);
    return o;
  },
  Y1 = Rl("HTMLFormElement"),
  G1 = (a) =>
    a.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (r, o, s) {
      return o.toUpperCase() + s;
    }),
  Yy = (
    ({ hasOwnProperty: a }) =>
    (u, r) =>
      a.call(u, r)
  )(Object.prototype),
  X1 = Rl("RegExp"),
  $p = (a, u) => {
    const r = Object.getOwnPropertyDescriptors(a),
      o = {};
    pi(r, (s, f) => {
      let d;
      (d = u(s, f, a)) !== !1 && (o[f] = d || s);
    }),
      Object.defineProperties(a, o);
  },
  V1 = (a) => {
    $p(a, (u, r) => {
      if (Xt(a) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
        return !1;
      const o = a[r];
      if (Xt(o)) {
        if (((u.enumerable = !1), "writable" in u)) {
          u.writable = !1;
          return;
        }
        u.set ||
          (u.set = () => {
            throw Error("Can not rewrite read-only method '" + r + "'");
          });
      }
    });
  },
  Q1 = (a, u) => {
    const r = {},
      o = (s) => {
        s.forEach((f) => {
          r[f] = !0;
        });
      };
    return In(a) ? o(a) : o(String(a).split(u)), r;
  },
  Z1 = () => {},
  K1 = (a, u) => (a != null && Number.isFinite((a = +a)) ? a : u);
function J1(a) {
  return !!(a && Xt(a.append) && a[Qp] === "FormData" && a[to]);
}
const F1 = (a) => {
    const u = new Array(10),
      r = (o, s) => {
        if (yi(o)) {
          if (u.indexOf(o) >= 0) return;
          if (mi(o)) return o;
          if (!("toJSON" in o)) {
            u[s] = o;
            const f = In(o) ? [] : {};
            return (
              pi(o, (d, y) => {
                const p = r(d, s + 1);
                !Pn(p) && (f[y] = p);
              }),
              (u[s] = void 0),
              f
            );
          }
        }
        return o;
      };
    return r(a, 0);
  },
  $1 = Rl("AsyncFunction"),
  k1 = (a) => a && (yi(a) || Xt(a)) && Xt(a.then) && Xt(a.catch),
  kp = ((a, u) =>
    a
      ? setImmediate
      : u
      ? ((r, o) => (
          nn.addEventListener(
            "message",
            ({ source: s, data: f }) => {
              s === nn && f === r && o.length && o.shift()();
            },
            !1
          ),
          (s) => {
            o.push(s), nn.postMessage(r, "*");
          }
        ))(`axios@${Math.random()}`, [])
      : (r) => setTimeout(r))(
    typeof setImmediate == "function",
    Xt(nn.postMessage)
  ),
  W1 =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(nn)
      : (typeof process < "u" && process.nextTick) || kp,
  P1 = (a) => a != null && Xt(a[to]),
  L = {
    isArray: In,
    isArrayBuffer: Zp,
    isBuffer: mi,
    isFormData: O1,
    isArrayBufferView: y1,
    isString: p1,
    isNumber: Kp,
    isBoolean: v1,
    isObject: yi,
    isPlainObject: Vr,
    isEmptyObject: g1,
    isReadableStream: x1,
    isRequest: z1,
    isResponse: w1,
    isHeaders: D1,
    isUndefined: Pn,
    isDate: b1,
    isFile: S1,
    isBlob: E1,
    isRegExp: X1,
    isFunction: Xt,
    isStream: R1,
    isURLSearchParams: A1,
    isTypedArray: H1,
    isFileList: T1,
    forEach: pi,
    merge: Zs,
    extend: _1,
    trim: C1,
    stripBOM: M1,
    inherits: U1,
    toFlatObject: N1,
    kindOf: lo,
    kindOfTest: Rl,
    endsWith: j1,
    toArray: L1,
    forEachEntry: B1,
    matchAll: q1,
    isHTMLForm: Y1,
    hasOwnProperty: Yy,
    hasOwnProp: Yy,
    reduceDescriptors: $p,
    freezeMethods: V1,
    toObjectSet: Q1,
    toCamelCase: G1,
    noop: Z1,
    toFiniteNumber: K1,
    findKey: Jp,
    global: nn,
    isContextDefined: Fp,
    isSpecCompliantForm: J1,
    toJSONObject: F1,
    isAsyncFn: $1,
    isThenable: k1,
    setImmediate: kp,
    asap: W1,
    isIterable: P1,
  };
function Re(a, u, r, o, s) {
  Error.call(this),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack),
    (this.message = a),
    (this.name = "AxiosError"),
    u && (this.code = u),
    r && (this.config = r),
    o && (this.request = o),
    s && ((this.response = s), (this.status = s.status ? s.status : null));
}
L.inherits(Re, Error, {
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
      config: L.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  },
});
const Wp = Re.prototype,
  Pp = {};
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
  Pp[a] = { value: a };
});
Object.defineProperties(Re, Pp);
Object.defineProperty(Wp, "isAxiosError", { value: !0 });
Re.from = (a, u, r, o, s, f) => {
  const d = Object.create(Wp);
  L.toFlatObject(
    a,
    d,
    function (g) {
      return g !== Error.prototype;
    },
    (m) => m !== "isAxiosError"
  );
  const y = a && a.message ? a.message : "Error",
    p = u == null && a ? a.code : u;
  return (
    Re.call(d, y, p, r, o, s),
    a &&
      d.cause == null &&
      Object.defineProperty(d, "cause", { value: a, configurable: !0 }),
    (d.name = (a && a.name) || "Error"),
    f && Object.assign(d, f),
    d
  );
};
const I1 = null;
function Ks(a) {
  return L.isPlainObject(a) || L.isArray(a);
}
function Ip(a) {
  return L.endsWith(a, "[]") ? a.slice(0, -2) : a;
}
function Gy(a, u, r) {
  return a
    ? a
        .concat(u)
        .map(function (s, f) {
          return (s = Ip(s)), !r && f ? "[" + s + "]" : s;
        })
        .join(r ? "." : "")
    : u;
}
function eE(a) {
  return L.isArray(a) && !a.some(Ks);
}
const tE = L.toFlatObject(L, {}, null, function (u) {
  return /^is[A-Z]/.test(u);
});
function no(a, u, r) {
  if (!L.isObject(a)) throw new TypeError("target must be an object");
  (u = u || new FormData()),
    (r = L.toFlatObject(
      r,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (Y, H) {
        return !L.isUndefined(H[Y]);
      }
    ));
  const o = r.metaTokens,
    s = r.visitor || g,
    f = r.dots,
    d = r.indexes,
    p = (r.Blob || (typeof Blob < "u" && Blob)) && L.isSpecCompliantForm(u);
  if (!L.isFunction(s)) throw new TypeError("visitor must be a function");
  function m(O) {
    if (O === null) return "";
    if (L.isDate(O)) return O.toISOString();
    if (L.isBoolean(O)) return O.toString();
    if (!p && L.isBlob(O))
      throw new Re("Blob is not supported. Use a Buffer instead.");
    return L.isArrayBuffer(O) || L.isTypedArray(O)
      ? p && typeof Blob == "function"
        ? new Blob([O])
        : Buffer.from(O)
      : O;
  }
  function g(O, Y, H) {
    let Q = O;
    if (O && !H && typeof O == "object") {
      if (L.endsWith(Y, "{}"))
        (Y = o ? Y : Y.slice(0, -2)), (O = JSON.stringify(O));
      else if (
        (L.isArray(O) && eE(O)) ||
        ((L.isFileList(O) || L.endsWith(Y, "[]")) && (Q = L.toArray(O)))
      )
        return (
          (Y = Ip(Y)),
          Q.forEach(function (W, me) {
            !(L.isUndefined(W) || W === null) &&
              u.append(
                d === !0 ? Gy([Y], me, f) : d === null ? Y : Y + "[]",
                m(W)
              );
          }),
          !1
        );
    }
    return Ks(O) ? !0 : (u.append(Gy(H, Y, f), m(O)), !1);
  }
  const b = [],
    A = Object.assign(tE, {
      defaultVisitor: g,
      convertValue: m,
      isVisitable: Ks,
    });
  function D(O, Y) {
    if (!L.isUndefined(O)) {
      if (b.indexOf(O) !== -1)
        throw Error("Circular reference detected in " + Y.join("."));
      b.push(O),
        L.forEach(O, function (Q, K) {
          (!(L.isUndefined(Q) || Q === null) &&
            s.call(u, Q, L.isString(K) ? K.trim() : K, Y, A)) === !0 &&
            D(Q, Y ? Y.concat(K) : [K]);
        }),
        b.pop();
    }
  }
  if (!L.isObject(a)) throw new TypeError("data must be an object");
  return D(a), u;
}
function Xy(a) {
  const u = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g, function (o) {
    return u[o];
  });
}
function mf(a, u) {
  (this._pairs = []), a && no(a, this, u);
}
const ev = mf.prototype;
ev.append = function (u, r) {
  this._pairs.push([u, r]);
};
ev.toString = function (u) {
  const r = u
    ? function (o) {
        return u.call(this, o, Xy);
      }
    : Xy;
  return this._pairs
    .map(function (s) {
      return r(s[0]) + "=" + r(s[1]);
    }, "")
    .join("&");
};
function lE(a) {
  return encodeURIComponent(a)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function tv(a, u, r) {
  if (!u) return a;
  const o = (r && r.encode) || lE;
  L.isFunction(r) && (r = { serialize: r });
  const s = r && r.serialize;
  let f;
  if (
    (s
      ? (f = s(u, r))
      : (f = L.isURLSearchParams(u) ? u.toString() : new mf(u, r).toString(o)),
    f)
  ) {
    const d = a.indexOf("#");
    d !== -1 && (a = a.slice(0, d)),
      (a += (a.indexOf("?") === -1 ? "?" : "&") + f);
  }
  return a;
}
class Vy {
  constructor() {
    this.handlers = [];
  }
  use(u, r, o) {
    return (
      this.handlers.push({
        fulfilled: u,
        rejected: r,
        synchronous: o ? o.synchronous : !1,
        runWhen: o ? o.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(u) {
    this.handlers[u] && (this.handlers[u] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(u) {
    L.forEach(this.handlers, function (o) {
      o !== null && u(o);
    });
  }
}
const lv = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
  },
  aE = typeof URLSearchParams < "u" ? URLSearchParams : mf,
  nE = typeof FormData < "u" ? FormData : null,
  uE = typeof Blob < "u" ? Blob : null,
  iE = {
    isBrowser: !0,
    classes: { URLSearchParams: aE, FormData: nE, Blob: uE },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  yf = typeof window < "u" && typeof document < "u",
  Js = (typeof navigator == "object" && navigator) || void 0,
  rE =
    yf &&
    (!Js || ["ReactNative", "NativeScript", "NS"].indexOf(Js.product) < 0),
  oE =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  cE = (yf && window.location.href) || "http://localhost",
  sE = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: yf,
        hasStandardBrowserEnv: rE,
        hasStandardBrowserWebWorkerEnv: oE,
        navigator: Js,
        origin: cE,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  _t = { ...sE, ...iE };
function fE(a, u) {
  return no(a, new _t.classes.URLSearchParams(), {
    visitor: function (r, o, s, f) {
      return _t.isNode && L.isBuffer(r)
        ? (this.append(o, r.toString("base64")), !1)
        : f.defaultVisitor.apply(this, arguments);
    },
    ...u,
  });
}
function dE(a) {
  return L.matchAll(/\w+|\[(\w*)]/g, a).map((u) =>
    u[0] === "[]" ? "" : u[1] || u[0]
  );
}
function hE(a) {
  const u = {},
    r = Object.keys(a);
  let o;
  const s = r.length;
  let f;
  for (o = 0; o < s; o++) (f = r[o]), (u[f] = a[f]);
  return u;
}
function av(a) {
  function u(r, o, s, f) {
    let d = r[f++];
    if (d === "__proto__") return !0;
    const y = Number.isFinite(+d),
      p = f >= r.length;
    return (
      (d = !d && L.isArray(s) ? s.length : d),
      p
        ? (L.hasOwnProp(s, d) ? (s[d] = [s[d], o]) : (s[d] = o), !y)
        : ((!s[d] || !L.isObject(s[d])) && (s[d] = []),
          u(r, o, s[d], f) && L.isArray(s[d]) && (s[d] = hE(s[d])),
          !y)
    );
  }
  if (L.isFormData(a) && L.isFunction(a.entries)) {
    const r = {};
    return (
      L.forEachEntry(a, (o, s) => {
        u(dE(o), s, r, 0);
      }),
      r
    );
  }
  return null;
}
function mE(a, u, r) {
  if (L.isString(a))
    try {
      return (u || JSON.parse)(a), L.trim(a);
    } catch (o) {
      if (o.name !== "SyntaxError") throw o;
    }
  return (r || JSON.stringify)(a);
}
const vi = {
  transitional: lv,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (u, r) {
      const o = r.getContentType() || "",
        s = o.indexOf("application/json") > -1,
        f = L.isObject(u);
      if ((f && L.isHTMLForm(u) && (u = new FormData(u)), L.isFormData(u)))
        return s ? JSON.stringify(av(u)) : u;
      if (
        L.isArrayBuffer(u) ||
        L.isBuffer(u) ||
        L.isStream(u) ||
        L.isFile(u) ||
        L.isBlob(u) ||
        L.isReadableStream(u)
      )
        return u;
      if (L.isArrayBufferView(u)) return u.buffer;
      if (L.isURLSearchParams(u))
        return (
          r.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1
          ),
          u.toString()
        );
      let y;
      if (f) {
        if (o.indexOf("application/x-www-form-urlencoded") > -1)
          return fE(u, this.formSerializer).toString();
        if ((y = L.isFileList(u)) || o.indexOf("multipart/form-data") > -1) {
          const p = this.env && this.env.FormData;
          return no(
            y ? { "files[]": u } : u,
            p && new p(),
            this.formSerializer
          );
        }
      }
      return f || s ? (r.setContentType("application/json", !1), mE(u)) : u;
    },
  ],
  transformResponse: [
    function (u) {
      const r = this.transitional || vi.transitional,
        o = r && r.forcedJSONParsing,
        s = this.responseType === "json";
      if (L.isResponse(u) || L.isReadableStream(u)) return u;
      if (u && L.isString(u) && ((o && !this.responseType) || s)) {
        const d = !(r && r.silentJSONParsing) && s;
        try {
          return JSON.parse(u, this.parseReviver);
        } catch (y) {
          if (d)
            throw y.name === "SyntaxError"
              ? Re.from(y, Re.ERR_BAD_RESPONSE, this, null, this.response)
              : y;
        }
      }
      return u;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: _t.classes.FormData, Blob: _t.classes.Blob },
  validateStatus: function (u) {
    return u >= 200 && u < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
L.forEach(["delete", "get", "head", "post", "put", "patch"], (a) => {
  vi.headers[a] = {};
});
const yE = L.toObjectSet([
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
  pE = (a) => {
    const u = {};
    let r, o, s;
    return (
      a &&
        a
          .split(
            `
`
          )
          .forEach(function (d) {
            (s = d.indexOf(":")),
              (r = d.substring(0, s).trim().toLowerCase()),
              (o = d.substring(s + 1).trim()),
              !(!r || (u[r] && yE[r])) &&
                (r === "set-cookie"
                  ? u[r]
                    ? u[r].push(o)
                    : (u[r] = [o])
                  : (u[r] = u[r] ? u[r] + ", " + o : o));
          }),
      u
    );
  },
  Qy = Symbol("internals");
function ei(a) {
  return a && String(a).trim().toLowerCase();
}
function Qr(a) {
  return a === !1 || a == null ? a : L.isArray(a) ? a.map(Qr) : String(a);
}
function vE(a) {
  const u = Object.create(null),
    r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let o;
  for (; (o = r.exec(a)); ) u[o[1]] = o[2];
  return u;
}
const gE = (a) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());
function _s(a, u, r, o, s) {
  if (L.isFunction(o)) return o.call(this, u, r);
  if ((s && (u = r), !!L.isString(u))) {
    if (L.isString(o)) return u.indexOf(o) !== -1;
    if (L.isRegExp(o)) return o.test(u);
  }
}
function bE(a) {
  return a
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (u, r, o) => r.toUpperCase() + o);
}
function SE(a, u) {
  const r = L.toCamelCase(" " + u);
  ["get", "set", "has"].forEach((o) => {
    Object.defineProperty(a, o + r, {
      value: function (s, f, d) {
        return this[o].call(this, u, s, f, d);
      },
      configurable: !0,
    });
  });
}
let Vt = class {
  constructor(u) {
    u && this.set(u);
  }
  set(u, r, o) {
    const s = this;
    function f(y, p, m) {
      const g = ei(p);
      if (!g) throw new Error("header name must be a non-empty string");
      const b = L.findKey(s, g);
      (!b || s[b] === void 0 || m === !0 || (m === void 0 && s[b] !== !1)) &&
        (s[b || p] = Qr(y));
    }
    const d = (y, p) => L.forEach(y, (m, g) => f(m, g, p));
    if (L.isPlainObject(u) || u instanceof this.constructor) d(u, r);
    else if (L.isString(u) && (u = u.trim()) && !gE(u)) d(pE(u), r);
    else if (L.isObject(u) && L.isIterable(u)) {
      let y = {},
        p,
        m;
      for (const g of u) {
        if (!L.isArray(g))
          throw TypeError("Object iterator must return a key-value pair");
        y[(m = g[0])] = (p = y[m])
          ? L.isArray(p)
            ? [...p, g[1]]
            : [p, g[1]]
          : g[1];
      }
      d(y, r);
    } else u != null && f(r, u, o);
    return this;
  }
  get(u, r) {
    if (((u = ei(u)), u)) {
      const o = L.findKey(this, u);
      if (o) {
        const s = this[o];
        if (!r) return s;
        if (r === !0) return vE(s);
        if (L.isFunction(r)) return r.call(this, s, o);
        if (L.isRegExp(r)) return r.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(u, r) {
    if (((u = ei(u)), u)) {
      const o = L.findKey(this, u);
      return !!(o && this[o] !== void 0 && (!r || _s(this, this[o], o, r)));
    }
    return !1;
  }
  delete(u, r) {
    const o = this;
    let s = !1;
    function f(d) {
      if (((d = ei(d)), d)) {
        const y = L.findKey(o, d);
        y && (!r || _s(o, o[y], y, r)) && (delete o[y], (s = !0));
      }
    }
    return L.isArray(u) ? u.forEach(f) : f(u), s;
  }
  clear(u) {
    const r = Object.keys(this);
    let o = r.length,
      s = !1;
    for (; o--; ) {
      const f = r[o];
      (!u || _s(this, this[f], f, u, !0)) && (delete this[f], (s = !0));
    }
    return s;
  }
  normalize(u) {
    const r = this,
      o = {};
    return (
      L.forEach(this, (s, f) => {
        const d = L.findKey(o, f);
        if (d) {
          (r[d] = Qr(s)), delete r[f];
          return;
        }
        const y = u ? bE(f) : String(f).trim();
        y !== f && delete r[f], (r[y] = Qr(s)), (o[y] = !0);
      }),
      this
    );
  }
  concat(...u) {
    return this.constructor.concat(this, ...u);
  }
  toJSON(u) {
    const r = Object.create(null);
    return (
      L.forEach(this, (o, s) => {
        o != null && o !== !1 && (r[s] = u && L.isArray(o) ? o.join(", ") : o);
      }),
      r
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([u, r]) => u + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(u) {
    return u instanceof this ? u : new this(u);
  }
  static concat(u, ...r) {
    const o = new this(u);
    return r.forEach((s) => o.set(s)), o;
  }
  static accessor(u) {
    const o = (this[Qy] = this[Qy] = { accessors: {} }).accessors,
      s = this.prototype;
    function f(d) {
      const y = ei(d);
      o[y] || (SE(s, d), (o[y] = !0));
    }
    return L.isArray(u) ? u.forEach(f) : f(u), this;
  }
};
Vt.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
L.reduceDescriptors(Vt.prototype, ({ value: a }, u) => {
  let r = u[0].toUpperCase() + u.slice(1);
  return {
    get: () => a,
    set(o) {
      this[r] = o;
    },
  };
});
L.freezeMethods(Vt);
function Ms(a, u) {
  const r = this || vi,
    o = u || r,
    s = Vt.from(o.headers);
  let f = o.data;
  return (
    L.forEach(a, function (y) {
      f = y.call(r, f, s.normalize(), u ? u.status : void 0);
    }),
    s.normalize(),
    f
  );
}
function nv(a) {
  return !!(a && a.__CANCEL__);
}
function eu(a, u, r) {
  Re.call(this, a ?? "canceled", Re.ERR_CANCELED, u, r),
    (this.name = "CanceledError");
}
L.inherits(eu, Re, { __CANCEL__: !0 });
function uv(a, u, r) {
  const o = r.config.validateStatus;
  !r.status || !o || o(r.status)
    ? a(r)
    : u(
        new Re(
          "Request failed with status code " + r.status,
          [Re.ERR_BAD_REQUEST, Re.ERR_BAD_RESPONSE][
            Math.floor(r.status / 100) - 4
          ],
          r.config,
          r.request,
          r
        )
      );
}
function EE(a) {
  const u = /^([-+\w]{1,25})(:?\/\/|:)/.exec(a);
  return (u && u[1]) || "";
}
function TE(a, u) {
  a = a || 10;
  const r = new Array(a),
    o = new Array(a);
  let s = 0,
    f = 0,
    d;
  return (
    (u = u !== void 0 ? u : 1e3),
    function (p) {
      const m = Date.now(),
        g = o[f];
      d || (d = m), (r[s] = p), (o[s] = m);
      let b = f,
        A = 0;
      for (; b !== s; ) (A += r[b++]), (b = b % a);
      if (((s = (s + 1) % a), s === f && (f = (f + 1) % a), m - d < u)) return;
      const D = g && m - g;
      return D ? Math.round((A * 1e3) / D) : void 0;
    }
  );
}
function RE(a, u) {
  let r = 0,
    o = 1e3 / u,
    s,
    f;
  const d = (m, g = Date.now()) => {
    (r = g), (s = null), f && (clearTimeout(f), (f = null)), a(...m);
  };
  return [
    (...m) => {
      const g = Date.now(),
        b = g - r;
      b >= o
        ? d(m, g)
        : ((s = m),
          f ||
            (f = setTimeout(() => {
              (f = null), d(s);
            }, o - b)));
    },
    () => s && d(s),
  ];
}
const Fr = (a, u, r = 3) => {
    let o = 0;
    const s = TE(50, 250);
    return RE((f) => {
      const d = f.loaded,
        y = f.lengthComputable ? f.total : void 0,
        p = d - o,
        m = s(p),
        g = d <= y;
      o = d;
      const b = {
        loaded: d,
        total: y,
        progress: y ? d / y : void 0,
        bytes: p,
        rate: m || void 0,
        estimated: m && y && g ? (y - d) / m : void 0,
        event: f,
        lengthComputable: y != null,
        [u ? "download" : "upload"]: !0,
      };
      a(b);
    }, r);
  },
  Zy = (a, u) => {
    const r = a != null;
    return [(o) => u[0]({ lengthComputable: r, total: a, loaded: o }), u[1]];
  },
  Ky =
    (a) =>
    (...u) =>
      L.asap(() => a(...u)),
  OE = _t.hasStandardBrowserEnv
    ? ((a, u) => (r) => (
        (r = new URL(r, _t.origin)),
        a.protocol === r.protocol &&
          a.host === r.host &&
          (u || a.port === r.port)
      ))(
        new URL(_t.origin),
        _t.navigator && /(msie|trident)/i.test(_t.navigator.userAgent)
      )
    : () => !0,
  AE = _t.hasStandardBrowserEnv
    ? {
        write(a, u, r, o, s, f, d) {
          if (typeof document > "u") return;
          const y = [`${a}=${encodeURIComponent(u)}`];
          L.isNumber(r) && y.push(`expires=${new Date(r).toUTCString()}`),
            L.isString(o) && y.push(`path=${o}`),
            L.isString(s) && y.push(`domain=${s}`),
            f === !0 && y.push("secure"),
            L.isString(d) && y.push(`SameSite=${d}`),
            (document.cookie = y.join("; "));
        },
        read(a) {
          if (typeof document > "u") return null;
          const u = document.cookie.match(
            new RegExp("(?:^|; )" + a + "=([^;]*)")
          );
          return u ? decodeURIComponent(u[1]) : null;
        },
        remove(a) {
          this.write(a, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function xE(a) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(a);
}
function zE(a, u) {
  return u ? a.replace(/\/?\/$/, "") + "/" + u.replace(/^\/+/, "") : a;
}
function iv(a, u, r) {
  let o = !xE(u);
  return a && (o || r == !1) ? zE(a, u) : u;
}
const Jy = (a) => (a instanceof Vt ? { ...a } : a);
function rn(a, u) {
  u = u || {};
  const r = {};
  function o(m, g, b, A) {
    return L.isPlainObject(m) && L.isPlainObject(g)
      ? L.merge.call({ caseless: A }, m, g)
      : L.isPlainObject(g)
      ? L.merge({}, g)
      : L.isArray(g)
      ? g.slice()
      : g;
  }
  function s(m, g, b, A) {
    if (L.isUndefined(g)) {
      if (!L.isUndefined(m)) return o(void 0, m, b, A);
    } else return o(m, g, b, A);
  }
  function f(m, g) {
    if (!L.isUndefined(g)) return o(void 0, g);
  }
  function d(m, g) {
    if (L.isUndefined(g)) {
      if (!L.isUndefined(m)) return o(void 0, m);
    } else return o(void 0, g);
  }
  function y(m, g, b) {
    if (b in u) return o(m, g);
    if (b in a) return o(void 0, m);
  }
  const p = {
    url: f,
    method: f,
    data: f,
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
    validateStatus: y,
    headers: (m, g, b) => s(Jy(m), Jy(g), b, !0),
  };
  return (
    L.forEach(Object.keys({ ...a, ...u }), function (g) {
      const b = p[g] || s,
        A = b(a[g], u[g], g);
      (L.isUndefined(A) && b !== y) || (r[g] = A);
    }),
    r
  );
}
const rv = (a) => {
    const u = rn({}, a);
    let {
      data: r,
      withXSRFToken: o,
      xsrfHeaderName: s,
      xsrfCookieName: f,
      headers: d,
      auth: y,
    } = u;
    if (
      ((u.headers = d = Vt.from(d)),
      (u.url = tv(
        iv(u.baseURL, u.url, u.allowAbsoluteUrls),
        a.params,
        a.paramsSerializer
      )),
      y &&
        d.set(
          "Authorization",
          "Basic " +
            btoa(
              (y.username || "") +
                ":" +
                (y.password ? unescape(encodeURIComponent(y.password)) : "")
            )
        ),
      L.isFormData(r))
    ) {
      if (_t.hasStandardBrowserEnv || _t.hasStandardBrowserWebWorkerEnv)
        d.setContentType(void 0);
      else if (L.isFunction(r.getHeaders)) {
        const p = r.getHeaders(),
          m = ["content-type", "content-length"];
        Object.entries(p).forEach(([g, b]) => {
          m.includes(g.toLowerCase()) && d.set(g, b);
        });
      }
    }
    if (
      _t.hasStandardBrowserEnv &&
      (o && L.isFunction(o) && (o = o(u)), o || (o !== !1 && OE(u.url)))
    ) {
      const p = s && f && AE.read(f);
      p && d.set(s, p);
    }
    return u;
  },
  wE = typeof XMLHttpRequest < "u",
  DE =
    wE &&
    function (a) {
      return new Promise(function (r, o) {
        const s = rv(a);
        let f = s.data;
        const d = Vt.from(s.headers).normalize();
        let { responseType: y, onUploadProgress: p, onDownloadProgress: m } = s,
          g,
          b,
          A,
          D,
          O;
        function Y() {
          D && D(),
            O && O(),
            s.cancelToken && s.cancelToken.unsubscribe(g),
            s.signal && s.signal.removeEventListener("abort", g);
        }
        let H = new XMLHttpRequest();
        H.open(s.method.toUpperCase(), s.url, !0), (H.timeout = s.timeout);
        function Q() {
          if (!H) return;
          const W = Vt.from(
              "getAllResponseHeaders" in H && H.getAllResponseHeaders()
            ),
            fe = {
              data:
                !y || y === "text" || y === "json"
                  ? H.responseText
                  : H.response,
              status: H.status,
              statusText: H.statusText,
              headers: W,
              config: a,
              request: H,
            };
          uv(
            function (z) {
              r(z), Y();
            },
            function (z) {
              o(z), Y();
            },
            fe
          ),
            (H = null);
        }
        "onloadend" in H
          ? (H.onloadend = Q)
          : (H.onreadystatechange = function () {
              !H ||
                H.readyState !== 4 ||
                (H.status === 0 &&
                  !(H.responseURL && H.responseURL.indexOf("file:") === 0)) ||
                setTimeout(Q);
            }),
          (H.onabort = function () {
            H &&
              (o(new Re("Request aborted", Re.ECONNABORTED, a, H)), (H = null));
          }),
          (H.onerror = function (me) {
            const fe = me && me.message ? me.message : "Network Error",
              ve = new Re(fe, Re.ERR_NETWORK, a, H);
            (ve.event = me || null), o(ve), (H = null);
          }),
          (H.ontimeout = function () {
            let me = s.timeout
              ? "timeout of " + s.timeout + "ms exceeded"
              : "timeout exceeded";
            const fe = s.transitional || lv;
            s.timeoutErrorMessage && (me = s.timeoutErrorMessage),
              o(
                new Re(
                  me,
                  fe.clarifyTimeoutError ? Re.ETIMEDOUT : Re.ECONNABORTED,
                  a,
                  H
                )
              ),
              (H = null);
          }),
          f === void 0 && d.setContentType(null),
          "setRequestHeader" in H &&
            L.forEach(d.toJSON(), function (me, fe) {
              H.setRequestHeader(fe, me);
            }),
          L.isUndefined(s.withCredentials) ||
            (H.withCredentials = !!s.withCredentials),
          y && y !== "json" && (H.responseType = s.responseType),
          m && (([A, O] = Fr(m, !0)), H.addEventListener("progress", A)),
          p &&
            H.upload &&
            (([b, D] = Fr(p)),
            H.upload.addEventListener("progress", b),
            H.upload.addEventListener("loadend", D)),
          (s.cancelToken || s.signal) &&
            ((g = (W) => {
              H &&
                (o(!W || W.type ? new eu(null, a, H) : W),
                H.abort(),
                (H = null));
            }),
            s.cancelToken && s.cancelToken.subscribe(g),
            s.signal &&
              (s.signal.aborted ? g() : s.signal.addEventListener("abort", g)));
        const K = EE(s.url);
        if (K && _t.protocols.indexOf(K) === -1) {
          o(new Re("Unsupported protocol " + K + ":", Re.ERR_BAD_REQUEST, a));
          return;
        }
        H.send(f || null);
      });
    },
  CE = (a, u) => {
    const { length: r } = (a = a ? a.filter(Boolean) : []);
    if (u || r) {
      let o = new AbortController(),
        s;
      const f = function (m) {
        if (!s) {
          (s = !0), y();
          const g = m instanceof Error ? m : this.reason;
          o.abort(
            g instanceof Re ? g : new eu(g instanceof Error ? g.message : g)
          );
        }
      };
      let d =
        u &&
        setTimeout(() => {
          (d = null), f(new Re(`timeout ${u} of ms exceeded`, Re.ETIMEDOUT));
        }, u);
      const y = () => {
        a &&
          (d && clearTimeout(d),
          (d = null),
          a.forEach((m) => {
            m.unsubscribe
              ? m.unsubscribe(f)
              : m.removeEventListener("abort", f);
          }),
          (a = null));
      };
      a.forEach((m) => m.addEventListener("abort", f));
      const { signal: p } = o;
      return (p.unsubscribe = () => L.asap(y)), p;
    }
  },
  _E = function* (a, u) {
    let r = a.byteLength;
    if (r < u) {
      yield a;
      return;
    }
    let o = 0,
      s;
    for (; o < r; ) (s = o + u), yield a.slice(o, s), (o = s);
  },
  ME = async function* (a, u) {
    for await (const r of UE(a)) yield* _E(r, u);
  },
  UE = async function* (a) {
    if (a[Symbol.asyncIterator]) {
      yield* a;
      return;
    }
    const u = a.getReader();
    try {
      for (;;) {
        const { done: r, value: o } = await u.read();
        if (r) break;
        yield o;
      }
    } finally {
      await u.cancel();
    }
  },
  Fy = (a, u, r, o) => {
    const s = ME(a, u);
    let f = 0,
      d,
      y = (p) => {
        d || ((d = !0), o && o(p));
      };
    return new ReadableStream(
      {
        async pull(p) {
          try {
            const { done: m, value: g } = await s.next();
            if (m) {
              y(), p.close();
              return;
            }
            let b = g.byteLength;
            if (r) {
              let A = (f += b);
              r(A);
            }
            p.enqueue(new Uint8Array(g));
          } catch (m) {
            throw (y(m), m);
          }
        },
        cancel(p) {
          return y(p), s.return();
        },
      },
      { highWaterMark: 2 }
    );
  },
  $y = 64 * 1024,
  { isFunction: Hr } = L,
  NE = (({ Request: a, Response: u }) => ({ Request: a, Response: u }))(
    L.global
  ),
  { ReadableStream: ky, TextEncoder: Wy } = L.global,
  Py = (a, ...u) => {
    try {
      return !!a(...u);
    } catch {
      return !1;
    }
  },
  jE = (a) => {
    a = L.merge.call({ skipUndefined: !0 }, NE, a);
    const { fetch: u, Request: r, Response: o } = a,
      s = u ? Hr(u) : typeof fetch == "function",
      f = Hr(r),
      d = Hr(o);
    if (!s) return !1;
    const y = s && Hr(ky),
      p =
        s &&
        (typeof Wy == "function"
          ? (
              (O) => (Y) =>
                O.encode(Y)
            )(new Wy())
          : async (O) => new Uint8Array(await new r(O).arrayBuffer())),
      m =
        f &&
        y &&
        Py(() => {
          let O = !1;
          const Y = new r(_t.origin, {
            body: new ky(),
            method: "POST",
            get duplex() {
              return (O = !0), "half";
            },
          }).headers.has("Content-Type");
          return O && !Y;
        }),
      g = d && y && Py(() => L.isReadableStream(new o("").body)),
      b = { stream: g && ((O) => O.body) };
    s &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((O) => {
        !b[O] &&
          (b[O] = (Y, H) => {
            let Q = Y && Y[O];
            if (Q) return Q.call(Y);
            throw new Re(
              `Response type '${O}' is not supported`,
              Re.ERR_NOT_SUPPORT,
              H
            );
          });
      });
    const A = async (O) => {
        if (O == null) return 0;
        if (L.isBlob(O)) return O.size;
        if (L.isSpecCompliantForm(O))
          return (
            await new r(_t.origin, { method: "POST", body: O }).arrayBuffer()
          ).byteLength;
        if (L.isArrayBufferView(O) || L.isArrayBuffer(O)) return O.byteLength;
        if ((L.isURLSearchParams(O) && (O = O + ""), L.isString(O)))
          return (await p(O)).byteLength;
      },
      D = async (O, Y) => {
        const H = L.toFiniteNumber(O.getContentLength());
        return H ?? A(Y);
      };
    return async (O) => {
      let {
          url: Y,
          method: H,
          data: Q,
          signal: K,
          cancelToken: W,
          timeout: me,
          onDownloadProgress: fe,
          onUploadProgress: ve,
          responseType: z,
          headers: ae,
          withCredentials: pe = "same-origin",
          fetchOptions: qe,
        } = rv(O),
        xe = u || fetch;
      z = z ? (z + "").toLowerCase() : "text";
      let ze = CE([K, W && W.toAbortSignal()], me),
        ke = null;
      const we =
        ze &&
        ze.unsubscribe &&
        (() => {
          ze.unsubscribe();
        });
      let Ee;
      try {
        if (
          ve &&
          m &&
          H !== "get" &&
          H !== "head" &&
          (Ee = await D(ae, Q)) !== 0
        ) {
          let T = new r(Y, { method: "POST", body: Q, duplex: "half" }),
            q;
          if (
            (L.isFormData(Q) &&
              (q = T.headers.get("content-type")) &&
              ae.setContentType(q),
            T.body)
          ) {
            const [F, P] = Zy(Ee, Fr(Ky(ve)));
            Q = Fy(T.body, $y, F, P);
          }
        }
        L.isString(pe) || (pe = pe ? "include" : "omit");
        const M = f && "credentials" in r.prototype,
          J = {
            ...qe,
            signal: ze,
            method: H.toUpperCase(),
            headers: ae.normalize().toJSON(),
            body: Q,
            duplex: "half",
            credentials: M ? pe : void 0,
          };
        ke = f && new r(Y, J);
        let $ = await (f ? xe(ke, qe) : xe(Y, J));
        const ye = g && (z === "stream" || z === "response");
        if (g && (fe || (ye && we))) {
          const T = {};
          ["status", "statusText", "headers"].forEach((ie) => {
            T[ie] = $[ie];
          });
          const q = L.toFiniteNumber($.headers.get("content-length")),
            [F, P] = (fe && Zy(q, Fr(Ky(fe), !0))) || [];
          $ = new o(
            Fy($.body, $y, F, () => {
              P && P(), we && we();
            }),
            T
          );
        }
        z = z || "text";
        let be = await b[L.findKey(b, z) || "text"]($, O);
        return (
          !ye && we && we(),
          await new Promise((T, q) => {
            uv(T, q, {
              data: be,
              headers: Vt.from($.headers),
              status: $.status,
              statusText: $.statusText,
              config: O,
              request: ke,
            });
          })
        );
      } catch (M) {
        throw (
          (we && we(),
          M && M.name === "TypeError" && /Load failed|fetch/i.test(M.message)
            ? Object.assign(new Re("Network Error", Re.ERR_NETWORK, O, ke), {
                cause: M.cause || M,
              })
            : Re.from(M, M && M.code, O, ke))
        );
      }
    };
  },
  LE = new Map(),
  ov = (a) => {
    let u = (a && a.env) || {};
    const { fetch: r, Request: o, Response: s } = u,
      f = [o, s, r];
    let d = f.length,
      y = d,
      p,
      m,
      g = LE;
    for (; y--; )
      (p = f[y]),
        (m = g.get(p)),
        m === void 0 && g.set(p, (m = y ? new Map() : jE(u))),
        (g = m);
    return m;
  };
ov();
const pf = { http: I1, xhr: DE, fetch: { get: ov } };
L.forEach(pf, (a, u) => {
  if (a) {
    try {
      Object.defineProperty(a, "name", { value: u });
    } catch {}
    Object.defineProperty(a, "adapterName", { value: u });
  }
});
const Iy = (a) => `- ${a}`,
  HE = (a) => L.isFunction(a) || a === null || a === !1;
function BE(a, u) {
  a = L.isArray(a) ? a : [a];
  const { length: r } = a;
  let o, s;
  const f = {};
  for (let d = 0; d < r; d++) {
    o = a[d];
    let y;
    if (
      ((s = o),
      !HE(o) && ((s = pf[(y = String(o)).toLowerCase()]), s === void 0))
    )
      throw new Re(`Unknown adapter '${y}'`);
    if (s && (L.isFunction(s) || (s = s.get(u)))) break;
    f[y || "#" + d] = s;
  }
  if (!s) {
    const d = Object.entries(f).map(
      ([p, m]) =>
        `adapter ${p} ` +
        (m === !1
          ? "is not supported by the environment"
          : "is not available in the build")
    );
    let y = r
      ? d.length > 1
        ? `since :
` +
          d.map(Iy).join(`
`)
        : " " + Iy(d[0])
      : "as no adapter specified";
    throw new Re(
      "There is no suitable adapter to dispatch the request " + y,
      "ERR_NOT_SUPPORT"
    );
  }
  return s;
}
const cv = { getAdapter: BE, adapters: pf };
function Us(a) {
  if (
    (a.cancelToken && a.cancelToken.throwIfRequested(),
    a.signal && a.signal.aborted)
  )
    throw new eu(null, a);
}
function ep(a) {
  return (
    Us(a),
    (a.headers = Vt.from(a.headers)),
    (a.data = Ms.call(a, a.transformRequest)),
    ["post", "put", "patch"].indexOf(a.method) !== -1 &&
      a.headers.setContentType("application/x-www-form-urlencoded", !1),
    cv
      .getAdapter(
        a.adapter || vi.adapter,
        a
      )(a)
      .then(
        function (o) {
          return (
            Us(a),
            (o.data = Ms.call(a, a.transformResponse, o)),
            (o.headers = Vt.from(o.headers)),
            o
          );
        },
        function (o) {
          return (
            nv(o) ||
              (Us(a),
              o &&
                o.response &&
                ((o.response.data = Ms.call(
                  a,
                  a.transformResponse,
                  o.response
                )),
                (o.response.headers = Vt.from(o.response.headers)))),
            Promise.reject(o)
          );
        }
      )
  );
}
const sv = "1.13.2",
  uo = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (a, u) => {
    uo[a] = function (o) {
      return typeof o === a || "a" + (u < 1 ? "n " : " ") + a;
    };
  }
);
const tp = {};
uo.transitional = function (u, r, o) {
  function s(f, d) {
    return (
      "[Axios v" +
      sv +
      "] Transitional option '" +
      f +
      "'" +
      d +
      (o ? ". " + o : "")
    );
  }
  return (f, d, y) => {
    if (u === !1)
      throw new Re(
        s(d, " has been removed" + (r ? " in " + r : "")),
        Re.ERR_DEPRECATED
      );
    return (
      r &&
        !tp[d] &&
        ((tp[d] = !0),
        console.warn(
          s(
            d,
            " has been deprecated since v" +
              r +
              " and will be removed in the near future"
          )
        )),
      u ? u(f, d, y) : !0
    );
  };
};
uo.spelling = function (u) {
  return (r, o) => (console.warn(`${o} is likely a misspelling of ${u}`), !0);
};
function qE(a, u, r) {
  if (typeof a != "object")
    throw new Re("options must be an object", Re.ERR_BAD_OPTION_VALUE);
  const o = Object.keys(a);
  let s = o.length;
  for (; s-- > 0; ) {
    const f = o[s],
      d = u[f];
    if (d) {
      const y = a[f],
        p = y === void 0 || d(y, f, a);
      if (p !== !0)
        throw new Re("option " + f + " must be " + p, Re.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0) throw new Re("Unknown option " + f, Re.ERR_BAD_OPTION);
  }
}
const Zr = { assertOptions: qE, validators: uo },
  Dl = Zr.validators;
let un = class {
  constructor(u) {
    (this.defaults = u || {}),
      (this.interceptors = { request: new Vy(), response: new Vy() });
  }
  async request(u, r) {
    try {
      return await this._request(u, r);
    } catch (o) {
      if (o instanceof Error) {
        let s = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(s)
          : (s = new Error());
        const f = s.stack ? s.stack.replace(/^.+\n/, "") : "";
        try {
          o.stack
            ? f &&
              !String(o.stack).endsWith(f.replace(/^.+\n.+\n/, "")) &&
              (o.stack +=
                `
` + f)
            : (o.stack = f);
        } catch {}
      }
      throw o;
    }
  }
  _request(u, r) {
    typeof u == "string" ? ((r = r || {}), (r.url = u)) : (r = u || {}),
      (r = rn(this.defaults, r));
    const { transitional: o, paramsSerializer: s, headers: f } = r;
    o !== void 0 &&
      Zr.assertOptions(
        o,
        {
          silentJSONParsing: Dl.transitional(Dl.boolean),
          forcedJSONParsing: Dl.transitional(Dl.boolean),
          clarifyTimeoutError: Dl.transitional(Dl.boolean),
        },
        !1
      ),
      s != null &&
        (L.isFunction(s)
          ? (r.paramsSerializer = { serialize: s })
          : Zr.assertOptions(
              s,
              { encode: Dl.function, serialize: Dl.function },
              !0
            )),
      r.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (r.allowAbsoluteUrls = !0)),
      Zr.assertOptions(
        r,
        {
          baseUrl: Dl.spelling("baseURL"),
          withXsrfToken: Dl.spelling("withXSRFToken"),
        },
        !0
      ),
      (r.method = (r.method || this.defaults.method || "get").toLowerCase());
    let d = f && L.merge(f.common, f[r.method]);
    f &&
      L.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (O) => {
          delete f[O];
        }
      ),
      (r.headers = Vt.concat(d, f));
    const y = [];
    let p = !0;
    this.interceptors.request.forEach(function (Y) {
      (typeof Y.runWhen == "function" && Y.runWhen(r) === !1) ||
        ((p = p && Y.synchronous), y.unshift(Y.fulfilled, Y.rejected));
    });
    const m = [];
    this.interceptors.response.forEach(function (Y) {
      m.push(Y.fulfilled, Y.rejected);
    });
    let g,
      b = 0,
      A;
    if (!p) {
      const O = [ep.bind(this), void 0];
      for (
        O.unshift(...y), O.push(...m), A = O.length, g = Promise.resolve(r);
        b < A;

      )
        g = g.then(O[b++], O[b++]);
      return g;
    }
    A = y.length;
    let D = r;
    for (; b < A; ) {
      const O = y[b++],
        Y = y[b++];
      try {
        D = O(D);
      } catch (H) {
        Y.call(this, H);
        break;
      }
    }
    try {
      g = ep.call(this, D);
    } catch (O) {
      return Promise.reject(O);
    }
    for (b = 0, A = m.length; b < A; ) g = g.then(m[b++], m[b++]);
    return g;
  }
  getUri(u) {
    u = rn(this.defaults, u);
    const r = iv(u.baseURL, u.url, u.allowAbsoluteUrls);
    return tv(r, u.params, u.paramsSerializer);
  }
};
L.forEach(["delete", "get", "head", "options"], function (u) {
  un.prototype[u] = function (r, o) {
    return this.request(
      rn(o || {}, { method: u, url: r, data: (o || {}).data })
    );
  };
});
L.forEach(["post", "put", "patch"], function (u) {
  function r(o) {
    return function (f, d, y) {
      return this.request(
        rn(y || {}, {
          method: u,
          headers: o ? { "Content-Type": "multipart/form-data" } : {},
          url: f,
          data: d,
        })
      );
    };
  }
  (un.prototype[u] = r()), (un.prototype[u + "Form"] = r(!0));
});
let YE = class fv {
  constructor(u) {
    if (typeof u != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function (f) {
      r = f;
    });
    const o = this;
    this.promise.then((s) => {
      if (!o._listeners) return;
      let f = o._listeners.length;
      for (; f-- > 0; ) o._listeners[f](s);
      o._listeners = null;
    }),
      (this.promise.then = (s) => {
        let f;
        const d = new Promise((y) => {
          o.subscribe(y), (f = y);
        }).then(s);
        return (
          (d.cancel = function () {
            o.unsubscribe(f);
          }),
          d
        );
      }),
      u(function (f, d, y) {
        o.reason || ((o.reason = new eu(f, d, y)), r(o.reason));
      });
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(u) {
    if (this.reason) {
      u(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(u) : (this._listeners = [u]);
  }
  unsubscribe(u) {
    if (!this._listeners) return;
    const r = this._listeners.indexOf(u);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const u = new AbortController(),
      r = (o) => {
        u.abort(o);
      };
    return (
      this.subscribe(r),
      (u.signal.unsubscribe = () => this.unsubscribe(r)),
      u.signal
    );
  }
  static source() {
    let u;
    return {
      token: new fv(function (s) {
        u = s;
      }),
      cancel: u,
    };
  }
};
function GE(a) {
  return function (r) {
    return a.apply(null, r);
  };
}
function XE(a) {
  return L.isObject(a) && a.isAxiosError === !0;
}
const Fs = {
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
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(Fs).forEach(([a, u]) => {
  Fs[u] = a;
});
function dv(a) {
  const u = new un(a),
    r = Vp(un.prototype.request, u);
  return (
    L.extend(r, un.prototype, u, { allOwnKeys: !0 }),
    L.extend(r, u, null, { allOwnKeys: !0 }),
    (r.create = function (s) {
      return dv(rn(a, s));
    }),
    r
  );
}
const tt = dv(vi);
tt.Axios = un;
tt.CanceledError = eu;
tt.CancelToken = YE;
tt.isCancel = nv;
tt.VERSION = sv;
tt.toFormData = no;
tt.AxiosError = Re;
tt.Cancel = tt.CanceledError;
tt.all = function (u) {
  return Promise.all(u);
};
tt.spread = GE;
tt.isAxiosError = XE;
tt.mergeConfig = rn;
tt.AxiosHeaders = Vt;
tt.formToJSON = (a) => av(L.isHTMLForm(a) ? new FormData(a) : a);
tt.getAdapter = cv.getAdapter;
tt.HttpStatusCode = Fs;
tt.default = tt;
const {
  Axios: CT,
  AxiosError: _T,
  CanceledError: MT,
  isCancel: UT,
  CancelToken: NT,
  VERSION: jT,
  all: LT,
  Cancel: HT,
  isAxiosError: BT,
  spread: qT,
  toFormData: YT,
  AxiosHeaders: GT,
  HttpStatusCode: XT,
  formToJSON: VT,
  getAdapter: QT,
  mergeConfig: ZT,
} = tt;
var hv = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  lp = Mt.createContext && Mt.createContext(hv),
  VE = ["attr", "size", "title"];
function QE(a, u) {
  if (a == null) return {};
  var r = ZE(a, u),
    o,
    s;
  if (Object.getOwnPropertySymbols) {
    var f = Object.getOwnPropertySymbols(a);
    for (s = 0; s < f.length; s++)
      (o = f[s]),
        !(u.indexOf(o) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(a, o) &&
          (r[o] = a[o]);
  }
  return r;
}
function ZE(a, u) {
  if (a == null) return {};
  var r = {};
  for (var o in a)
    if (Object.prototype.hasOwnProperty.call(a, o)) {
      if (u.indexOf(o) >= 0) continue;
      r[o] = a[o];
    }
  return r;
}
function $r() {
  return (
    ($r = Object.assign
      ? Object.assign.bind()
      : function (a) {
          for (var u = 1; u < arguments.length; u++) {
            var r = arguments[u];
            for (var o in r)
              Object.prototype.hasOwnProperty.call(r, o) && (a[o] = r[o]);
          }
          return a;
        }),
    $r.apply(this, arguments)
  );
}
function ap(a, u) {
  var r = Object.keys(a);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(a);
    u &&
      (o = o.filter(function (s) {
        return Object.getOwnPropertyDescriptor(a, s).enumerable;
      })),
      r.push.apply(r, o);
  }
  return r;
}
function kr(a) {
  for (var u = 1; u < arguments.length; u++) {
    var r = arguments[u] != null ? arguments[u] : {};
    u % 2
      ? ap(Object(r), !0).forEach(function (o) {
          KE(a, o, r[o]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(r))
      : ap(Object(r)).forEach(function (o) {
          Object.defineProperty(a, o, Object.getOwnPropertyDescriptor(r, o));
        });
  }
  return a;
}
function KE(a, u, r) {
  return (
    (u = JE(u)),
    u in a
      ? Object.defineProperty(a, u, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (a[u] = r),
    a
  );
}
function JE(a) {
  var u = FE(a, "string");
  return typeof u == "symbol" ? u : u + "";
}
function FE(a, u) {
  if (typeof a != "object" || !a) return a;
  var r = a[Symbol.toPrimitive];
  if (r !== void 0) {
    var o = r.call(a, u);
    if (typeof o != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (u === "string" ? String : Number)(a);
}
function mv(a) {
  return (
    a &&
    a.map((u, r) =>
      Mt.createElement(u.tag, kr({ key: r }, u.attr), mv(u.child))
    )
  );
}
function yv(a) {
  return (u) =>
    Mt.createElement($E, $r({ attr: kr({}, a.attr) }, u), mv(a.child));
}
function $E(a) {
  var u = (r) => {
    var { attr: o, size: s, title: f } = a,
      d = QE(a, VE),
      y = s || r.size || "1em",
      p;
    return (
      r.className && (p = r.className),
      a.className && (p = (p ? p + " " : "") + a.className),
      Mt.createElement(
        "svg",
        $r(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          r.attr,
          o,
          d,
          {
            className: p,
            style: kr(kr({ color: a.color || r.color }, r.style), a.style),
            height: y,
            width: y,
            xmlns: "http://www.w3.org/2000/svg",
          }
        ),
        f && Mt.createElement("title", null, f),
        a.children
      )
    );
  };
  return lp !== void 0
    ? Mt.createElement(lp.Consumer, null, (r) => u(r))
    : u(hv);
}
function kE(a) {
  return yv({
    attr: { viewBox: "0 0 384 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7L86.6 329.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128z",
        },
        child: [],
      },
    ],
  })(a);
}
function WE(a) {
  return yv({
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
  })(a);
}
var Ns, np;
function PE() {
  if (np) return Ns;
  np = 1;
  var a = typeof Element < "u",
    u = typeof Map == "function",
    r = typeof Set == "function",
    o = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
  function s(f, d) {
    if (f === d) return !0;
    if (f && d && typeof f == "object" && typeof d == "object") {
      if (f.constructor !== d.constructor) return !1;
      var y, p, m;
      if (Array.isArray(f)) {
        if (((y = f.length), y != d.length)) return !1;
        for (p = y; p-- !== 0; ) if (!s(f[p], d[p])) return !1;
        return !0;
      }
      var g;
      if (u && f instanceof Map && d instanceof Map) {
        if (f.size !== d.size) return !1;
        for (g = f.entries(); !(p = g.next()).done; )
          if (!d.has(p.value[0])) return !1;
        for (g = f.entries(); !(p = g.next()).done; )
          if (!s(p.value[1], d.get(p.value[0]))) return !1;
        return !0;
      }
      if (r && f instanceof Set && d instanceof Set) {
        if (f.size !== d.size) return !1;
        for (g = f.entries(); !(p = g.next()).done; )
          if (!d.has(p.value[0])) return !1;
        return !0;
      }
      if (o && ArrayBuffer.isView(f) && ArrayBuffer.isView(d)) {
        if (((y = f.length), y != d.length)) return !1;
        for (p = y; p-- !== 0; ) if (f[p] !== d[p]) return !1;
        return !0;
      }
      if (f.constructor === RegExp)
        return f.source === d.source && f.flags === d.flags;
      if (
        f.valueOf !== Object.prototype.valueOf &&
        typeof f.valueOf == "function" &&
        typeof d.valueOf == "function"
      )
        return f.valueOf() === d.valueOf();
      if (
        f.toString !== Object.prototype.toString &&
        typeof f.toString == "function" &&
        typeof d.toString == "function"
      )
        return f.toString() === d.toString();
      if (((m = Object.keys(f)), (y = m.length), y !== Object.keys(d).length))
        return !1;
      for (p = y; p-- !== 0; )
        if (!Object.prototype.hasOwnProperty.call(d, m[p])) return !1;
      if (a && f instanceof Element) return !1;
      for (p = y; p-- !== 0; )
        if (
          !(
            (m[p] === "_owner" || m[p] === "__v" || m[p] === "__o") &&
            f.$$typeof
          ) &&
          !s(f[m[p]], d[m[p]])
        )
          return !1;
      return !0;
    }
    return f !== f && d !== d;
  }
  return (
    (Ns = function (d, y) {
      try {
        return s(d, y);
      } catch (p) {
        if ((p.message || "").match(/stack|recursion/i))
          return (
            console.warn("react-fast-compare cannot handle circular refs"), !1
          );
        throw p;
      }
    }),
    Ns
  );
}
var IE = PE();
const eT = Wr(IE);
var js, up;
function tT() {
  if (up) return js;
  up = 1;
  var a = function (u, r, o, s, f, d, y, p) {
    if (!u) {
      var m;
      if (r === void 0)
        m = new Error(
          "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings."
        );
      else {
        var g = [o, s, f, d, y, p],
          b = 0;
        (m = new Error(
          r.replace(/%s/g, function () {
            return g[b++];
          })
        )),
          (m.name = "Invariant Violation");
      }
      throw ((m.framesToPop = 1), m);
    }
  };
  return (js = a), js;
}
var lT = tT();
const ip = Wr(lT);
var Ls, rp;
function aT() {
  return (
    rp ||
      ((rp = 1),
      (Ls = function (u, r, o, s) {
        var f = o ? o.call(s, u, r) : void 0;
        if (f !== void 0) return !!f;
        if (u === r) return !0;
        if (typeof u != "object" || !u || typeof r != "object" || !r) return !1;
        var d = Object.keys(u),
          y = Object.keys(r);
        if (d.length !== y.length) return !1;
        for (
          var p = Object.prototype.hasOwnProperty.bind(r), m = 0;
          m < d.length;
          m++
        ) {
          var g = d[m];
          if (!p(g)) return !1;
          var b = u[g],
            A = r[g];
          if (
            ((f = o ? o.call(s, b, A, g) : void 0),
            f === !1 || (f === void 0 && b !== A))
          )
            return !1;
        }
        return !0;
      })),
    Ls
  );
}
var nT = aT();
const uT = Wr(nT);
var pv = ((a) => (
    (a.BASE = "base"),
    (a.BODY = "body"),
    (a.HEAD = "head"),
    (a.HTML = "html"),
    (a.LINK = "link"),
    (a.META = "meta"),
    (a.NOSCRIPT = "noscript"),
    (a.SCRIPT = "script"),
    (a.STYLE = "style"),
    (a.TITLE = "title"),
    (a.FRAGMENT = "Symbol(react.fragment)"),
    a
  ))(pv || {}),
  Hs = {
    link: { rel: ["amphtml", "canonical", "alternate"] },
    script: { type: ["application/ld+json"] },
    meta: {
      charset: "",
      name: ["generator", "robots", "description"],
      property: [
        "og:type",
        "og:title",
        "og:url",
        "og:image",
        "og:image:alt",
        "og:description",
        "twitter:url",
        "twitter:title",
        "twitter:description",
        "twitter:image",
        "twitter:image:alt",
        "twitter:card",
        "twitter:site",
      ],
    },
  },
  op = Object.values(pv),
  vf = {
    accesskey: "accessKey",
    charset: "charSet",
    class: "className",
    contenteditable: "contentEditable",
    contextmenu: "contextMenu",
    "http-equiv": "httpEquiv",
    itemprop: "itemProp",
    tabindex: "tabIndex",
  },
  iT = Object.entries(vf).reduce((a, [u, r]) => ((a[r] = u), a), {}),
  Tl = "data-rh",
  kn = {
    DEFAULT_TITLE: "defaultTitle",
    DEFER: "defer",
    ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
    ON_CHANGE_CLIENT_STATE: "onChangeClientState",
    TITLE_TEMPLATE: "titleTemplate",
    PRIORITIZE_SEO_TAGS: "prioritizeSeoTags",
  },
  Wn = (a, u) => {
    for (let r = a.length - 1; r >= 0; r -= 1) {
      const o = a[r];
      if (Object.prototype.hasOwnProperty.call(o, u)) return o[u];
    }
    return null;
  },
  rT = (a) => {
    let u = Wn(a, "title");
    const r = Wn(a, kn.TITLE_TEMPLATE);
    if ((Array.isArray(u) && (u = u.join("")), r && u))
      return r.replace(/%s/g, () => u);
    const o = Wn(a, kn.DEFAULT_TITLE);
    return u || o || void 0;
  },
  oT = (a) => Wn(a, kn.ON_CHANGE_CLIENT_STATE) || (() => {}),
  Bs = (a, u) =>
    u
      .filter((r) => typeof r[a] < "u")
      .map((r) => r[a])
      .reduce((r, o) => ({ ...r, ...o }), {}),
  cT = (a, u) =>
    u
      .filter((r) => typeof r.base < "u")
      .map((r) => r.base)
      .reverse()
      .reduce((r, o) => {
        if (!r.length) {
          const s = Object.keys(o);
          for (let f = 0; f < s.length; f += 1) {
            const y = s[f].toLowerCase();
            if (a.indexOf(y) !== -1 && o[y]) return r.concat(o);
          }
        }
        return r;
      }, []),
  sT = (a) => console && typeof console.warn == "function" && console.warn(a),
  ti = (a, u, r) => {
    const o = {};
    return r
      .filter((s) =>
        Array.isArray(s[a])
          ? !0
          : (typeof s[a] < "u" &&
              sT(
                `Helmet: ${a} should be of type "Array". Instead found type "${typeof s[
                  a
                ]}"`
              ),
            !1)
      )
      .map((s) => s[a])
      .reverse()
      .reduce((s, f) => {
        const d = {};
        f.filter((p) => {
          let m;
          const g = Object.keys(p);
          for (let A = 0; A < g.length; A += 1) {
            const D = g[A],
              O = D.toLowerCase();
            u.indexOf(O) !== -1 &&
              !(m === "rel" && p[m].toLowerCase() === "canonical") &&
              !(O === "rel" && p[O].toLowerCase() === "stylesheet") &&
              (m = O),
              u.indexOf(D) !== -1 &&
                (D === "innerHTML" || D === "cssText" || D === "itemprop") &&
                (m = D);
          }
          if (!m || !p[m]) return !1;
          const b = p[m].toLowerCase();
          return (
            o[m] || (o[m] = {}),
            d[m] || (d[m] = {}),
            o[m][b] ? !1 : ((d[m][b] = !0), !0)
          );
        })
          .reverse()
          .forEach((p) => s.push(p));
        const y = Object.keys(d);
        for (let p = 0; p < y.length; p += 1) {
          const m = y[p],
            g = { ...o[m], ...d[m] };
          o[m] = g;
        }
        return s;
      }, [])
      .reverse();
  },
  fT = (a, u) => {
    if (Array.isArray(a) && a.length) {
      for (let r = 0; r < a.length; r += 1) if (a[r][u]) return !0;
    }
    return !1;
  },
  dT = (a) => ({
    baseTag: cT(["href"], a),
    bodyAttributes: Bs("bodyAttributes", a),
    defer: Wn(a, kn.DEFER),
    encode: Wn(a, kn.ENCODE_SPECIAL_CHARACTERS),
    htmlAttributes: Bs("htmlAttributes", a),
    linkTags: ti("link", ["rel", "href"], a),
    metaTags: ti(
      "meta",
      ["name", "charset", "http-equiv", "property", "itemprop"],
      a
    ),
    noscriptTags: ti("noscript", ["innerHTML"], a),
    onChangeClientState: oT(a),
    scriptTags: ti("script", ["src", "innerHTML"], a),
    styleTags: ti("style", ["cssText"], a),
    title: rT(a),
    titleAttributes: Bs("titleAttributes", a),
    prioritizeSeoTags: fT(a, kn.PRIORITIZE_SEO_TAGS),
  }),
  vv = (a) => (Array.isArray(a) ? a.join("") : a),
  hT = (a, u) => {
    const r = Object.keys(a);
    for (let o = 0; o < r.length; o += 1)
      if (u[r[o]] && u[r[o]].includes(a[r[o]])) return !0;
    return !1;
  },
  qs = (a, u) =>
    Array.isArray(a)
      ? a.reduce(
          (r, o) => (hT(o, u) ? r.priority.push(o) : r.default.push(o), r),
          { priority: [], default: [] }
        )
      : { default: a, priority: [] },
  cp = (a, u) => ({ ...a, [u]: void 0 }),
  mT = ["noscript", "script", "style"],
  $s = (a, u = !0) =>
    u === !1
      ? String(a)
      : String(a)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#x27;"),
  gv = (a) =>
    Object.keys(a).reduce((u, r) => {
      const o = typeof a[r] < "u" ? `${r}="${a[r]}"` : `${r}`;
      return u ? `${u} ${o}` : o;
    }, ""),
  yT = (a, u, r, o) => {
    const s = gv(r),
      f = vv(u);
    return s
      ? `<${a} ${Tl}="true" ${s}>${$s(f, o)}</${a}>`
      : `<${a} ${Tl}="true">${$s(f, o)}</${a}>`;
  },
  pT = (a, u, r = !0) =>
    u.reduce((o, s) => {
      const f = s,
        d = Object.keys(f)
          .filter((m) => !(m === "innerHTML" || m === "cssText"))
          .reduce((m, g) => {
            const b = typeof f[g] > "u" ? g : `${g}="${$s(f[g], r)}"`;
            return m ? `${m} ${b}` : b;
          }, ""),
        y = f.innerHTML || f.cssText || "",
        p = mT.indexOf(a) === -1;
      return `${o}<${a} ${Tl}="true" ${d}${p ? "/>" : `>${y}</${a}>`}`;
    }, ""),
  bv = (a, u = {}) =>
    Object.keys(a).reduce((r, o) => {
      const s = vf[o];
      return (r[s || o] = a[o]), r;
    }, u),
  vT = (a, u, r) => {
    const o = { key: u, [Tl]: !0 },
      s = bv(r, o);
    return [Mt.createElement("title", s, u)];
  },
  Kr = (a, u) =>
    u.map((r, o) => {
      const s = { key: o, [Tl]: !0 };
      return (
        Object.keys(r).forEach((f) => {
          const y = vf[f] || f;
          if (y === "innerHTML" || y === "cssText") {
            const p = r.innerHTML || r.cssText;
            s.dangerouslySetInnerHTML = { __html: p };
          } else s[y] = r[f];
        }),
        Mt.createElement(a, s)
      );
    }),
  cl = (a, u, r = !0) => {
    switch (a) {
      case "title":
        return {
          toComponent: () => vT(a, u.title, u.titleAttributes),
          toString: () => yT(a, u.title, u.titleAttributes, r),
        };
      case "bodyAttributes":
      case "htmlAttributes":
        return { toComponent: () => bv(u), toString: () => gv(u) };
      default:
        return { toComponent: () => Kr(a, u), toString: () => pT(a, u, r) };
    }
  },
  gT = ({ metaTags: a, linkTags: u, scriptTags: r, encode: o }) => {
    const s = qs(a, Hs.meta),
      f = qs(u, Hs.link),
      d = qs(r, Hs.script);
    return {
      priorityMethods: {
        toComponent: () => [
          ...Kr("meta", s.priority),
          ...Kr("link", f.priority),
          ...Kr("script", d.priority),
        ],
        toString: () =>
          `${cl("meta", s.priority, o)} ${cl("link", f.priority, o)} ${cl(
            "script",
            d.priority,
            o
          )}`,
      },
      metaTags: s.default,
      linkTags: f.default,
      scriptTags: d.default,
    };
  },
  bT = (a) => {
    const {
      baseTag: u,
      bodyAttributes: r,
      encode: o = !0,
      htmlAttributes: s,
      noscriptTags: f,
      styleTags: d,
      title: y = "",
      titleAttributes: p,
      prioritizeSeoTags: m,
    } = a;
    let { linkTags: g, metaTags: b, scriptTags: A } = a,
      D = { toComponent: () => {}, toString: () => "" };
    return (
      m &&
        ({
          priorityMethods: D,
          linkTags: g,
          metaTags: b,
          scriptTags: A,
        } = gT(a)),
      {
        priority: D,
        base: cl("base", u, o),
        bodyAttributes: cl("bodyAttributes", r, o),
        htmlAttributes: cl("htmlAttributes", s, o),
        link: cl("link", g, o),
        meta: cl("meta", b, o),
        noscript: cl("noscript", f, o),
        script: cl("script", A, o),
        style: cl("style", d, o),
        title: cl("title", { title: y, titleAttributes: p }, o),
      }
    );
  },
  ks = bT,
  Br = [],
  Sv = !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  ),
  Ws = class {
    instances = [];
    canUseDOM = Sv;
    context;
    value = {
      setHelmet: (a) => {
        this.context.helmet = a;
      },
      helmetInstances: {
        get: () => (this.canUseDOM ? Br : this.instances),
        add: (a) => {
          (this.canUseDOM ? Br : this.instances).push(a);
        },
        remove: (a) => {
          const u = (this.canUseDOM ? Br : this.instances).indexOf(a);
          (this.canUseDOM ? Br : this.instances).splice(u, 1);
        },
      },
    };
    constructor(a, u) {
      (this.context = a),
        (this.canUseDOM = u || !1),
        u ||
          (a.helmet = ks({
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
          }));
    }
  },
  ST = {},
  Ev = Mt.createContext(ST),
  Tv = class Rv extends U.Component {
    static canUseDOM = Sv;
    helmetData;
    constructor(u) {
      super(u),
        (this.helmetData = new Ws(this.props.context || {}, Rv.canUseDOM));
    }
    render() {
      return Mt.createElement(
        Ev.Provider,
        { value: this.helmetData.value },
        this.props.children
      );
    }
  },
  Kn = (a, u) => {
    const r = document.head || document.querySelector("head"),
      o = r.querySelectorAll(`${a}[${Tl}]`),
      s = [].slice.call(o),
      f = [];
    let d;
    return (
      u &&
        u.length &&
        u.forEach((y) => {
          const p = document.createElement(a);
          for (const m in y)
            if (Object.prototype.hasOwnProperty.call(y, m))
              if (m === "innerHTML") p.innerHTML = y.innerHTML;
              else if (m === "cssText")
                p.styleSheet
                  ? (p.styleSheet.cssText = y.cssText)
                  : p.appendChild(document.createTextNode(y.cssText));
              else {
                const g = m,
                  b = typeof y[g] > "u" ? "" : y[g];
                p.setAttribute(m, b);
              }
          p.setAttribute(Tl, "true"),
            s.some((m, g) => ((d = g), p.isEqualNode(m)))
              ? s.splice(d, 1)
              : f.push(p);
        }),
      s.forEach((y) => y.parentNode?.removeChild(y)),
      f.forEach((y) => r.appendChild(y)),
      { oldTags: s, newTags: f }
    );
  },
  Ps = (a, u) => {
    const r = document.getElementsByTagName(a)[0];
    if (!r) return;
    const o = r.getAttribute(Tl),
      s = o ? o.split(",") : [],
      f = [...s],
      d = Object.keys(u);
    for (const y of d) {
      const p = u[y] || "";
      r.getAttribute(y) !== p && r.setAttribute(y, p),
        s.indexOf(y) === -1 && s.push(y);
      const m = f.indexOf(y);
      m !== -1 && f.splice(m, 1);
    }
    for (let y = f.length - 1; y >= 0; y -= 1) r.removeAttribute(f[y]);
    s.length === f.length
      ? r.removeAttribute(Tl)
      : r.getAttribute(Tl) !== d.join(",") && r.setAttribute(Tl, d.join(","));
  },
  ET = (a, u) => {
    typeof a < "u" && document.title !== a && (document.title = vv(a)),
      Ps("title", u);
  },
  sp = (a, u) => {
    const {
      baseTag: r,
      bodyAttributes: o,
      htmlAttributes: s,
      linkTags: f,
      metaTags: d,
      noscriptTags: y,
      onChangeClientState: p,
      scriptTags: m,
      styleTags: g,
      title: b,
      titleAttributes: A,
    } = a;
    Ps("body", o), Ps("html", s), ET(b, A);
    const D = {
        baseTag: Kn("base", r),
        linkTags: Kn("link", f),
        metaTags: Kn("meta", d),
        noscriptTags: Kn("noscript", y),
        scriptTags: Kn("script", m),
        styleTags: Kn("style", g),
      },
      O = {},
      Y = {};
    Object.keys(D).forEach((H) => {
      const { newTags: Q, oldTags: K } = D[H];
      Q.length && (O[H] = Q), K.length && (Y[H] = D[H].oldTags);
    }),
      u && u(),
      p(a, O, Y);
  },
  li = null,
  TT = (a) => {
    li && cancelAnimationFrame(li),
      a.defer
        ? (li = requestAnimationFrame(() => {
            sp(a, () => {
              li = null;
            });
          }))
        : (sp(a), (li = null));
  },
  RT = TT,
  fp = class extends U.Component {
    rendered = !1;
    shouldComponentUpdate(a) {
      return !uT(a, this.props);
    }
    componentDidUpdate() {
      this.emitChange();
    }
    componentWillUnmount() {
      const { helmetInstances: a } = this.props.context;
      a.remove(this), this.emitChange();
    }
    emitChange() {
      const { helmetInstances: a, setHelmet: u } = this.props.context;
      let r = null;
      const o = dT(
        a.get().map((s) => {
          const f = { ...s.props };
          return delete f.context, f;
        })
      );
      Tv.canUseDOM ? RT(o) : ks && (r = ks(o)), u(r);
    }
    init() {
      if (this.rendered) return;
      this.rendered = !0;
      const { helmetInstances: a } = this.props.context;
      a.add(this), this.emitChange();
    }
    render() {
      return this.init(), null;
    }
  },
  OT = class extends U.Component {
    static defaultProps = {
      defer: !0,
      encodeSpecialCharacters: !0,
      prioritizeSeoTags: !1,
    };
    shouldComponentUpdate(a) {
      return !eT(cp(this.props, "helmetData"), cp(a, "helmetData"));
    }
    mapNestedChildrenToProps(a, u) {
      if (!u) return null;
      switch (a.type) {
        case "script":
        case "noscript":
          return { innerHTML: u };
        case "style":
          return { cssText: u };
        default:
          throw new Error(
            `<${a.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`
          );
      }
    }
    flattenArrayTypeChildren(a, u, r, o) {
      return {
        ...u,
        [a.type]: [
          ...(u[a.type] || []),
          { ...r, ...this.mapNestedChildrenToProps(a, o) },
        ],
      };
    }
    mapObjectTypeChildren(a, u, r, o) {
      switch (a.type) {
        case "title":
          return { ...u, [a.type]: o, titleAttributes: { ...r } };
        case "body":
          return { ...u, bodyAttributes: { ...r } };
        case "html":
          return { ...u, htmlAttributes: { ...r } };
        default:
          return { ...u, [a.type]: { ...r } };
      }
    }
    mapArrayTypeChildrenToProps(a, u) {
      let r = { ...u };
      return (
        Object.keys(a).forEach((o) => {
          r = { ...r, [o]: a[o] };
        }),
        r
      );
    }
    warnOnInvalidChildren(a, u) {
      return (
        ip(
          op.some((r) => a.type === r),
          typeof a.type == "function"
            ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information."
            : `Only elements types ${op.join(
                ", "
              )} are allowed. Helmet does not support rendering <${
                a.type
              }> elements. Refer to our API for more information.`
        ),
        ip(
          !u ||
            typeof u == "string" ||
            (Array.isArray(u) && !u.some((r) => typeof r != "string")),
          `Helmet expects a string as a child of <${a.type}>. Did you forget to wrap your children in braces? ( <${a.type}>{\`\`}</${a.type}> ) Refer to our API for more information.`
        ),
        !0
      );
    }
    mapChildrenToProps(a, u) {
      let r = {};
      return (
        Mt.Children.forEach(a, (o) => {
          if (!o || !o.props) return;
          const { children: s, ...f } = o.props,
            d = Object.keys(f).reduce(
              (p, m) => ((p[iT[m] || m] = f[m]), p),
              {}
            );
          let { type: y } = o;
          switch (
            (typeof y == "symbol"
              ? (y = y.toString())
              : this.warnOnInvalidChildren(o, s),
            y)
          ) {
            case "Symbol(react.fragment)":
              u = this.mapChildrenToProps(s, u);
              break;
            case "link":
            case "meta":
            case "noscript":
            case "script":
            case "style":
              r = this.flattenArrayTypeChildren(o, r, d, s);
              break;
            default:
              u = this.mapObjectTypeChildren(o, u, d, s);
              break;
          }
        }),
        this.mapArrayTypeChildrenToProps(r, u)
      );
    }
    render() {
      const { children: a, ...u } = this.props;
      let r = { ...u },
        { helmetData: o } = u;
      if ((a && (r = this.mapChildrenToProps(a, r)), o && !(o instanceof Ws))) {
        const s = o;
        (o = new Ws(s.context, !0)), delete r.helmetData;
      }
      return o
        ? Mt.createElement(fp, { ...r, context: o.value })
        : Mt.createElement(Ev.Consumer, null, (s) =>
            Mt.createElement(fp, { ...r, context: s })
          );
    }
  };
const AT = () => {
  const [a, u] = U.useState(null),
    [r, o] = U.useState([]),
    [s, f] = U.useState(!0),
    [d, y] = U.useState(null),
    [p, m] = U.useState(4);
  return (
    U.useEffect(() => {
      (async () => {
        try {
          const b = await tt.get("https://www.in-group.iq/api/event-page");
          u(b.data?.data);
          const A = await tt.get("https://www.in-group.iq/api/events");
          o(A.data?.data || []), f(!1);
        } catch (b) {
          console.error("Error fetching events:", b),
            y("Failed to load events"),
            f(!1);
        }
      })();
    }, []),
    s
      ? oe.jsx("div", {
          className:
            "fixed inset-0 bg-white z-50 flex justify-center items-center",
          children: oe.jsx("div", {
            className:
              "w-16 h-16 border-4 border-[#005774] border-t-transparent rounded-full animate-spin",
          }),
        })
      : oe.jsxs(Tv, {
          children: [
            oe.jsxs(OT, {
              children: [
                oe.jsx("title", { children: a?.meta_title || "Events" }),
                oe.jsx("meta", {
                  name: "description",
                  content: a?.meta_description || "Our latest events",
                }),
              ],
            }),
            oe.jsxs("div", {
              className: "mt-[8rem] w-[92%] m-auto",
              children: [
                oe.jsx("h1", {
                  className: "text-[2rem] font-bold text-[#002F3C]",
                  children: "Events",
                }),
                oe.jsx("p", {
                  className: "text-[0.9rem] text-[#666666] w-[80%] mt-1",
                  children: a?.description,
                }),
                oe.jsx("div", {
                  className:
                    "grid lg:grid-cols-4 grid-cols-1 gap-[2rem] mt-[3rem]",
                  children: r.map((g) =>
                    oe.jsx(
                      df,
                      {
                        to: `/event/${g.id}`,
                        children: oe.jsxs("div", {
                          style: { boxShadow: "0px 0px 4px 0px #00000040" },
                          className: "w-full h-[19rem] relative rounded-md",
                          children: [
                            oe.jsx("img", {
                              className: "w-full h-[9rem] object-cover",
                              src: g?.banner,
                              alt: g?.title,
                            }),
                            oe.jsxs("div", {
                              className:
                                "flex justify-between px-[1rem] mt-[1rem]",
                              children: [
                                oe.jsx("h1", {
                                  className:
                                    "font-bold text-[#002F3C] text-[0.9rem]",
                                  children: g?.title,
                                }),
                                oe.jsx("p", {
                                  className: "text-[0.8rem] text-[#333333]",
                                  children: g?.date,
                                }),
                              ],
                            }),
                            oe.jsx("p", {
                              className:
                                "px-[1rem] mt-2 text-[0.8rem] text-[#959595] line-clamp-3",
                              children: g?.description,
                            }),
                            oe.jsx("button", {
                              className:
                                "group hover:bg-[#005774] overflow-hidden absolute cursor-pointer w-full px-4 bg-[#FFC400] bottom-0 h-[2.5rem] rounded-b-md flex justify-between items-center transition-all duration-300",
                              children: oe.jsxs("div", {
                                className:
                                  "flex w-full justify-between items-center group-hover:translate-x-[11rem] transition-transform duration-300",
                                children: [
                                  oe.jsx("p", {
                                    className:
                                      "font-bold text-[1rem] group-hover:text-white",
                                    children: "Send it",
                                  }),
                                  oe.jsx(WE, {
                                    className: "group-hover:text-white",
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                      },
                      g.id
                    )
                  ),
                }),
                p < r.length &&
                  oe.jsx("div", {
                    className: "flex justify-center items-center mt-[2rem]",
                    children: oe.jsx("button", {
                      className:
                        "group hover:bg-[#005774] overflow-hidden cursor-pointer w-[18rem] px-4 bg-[#FFC400] bottom-0 h-[2.5rem] rounded-t-md flex justify-between items-center transition-all duration-300",
                      children: oe.jsxs("div", {
                        className:
                          "flex w-full justify-between items-center group-hover:translate-x-[11rem] transition-transform duration-300",
                        children: [
                          oe.jsx("p", {
                            className:
                              "font-bold text-[1rem] group-hover:text-white",
                            children: "load more",
                          }),
                          oe.jsx(kE, { className: "group-hover:text-white" }),
                        ],
                      }),
                    }),
                  }),
              ],
            }),
          ],
        })
  );
};
function xT() {
  const { id: a } = rS(),
    [u, r] = U.useState(null),
    [o, s] = U.useState([]),
    [f, d] = U.useState(!0),
    [y, p] = U.useState(null);
  return (
    U.useEffect(() => {
      (async () => {
        try {
          d(!0);
          const g = await tt.get("https://www.in-group.iq/api/events");
          if ((s(g.data), a)) {
            const b = await tt.get(`https://www.in-group.iq/api/event?id=${a}`);
            r(b.data);
          }
          p(null);
        } catch (g) {
          p("Failed to fetch data"), console.error(g);
        } finally {
          d(!1);
        }
      })();
    }, [a]),
    f
      ? oe.jsx("div", {
          className:
            "fixed inset-0 bg-white z-50 flex justify-center items-center",
          children: oe.jsx("div", {
            className:
              "w-16 h-16 border-4 border-[#005774] border-t-transparent rounded-full animate-spin",
          }),
        })
      : oe.jsxs("div", {
          className: "w-[92%] m-auto",
          children: [
            oe.jsx("div", {
              className: "relative mt-[8rem]",
              children: oe.jsx("div", {
                className: "w-full lg:h-[26rem] h-[20rem] rounded-3xl",
                children: oe.jsx("div", {
                  className:
                    "absolute rounded-3xl w-full h-full bg-cover bg-center -z-10 transition-all duration-700",
                  style: {
                    backgroundImage: `url(${u?.banner})`,
                    backgroundRepeat: "no-repeat",
                  },
                }),
              }),
            }),
            oe.jsxs("div", {
              className:
                "grid lg:grid-cols-12 grid-cols-1 gap-x-[2rem] mt-[3rem]",
              children: [
                oe.jsxs("div", {
                  className: "lg:col-span-8 col-span-full",
                  children: [
                    oe.jsxs("div", {
                      className: "flex justify-between",
                      children: [
                        oe.jsx("h1", {
                          className: "font-bold text-[1.5rem] text-[#333333]",
                          children: u?.title,
                        }),
                        oe.jsx("p", {
                          className: "text-[#333333] text-[0.8rem]",
                          children: u?.date,
                        }),
                      ],
                    }),
                    oe.jsx("p", {
                      className: "text-[#333333] text-[1.1rem] leading-[2rem]",
                      children: u?.description,
                    }),
                    u?.section_image &&
                      oe.jsx("img", {
                        className:
                          "w-full h-[23rem] object-cover rounded-3xl mt-[1.5rem]",
                        src: u.section_image,
                        alt: u.section_title,
                      }),
                    oe.jsx("h1", {
                      className:
                        "font-bold text-[1.5rem] text-[#333333] mt-[1.5rem]",
                      children: u?.section_title,
                    }),
                    oe.jsx("p", {
                      className: "text-[#333333] text-[1.1rem]",
                      children: u?.section_description,
                    }),
                  ],
                }),
                oe.jsxs("div", {
                  className: "lg:col-span-4 col-span-full mt-[-0.4rem]",
                  children: [
                    oe.jsx("h1", {
                      className: "text-[1.3rem] text-[#333333] font-bold",
                      children: "Events",
                    }),
                    oe.jsx("div", {
                      style: { boxShadow: "0px -2px 4px 0px #00000040" },
                      className:
                        "w-full h-[0.2rem] mt-[0.5rem] mb-[1rem] rounded-full bg-[#FFC400]",
                    }),
                    o?.data
                      ?.slice(-3)
                      ?.map((m) =>
                        oe.jsxs(
                          "div",
                          {
                            className: "flex flex-col space-y-2 mb-6",
                            children: [
                              oe.jsx("img", {
                                className:
                                  "w-full h-[13rem] object-cover rounded-2xl",
                                src: m.banner,
                                alt: m.title,
                              }),
                              oe.jsxs("div", {
                                className: "flex justify-between",
                                children: [
                                  oe.jsx("h1", {
                                    className:
                                      "font-bold text-[#002F3C] text-[0.9rem]",
                                    children: m.title,
                                  }),
                                  oe.jsx("p", {
                                    className: "text-[0.8rem] text-[#333333]",
                                    children: m.date,
                                  }),
                                ],
                              }),
                              oe.jsx("p", {
                                className:
                                  "text-[0.8rem] text-[#959595] line-clamp-3",
                                children: m.description,
                              }),
                            ],
                          },
                          m.id
                        )
                      ),
                  ],
                }),
              ],
            }),
          ],
        })
  );
}
function zT() {
  const a = e1(
    CS(
      oe.jsxs(Yr, {
        children: [
          oe.jsx(Yr, { path: "/event", element: oe.jsx(AT, {}) }),
          oe.jsx(Yr, { path: "/event/:id", element: oe.jsx(xT, {}) }),
        ],
      })
    )
  );
  return oe.jsx("div", { children: oe.jsx(h1, { router: a }) });
}
Y0.createRoot(document.getElementById("root")).render(
  oe.jsx(U.StrictMode, { children: oe.jsx(zT, {}) })
);
