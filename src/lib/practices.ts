export interface Principle {
  title: string;
  description: string;
  good?: string;
  bad?: string;
}

export interface Category {
  slug: string;
  title: string;
  icon: string;
  description: string;
  color: string;
  principles: Principle[];
}

export const categories: Category[] = [
  {
    slug: "clean-code",
    title: "Clean Code",
    icon: "✨",
    description:
      "Writing code that is readable, maintainable, and expressive. Clean code is easy for humans to understand and change.",
    color: "#0070f3",
    principles: [
      {
        title: "Meaningful Names",
        description:
          "Use descriptive, intention-revealing names for variables, functions, and classes. Avoid single-letter variables (except loop counters) and cryptic abbreviations.",
        good: `// Good: clear intent
const userAuthToken = generateToken(user);
const isEligibleForDiscount = user.age >= 65;

function calculateMonthlyRevenue(orders: Order[]): number {
  return orders.reduce((sum, order) => sum + order.total, 0);
}`,
        bad: `// Bad: cryptic names
const t = gen(u);
const flag = u.a >= 65;

function calc(o: any[]): number {
  return o.reduce((s, x) => s + x.t, 0);
}`,
      },
      {
        title: "Small, Focused Functions",
        description:
          "Functions should do one thing and do it well. If a function is doing more than one thing, split it up. Keep functions short (ideally under 20 lines).",
        good: `function validateEmail(email: string): boolean {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password: string): boolean {
  return password.length >= 8;
}`,
        bad: `function validateAndRegisterUser(email: string, password: string, name: string) {
  // validates, hashes password, saves to DB, sends email — too many responsibilities
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) throw new Error('bad email');
  if (password.length < 8) throw new Error('bad password');
  const hash = bcrypt.hashSync(password, 10);
  db.users.insert({ email, hash, name });
  sendWelcomeEmail(email, name);
}`,
      },
      {
        title: "Avoid Magic Numbers",
        description:
          "Replace unexplained numeric or string literals with named constants. This makes code self-documenting and easier to change.",
        good: `const MAX_LOGIN_ATTEMPTS = 5;
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

if (loginAttempts >= MAX_LOGIN_ATTEMPTS) {
  lockAccount(user);
}`,
        bad: `if (loginAttempts >= 5) {
  lockAccount(user);
}

setTimeout(logout, 1800000);`,
      },
      {
        title: "DRY — Don't Repeat Yourself",
        description:
          "Every piece of knowledge should have a single, unambiguous, authoritative representation. Duplication leads to inconsistencies and harder maintenance.",
        good: `function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

// Reused everywhere
const price = formatCurrency(product.price);
const total = formatCurrency(cart.total);`,
        bad: `// Duplicated logic
const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price);
const total = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cart.total);`,
      },
    ],
  },
  {
    slug: "solid-principles",
    title: "SOLID Principles",
    icon: "🏗️",
    description:
      "Five object-oriented design principles that help create maintainable, flexible, and scalable software.",
    color: "#7928ca",
    principles: [
      {
        title: "Single Responsibility Principle (SRP)",
        description:
          "A class or module should have only one reason to change. Separate concerns so that each unit handles exactly one responsibility.",
        good: `class UserRepository {
  save(user: User): void { /* only handles DB persistence */ }
  findById(id: string): User | null { /* only handles DB reads */ }
}

class EmailService {
  sendWelcome(user: User): void { /* only handles emails */ }
}`,
        bad: `class UserManager {
  save(user: User): void { /* DB */ }
  sendWelcomeEmail(user: User): void { /* Email */ }
  generateReport(): string { /* Reporting */ }
  // Too many responsibilities!
}`,
      },
      {
        title: "Open/Closed Principle (OCP)",
        description:
          "Software entities should be open for extension but closed for modification. Add new behavior by extending, not by changing existing code.",
        good: `interface Discount {
  apply(price: number): number;
}

class PercentageDiscount implements Discount {
  constructor(private percent: number) {}
  apply(price: number): number { return price * (1 - this.percent / 100); }
}

class FlatDiscount implements Discount {
  constructor(private amount: number) {}
  apply(price: number): number { return price - this.amount; }
}`,
        bad: `function applyDiscount(price: number, type: string): number {
  if (type === 'percent') return price * 0.9;
  if (type === 'flat') return price - 10;
  // Every new type requires modifying this function
}`,
      },
      {
        title: "Liskov Substitution Principle (LSP)",
        description:
          "Subtypes must be substitutable for their base types. A derived class should extend the base class without changing its expected behavior.",
        good: `class Rectangle {
  constructor(protected width: number, protected height: number) {}
  area(): number { return this.width * this.height; }
}

// Square is a separate shape, not extending Rectangle
class Square {
  constructor(private side: number) {}
  area(): number { return this.side * this.side; }
}`,
        bad: `class Rectangle {
  setWidth(w: number) { this.width = w; }
  setHeight(h: number) { this.height = h; }
  area() { return this.width * this.height; }
}

// Violates LSP — Square breaks Rectangle's expected behavior
class Square extends Rectangle {
  setWidth(w: number) { this.width = w; this.height = w; }
  setHeight(h: number) { this.width = h; this.height = h; }
}`,
      },
      {
        title: "Interface Segregation Principle (ISP)",
        description:
          "Clients should not be forced to depend on interfaces they do not use. Create specific, focused interfaces rather than large, general-purpose ones.",
        good: `interface Readable {
  read(): string;
}
interface Writable {
  write(data: string): void;
}

class FileReader implements Readable {
  read(): string { return fs.readFileSync(this.path, 'utf8'); }
}`,
        bad: `interface FileSystem {
  read(): string;
  write(data: string): void;
  delete(): void;
  list(): string[];
  // Classes forced to implement all of these even if they only need one
}`,
      },
      {
        title: "Dependency Inversion Principle (DIP)",
        description:
          "High-level modules should not depend on low-level modules. Both should depend on abstractions. Depend on interfaces, not concrete implementations.",
        good: `interface Logger {
  log(message: string): void;
}

class UserService {
  constructor(private logger: Logger) {} // Depends on abstraction
  createUser(data: UserData): User {
    const user = new User(data);
    this.logger.log(\`User \${user.id} created\`);
    return user;
  }
}`,
        bad: `class UserService {
  private logger = new ConsoleLogger(); // Tightly coupled to concrete class
  createUser(data: UserData): User {
    const user = new User(data);
    this.logger.log(\`User \${user.id} created\`);
    return user;
  }
}`,
      },
    ],
  },
  {
    slug: "git-workflow",
    title: "Git Workflow",
    icon: "🔀",
    description:
      "Best practices for version control, branching strategies, commit hygiene, and collaborative development.",
    color: "#f81ce5",
    principles: [
      {
        title: "Atomic Commits",
        description:
          "Each commit should represent a single logical change. Atomic commits make history readable, simplify bisecting bugs, and allow clean reverts.",
        good: `# Each commit is focused
git commit -m "feat: add user authentication endpoint"
git commit -m "test: add unit tests for auth endpoint"
git commit -m "docs: document auth API in README"`,
        bad: `# Commits are too broad
git commit -m "wip"
git commit -m "stuff"
git commit -m "fixed everything and also updated readme and added tests"`,
      },
      {
        title: "Conventional Commits",
        description:
          "Follow the Conventional Commits specification for structured, machine-readable commit messages. Use types like feat, fix, docs, test, refactor, chore.",
        good: `feat(auth): add OAuth2 login with Google
fix(cart): prevent duplicate item additions
docs(api): update endpoint documentation
refactor(db): extract query builder to separate module
test(user): add integration tests for user service
chore(deps): bump next from 14.1.0 to 14.2.5`,
        bad: `Update stuff
fixed the bug
CHANGES
asdfgh
my work from today`,
      },
      {
        title: "Short-Lived Feature Branches",
        description:
          "Keep branches short-lived (ideally merged within 1–2 days). Long-lived branches lead to painful merge conflicts and integration problems.",
        good: `# Branch naming convention
feat/PLT-123-add-user-auth
fix/PLT-456-cart-duplicate-bug
chore/update-dependencies

# Merge often, keep in sync with main
git fetch origin
git rebase origin/main`,
        bad: `# Avoid long-lived personal branches
my-feature-branch          # Unclear purpose
johns-work                 # Too vague
new-redesign-v2-final-FINAL # Obviously stale`,
      },
      {
        title: "Never Force Push to Main",
        description:
          "Protect shared branches (main, dev) from force pushes. Force pushing rewrites history and can cause data loss for all collaborators.",
        good: `# Fix mistakes with new commits
git revert HEAD        # Creates a new undo commit
git commit --amend     # Only OK before pushing

# Branch protections in GitHub
# - Require PR reviews
# - Require status checks
# - Disallow force pushes`,
        bad: `# Never on shared branches
git push --force origin main
git push --force-with-lease origin main  # Still dangerous on shared branches

# Instead, use revert for published commits`,
      },
    ],
  },
  {
    slug: "testing",
    title: "Testing",
    icon: "🧪",
    description:
      "Writing effective tests that give confidence in your code without becoming a maintenance burden.",
    color: "#00b341",
    principles: [
      {
        title: "Test Pyramid",
        description:
          "Maintain the right balance of test types: many fast unit tests at the base, fewer integration tests in the middle, and minimal end-to-end tests at the top.",
        good: `// Unit test (fast, isolated) — most of your tests
it('calculates discount correctly', () => {
  expect(applyDiscount(100, 20)).toBe(80);
});

// Integration test (moderate) — key workflows
it('creates user and sends welcome email', async () => {
  const user = await userService.register(data);
  expect(emailQueue).toContainEmail(user.email);
});

// E2E test (slow) — critical user journeys only
test('user can checkout', async ({ page }) => {
  await page.goto('/cart');
  await page.click('text=Checkout');
  await expect(page).toHaveURL('/confirmation');
});`,
      },
      {
        title: "AAA Pattern — Arrange, Act, Assert",
        description:
          "Structure every test with three clear phases: Arrange (set up), Act (execute), Assert (verify). This makes tests readable and predictable.",
        good: `it('returns discounted price for premium users', () => {
  // Arrange
  const user = { type: 'premium', loyaltyYears: 3 };
  const product = { price: 100 };

  // Act
  const price = calculatePrice(product, user);

  // Assert
  expect(price).toBe(85); // 15% premium discount
});`,
        bad: `it('price test', () => {
  expect(calculatePrice({ price: 100 }, { type: 'premium', loyaltyYears: 3 })).toBe(85);
  // No structure — hard to understand what's being tested
});`,
      },
      {
        title: "Test Behavior, Not Implementation",
        description:
          "Tests should verify observable behavior from the outside, not internal implementation details. Tests tied to internals break whenever you refactor.",
        good: `// Tests what the function does, not how
it('returns sorted products by price', () => {
  const products = [{ price: 30 }, { price: 10 }, { price: 20 }];
  const result = sortByPrice(products);
  expect(result[0].price).toBe(10);
  expect(result[2].price).toBe(30);
});`,
        bad: `// Tests internal state — brittle
it('calls Array.sort with correct comparator', () => {
  const spy = jest.spyOn(Array.prototype, 'sort');
  sortByPrice(products);
  expect(spy).toHaveBeenCalledWith(expect.any(Function));
  // Breaks if implementation changes from .sort() to another algorithm
});`,
      },
      {
        title: "Descriptive Test Names",
        description:
          "Test names should describe the scenario and expected outcome. A failing test should tell you exactly what broke without reading the test body.",
        good: `describe('UserService.register', () => {
  it('creates a new user with hashed password', async () => { ... });
  it('throws DuplicateEmailError when email already exists', async () => { ... });
  it('sends a welcome email after successful registration', async () => { ... });
});`,
        bad: `describe('UserService', () => {
  it('test 1', () => { ... });
  it('works', () => { ... });
  it('error case', () => { ... });
});`,
      },
    ],
  },
  {
    slug: "code-review",
    title: "Code Review",
    icon: "👁️",
    description:
      "How to give and receive effective code reviews that improve quality, share knowledge, and build a positive team culture.",
    color: "#ff6b35",
    principles: [
      {
        title: "Review the Code, Not the Person",
        description:
          "Keep feedback focused on the code itself. Use \"the function\" instead of \"you\". Frame suggestions as improvements, not criticisms.",
        good: `// Constructive comment
"This function could be extracted into a helper — it would
make the logic easier to follow and allow reuse elsewhere."

"Consider using a Map here instead of an object literal —
it handles non-string keys more cleanly and has better
iteration performance."`,
        bad: `// Unhelpful / personal comments
"Why would you write it like this?"
"This is wrong."
"I would never do it this way."`,
      },
      {
        title: "Small, Focused PRs",
        description:
          "Keep pull requests small and focused on a single concern. Large PRs are harder to review thoroughly and more likely to introduce bugs.",
        good: `# Good PR size: <400 lines changed, single concern
feat: add password reset email flow
- Add /auth/reset-password endpoint
- Add email template for reset link
- Add rate limiting for reset requests
- Tests for all three

# Estimated review time: 30 minutes`,
        bad: `# Bad PR: thousands of lines, multiple concerns
"Big feature + refactoring + bug fixes + dependency updates"
- 2,400 lines changed across 47 files
# Estimated review time: impossible to review properly`,
      },
      {
        title: "Leave Actionable Comments",
        description:
          "Every review comment should be clear, specific, and actionable. Explain the why, suggest a solution, and use label prefixes (nit:, question:, blocker:).",
        good: `[blocker] This query runs inside a loop which will cause N+1 queries.
Consider using eager loading:

\`\`\`ts
const users = await User.findAll({ include: [Order] });
\`\`\`

[nit] Minor style preference — \`const\` would be more appropriate here
since this value isn't reassigned.

[question] Is there a reason we're not reusing the \`formatDate\`
utility here?`,
        bad: `"Fix this"
"Wrong"
"?"`,
      },
      {
        title: "Approve with Conditions",
        description:
          "If a PR is mostly good with minor issues, approve it with comments rather than blocking. Distinguish between blockers (must fix) and nits (nice to have).",
        good: `✅ Approved — great work! Left a couple nits below,
happy for you to address or ignore at your discretion.

One blocker though: the error handling on line 47 will
silently swallow exceptions — that needs to be fixed
before merging.`,
        bad: `❌ Request Changes: spelling mistake on line 12.
// Blocking a PR for a trivial nit creates unnecessary friction`,
      },
    ],
  },
  {
    slug: "performance",
    title: "Performance",
    icon: "⚡",
    description:
      "Practical techniques for writing efficient code and optimizing application performance.",
    color: "#ffb703",
    principles: [
      {
        title: "Measure Before Optimizing",
        description:
          "Never optimize code without profiling first. Premature optimization wastes time and often makes code harder to read. Find the actual bottleneck, then fix it.",
        good: `// 1. Profile to find actual bottleneck
// 2. Establish a baseline measurement
// 3. Apply targeted optimization
// 4. Measure again to verify improvement

// Example: profiling a slow endpoint
const start = performance.now();
const result = await expensiveOperation();
const duration = performance.now() - start;
console.log(\`Operation took \${duration.toFixed(2)}ms\`);`,
        bad: `// Optimizing without evidence
// "This loop might be slow, let me rewrite it in a complicated way"
// Result: hard to read code with no measurable improvement`,
      },
      {
        title: "Avoid N+1 Queries",
        description:
          "N+1 queries are one of the most common database performance killers. Fetch related data in bulk rather than one query per item.",
        good: `// Fetch all users and their orders in 2 queries
const users = await db.user.findMany({
  include: { orders: true },  // JOIN in a single query
});`,
        bad: `// N+1: 1 query for users + N queries for orders
const users = await db.user.findMany();
for (const user of users) {
  user.orders = await db.order.findMany({ where: { userId: user.id } });
  // 100 users = 101 queries!
}`,
      },
      {
        title: "Cache Strategically",
        description:
          "Cache expensive, frequently-accessed, rarely-changing data. But always consider cache invalidation — stale data can be worse than slow data.",
        good: `// Cache product catalog (changes infrequently)
const CACHE_TTL = 5 * 60; // 5 minutes

async function getProducts(): Promise<Product[]> {
  const cached = await cache.get('products');
  if (cached) return JSON.parse(cached);

  const products = await db.product.findMany();
  await cache.set('products', JSON.stringify(products), CACHE_TTL);
  return products;
}`,
        bad: `// Caching user-specific or frequently changing data without TTL
const userData = await cache.get(\`user:\${id}\`);
// If user updates their profile, they see stale data indefinitely`,
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllSlugs(): string[] {
  return categories.map((c) => c.slug);
}
