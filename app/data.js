// NestEgg seed data — the Alvarez family, a fictional household of four.
// Every figure below is the seed. The app computes all totals from these rows,
// so income, spending, savings and envelope bars can never disagree.
export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: 'Maya & Leo Alvarez + Sofia (9) and Noah (6)',
  monthlyIncome: 6400,
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f', icon: '⌂' },
  { id: 'groceries', label: 'Groceries', color: '#7a9b3f', icon: '◉' },
  { id: 'transport', label: 'Transport', color: '#3a7ca5', icon: '➤' },
  { id: 'utilities', label: 'Utilities', color: '#c98a2e', icon: '⚡' },
  { id: 'dining', label: 'Dining Out', color: '#b4552d', icon: '🍽' },
  { id: 'kids', label: 'Kids', color: '#7c5aa5', icon: '✦' },
  { id: 'health', label: 'Health', color: '#c25b7a', icon: '+' },
  { id: 'fun', label: 'Fun', color: '#2e8b8b', icon: '♪' },
  { id: 'income', label: 'Income', color: '#2f6b4f', icon: '$' },
];

// Planned monthly envelope budgets. Spent amounts are computed from transactions.
export const SEED_BUDGETS = {
  housing: 1800,
  groceries: 850,
  transport: 420,
  utilities: 310,
  dining: 300,
  kids: 380,
  health: 220,
  fun: 240,
};

export const SEED_GOALS = [
  { id: 'emergency', name: 'Emergency Fund', target: 10000, saved: 7200, note: 'Six months of essentials, for the unexpected.' },
  { id: 'vacation', name: 'Family Vacation', target: 2500, saved: 1450, note: 'A week at the coast next summer — Sofia picked the beach.' },
  { id: 'car', name: 'Car Down Payment', target: 8000, saved: 3100, note: 'Replacing the old sedan before it gives up for good.' },
];

// November 2026: 39 expenses + 3 income rows = 42 rows.
// Expenses total $4,707.18; income $6,400.00; saved $1,692.82 (26.5%).
export const SEED_TRANSACTIONS = {
  '2026-11': [
    { id: 'n01', date: '2026-11-01', desc: 'Monthly rent — Maple St apartment', cat: 'housing', amount: -1800.00 },
    { id: 'n02', date: '2026-11-01', desc: 'Paycheck — Maya (school office)', cat: 'income', amount: 3850.00 },
    { id: 'n03', date: '2026-11-02', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -168.40 },
    { id: 'n04', date: '2026-11-03', desc: 'Electric bill — City Power', cat: 'utilities', amount: -132.40 },
    { id: 'n05', date: '2026-11-03', desc: 'Gas — Shell, Maple Ave', cat: 'transport', amount: -48.60 },
    { id: 'n06', date: '2026-11-04', desc: 'School lunches — Sofia & Noah', cat: 'kids', amount: -85.00 },
    { id: 'n07', date: '2026-11-05', desc: 'Pizza night — Tony’s', cat: 'dining', amount: -38.50 },
    { id: 'n08', date: '2026-11-06', desc: 'Pharmacy — Noah’s allergy meds', cat: 'health', amount: -28.40 },
    { id: 'n09', date: '2026-11-07', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -142.75 },
    { id: 'n10', date: '2026-11-08', desc: 'Movie night — family of four', cat: 'fun', amount: -42.00 },
    { id: 'n11', date: '2026-11-09', desc: 'Internet — Fiber 300', cat: 'utilities', amount: -79.99 },
    { id: 'n12', date: '2026-11-10', desc: 'Gas — Shell, Maple Ave', cat: 'transport', amount: -52.30 },
    { id: 'n13', date: '2026-11-11', desc: 'Soccer fees — Sofia, fall season', cat: 'kids', amount: -120.00 },
    { id: 'n14', date: '2026-11-12', desc: 'Lunch out — Leo & Maya', cat: 'dining', amount: -62.00 },
    { id: 'n15', date: '2026-11-13', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -189.20 },
    { id: 'n16', date: '2026-11-14', desc: 'Dentist checkup — Maya', cat: 'health', amount: -150.00 },
    { id: 'n17', date: '2026-11-15', desc: 'Paycheck — Leo (warehouse)', cat: 'income', amount: 2400.00 },
    { id: 'n18', date: '2026-11-15', desc: 'Metro passes x2', cat: 'transport', amount: -120.00 },
    { id: 'n19', date: '2026-11-16', desc: 'Water bill', cat: 'utilities', amount: -68.90 },
    { id: 'n20', date: '2026-11-16', desc: 'Renter’s insurance', cat: 'housing', amount: -42.00 },
    { id: 'n21', date: '2026-11-17', desc: 'Takeout tacos — Tuesday treat', cat: 'dining', amount: -24.75 },
    { id: 'n22', date: '2026-11-18', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -96.50 },
    { id: 'n23', date: '2026-11-18', desc: 'Car service — oil & brakes check', cat: 'transport', amount: -185.00 },
    { id: 'n24', date: '2026-11-19', desc: 'Library books & school supplies', cat: 'kids', amount: -46.90 },
    { id: 'n25', date: '2026-11-20', desc: 'Gym membership — Maya', cat: 'health', amount: -45.00 },
    { id: 'n26', date: '2026-11-20', desc: 'Streaming — family plan', cat: 'fun', amount: -15.99 },
    { id: 'n27', date: '2026-11-21', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -121.30 },
    { id: 'n28', date: '2026-11-21', desc: 'Brunch — The Corner Cafe', cat: 'dining', amount: -45.20 },
    { id: 'n29', date: '2026-11-22', desc: 'Gas — Shell, Maple Ave', cat: 'transport', amount: -45.75 },
    { id: 'n30', date: '2026-11-23', desc: 'Plumber — fixed kitchen leak', cat: 'housing', amount: -120.00 },
    { id: 'n31', date: '2026-11-24', desc: 'Phone bill — two lines', cat: 'utilities', amount: -64.00 },
    { id: 'n32', date: '2026-11-24', desc: 'Board game — family game night', cat: 'fun', amount: -28.00 },
    { id: 'n33', date: '2026-11-25', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -74.85 },
    { id: 'n34', date: '2026-11-25', desc: 'Tutoring — Noah, maths', cat: 'kids', amount: -90.00 },
    { id: 'n35', date: '2026-11-25', desc: 'Side gig — Leo, weekend deliveries', cat: 'income', amount: 150.00 },
    { id: 'n36', date: '2026-11-26', desc: 'Coffee & pastries — bakery run', cat: 'dining', amount: -19.80 },
    { id: 'n37', date: '2026-11-26', desc: 'Vitamins & first-aid kit', cat: 'health', amount: -22.60 },
    { id: 'n38', date: '2026-11-26', desc: 'Parking — downtown', cat: 'transport', amount: -28.00 },
    { id: 'n39', date: '2026-11-27', desc: 'Concert tickets — school fundraiser', cat: 'fun', amount: -120.00 },
    { id: 'n40', date: '2026-11-27', desc: 'Toy store — Noah’s birthday gift', cat: 'kids', amount: -32.50 },
    { id: 'n41', date: '2026-11-28', desc: 'GreenMart top-up shop', cat: 'groceries', amount: -58.20 },
    { id: 'n42', date: '2026-11-28', desc: 'Dinner out — anniversary, Leo & Maya', cat: 'dining', amount: -52.40 },
  ],
  // October 2026: 28 expenses + 3 income rows = 31 rows.
  // Expenses total $3,873.28; income $6,400.00; saved $2,526.72 (39.5%).
  '2026-10': [
    { id: 'o01', date: '2026-10-01', desc: 'Monthly rent — Maple St apartment', cat: 'housing', amount: -1800.00 },
    { id: 'o02', date: '2026-10-01', desc: 'Paycheck — Maya (school office)', cat: 'income', amount: 3850.00 },
    { id: 'o03', date: '2026-10-03', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -174.10 },
    { id: 'o04', date: '2026-10-04', desc: 'Electric bill — City Power', cat: 'utilities', amount: -118.60 },
    { id: 'o05', date: '2026-10-05', desc: 'Gas — Shell, Maple Ave', cat: 'transport', amount: -51.20 },
    { id: 'o06', date: '2026-10-06', desc: 'School lunches — Sofia & Noah', cat: 'kids', amount: -85.00 },
    { id: 'o07', date: '2026-10-08', desc: 'Pizza night — Tony’s', cat: 'dining', amount: -41.30 },
    { id: 'o08', date: '2026-10-10', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -158.45 },
    { id: 'o09', date: '2026-10-11', desc: 'Internet — Fiber 300', cat: 'utilities', amount: -79.99 },
    { id: 'o10', date: '2026-10-12', desc: 'Metro passes x2', cat: 'transport', amount: -120.00 },
    { id: 'o11', date: '2026-10-13', desc: 'Halloween costumes — Sofia & Noah', cat: 'kids', amount: -68.40 },
    { id: 'o12', date: '2026-10-14', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -166.80 },
    { id: 'o13', date: '2026-10-15', desc: 'Paycheck — Leo (warehouse)', cat: 'income', amount: 2400.00 },
    { id: 'o14', date: '2026-10-15', desc: 'Dentist checkup — Noah', cat: 'health', amount: -95.00 },
    { id: 'o15', date: '2026-10-16', desc: 'Renter’s insurance', cat: 'housing', amount: -42.00 },
    { id: 'o16', date: '2026-10-17', desc: 'Gas — Shell, Maple Ave', cat: 'transport', amount: -47.90 },
    { id: 'o17', date: '2026-10-18', desc: 'Takeout — Sunday noodles', cat: 'dining', amount: -33.60 },
    { id: 'o18', date: '2026-10-20', desc: 'Water bill', cat: 'utilities', amount: -61.25 },
    { id: 'o19', date: '2026-10-21', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -149.30 },
    { id: 'o20', date: '2026-10-22', desc: 'Gym membership — Maya', cat: 'health', amount: -45.00 },
    { id: 'o21', date: '2026-10-23', desc: 'School trip — Sofia, science museum', cat: 'kids', amount: -58.00 },
    { id: 'o22', date: '2026-10-24', desc: 'Streaming — family plan', cat: 'fun', amount: -15.99 },
    { id: 'o23', date: '2026-10-25', desc: 'GreenMart top-up shop', cat: 'groceries', amount: -88.15 },
    { id: 'o24', date: '2026-10-25', desc: 'Brunch — The Corner Cafe', cat: 'dining', amount: -39.75 },
    { id: 'o25', date: '2026-10-26', desc: 'Phone bill — two lines', cat: 'utilities', amount: -64.00 },
    { id: 'o26', date: '2026-10-27', desc: 'Side gig — Leo, weekend deliveries', cat: 'income', amount: 150.00 },
    { id: 'o27', date: '2026-10-27', desc: 'Car wash & parking', cat: 'transport', amount: -36.50 },
    { id: 'o28', date: '2026-10-28', desc: 'Pumpkin patch — family outing', cat: 'fun', amount: -54.00 },
    { id: 'o29', date: '2026-10-29', desc: 'Pharmacy — vitamins', cat: 'health', amount: -31.20 },
    { id: 'o30', date: '2026-10-30', desc: 'Tutoring — Noah, maths', cat: 'kids', amount: -90.00 },
    { id: 'o31', date: '2026-10-31', desc: 'Halloween dinner out', cat: 'dining', amount: -57.80 },
  ],
};

export const MONTHS = [
  { key: '2026-10', label: 'October 2026' },
  { key: '2026-11', label: 'November 2026' },
];
