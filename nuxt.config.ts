// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    ssr: false,
    target: "static", //Set the site for static web hosting
    compatibilityDate: '2024-04-03',
    devtools: {enabled: true},
    modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt", "pinia-plugin-persistedstate/nuxt"],
    tailwindcss: {
        configPath: "tailwind.config.js",
    },
    runtimeConfig: {
        // The private keys which are only available within server-side
        // Keys within public, will be also exposed to the client-side
        public: {
            CKEDITOR_KEY: "eyJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3NjUyMzgzOTksImp0aSI6IjgwOGU0OTVjLTVmYjYtNDhlZi1iZmEzLTE5NmU0N2ZkMmRmNCIsInVzYWdlRW5kcG9pbnQiOiJodHRwczovL3Byb3h5LWV2ZW50LmNrZWRpdG9yLmNvbSIsImRpc3RyaWJ1dGlvbkNoYW5uZWwiOlsiY2xvdWQiLCJkcnVwYWwiXSwiZmVhdHVyZXMiOlsiRFJVUCIsIkJPWCJdLCJ2YyI6ImYzNzE3YzdjIn0.T_WRBhhbvglwe_JHzc2nAyVMWQBFD9BOyq7jwJhYwkzqbghOSDaDfSW7iShgwtzW44Ve356UONM1Us10KIItcA",
            GENESIS: "2024-11-10",
LAST_UPDATED_SCREENSHOTS: "2025-10-04",
            MACRO_IMAGES: {
                "fear_and_greed": "/screenshots/fear_and_greed.png",
                "addresses-greater-than-10-btc": "/screenshots/addresses-greater-than-10-btc.png",
                "addresses-greater-than-100-btc": "/screenshots/addresses-greater-than-100-btc.png",
                "addresses-greater-than-1000-btc": "/screenshots/addresses-greater-than-1000-btc.png",
                "bitcoin-active-addresses": "/screenshots/bitcoin-active-addresses.png",
                "pi-cycle-top": "/screenshots/pi-cycle-top-indicator.png",
                "nupl-score": "/screenshots/relative-unrealized-profit--loss.png",
                "mvrv-zscore": "/screenshots/mvrv-zscore.png",
                "rhodl-ratio": "/screenshots/rhodl-ratio.png",
                "long-term-holder-supply": "/screenshots/long-term-holder-supply.png",
                "short-term-holder-supply": "/screenshots/short-term-holder-supply.png",
            }
        },
    },
    app: {
        head: {
            title: "Crypto Pulse Check",
            link: [
                { rel: "icon", type: "image/x-icon", href: "/Bitcoin.svg.png" },
            ],
            meta: [
                { property: "og:title", content: "Crypto Pulse Check" },
                { property: "og:type", content: "website" },
            ],
            script: [],
        },
    },
})
