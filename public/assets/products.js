// All product info lives here, so prices and features only need changing in one place.
// "checkout" is where each Stripe payment link will go later. Leave it empty until then
// and the button shows "Coming soon".
// Builds a gallery from numbered slide images plus a short description of each.
function slides(dir, alts) {
  return alts.map(function (alt, i) {
    return { src: dir + "/" + String(i + 1).padStart(2, "0") + ".webp", alt: alt };
  });
}
var ULTIMATE_ALTS = [
  "Ultimate Budget Planner: 20+ connected tabs for bills, debt, savings and net worth",
  "Dashboard: your money at a glance, with income, spending, savings rate and charts",
  "Spending calendar, spending pace and top categories, budget vs. spent",
  "Budget planner: color-coded categories with budget vs. actual and progress bars",
  "Bills and subscriptions checklist showing what's paid and what's still due",
  "Paycheck planner showing what each paycheck covers and what's left to spend",
  "Savings goals with target dates and how much to save each month",
  "Debt payoff planner with snowball or avalanche order and a debt-free date",
  "Net worth and investment forecast showing how your money could grow",
  "Everything included: all 20 tabs listed",
  "Three styles to choose from: Navy & Gold, Sage & Cream and Vivid",
  "How it works: check out, make a copy, follow the easy setup",
];

var STARTER_SAGE = slides("/assets/sheets/starter/slides", [
      "Starter Budget: everything on one page, with charts that fill in for you",
      "The whole month on one page: month picker, summary cards, charts, budget and transactions",
      "Summary cards and charts showing where your money went and budget vs. actual",
      "Budget table with progress bars next to the transaction log",
      "Built-in How to Use guide with six simple setup steps",
      "How it works: check out, make a copy, fill it in",
    ]);
var STARTER_ALTS = STARTER_SAGE.map(function (g) { return g.alt; });

var COMPLETE_ALTS = [
  "Complete Budget: automatic dashboard, income and savings rate",
  "Dashboard with income, expenses, net income and savings rate",
  "Spending by type: a ring chart and budget check for each of six types",
  "Month-by-month chart, spending pace and a shaded spending calendar",
  "Top categories vs. budget and automatic insights",
  "Budget planner with budget vs. actual and progress bars",
  "Transactions tab where the spending type fills in for you",
  "Start Here guide with six easy setup steps",
  "Three styles to choose from: Vivid, Sage & Cream and Navy & Gold",
  "How it works: check out, make a copy, fill it in",
];
var COMPLETE_VIVID = slides("/assets/sheets/complete/vivid", COMPLETE_ALTS);

window.PRODUCTS = {
  starter: {
    name: "Starter Budget",
    tier: "Level 1",
    price: 4.99,
    tagline: "The simplest way to see where your money goes.",
    description:
      "A clean monthly budget that fits on one page. Pick a month, type in your plan and your spending, and the sheet does all the math and charts for you.",
    color: "mint",
    image: "/assets/sheets/starter/slides/card.webp",
    gallery: STARTER_SAGE,
    styles: [
      { id: "sage", name: "Sage & Cream", note: "Calm and natural", swatch: ["#8fa688", "#f1e3c8"], checkout: "https://buy.stripe.com/cNi8wP0uzbgm5f2anpeEo00",
        image: "/assets/sheets/starter/slides/card.webp", gallery: STARTER_SAGE },
      { id: "vivid", name: "Vivid", note: "Bright and colorful", swatch: ["#7c3aed", "#ec4899"], checkout: "https://buy.stripe.com/00w9ATb9dgAG22Q0MPeEo03",
        image: "/assets/sheets/starter/vivid/card.webp", gallery: slides("/assets/sheets/starter/vivid", STARTER_ALTS) },
      { id: "navy", name: "Navy & Gold", note: "Classic and elegant", swatch: ["#1b2a4a", "#c9a646"], checkout: "https://buy.stripe.com/6oU28r915aci4aY7bdeEo02",
        image: "/assets/sheets/starter/navy/card.webp", gallery: slides("/assets/sheets/starter/navy", STARTER_ALTS) },
    ],
    features: [
      "Everything on one page, no tabs to dig through",
      "Month and year picker",
      "Summary cards for income, expenses, what's left, savings and budget used",
      "Budget by category with progress bars",
      "Simple transaction log with category dropdowns",
      "Where-your-money-went and budget vs. actual charts",
      "Color-coded category types",
      "How to Use tab with step-by-step setup",
      "Three styles: Sage & Cream, Vivid or Navy & Gold",
    ],
    bestFor: "First-time budgeters",
    checkout: "",
  },
  complete: {
    name: "Complete Budget",
    tier: "Level 2",
    price: 7.99,
    tagline: "A polished dashboard that does all the math for you.",
    description:
      "Everything in Starter, plus income tracking, category types and a polished dashboard that shows your money at a glance. View any month, quarter, year or custom date range.",
    color: "sky",
    popular: true,
    image: "/assets/sheets/complete/vivid/card.webp",
    gallery: COMPLETE_VIVID,
    // Buyers pick one style. Each style can have its own checkout link later.
    styles: [
      { id: "vivid", name: "Vivid", note: "Bright and colorful", swatch: ["#3b82f6", "#ec4899"], checkout: "https://buy.stripe.com/8x25kD7X15W2bDqgLNeEo04",
        image: "/assets/sheets/complete/vivid/card.webp", gallery: COMPLETE_VIVID },
      { id: "sage", name: "Sage & Cream", note: "Calm and natural", swatch: ["#8fa688", "#f1e3c8"], checkout: "https://buy.stripe.com/7sY8wP4KPgAG8re0MPeEo05",
        image: "/assets/sheets/complete/sage/card.webp", gallery: slides("/assets/sheets/complete/sage", COMPLETE_ALTS) },
      { id: "navy", name: "Navy & Gold", note: "Classic and elegant", swatch: ["#1b2a4a", "#c9a646"], checkout: "https://buy.stripe.com/5kQfZhgtx1FMazmeDFeEo06",
        image: "/assets/sheets/complete/navy/card.webp", gallery: slides("/assets/sheets/complete/navy", COMPLETE_ALTS) },
    ],
    features: [
      "Everything in Starter",
      "Income tracking with savings rate and cash flow",
      "Category types: Fixed, Variable, Savings, Giving, Debt, Investment",
      "View by month, quarter, year or a custom date range",
      "Dashboard with budget vs. actual cards and a ring chart for each spending type",
      "Automatic insights, like how much you can spend per day",
      "Budget vs. actual with progress bars for every category",
      "Settings for payment methods and your savings goal",
      "Three styles: Vivid, Sage & Cream or Navy & Gold",
    ],
    bestFor: "Anyone who wants the full picture",
    checkout: "",
  },
  ultimate: {
    name: "Ultimate Budget",
    tier: "Level 3",
    price: 14.99,
    tagline: "Our most advanced planner: budget, bills, debt, savings and net worth in one place.",
    description:
      "Everything in Complete, plus 20+ connected tabs for your bigger goals: bills, paycheck planning, savings goals, sinking funds, debt payoff, net worth and an investment forecast. Comes in three styles.",
    color: "sun",
    image: "/assets/sheets/ultimate/navy/card.webp",
    // Buyers pick one style. Each style can have its own checkout link later.
    styles: [
      { id: "navy", name: "Navy & Gold", note: "Classic and elegant", swatch: ["#1b2a4a", "#c9a646"], checkout: "https://buy.stripe.com/00w4gz5OTgAG22QeDFeEo08",
        image: "/assets/sheets/ultimate/navy/card.webp", gallery: slides("/assets/sheets/ultimate/navy", ULTIMATE_ALTS) },
      { id: "sage", name: "Sage & Cream", note: "Calm and natural", swatch: ["#8fa688", "#f1e3c8"], checkout: "https://buy.stripe.com/aFabJ1gtx7067naanpeEo09",
        image: "/assets/sheets/ultimate/sage/card.webp", gallery: slides("/assets/sheets/ultimate/sage", ULTIMATE_ALTS) },
      { id: "vivid", name: "Vivid", note: "Bright and colorful", swatch: ["#8b5cf6", "#ec4899"], checkout: "https://buy.stripe.com/eVq4gza59bgm36U1QTeEo07",
        image: "/assets/sheets/ultimate/vivid/card.webp", gallery: slides("/assets/sheets/ultimate/vivid", ULTIMATE_ALTS) },
    ],
    features: [
      "Everything in Complete",
      "20+ connected tabs: log a purchase once and everything updates",
      "Bills & subscriptions checklist",
      "Paycheck planner",
      "Savings goals and sinking funds",
      "Debt payoff planner (snowball or avalanche)",
      "Accounts, net worth and investment forecast",
      "Spending calendar, monthly review and annual overview",
      "50/30/20 budget and a no-spend challenge",
      "Start Here guide and Easy Setup tab",
      "Three styles: Navy & Gold, Sage & Cream or Vivid",
    ],
    bestFor: "Planners with big goals",
    checkout: "",
  }
};
