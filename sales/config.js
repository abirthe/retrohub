/*
 * Seller settings for this page: the only place to put your own links and prices.
 * Leave a value empty to hide the button that uses it. Nothing else on the page names a seller.
 *
 * tiers: one card per tier. Each paid tier needs its own checkout link (a Gumroad
 * product or variant with its own licence key). A tier without buyUrl shows
 * "Talk to us" and links to contactUrl; with no contactUrl either, the tier is hidden. Remove `tiers` to go back to one price.
 * Prices are in USD for an international audience; change them freely.
 */
window.SELLER = {
  productName: "RetroHub",
  price: "$149",          // single-price fallback, used only when tiers is empty
  priceNote: "one time, one deployment, 12 months of updates",
  buyUrl: "https://abirsharif1.gumroad.com/l/retrohub-store",
  contactUrl: "",         // where buyers ask questions: a mailto:, chat or form link
  liveDemoUrl: "https://shop.retrohub.tech",        // optional: a hosted copy of the store
  tiersFoot: "One-time payment in USD. Local taxes are added at checkout where they apply. Licence sales are final; if the download or key doesn't work, tell us within 7 days and we replace it.",
  tiers: [
    {
      name: "Standard",
      for: "One digital-goods store under your name.",
      price: "$149",
      per: "one time",
      note: "1 deployment · 12 months of updates · ৳12,000 by bKash or Nagad",
      features: [
        "Full source: React store, admin dashboard, Supabase backend",
        "Manual-payment checkout with transaction checks and timer",
        "Telegram support and order bots",
        "Setup guide and email support"
      ],
      buyUrl: "https://abirsharif1.gumroad.com/l/retrohub-store?option=zhthhD0UF-tCClLZuCF3rA%3D%3D"
    },
    {
      name: "Professional",
      for: "Stores ready to grow, or a developer building one for a client.",
      price: "$249",
      per: "one time",
      note: "1 deployment · 24 months of updates",
      highlight: true,
      features: [
        "Everything in Standard",
        "60-minute setup call, including your payment method",
        "Help connecting a card gateway you already have",
        "Priority support, reply within 1 business day"
      ],
      buyUrl: "https://abirsharif1.gumroad.com/l/retrohub-store?option=sUi0lRgrOp5EGj_Ii_Acpg%3D%3D"
    },
    {
      name: "Agency",
      for: "Agencies launching stores for several clients.",
      price: "$649",
      pre: "from",
      note: "5 deployments · 24 months of updates",
      features: [
        "Everything in Professional, for 5 client stores",
        "Extra stores at $99 each",
        "Help with the first client launch"
      ],
      buyUrl: ""
    }
  ]
};
