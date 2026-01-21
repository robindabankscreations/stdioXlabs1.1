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
, 69139, e => {
    "use strict";
    var t = e.i(2102)
      , r = e.i(68110)
      , a = e.i(6265)
      , i = e.i(92321)
      , o = e.i(71287);
    function s() {
        let[e,s] = (0,
        r.useState)(!1)
          , [l,n] = (0,
        r.useState)(null);
        return (0,
        r.useEffect)( () => {
            s(!0),
            (0,
            o.trackPageView)("Contact", {
                page_title: "StdioX Labs - Contact",
                page_path: "/contact"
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
                    className: "max-w-6xl mx-auto",
                    children: [(0,
                    t.jsxs)("div", {
                        className: `mb-20 text-center transition-all duration-1000 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("h1", {
                            className: "text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Get in Touch"
                        }), (0,
                        t.jsx)("div", {
                            className: "w-32 h-1 bg-white mb-8 mx-auto"
                        }), (0,
                        t.jsx)("p", {
                            className: "text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto",
                            style: {
                                fontFamily: "var(--font-orbitron)"
                            },
                            children: "Let's build something exceptional together."
                        })]
                    }), (0,
                    t.jsx)("div", {
                        className: `grid md:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-200 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [{
                            id: "email",
                            icon: "✉",
                            label: "Email",
                            value: "info@stdiox.com",
                            href: "mailto:info@stdiox.com",
                            description: "Drop us a line anytime"
                        }, {
                            id: "phone",
                            icon: "☎",
                            label: "Phone",
                            value: "+254 715 066 651",
                            href: "tel:+254715066651",
                            description: "Brian - Direct Line",
                            subtext: "Available Mon-Fri, 9AM-6PM EAT"
                        }, {
                            id: "location",
                            icon: "⚲",
                            label: "Location",
                            value: "Kentmere Valley",
                            href: "https://maps.google.com/?q=Kentmere+Valley+Kileleshwa+Nairobi",
                            description: "Kileleshwa, Nairobi",
                            subtext: "Kenya"
                        }].map( (e, r) => (0,
                        t.jsxs)("a", {
                            href: e.href,
                            target: "location" === e.id ? "_blank" : void 0,
                            rel: "location" === e.id ? "noopener noreferrer" : void 0,
                            onMouseEnter: () => n(e.id),
                            onMouseLeave: () => n(null),
                            onClick: () => {
                                var t, r;
                                return t = e.label,
                                r = e.value,
                                void (0,
                                o.trackEvent)("Contact Method Clicked", {
                                    method: t,
                                    value: r,
                                    page: "Contact"
                                })
                            }
                            ,
                            className: "group relative p-8 border-2 border-white/20 hover:border-white bg-white/5 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:bg-white/10 cursor-pointer",
                            style: {
                                transitionDelay: `${100 * r}ms`
                            },
                            children: [(0,
                            t.jsx)("div", {
                                className: "absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            }), (0,
                            t.jsx)("div", {
                                className: "absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            }), (0,
                            t.jsx)("div", {
                                className: "absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            }), (0,
                            t.jsx)("div", {
                                className: "absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            }), (0,
                            t.jsx)("div", {
                                className: "text-5xl mb-4 text-white group-hover:scale-110 transition-transform duration-300",
                                children: e.icon
                            }), (0,
                            t.jsx)("h3", {
                                className: "text-xl font-semibold mb-2 text-white",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: e.label
                            }), (0,
                            t.jsx)("p", {
                                className: "text-sm text-gray-400 mb-4",
                                children: e.description
                            }), (0,
                            t.jsx)("p", {
                                className: "text-lg text-white font-medium mb-2 group-hover:text-gray-200 transition-colors",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: e.value
                            }), e.subtext && (0,
                            t.jsx)("p", {
                                className: "text-xs text-gray-500",
                                children: e.subtext
                            }), (0,
                            t.jsx)("div", {
                                className: "absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            })]
                        }, e.id))
                    }), (0,
                    t.jsx)("div", {
                        className: `max-w-3xl mx-auto transition-all duration-1000 delay-400 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: (0,
                        t.jsxs)("div", {
                            className: "p-10 border border-white/20 bg-white/5 backdrop-blur-sm",
                            children: [(0,
                            t.jsx)("h2", {
                                className: "text-2xl md:text-3xl font-semibold mb-6 text-white text-center",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "Ready to Start?"
                            }), (0,
                            t.jsx)("p", {
                                className: "text-gray-300 leading-relaxed mb-6 text-center",
                                children: "Whether you're looking to build infrastructure, solve complex technical challenges, or explore partnership opportunities—we're here to help."
                            }), (0,
                            t.jsxs)("div", {
                                className: "space-y-4 text-gray-400 text-sm",
                                children: [(0,
                                t.jsxs)("div", {
                                    className: "flex items-start gap-3",
                                    children: [(0,
                                    t.jsx)("span", {
                                        className: "text-white text-lg",
                                        children: "•"
                                    }), (0,
                                    t.jsxs)("p", {
                                        children: [(0,
                                        t.jsx)("strong", {
                                            className: "text-white",
                                            children: "Technical Inquiries:"
                                        }), " Our engineering team responds to technical questions within 24 hours."]
                                    })]
                                }), (0,
                                t.jsxs)("div", {
                                    className: "flex items-start gap-3",
                                    children: [(0,
                                    t.jsx)("span", {
                                        className: "text-white text-lg",
                                        children: "•"
                                    }), (0,
                                    t.jsxs)("p", {
                                        children: [(0,
                                        t.jsx)("strong", {
                                            className: "text-white",
                                            children: "Partnership Opportunities:"
                                        }), " Reach out to discuss collaboration and integration possibilities."]
                                    })]
                                }), (0,
                                t.jsxs)("div", {
                                    className: "flex items-start gap-3",
                                    children: [(0,
                                    t.jsx)("span", {
                                        className: "text-white text-lg",
                                        children: "•"
                                    }), (0,
                                    t.jsxs)("p", {
                                        children: [(0,
                                        t.jsx)("strong", {
                                            className: "text-white",
                                            children: "Office Hours:"
                                        }), " Monday to Friday, 9:00 AM - 6:00 PM East Africa Time (EAT)."]
                                    })]
                                })]
                            })]
                        })
                    }), (0,
                    t.jsxs)("div", {
                        className: `mt-16 text-center transition-all duration-1000 delay-600 ${e ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`,
                        children: [(0,
                        t.jsx)("p", {
                            className: "text-gray-500 text-sm mb-6",
                            children: "Operating from Nairobi, building for Africa"
                        }), (0,
                        t.jsxs)("div", {
                            className: "flex justify-center gap-6",
                            children: [(0,
                            t.jsx)(i.default, {
                                href: "/about",
                                className: "px-6 py-3 border border-white/30 hover:border-white text-white rounded-full text-sm backdrop-blur-sm hover:bg-white/10 transition-all duration-300 cursor-pointer",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "Learn About Us"
                            }), (0,
                            t.jsx)(i.default, {
                                href: "/products",
                                className: "px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-all duration-300 cursor-pointer",
                                style: {
                                    fontFamily: "var(--font-orbitron)"
                                },
                                children: "View Our Work"
                            })]
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["default", () => s])
}
]);
