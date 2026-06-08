- DO NOT EVER TRY TO RUN TSC OR ESLINT OR TESTS ON YOUR OWN UNLESS ASKED.
- Do not use function keyword: only arrow functions.
- Do not write implicit code: always be explicit.
- Never use `else` or `else if`. Use early returns.
- Do not write complex logic in conditions. Extract to named variables first.

## Core Principle

Every meaningful computation must have a descriptive variable name.
Identifiers are self-documenting. Code should read top-to-bottom like
short, clear sentences. Developer experience (readability, ease of understanding) is more important than developer efficiency (number of lines of code, terseness, etc).

---

## Control Flow

Use flat code and early returns. Always void nesting when possible.

Rules:

- ALWAYS OMIT BRACES IF `if` body is a single line.
- One-line `if` body: omit braces.
- Multi-line `if` body: use braces.
- Never write `else` or `else if`.
- Never place complex logic directly in conditionals.

Example:

```ts
const getLabel = (count: number): string => {
  const isEmpty = count === 0;
  if (isEmpty) return "No items";

  const isSingle = count === 1;
  if (isSingle) return "One item";

  return `${count} items`;
};
```

---

## Functions

Use arrow functions only.
Always use block bodies and explicit returns.

Example:

```ts
const add = (firstNumber: number, secondNumber: number): number => {
  return firstNumber + secondNumber;
};
```

---

## Variables Over Inline Logic

Do not embed meaningful logic in JSX, return statements, or conditions.
Compute values first. Name them clearly.

Example:

```ts
const hasItems = cart.length > 0;
const isCheckoutEnabled = hasItems && isUserLoggedIn;
const buttonLabel = isCheckoutEnabled ? "Checkout" : "Add items to cart";
```

## Boolean identifiers are prefixed with `is`, `has`, `can`, `should`, etc.

Example:

```ts
const isVisible = true;
const hasError = false;
const canSubmit = isFormValid && !isSubmitting;
const shouldShowTooltip = isHovered && !isMobile;
```

## Function names are prefixed with a verb describing what they do.

Example:

```ts
const getUserName = (user: UserT): string => {
  return `${user.firstName} ${user.lastName}`;
};

const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
  event.preventDefault();
  // submission logic
};
```

# Copilot Instructions

These instructions define the coding style, structure, and readability standards for this repository.

The primary goal is **readable, explicit, flat, top-down code**.

Code should be easy to scan, easy to reason about, and difficult to misinterpret. Prefer clarity over terseness. Prefer named intermediate values over inline cleverness. Prefer simple control flow over compact abstractions.

Do not optimize for fewer lines of code. Optimize for lower cognitive load.

---

## Agent Behavior

Do not run validation, build, lint, typecheck, or test commands unless explicitly asked.

This includes, but is not limited to:

```txt
tsc
eslint
npm test
pnpm test
yarn test
vitest
jest
npm run build
pnpm build
```

When editing code, make the requested changes only. Do not perform unrelated cleanup, broad refactors, formatting sweeps, or dependency changes unless explicitly requested.

---

## Core Principles

Every meaningful computation should have a descriptive variable name.

Code should read top-to-bottom like a sequence of short, clear sentences. The reader should not need to mentally unpack nested logic, dense conditionals, implicit returns, or clever inline expressions.

Prefer this:

```ts
const hasItems = cart.items.length > 0;
const isUserAllowedToCheckout = user.status === "active";
const canCheckout = hasItems && isUserAllowedToCheckout;

if (!canCheckout) return;
```

Avoid this:

```ts
if (cart.items.length > 0 && user.status === "active") {
  checkout();
}
```

The first version explains itself. The second version forces the reader to parse logic inside the condition.

---

## Explicit Code Only

Do not write implicit code.

Use explicit return types, explicit returns, explicit variable names, and explicit control flow.

Prefer this:

```ts
const addNumbers = (firstNumber: number, secondNumber: number): number => {
  return firstNumber + secondNumber;
};
```

Avoid this:

```ts
const addNumbers = (a: number, b: number) => a + b;
```

Rules:

- Always use arrow functions.
- Always use block bodies.
- Always use explicit `return`.
- Always use explicit function return types.
- Do not use implicit arrow returns.
- Do not use the `function` keyword.
- Do not use classes.
- Do not use class components.
- Do not use clever shorthand when explicit code is clearer.

---

## Control Flow

Use flat control flow.

Prefer early returns. Avoid nested branches. Code should move downward in a straight line whenever possible.

Rules:

- Never use `else`.
- Never use `else if`.
- Use early returns instead.
- Avoid nested `if` blocks.
- Never place complex logic directly inside conditional parentheses.
- Compute meaningful conditions in named variables first.
- One-line `if` bodies may omit braces.
- Multi-line `if` bodies must use braces.
- Never use `while` loops.
- Never use `for i` loops.
- Use `for...of` when iteration is needed.

Prefer this:

```ts
const getItemLabel = (count: number): string => {
  const isEmpty = count === 0;
  if (isEmpty) return "No items";

  const isSingleItem = count === 1;
  if (isSingleItem) return "One item";

  return `${count} items`;
};
```

Avoid this:

```ts
const getItemLabel = (count: number): string => {
  if (count === 0) {
    return "No items";
  } else if (count === 1) {
    return "One item";
  } else {
    return `${count} items`;
  }
};
```

Prefer this:

```ts
const getVisibleUsers = (users: UserT[]): UserT[] => {
  const visibleUsers: UserT[] = [];

  for (const user of users) {
    const isVisible = user.isActive && !user.isDeleted;
    if (!isVisible) continue;

    visibleUsers.push(user);
  }

  return visibleUsers;
};
```

Avoid this:

```ts
const getVisibleUsers = (users: UserT[]): UserT[] => {
  const visibleUsers = [];

  for (let i = 0; i < users.length; i++) {
    if (users[i].isActive && !users[i].isDeleted) {
      visibleUsers.push(users[i]);
    }
  }

  return visibleUsers;
};
```

---

## Conditions

Do not hide logic inside conditions.

A condition should usually read like a named fact.

Prefer this:

```ts
const isActiveUser = user.status === "active";
const hasRequiredRole = user.roles.includes(requiredRole);
const canAccessRoute = isActiveUser && hasRequiredRole;

if (!canAccessRoute) return null;
```

Avoid this:

```ts
if (user.status === "active" && user.roles.includes(requiredRole)) {
  return <Route />;
}
```

Do not compute values inside `if` parentheses.

Avoid this:

```ts
if (getTotalPrice(cart.items) > user.availableBalance) return;
```

Prefer this:

```ts
const totalPrice = getTotalPrice(cart.items);
const isBalanceTooLow = totalPrice > user.availableBalance;

if (isBalanceTooLow) return;
```

---

## Variables Over Inline Logic

Do not embed meaningful logic inside JSX, return statements, function arguments, or conditions.

Compute first. Name the result. Use the named result.

Prefer this:

```ts
const hasItems = cart.items.length > 0;
const isCheckoutEnabled = hasItems && isUserLoggedIn;
const buttonLabel = isCheckoutEnabled ? "Checkout" : "Add items to cart";

return (
  <button disabled={!isCheckoutEnabled}>
    {buttonLabel}
  </button>
);
```

Avoid this:

```tsx
return (
  <button disabled={cart.items.length === 0 || !isUserLoggedIn}>
    {cart.items.length > 0 && isUserLoggedIn ? "Checkout" : "Add items to cart"}
  </button>
);
```

Ternaries are allowed only when they are simple, readable, and assigned to a named variable.

Avoid nested ternaries.

---

## Naming

Names should make the code immediately understandable.

Keystrokes are free. Do not abbreviate meaningful words.

Rules:

- Boolean names must begin with words like `is`, `has`, `can`, `should`, `was`, `will`, or `does`.
- Function names must begin with a verb.
- Event variables must not be named `e` or `evt`.
- Index variables must not be named `i` or `idx`.
- Request and response variables must not be named `req` or `res`.
- Avoid vague names like `data`, `item`, `value`, `result`, or `temp` unless the surrounding context makes the meaning completely obvious.
- Use domain-specific names when possible.

Prefer this:

```ts
const isVisible = true;
const hasError = false;
const canSubmit = isFormValid && !isSubmitting;
const shouldShowTooltip = isHovered && !isMobile;
```

Prefer this:

```ts
const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
  event.preventDefault();
};
```

Avoid this:

```ts
const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
  e.preventDefault();
};
```

Prefer this:

```ts
const getUserDisplayName = (user: UserT): string => {
  return `${user.firstName} ${user.lastName}`;
};
```

Avoid this:

```ts
const getName = (u: UserT): string => {
  return `${u.firstName} ${u.lastName}`;
};
```

---

## TypeScript

Use simple, explicit TypeScript.

Rules:

- Use `type`, never `interface`.
- Never use `enum`.
- Use `as const` objects instead of enums.
- All custom type names must end with `T`.
- Avoid generic abstractions unless they materially improve clarity.
- Prefer precise types over broad types.
- Avoid `any`.
- Avoid type assertions unless necessary.
- Prefer type-only imports when importing types.

Prefer this:

```ts
type UserStatusT = "active" | "inactive" | "deleted";

type UserT = {
  id: string;
  firstName: string;
  lastName: string;
  status: UserStatusT;
};
```

Prefer this instead of an enum:

```ts
const UserStatus = {
  active: "active",
  inactive: "inactive",
  deleted: "deleted",
} as const;

type UserStatusT = (typeof UserStatus)[keyof typeof UserStatus];
```

Avoid this:

```ts
enum UserStatus {
  active = "active",
  inactive = "inactive",
  deleted = "deleted",
}
```

Avoid this:

```ts
interface User {
  id: string;
}
```

Prefer this:

```ts
type UserT = {
  id: string;
};
```

---

## Function Parameters

Never destructure function parameters.

Always receive the full parameter object and access values with dot notation. This preserves source context and makes call-site relationships easier to understand.

Prefer this:

```ts
type CreateUserInputT = {
  firstName: string;
  lastName: string;
  email: string;
};

const createUser = (input: CreateUserInputT): UserT => {
  const displayName = `${input.firstName} ${input.lastName}`;

  return {
    id: crypto.randomUUID(),
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    displayName,
  };
};
```

Avoid this:

```ts
const createUser = ({
  firstName,
  lastName,
  email,
}: CreateUserInputT): UserT => {
  return {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    displayName: `${firstName} ${lastName}`,
  };
};
```

---

## Objects and Props

Do not destructure props.

Always access props through the `props` object.

Prefer this:

```tsx
type ProfileCardPropsT = {
  user: {
    firstName: string;
    lastName: string;
    verifiedAt: string | null;
  };
};

const ProfileCard = (props: ProfileCardPropsT): JSX.Element => {
  const fullName = `${props.user.firstName} ${props.user.lastName}`;
  const isVerified = props.user.verifiedAt !== null;

  return (
    <div className="ProfileCard">
      <span className="ProfileCardName">{fullName}</span>
      {isVerified && <span className="ProfileCardBadge">Verified</span>}
    </div>
  );
};
```

Avoid this:

```tsx
const ProfileCard = ({ user }: ProfileCardPropsT): JSX.Element => {
  const fullName = `${user.firstName} ${user.lastName}`;

  return <div>{fullName}</div>;
};
```

---

## React

Use simple function components with narrow responsibility.

Rules:

- Function components only.
- No class components.
- No prop destructuring.
- Keep component responsibility narrow.
- Keep render logic shallow.
- Compute named values before JSX.
- Do not put meaningful business logic directly in JSX.
- Avoid deeply nested JSX.
- Extract small components when markup becomes difficult to scan.
- Prefer `datass` for state instead of `useState`.
- Do not use React Context for platform or shared application state unless explicitly required.

Prefer this:

```tsx
type SubmitButtonPropsT = {
  isFormValid: boolean;
  isSubmitting: boolean;
};

const SubmitButton = (props: SubmitButtonPropsT): JSX.Element => {
  const canSubmit = props.isFormValid && !props.isSubmitting;
  const buttonLabel = props.isSubmitting ? "Submitting..." : "Submit";

  return <button disabled={!canSubmit}>{buttonLabel}</button>;
};
```

Avoid this:

```tsx
const SubmitButton = ({
  isFormValid,
  isSubmitting,
}: SubmitButtonPropsT): JSX.Element => {
  return (
    <button disabled={!isFormValid || isSubmitting}>
      {isSubmitting ? "Submitting..." : "Submit"}
    </button>
  );
};
```

---

## State Management

Prefer `datass` for state management.

Use `datass` for shared state and `useDatass` for local component state.

Prefer this:

```ts
import { datass, useDatass } from "datass";

type UserStoreT = {
  currentUserId: string | null;
  isLoaded: boolean;
};

const $userStore = datass.object<UserStoreT>({
  currentUserId: null,
  isLoaded: false,
});
```

Prefer this for local component state:

```tsx
import { useDatass } from "datass";

type SearchFormStateT = {
  searchText: string;
  isFocused: boolean;
};

const SearchForm = (): JSX.Element => {
  const formState = useDatass.object<SearchFormStateT>({
    searchText: "",
    isFocused: false,
  });

  const handleSearchTextChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    formState.searchText = event.target.value;
  };

  return (
    <input value={formState.searchText} onChange={handleSearchTextChange} />
  );
};
```

Avoid reaching for `useState` by default.

---

## JSX

JSX should be visually calm and easy to scan.

Rules:

- Keep JSX shallow.
- Avoid nested conditional rendering.
- Use named booleans for render conditions.
- Use named variables for labels, classes, disabled states, and derived values.
- Avoid inline computation inside JSX.
- Avoid nested ternaries.
- Avoid large anonymous inline functions in JSX.

Prefer this:

```tsx
const UserBadge = (props: UserBadgePropsT): JSX.Element => {
  const isVerified = props.user.verifiedAt !== null;
  const badgeLabel = isVerified ? "Verified" : "Unverified";

  return <span className="UserBadge">{badgeLabel}</span>;
};
```

Avoid this:

```tsx
const UserBadge = (props: UserBadgePropsT): JSX.Element => {
  return (
    <span className="UserBadge">
      {props.user.verifiedAt !== null ? "Verified" : "Unverified"}
    </span>
  );
};
```

---

## Async Code

Async code should stay flat.

Rules:

- Prefer `await` over promise chains.
- Avoid nested `try/catch` blocks.
- Name successful results clearly.
- Name errors clearly.
- Return early on failure.
- Use `await-to-js` style error handling when available in the project.

Prefer this:

```ts
const loadUser = async (userId: string): Promise<UserT | null> => {
  const [loadUserError, user] = await to(userService.getUser(userId));

  if (loadUserError) {
    logger.error(loadUserError);
    return null;
  }

  return user;
};
```

Avoid this:

```ts
const loadUser = async (userId: string): Promise<UserT | null> => {
  try {
    return await userService.getUser(userId);
  } catch (error) {
    logger.error(error);
    return null;
  }
};
```

---

## Loops and Collections

Prefer readable iteration over clever collection chains.

Rules:

- Never use `while`.
- Never use `for i` loops.
- Prefer `for...of`.
- Use `map`, `filter`, and `find` when they stay simple.
- Avoid dense chains of `map/filter/reduce`.
- Avoid `reduce` unless it is clearly the most readable option.
- Name intermediate collection results.

Prefer this:

```ts
const getActiveUserNames = (users: UserT[]): string[] => {
  const activeUsers = users.filter((user: UserT): boolean => {
    return user.status === "active";
  });

  const activeUserNames = activeUsers.map((user: UserT): string => {
    return `${user.firstName} ${user.lastName}`;
  });

  return activeUserNames;
};
```

Avoid this:

```ts
const getActiveUserNames = (users: UserT[]): string[] =>
  users
    .filter((u) => u.status === "active")
    .map((u) => `${u.firstName} ${u.lastName}`);
```

---

## Error Handling

Error handling should be direct and unsurprising.

Rules:

- Return early when an error prevents the function from continuing.
- Do not hide error handling in nested branches.
- Do not swallow errors silently.
- Use descriptive error variable names.
- Avoid broad `catch` blocks unless the function can handle the error meaningfully.

Prefer this:

```ts
const saveUser = async (user: UserT): Promise<boolean> => {
  const [saveUserError] = await to(userService.saveUser(user));

  if (saveUserError) {
    logger.error(saveUserError);
    return false;
  }

  return true;
};
```

---

## Styling

Use project styling conventions.

Rules:

- Do not introduce Tailwind utility classes unless the project already requires Tailwind for the touched code.
- Prefer semantic class names.
- Prefer design-system tokens and CSS variables.
- Do not hard-code colors, spacing, shadows, or typography values when tokens exist.
- Avoid inline styles unless explicitly required.

Prefer this:

```tsx
return (
  <div className="ProfileCard">
    <span className="ProfileCardName">{fullName}</span>
  </div>
);
```

Avoid this:

```tsx
return (
  <div className="p-4 shadow-lg rounded-xl text-gray-700">
    <span>{fullName}</span>
  </div>
);
```

---

## Comments

Use comments sparingly.

Good code should explain itself through names and structure. Add comments only when they explain intent, constraints, non-obvious behavior, or architectural context.

Avoid comments that merely repeat the code.

Prefer this:

```ts
// The shell owns navigation state, so products should request navigation through the router package.
router.go(props.route);
```

Avoid this:

```ts
// Set isVisible to true.
const isVisible = true;
```

---

## Refactoring Guidelines

When improving existing code, prioritize readability.

Refactor toward:

- flatter control flow
- smaller functions
- named intermediate values
- explicit return types
- clearer variable names
- fewer nested blocks
- less inline logic
- narrower component responsibility

Do not refactor for cleverness, terseness, abstraction, or personal preference.

---

## Default Code Shape

When adding new TypeScript code, prefer this general shape:

```ts
type InputT = {
  value: string;
};

type OutputT = {
  normalizedValue: string;
  isValid: boolean;
};

const getOutput = (input: InputT): OutputT => {
  const normalizedValue = input.value.trim();
  const isValid = normalizedValue.length > 0;

  return {
    normalizedValue,
    isValid,
  };
};
```

When adding new React code, prefer this general shape:

```tsx
type ExamplePropsT = {
  title: string;
  count: number;
};

const Example = (props: ExamplePropsT): JSX.Element => {
  const isEmpty = props.count === 0;
  const countLabel = isEmpty ? "No items" : `${props.count} items`;

  return (
    <section className="Example">
      <h2 className="ExampleTitle">{props.title}</h2>
      <p className="ExampleCount">{countLabel}</p>
    </section>
  );
};
```

---

## Summary

Write code that is explicit, flat, named, and easy to scan.

Avoid code that is nested, clever, abbreviated, implicit, or dense.

The best code in this repository should feel obvious when read from top to bottom.
