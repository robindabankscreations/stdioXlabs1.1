(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 36954, (e, t, a) => {
    "use strict";
    Object.defineProperty(a, "__esModule", {
        value: !0
    }),
    Object.defineProperty(a, "warnOnce", {
        enumerable: !0,
        get: function() {
            return r
        }
    });
    let r = e => {}
}
, 60078, e => {
    "use strict";
    var t = e.i(2102)
      , a = e.i(68110)
      , r = e.i(6265)
      , s = e.i(92321)
      , i = e.i(71287);
    function n() {
        let[e,n] = (0,
        a.useState)(!1);
        return (0,
        a.useEffect)( () => {
            n(!0),
            (0,
            i.trackPageView)("About", {
                page_title: "StdioX Labs - About Us",
                page_path: "/about"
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
                t.jsx)(s.default, {
                    href: "/",
                    className: "relative z-20",
                    children: (0,
                    t.jsx)(r.default, {
                        src: "/stdiox.png",
                        alt: "StdioX Labs",
                        width: 150,
                        height: 60,
                        className: "w-28 sm:w-32 md:w-40 h-auto invert brightness-0 drop-shadow-lg hover:scale-105 transition-transform duration-300",
                        priority: !0
                    })
                }), (0,
                t.jsx)(s.default, {
                    href: "/",
                    className: "px-4 py-2 border border-white/30 hover:border-white rounded-full text-sm backdrop-blur-sm hover:bg-white/10 transition-all duration-300",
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
                    className: "max-w-5xl mx-auto",
                    children: [(0,
                    t.jsxs)("div", {
                        className: `mb-20 transition-all duration-1000 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h1", {
                            className: "text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "About Us"
                        }), (0,
                        t.jsx)("div", {
                            className: "w-32 h-1 bg-white mb-8"
                        }), (0,
                        t.jsx)("p", {
                            className: "text-xl md:text-2xl text-gray-400 leading-relaxed",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Built by engineers. Driven by purpose. Defined by impact."
                        })]
                    }), (0,
                    t.jsxs)("section", {
                        className: `mb-24 transition-all duration-1000 delay-200 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h2", {
                            className: "text-3xl md:text-4xl font-semibold mb-6 text-white",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Engineering First"
                        }), (0,
                        t.jsxs)("div", {
                            className: "space-y-6 text-gray-300 leading-relaxed text-lg",
                            children: [(0,
                            t.jsxs)("p", {
                                children: ["StdioX Labs was founded on a simple principle: ", (0,
                                t.jsx)("span", {
                                    className: "text-white font-semibold",
                                    children: "great technology solves real problems"
                                }), ". We started in a room full of engineers who believed Africa's next chapter would be written in code."]
                            }), (0,
                            t.jsx)("p", {
                                children: "Not by consultants theorizing about solutions. Not by copying what worked elsewhere. But by engineers who understood the constraints, the opportunities, and the technical challenges unique to our continent."
                            }), (0,
                            t.jsx)("p", {
                                className: "text-white font-medium",
                                children: "We built our first system from first principles. Then we built the next one better."
                            })]
                        })]
                    }), (0,
                    t.jsxs)("section", {
                        className: `mb-24 transition-all duration-1000 delay-400 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h2", {
                            className: "text-3xl md:text-4xl font-semibold mb-12 text-white",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "How We Work"
                        }), (0,
                        t.jsxs)("div", {
                            className: "grid md:grid-cols-2 gap-8",
                            children: [(0,
                            t.jsxs)("div", {
                                className: "p-8 border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105",
                                children: [(0,
                                t.jsx)("h3", {
                                    className: "text-xl font-semibold mb-4 text-white",
                                    style: {
                                        fontFamily: "var(--font-orbitron)"
                                    },
                                    children: "Deep Technical Work"
                                }), (0,
                                t.jsx)("p", {
                                    className: "text-gray-400",
                                    children: "We don't build features. We build systems. Infrastructure that scales. Code that lasts. Architecture that matters."
                                })]
                            }), (0,
                            t.jsxs)("div", {
                                className: "p-8 border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105",
                                children: [(0,
                                t.jsx)("h3", {
                                    className: "text-xl font-semibold mb-4 text-white",
                                    style: {
                                        fontFamily: "var(--font-orbitron)"
                                    },
                                    children: "Context-Aware Solutions"
                                }), (0,
                                t.jsx)("p", {
                                    className: "text-gray-400",
                                    children: "Africa's infrastructure challenges are unique. Our solutions account for connectivity, cost, and real-world constraints."
                                })]
                            }), (0,
                            t.jsxs)("div", {
                                className: "p-8 border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105",
                                children: [(0,
                                t.jsx)("h3", {
                                    className: "text-xl font-semibold mb-4 text-white",
                                    style: {
                                        fontFamily: "var(--font-orbitron)"
                                    },
                                    children: "Open Collaboration"
                                }), (0,
                                t.jsx)("p", {
                                    className: "text-gray-400",
                                    children: "Great engineering happens in the open. We share knowledge, contribute to open source, and build with transparency."
                                })]
                            }), (0,
                            t.jsxs)("div", {
                                className: "p-8 border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-105",
                                children: [(0,
                                t.jsx)("h3", {
                                    className: "text-xl font-semibold mb-4 text-white",
                                    style: {
                                        fontFamily: "var(--font-orbitron)"
                                    },
                                    children: "Long-Term Thinking"
                                }), (0,
                                t.jsx)("p", {
                                    className: "text-gray-400",
                                    children: "We optimize for decades, not quarters. The infrastructure we build today should serve Africa's next generation."
                                })]
                            })]
                        })]
                    }), (0,
                    t.jsx)("section", {
                        className: `mb-24 transition-all duration-1000 delay-600 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: (0,
                        t.jsx)("div", {
                            className: "p-12 border-l-4 border-white bg-white/5 backdrop-blur-sm",
                            children: (0,
                            t.jsx)("p", {
                                className: "text-2xl md:text-3xl text-white leading-relaxed italic",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: '"We believe Africa\'s digital transformation will be built by those who understand both the technology and the terrain. We are those engineers."'
                            })
                        })
                    }), (0,
                    t.jsxs)("section", {
                        className: `mb-24 transition-all duration-1000 delay-700 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h2", {
                            className: "text-3xl md:text-4xl font-semibold mb-6 text-white",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Our Team"
                        }), (0,
                        t.jsxs)("div", {
                            className: "space-y-6 text-gray-300 leading-relaxed text-lg",
                            children: [(0,
                            t.jsx)("p", {
                                children: "Every member of StdioX Labs is an engineer first. We hire people who can build, who can debug, who can architect systems that handle millions of transactions."
                            }), (0,
                            t.jsxs)("p", {
                                children: ["We're distributed across Africa—Lagos, Nairobi, Cairo, Cape Town, and beyond. Different cities, one mission: ", (0,
                                t.jsx)("span", {
                                    className: "text-white font-semibold",
                                    children: "engineering Africa's digital infrastructure"
                                }), "."]
                            }), (0,
                            t.jsx)("p", {
                                className: "text-white",
                                children: "If you're an engineer who thinks in systems, who values craft, and who wants to build technology that matters—we should talk."
                            })]
                        })]
                    }), (0,
                    t.jsxs)("section", {
                        className: `text-center transition-all duration-1000 delay-800 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h2", {
                            className: "text-2xl md:text-3xl font-semibold mb-8 text-white",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Join Us"
                        }), (0,
                        t.jsxs)("div", {
                            className: "flex flex-col sm:flex-row gap-4 justify-center",
                            children: [(0,
                            t.jsx)(s.default, {
                                href: "/contact",
                                className: "px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 hover:scale-105",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "Get in Touch"
                            }), (0,
                            t.jsx)(s.default, {
                                href: "/products",
                                className: "px-8 py-4 border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "See Our Work"
                            })]
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["default", () => n])
}
]);
