const e=`---
title: How to Think Like a Developer
---

## Variables as Labeled Boxes

A **variable** is a name you give to a piece of data. Think of it as a labeled box: you put something in, give it a name, and use the name later.

> "Store the stock price in a variable called \`price\`. When the user clicks, use \`price\`."

The computer remembers the value so you don't have to repeat it.

## Data Types

Different kinds of things go in the box:

- **Numbers** — \`42\`, \`99.99\`
- **Text (strings)** — \`"AAPL"\`, \`"hello"\`
- **Booleans** — \`true\` or \`false\`
- **Lists (arrays)** — \`[1, 2, 3]\`, \`["apple", "banana"]\`

Each type has rules. You can't add \`"hello"\` + \`42\` and get something sensible—the computer needs to know what you mean.

## Functions as Reusable Recipes

A **function** is a reusable block of code. Give it inputs (ingredients), it follows steps, and returns an output (the result).

> "Function: \`calculatePercentageChange\`. Input: old price, new price. Steps: subtract old from new, divide by old, multiply by 100. Output: the percentage."

Use the same function everywhere you need that calculation.

## Conditionals as Decision-Making

**Conditionals** are "if this, then that, otherwise something else."

> "If the price went up, show green. Otherwise, show red."

Programs make thousands of these decisions per second.

## Loops as Repetition

**Loops** repeat an action for every item in a list.

> "For each stock in the watchlist, display its price and change."

Instead of writing the same code 100 times, you write it once and loop.

## Data Flow: Input → Processing → Output

Every program follows this pattern:

1. **Input** — Data comes in (user click, API response, file)
2. **Processing** — You transform it (calculate, filter, format)
3. **Output** — Something happens (screen update, file saved, API call)

A program is just this cycle, over and over.

## Breaking Problems into Steps (Pseudocode)

Before writing code, write **pseudocode**: plain English steps.

**Example: Making a cup of coffee**

1. Get a mug
2. Add water to the kettle
3. Boil the water
4. Add coffee to the mug
5. Pour boiled water into the mug
6. Stir
7. Add milk or sugar if desired
8. Drink

**Example: Calculating a stock's percentage change**

1. Get the old price and new price
2. Subtract old from new
3. Divide the result by the old price
4. Multiply by 100
5. That's the percentage change

**Example: Deciding what to wear based on weather**

1. Check the weather (temperature, precipitation)
2. If it's raining, bring an umbrella and wear a jacket
3. If it's hot (over 80°F), wear shorts and a t-shirt
4. If it's cold (under 50°F), wear layers and a coat
5. Otherwise, wear something in between

---

**No actual code yet.** This is pure mental model building. Once you think in steps, the code writes itself.
`;export{e as default};
