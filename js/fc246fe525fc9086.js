(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 36954, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = e => {}
}
, 63570, e => {
    "use strict";
    var t = e.i(2102)
      , r = e.i(68110)
      , a = e.i(6265)
      , i = e.i(92321)
      , s = e.i(71287);
    function o() {
        let[e,o] = (0,
        r.useState)(!1)
          , [l,n] = (0,
        r.useState)(null);
        return (0,
        r.useEffect)( () => {
            o(!0),
            (0,
            s.trackPageView)("Products", {
                page_title: "StdioX Labs - Products",
                page_path: "/products"
            })
        }
        , []),
        (0,
        t.jsxs)("div", {
            className: "min-h-screen bg-black text-white",
            children: [(0,
            t.jsx)("div", {
                className: "fixed inset-0 bg-gradient-to-b from-black via-black/95 to-black pointer-events-none"
            }), (0,
            t.jsxs)("nav", {
                className: "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 bg-black/80 backdrop-blur-md border-b border-white/10",
                children: [(0,
                t.jsx)(i.default, {
                    href: "/",
                    className: "relative z-20",
                    children: (0,
                    t.jsx)(a.default, {
                        src: "/stdiox.png",
                        alt: "StdioX Labs",
                        width: 150,
                        height: 60,
                        className: "w-28 sm:w-32 md:w-40 h-auto invert brightness-0 drop-shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer",
                        priority: !0
                    })
                }), (0,
                t.jsx)(i.default, {
                    href: "/",
                    className: "px-4 py-2 border border-white/30 hover:border-white rounded-full text-sm backdrop-blur-sm hover:bg-white/10 transition-all duration-300 cursor-pointer",
                    style: {
                        fontFamily: "var(--font-orbitron)"
                    },
                    children: "Back to Home"
                })]
            }), (0,
            t.jsx)("main", {
                className: "relative pt-24 pb-16 px-4 md:px-8 md:pt-32 md:pb-20",
                children: (0,
                t.jsxs)("div", {
                    className: "max-w-7xl mx-auto",
                    children: [(0,
                    t.jsxs)("div", {
                        className: `mb-20 text-center transition-all duration-1000 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h1", {
                            className: "text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Our Products"
                        }), (0,
                        t.jsx)("div", {
                            className: "w-32 h-1 bg-white mb-8 mx-auto"
                        }), (0,
                        t.jsx)("p", {
                            className: "text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Engineering solutions that power Africa's digital future."
                        })]
                    }), (0,
                    t.jsx)("div", {
                        className: "space-y-12",
                        children: [{
                            id: "soldoutafrica",
                            name: "SoldOutAfrica",
                            tagline: "Premier Events Platform",
                            description: "Africa's first premier events ticketing and merchandising platform. Empowering event organizers with world-class infrastructure for ticket sales, event management, and merchandise distribution.",
                            url: "https://soldoutafrica.com/",
                            status: "live",
                            features: ["End-to-end ticketing infrastructure", "Integrated merchandise platform", "Real-time analytics dashboard", "Secure payment processing"]
                        }, {
                            id: "product2",
                            name: "Project Nexus",
                            tagline: "Next-Gen Infrastructure",
                            description: "Revolutionary platform currently in development. Built to solve critical challenges in African digital infrastructure.",
                            url: null,
                            status: "coming-soon",
                            features: []
                        }, {
                            id: "product3",
                            name: "Project Atlas",
                            tagline: "Scale Without Limits",
                            description: "Advanced system architecture for enterprise-grade solutions. Engineering the future of scalable African technology.",
                            url: null,
                            status: "coming-soon",
                            features: []
                        }].map( (r, a) => (0,
                        t.jsx)("div", {
                            className: `transition-all duration-1000 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                            style: {
                                transitionDelay: `${(a + 1) * 200}ms`
                            },
                            children: "live" === r.status ? (0,
                            t.jsxs)("a", {
                                href: r.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                onMouseEnter: () => {
                                    var e;
                                    n(e = r.name),
                                    (0,
                                    s.trackEvent)("Product Hovered", {
                                        product_name: e,
                                        page: "Products"
                                    })
                                }
                                ,
                                onMouseLeave: () => n(null),
                                onClick: () => {
                                    var e, t;
                                    return e = r.name,
                                    t = r.url,
                                    void (0,
                                    s.trackEvent)("Product Clicked", {
                                        product_name: e,
                                        product_url: t,
                                        page: "Products"
                                    })
                                }
                                ,
                                className: "group block relative p-8 md:p-12 border-2 border-white/30 hover:border-white bg-white/5 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 cursor-pointer",
                                children: [(0,
                                t.jsx)("div", {
                                    className: "absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                }), (0,
                                t.jsx)("div", {
                                    className: "absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                }), (0,
                                t.jsx)("div", {
                                    className: "absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                }), (0,
                                t.jsx)("div", {
                                    className: "absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                }), (0,
                                t.jsx)("div", {
                                    className: "flex flex-col md:flex-row md:items-start md:justify-between gap-6",
                                    children: (0,
                                    t.jsxs)("div", {
                                        className: "flex-1",
                                        children: [(0,
                                        t.jsxs)("div", {
                                            className: "flex items-center gap-4 mb-4",
                                            children: [(0,
                                            t.jsx)("h2", {
                                                className: "text-3xl md:text-5xl font-bold text-white group-hover:text-gray-200 transition-colors",
                                                style: {
                                                    fontFamily: "var(--font-orbitron)"
                                                },
                                                children: r.name
                                            }), (0,
                                            t.jsx)("span", {
                                                className: "px-3 py-1 bg-green-500/20 border border-green-500/50 text-green-400 text-xs font-semibold uppercase rounded-full",
                                                children: "Live"
                                            })]
                                        }), (0,
                                        t.jsx)("p", {
                                            className: "text-xl text-gray-400 mb-6",
                                            style: {
                                                fontFamily: "var(--font-orbitron)"
                                            },
                                            children: r.tagline
                                        }), (0,
                                        t.jsx)("p", {
                                            className: "text-gray-300 leading-relaxed mb-8 text-lg",
                                            children: r.description
                                        }), (0,
                                        t.jsx)("div", {
                                            className: "grid sm:grid-cols-2 gap-4 mb-6",
                                            children: r.features.map( (e, r) => (0,
                                            t.jsxs)("div", {
                                                className: "flex items-start gap-3",
                                                children: [(0,
                                                t.jsx)("span", {
                                                    className: "text-white text-xl mt-1",
                                                    children: "→"
                                                }), (0,
                                                t.jsx)("span", {
                                                    className: "text-gray-400",
                                                    children: e
                                                })]
                                            }, r))
                                        }), (0,
                                        t.jsxs)("div", {
                                            className: "flex items-center gap-3 text-white group-hover:gap-5 transition-all duration-300",
                                            children: [(0,
                                            t.jsx)("span", {
                                                style: {
                                                    fontFamily: "var(--font-orbitron)"
                                                },
                                                className: "font-semibold",
                                                children: "Visit Platform"
                                            }), (0,
                                            t.jsx)("span", {
                                                className: "text-2xl",
                                                children: "→"
                                            })]
                                        })]
                                    })
                                }), (0,
                                t.jsx)("div", {
                                    className: "absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                })]
                            }) : (0,
                            t.jsxs)("div", {
                                className: "relative p-8 md:p-12 border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden",
                                style: {
                                    filter: "blur(1px)"
                                },
                                children: [(0,
                                t.jsx)("div", {
                                    className: "absolute inset-0 bg-black/60 backdrop-blur-xl z-10"
                                }), (0,
                                t.jsxs)("div", {
                                    className: "relative z-0 opacity-30",
                                    children: [(0,
                                    t.jsx)("div", {
                                        className: "flex items-center gap-4 mb-4",
                                        children: (0,
                                        t.jsx)("h2", {
                                            className: "text-3xl md:text-5xl font-bold text-white",
                                            style: {
                                                fontFamily: "var(--font-orbitron)"
                                            },
                                            children: r.name
                                        })
                                    }), (0,
                                    t.jsx)("p", {
                                        className: "text-xl text-gray-400 mb-6",
                                        style: {
                                            fontFamily: "var(--font-orbitron)"
                                        },
                                        children: r.tagline
                                    }), (0,
                                    t.jsx)("p", {
                                        className: "text-gray-300 leading-relaxed text-lg",
                                        children: r.description
                                    })]
                                }), (0,
                                t.jsx)("div", {
                                    className: "absolute inset-0 flex items-center justify-center z-20",
                                    children: (0,
                                    t.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0,
                                        t.jsx)("div", {
                                            className: "text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent animate-pulse",
                                            style: {
                                                fontFamily: "var(--font-orbitron)"
                                            },
                                            children: "COMING SOON"
                                        }), (0,
                                        t.jsx)("div", {
                                            className: "w-48 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"
                                        })]
                                    })
                                })]
                            })
                        }, r.id))
                    }), (0,
                    t.jsxs)("div", {
                        className: `mt-20 text-center transition-all duration-1000 delay-700 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("p", {
                            className: "text-gray-400 mb-8 text-lg",
                            children: "Want to build something together?"
                        }), (0,
                        t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-4 justify-center",
                            children: [(0,
                            t.jsx)(i.default, {
                                href: "/contact",
                                className: "px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 hover:scale-105 cursor-pointer",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "Get in Touch"
                            }), (0,
                            t.jsx)(i.default, {
                                href: "/about",
                                className: "px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "About Our Team"
                            })]
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["default", () => o])
}
]);
