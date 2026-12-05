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
  "Two styles to choose from: Navy & Gold and Vivid",
  "How it works: check out, make a copy, follow the easy setup",
];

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
    gallery: slides("/assets/sheets/starter/slides", [
      "Starter Budget: everything on one page, with charts that fill in for you",
      "The whole month on one page: month picker, summary cards, charts, budget and transactions",
      "Summary cards and charts showing where your money went and budget vs. actual",
      "Budget table with progress bars next to the transaction log",
      "Built-in How to Use guide with six simple setup steps",
      "How it works: check out, make a copy, fill it in",
    ]),
    features: [
      "Everything on one page, no tabs to dig through",
      "Month and year picker",
      "Summary cards for income, expenses, what's left, savings and budget used",
      "Budget by category with progress bars",
      "Simple transaction log with category dropdowns",
      "Where-your-money-went and budget vs. actual charts",
      "Color-coded category types",
      "How to Use tab with step-by-step setup",
    ],
    bestFor: "First-time budgeters",
    checkout: "",
  },
  complete: {
    name: "Complete Budget",
    tier: "Level 2",
    price: 7.99,
    tagline: "A polished, colorful dashboard that does all the math for you.",
    description:
      "Everything in Starter, plus income tracking, category types and a colorful dashboard that shows your money at a glance. View any month, quarter, year or custom date range.",
    color: "sky",
    popular: true,
    image: "/assets/sheets/complete/slides/card.webp",
    gallery: slides("/assets/sheets/complete/slides", [
      "Complete Budget: colorful automatic dashboard, income and savings rate",
      "Dashboard with income, expenses, net income and savings rate",
      "Spending by type: a ring chart and budget check for each of six types",
      "Month-by-month chart and automatic insights",
      "Budget planner with budget vs. actual and progress bars",
      "Transactions tab where the spending type fills in for you",
      "How it works: check out, make a copy, fill it in",
    ]),
    features: [
      "Everything in Starter",
      "Income tracking with savings rate and cash flow",
      "Category types: Fixed, Variable, Savings, Giving, Debt, Investment",
      "View by month, quarter, year or a custom date range",
      "Colorful dashboard with budget vs. actual cards and a ring chart for each spending type",
      "Automatic insights, like how much you can spend per day",
      "Budget vs. actual with progress bars for every category",
      "Settings for payment methods and your savings goal",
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
      "Everything in Complete, plus 20+ connected tabs for your bigger goals: bills, paycheck planning, savings goals, sinking funds, debt payoff, net worth and an investment forecast. Comes in two styles.",
    color: "sun",
    image: "/assets/sheets/ultimate/navy/card.webp",
    // Buyers pick one style. Each style can have its own checkout link later.
    styles: [
      { id: "navy", name: "Navy & Gold", note: "Classic and elegant", swatch: ["#1b2a4a", "#c9a646"], checkout: "",
        image: "/assets/sheets/ultimate/navy/card.webp", gallery: slides("/assets/sheets/ultimate/navy", ULTIMATE_ALTS) },
      { id: "vivid", name: "Vivid", note: "Bright and colorful", swatch: ["#8b5cf6", "#ec4899"], checkout: "",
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
      "Two styles: Navy & Gold or Vivid",
    ],
    bestFor: "Planners with big goals",
    checkout: "",
  },
  bundle: {
    name: "Everything Bundle",
    tier: "Best value",
    price: 20.99,
    compareAt: 27.97,
    tagline: "Every sheet, both Ultimate styles, every future update.",
    description:
      "Get all three budget sheets together, plus bonus trackers and free updates whenever we add something new.",
    color: "berry",
    image: "/assets/sheets/bundle/slides/card.webp",
    gallery: slides("/assets/sheets/bundle/slides", [
      "Everything Bundle: Starter, Complete and Ultimate, both Ultimate styles, bonus trackers and free updates",
      "What's included: all three sheets, both Ultimate styles, bonus trackers and free updates",
      "Every style for one price: Complete and Ultimate side by side",
      "How it works: check out, make a copy of each sheet, pick one and go",
    ]),
    features: [
      "Starter, Complete and Ultimate sheets",
      "Both Ultimate styles: Navy & Gold and Vivid",
      "Bonus trackers: bills, subscriptions, sinking funds",
      "Free future updates",
    ],
    bestFor: "Getting everything at once",
    checkout: "",
  },
};
