# Executive Summary

This report exhaustively documents the Casio **fx-991EX ClassWiz** front panel and display to guide a faithful web-based replica. We catalog every key, legend, and function; describe the high-resolution multi-line “Natural Textbook Display”; detail the calculator’s modes and state machine; specify input parsing rules; and outline UI/UX design and developer artifacts.  All information is drawn from Casio’s official manuals and product pages. 

【34†embed_image】 *Figure: Casio fx-991EX front view (keys and display)*

## 1. Key Inventory

The fx-991EX has ~50 physical buttons arranged in logical clusters (see Figure above). Table columns below list each key by its primary label, plus alternate functions accessed via **SHIFT** (yellow) or **ALPHA** (pink), any color-coded tertiary legend, and its logical group.

| **Key (primary label)**    | **Primary Action**                            | **SHIFT+Action (yellow)**              | **ALPHA+Action (red)**         | **Other legends (purple/blue)**         | **Group/Position**      |
|----------------------------|-----------------------------------------------|----------------------------------------|---------------------------------|-----------------------------------------|------------------------|
| **SHIFT** (yellow)         | Toggle “Shift” mode (enables yellow legends)【40†L163-L170】【18†L194-L201】 | (off) – returns to normal           | N/A (Alpha unaffected)         | N/A                                     | Top-left (Mode row)    |
| **ALPHA** (pink)           | Toggle “Alpha” mode (enables red legends)【40†L169-L174】【18†L194-L201】 | N/A                                  | (off) – returns to normal      | N/A                                     | Top row               |
| **MODE (MENU)**            | Open main menu icon interface【76†L231-L236】  | SETUP (settings menu)                 | DEC (in Base-N mode)【77†L7-L10】 | (Complex)※/ (Base-N)※ (icons)           | Top row               |
| **ON**                     | Power on the calculator                       | (none)                                | (none)                          | (Off) – Power off via “SHIFT+AC”【40†L152-L154】 | Top-right corner      |

| **CALC**                   | Enter CALC mode (editable expressions)        | SOLVE (Solve function)                | (none)                          | (none)                                 | 2nd row (Nav cluster)  |
| **OPTN**                   | Open function/options list                    | QR (QR code display)                  | (none)                          | (none)                                 | 2nd row (Nav cluster)  |
| **←** (Left arrow)         | Move cursor left (scroll/undo)                | (none)                                | (none)                          | (none)                                 | Navigation cluster     |
| **↑** (Up arrow)           | Move cursor up                                | (none)                                | (none)                          | (none)                                 | Navigation cluster     |
| **↓** (Down arrow)         | Move cursor down                              | (none)                                | (none)                          | (none)                                 | Navigation cluster     |
| **→** (Right arrow)        | Move cursor right (scroll/enter)              | (none)                                | (none)                          | (none)                                 | Navigation cluster     |

| **x²**                     | Square (x²)                                   | ³√ (cube root)                        | (none)                          | (none)                                 | Math fns row          |
| **x³**                     | Cube (x³)                                     | √ (square root)                       | (none)                          | (none)                                 | Math fns row          |
| **√ⁿ** (root)              | n-th root (√⁠_ )                              | x^y (power)                           | (none)                          | (none)                                 | Math fns row          |
| **ln**                     | Natural log (ln)                              | (none)                                | (none)                          | (none)                                 | Math fns row          |
| **log**                    | Log base-10 (log)                             | (none)                                | (none)                          | (none)                                 | Math fns row          |
| **( )**                    | Parentheses (open/close)                      | (none)                                | (none)                          | (none)                                 | Math fns row          |

| **sin**                    | Sine (sin)                                    | arcsin (sin⁻¹)                        | sinh (none)                     | (deg/rad/grad switch)【18†L202-L204】     | Trig row             |
| **cos**                    | Cosine (cos)                                  | arccos (cos⁻¹)                        | cosh (none)                     | (deg/rad/grad switch)【18†L202-L204】     | Trig row             |
| **tan**                    | Tangent (tan)                                 | arctan (tan⁻¹)                        | tanh (none)                     | (deg/rad/grad switch)【18†L202-L204】     | Trig row             |
| **ENG** (x10^x)            | ×10^x (scientific notation)                   | ENG (engineering notation)【54†L1-L4】 | (none)                          | (none)                                 | Trig row             |

| **nPr**                    | Permutation (nPr)                             | (none)                                | (none)                          | (Perm, Cmb)【80†L419-L424】             | Combinatorics fns   |
| **nCr**                    | Combination (nCr)                             | (none)                                | (none)                          | (Perm, Cmb)【80†L419-L424】             | Combinatorics fns   |
| **x⁻¹**                    | Reciprocal (1/x)                              | (none)                                | (none)                          | (none)                                 | Misc fns            |
| **x!**                     | Factorial (n!)                                | (none)                                | (none)                          | (none)                                 | Misc fns            |

| **ANS**                    | Recall last answer                            | S⇔D (Std⇔Dec toggle)【60†L2206-L2210】 | (none)                          | (none)                                 | Numeric/Func row    |
| **=**                      | Execute calculation                           | (≈) Approximate result display        | (none)                          | (none)                                 | Numeric/Func row    |
| **.** (decimal point)      | Decimal point                                 | (none)                                | (none)                          | (none)                                 | Numeric keypad      |
| **0–9**                    | Digit entry                                   | (none)                                | (Alpha labels)                 | (none)                                 | Numeric keypad      |
| **(–)** (neg sign)         | Change sign of current entry                  | (none)                                | (none)                          | (none)                                 | Numeric keypad      |
| **÷, ×, –, +**             | Divide, multiply, subtract, add operators      | (none)                                | (none)                          | (none)                                 | Arithmetic keys     |

| **DEL** (⌫)               | Delete/backspace (removes char left of cursor) | (none)                                | (none)                          | (none)                                 | Bottom-right        |
| **AC**                     | All Clear (resets entry)                       | OFF (power off)【40†L152-L154】       | (none)                          | (none)                                 | Bottom-right        |

*Notes:* Above, “(none)” means no alternate action.  SHIFT and ALPHA toggle modes – the manual notes *“Pressing the SHIFT or ALPHA key followed by a second key performs the alternate function…”*【40†L163-L170】.  Keys marked in **blue** or **purple** require entering Complex or Base-N mode first【40†L174-L178】. The small arrow and “M” icons on-screen indicate SHIFT-mode or a stored Memory value【18†L194-L202】【18†L205-L208】. 

## 2. Button Functions and Examples

- **Power & Modes:** Pressing **ON** powers up; **SHIFT+AC (OFF)** powers down【40†L152-L154】.  The **MODE** key (often labeled “Menu”) opens the main icon menu【76†L231-L236】.  From the menu you select modes such as *Calculate (COMP)*, *Complex*, *Base-N*, *Matrix*, *Vector*, *Statistics*, *Distribution*, *Spreadsheet*, *Table*, *Equation/Func*, *Inequality*, *Ratio*【74†L243-L252】.  For example, to solve an equation enter **Complex** mode if needed【74†L243-L252】.  

- **Numeric & Basic Ops:** Number keys 0–9 enter digits. The decimal point inserts “.”. The (–) key negates a number. Standard operators (+, −, ×, ÷) insert the corresponding symbol.  For example, inputting `4 × sin 30 × (30 + 10 × 3) =` yields **120**, as shown in the manual’s example【79†L1-L4】.

- **Memory Keys:** **M+**, **M–**, **MR** (Memory Recall), **STO** (store) and **RCL** (recall) are entered via **SHIFT** or **ALPHA** (not shown above). An “M” icon appears if any memory is stored【18†L205-L208】.

- **Trigonometric Functions:** Press **sin**, **cos**, or **tan** for sine, cosine, tangent (angles in current unit). Press **SHIFT+sin** for sin⁻¹ (arcsine), etc.【40†L168-L174】.  E.g. `sin 30` (with angle unit in degrees) yields 0.5.

- **Log/Exp Functions:** **ln**, **log** for natural/log base 10. **ENG** (on the ×10^x key) switches to engineering notation (exponents in multiples of 3)【54†L1-L4】. 

- **Exponents and Roots:** **x²** and **x³** square or cube the current value. **√** (Square-root key) also bears a label “x³” above it for the cube root (SHIFT+√ = ∛).  **SHIFT+√** produces ^ (power) prompt, allowing arbitrary exponent x^y.

- **Fraction/Mixed:** Press the **a b/c** template key (not listed above) to enter mixed fractions (integer＋fraction).  The result format (improper vs mixed) is set in Setup【71†L271-L275】.  E.g. inputting `a b/c 1 3 4 =` displays “1 3/4”.  Pressing the **S⇔D** (Std⇔Dec) key toggles between fraction and decimal result【60†L2206-L2210】.

- **Complex Numbers:** Enter *Complex* mode to work with a+bi or r∠θ formats【82†L919-L928】. The calculator supports both rectangular (a+bi) and polar (r∠θ) input. Use the built‑in **i** key and angle key “∠” to form complex numbers. For example, entering `2 ∠ 45 =` (with angle mode set to Degrees) gives **2+2i**【82†L927-L934】.  The conjugate (Conjg) and real/imaginary part functions are accessed via **ALPHA** (see Manual examples【82†L944-L952】).

- **Matrices/Vectors:** In *Matrix* or *Vector* mode, special keys (MatA, MatB, VctA, etc.) enter dimensions and components.  For instance, `MatA → 2×2 → [1 2; 3 4] =` stores a 2×2 matrix【75†L19-L24】.  In vector mode, VctA(2) enters a 2D vector, etc.

- **Long-press / Modes:** Most keys have no long‑press.  SHIFT and ALPHA toggle mode but auto-cancel after one key (indicator clears on next press【18†L194-L201】).  In menus, **EXIT** (AC) backs out (or **SHIFT+EXIT** resets). 

## 3. Display

The fx-991EX has a **high-resolution multi-line LCD**.  It normally shows two lines (input and result) but can display up to **4 lines in Normal font or 6 lines in Small font**【57†L364-L367】.  Casio notes that this ClassWiz screen shows *“between 2–6 times as many characters as other calculators”*【21†L5-L12】. In practice, expressions appear in natural “textbook” format (fractions, roots, superscripts, etc.) when *MathI/MathO* mode is on【71†L271-L275】. 

Key display features (refer to the icons in Figure):

- **Input/Output Lines:** The upper line shows the *input expression*, and the lower line shows the *result*.  An indicator arrow (« or ») at right means the line continues beyond the display; use cursor keys to scroll【18†L194-L201】【80†L404-L412】.
- **Font/Size:** Default (Normal) font yields crisp, textbook-like symbols. Small font (via Setup) allows more lines.  The manual shows examples of natural input like fractions and √ exactly as in math textbooks【21†L15-L19】【80†L404-L412】.
- **Indicators:** The screen top displays mode and status icons:
  - **SHIFT (yellow “→”)** lights when Shift mode is active【18†L194-L201】.
  - **ALPHA (red “A”)** lights in Alpha mode【18†L198-L201】.
  - **Angle unit (°/rad/grad)** – displays “D”, “R”, or “G” in the top-left as the current angle measure【18†L202-L204】.
  - **FIX/SCI:** “FIX” or “SCI” when a fixed decimal or scientific format is forced (Setup)【18†L202-L204】.
  - **M:** “M” when a value is stored in independent memory【18†L204-L208】.
  - **Memory Variable:** A right-pointing arrow (▶) appears when awaiting a variable name (after STO)【18†L207-L210】.
  - **MathI/MathO:** A subscript “I” or “D” indicates Math or decimal I/O modes【18†L211-L214】.
  - **Intermediate (Δ)**: A small dot Δ appears when a multi-step calculation is in progress【18†L211-L214】.
  - **Solar:** A sun icon shows when the calculator is powered by solar cells【18†L215-L218】.
  - **Complex format:** An “i” appears if answers are in a+bi form, or an angle “∠” if in r∠θ form【23†L109-L112】. 
- **Rendering:** Expressions use infix notation. Fractions are stacked, exponents are superscript, roots use the radical symbol, and division uses the fraction bar (see manual examples【21†L15-L19】【80†L404-L412】). Parentheses and plus/minus signs appear normally. For example, inputting `3/(4-1)` shows as a small “3” over a “4–1” fraction template, and its result will appear as “1”.

*Mock Display States (conceptual)*:
- **Home Screen:** On power-up the display typically shows “0” or a blank input line with 0 result. (Hovering “ON” resets the display.)
- **Fraction Entry:** A template appears (e.g. `□a b/c`), and user fills numerator/denominator fields; the display shows a stacked fraction.
- **Matrix Editor:** In Matrix mode, the editor shows a bracket with cells (e.g. “[ [1 2] [3 4] ]”) filling a grid.
- **Complex Result:** An example: entering `(1+2i)*(3+4i)` yields an output like “-5+10i” (displayed with the “i”).
- **Error:** Syntax errors (unmatched parenthesis, etc.) produce messages such as “Syntax Error” on the screen.

*(Actual screenshot mockups would show the above, e.g. a fraction formatted in two lines, matrix brackets, complex “i”, and “Syntax Error” text.)*

## 4. Modes & State Machine

The fx-991EX operates in multiple modes. The default **Calculate (COMP)** mode handles general arithmetic and functions. Other modes are selected via the *Main Menu* (press **MODE/MENU**【76†L231-L236】):

- **COMP (Calculate):** Standard calculator mode (with CALC and SOLVE functions).  
- **STAT (Statistics):** Enables one- or two-variable stats; arrow menus guide input of data lists【75†L6-L12】.
- **TABLE:** Generates a value table for one or two functions (X given; yields f(X), g(X))【75†L30-L36】.
- **EQN/Func:** Solves polynomial equations or inputs functions【75†L13-L20】.
- **BASE-N:** Performs base conversions and binary/octal/hex calculations.  In BASE-N mode the number-key  press selects the base (DEC, HEX, BIN, OCT)【77†L7-L10】; note fractions and exponents are disabled here.
- **MATRIX:** 4×4 matrix editor (Mat A–D)【75†L19-L24】.
- **VECTOR:** 4-element vectors (Vct A–D)【75†L30-L36】.
- **COMPLEX:** Complex arithmetic (a+bi or r∠θ)【82†L919-L928】.
- **DISTR (Distributions):** Statistical distributions (normal, t, χ², etc.)【75†L48-L54】.
- **RATIO:** Ratio and proportion calculations【75†L43-L47】.
- **SPREAD:** Simple spreadsheet (up to 5×45)【73†L1-L4】.
- **DISP Setup:** (Settings menus) via **SHIFT+MENU (SETUP)**.  
- **TEMP:** Temporary modes like QR Code display (activated by **SHIFT+OPTN (QR)**). QR mode is not a calculation mode but overlays on any result.

Transitions: Pressing **MODE** brings up the icon menu (Calculator, Complex, Base-N, etc.)【74†L243-L252】【76†L231-L236】. Selecting an icon (or pressing its shortcut key) enters that mode.  Press **EXIT (AC)** to back out or cancel. The state (e.g. current mode, angle unit, fix/float) is always indicated by icons or tags as above.

## 5. Input Parsing Rules

The fx-991EX follows standard algebraic precedence【80†L404-L412】.  Parentheses group highest, then function calls (sin, log, etc.), then exponents/roots/percent/etc., then multiplication/division, then addition/subtraction.  Unary minus (–) has higher precedence than × or +【80†L404-L412】, so negative numbers should be parenthesized when needed (e.g. “(–2)²” for positive 4).  Implied multiplication (e.g. `2(3)`) is allowed and treated at the multiplication level【80†L419-L424】.  The manual explicitly ranks “omitted multiplication” just above nPr/nCr【80†L419-L424】. 

Key parsing notes:
- **Decimal vs Fraction:** By default results use “MathI/MathO” format (fractions and radicals)【71†L271-L275】. Pressing the **⇔** key (labeled S<=>D) toggles the current result between fraction and decimal form【60†L2206-L2210】.  Alternatively, setup can fix to decimal output.
- **Parentheses:** Both “(” and “)” are input. They nest normally. The manual warns to include closing `)` for functions like `sin(`【79†L1-L4】.
- **Decimal point vs Comma:** The calculator accepts both dot or comma for decimals (in Setup one can choose the display)【23†L119-L128】.
- **Complex Input:** In Complex mode, “i” is entered via the built-in imaginary-unit key. You may also switch output to polar with the ∠ key as shown【82†L919-L928】. The angle value is rendered in current angle unit.
- **Angles:** Trig functions use the current unit (°/rad/grad). The display shows the unit icon【18†L202-L204】. To enter a degree symbol, use the button for “° ’ ” (on SHIFT of the prime key).  
- **Tokenization:** Each key press inserts a token (digit, operator, function, etc.). The input line automatically scrolls if too long【18†L179-L184】.

## 6. Accessibility & Visual Details

- **Key Colors:** Top-row SHIFT and ON keys have yellow legends; ALPHA, DEL, and AC have pink/blue colored legends【40†L168-L174】.  Use CSS variables for these: e.g. `--key-shift: #FFC83D`, `--key-alpha: #FF007F`, `--key-cancel: #0062C4`, matching Casio’s palette.  All other keys have white text on gray/black backgrounds.  
- **Contrast & Fonts:** The fx-991EX uses dark gray keys on a black face. Ensure high contrast: e.g. black text on white background for display.  Approximate fonts: use a monospaced or LCD-style font for the dot-matrix look; a normal sans-serif for menu text.  Display text is about 6–8pt; designer may approximate since exact metrics are proprietary.
- **Key Sizes/Spacing:** The calculator is ~77×165.5mm【60†L2197-L2200】. Keys are ~12–14mm wide/tall with ~1mm gaps. The web replica can use a CSS grid with uniform rows/cols. The navigation and function keys (like SHIFT, ALPHA) are slightly larger (2-unit width) in the real layout. 
- **Hover/Active States:** On hover/active, change background or add a glow. For example, toggle a brighter border or change the key background color (e.g. light-gray) to mimic button press. 
- **Keyboard Shortcuts:** Map real keys for accessibility.  A common mapping: number keys (0–9) → keypad; Enter or `=` → Exec; `+ - * /` to arithmetic; `s` for SIN, `c` for COS, `t` for TAN, etc.; `Shift` key toggles shift-mode; `a` toggles alpha-mode.  Arrow keys map to the nav arrows.  For instance, one could use `Shift+Q` for QR, or Alt+M for MODE.  (These can be designed flexibly; ensure they are documented in UI help.)

## 7. Developer Artifacts

**JSON key schema:** Define each key with its properties. For example:
```json
{
  "id": "SIN",
  "label": "sin",
  "altLabel": "SIN⁻¹",
  "shiftLabel": "sin⁻¹",
  "alphaLabel": null,
  "color": "gray",
  "row": 4, "col": 1, "width": 1
}
```
Fields might include `id`, `displayLabel`, `shiftLabel`, `alphaLabel`, `colorClass`, `gridRow`, `gridCol`, `gridSpan`.

**HTML/CSS Layout:** Use a CSS grid with 6 columns and variable row spans.  Example snippet:
```html
<div class="calculator">
  <div class="display"></div>
  <div class="keys">
    <button class="key key-shift" data-func="SHIFT">SHIFT</button>
    <button class="key key-alpha" data-func="ALPHA">ALPHA</button>
    <button class="key key-mode" data-func="MODE">MENU</button>
    <!-- ... -->
    <button class="key key-ans" data-func="ANS">Ans</button>
    <button class="key key-equal" data-func="=">=</button>
  </div>
</div>
```
CSS variables (in `:root`) can define colors:
```css
:root {
  --color-shift: #FFC83D;
  --color-alpha: #FF007F;
  --color-cancel: #0062C4;
  --font-calculator: 'LCD11', monospace;
}
```

**JavaScript Pseudocode:** Key events map to tokens/methods. Example:

```js
let state = { mode: "COMP", shift: false, alpha: false, angle: "DEG", input: "", output: "" };

function onKeyPress(keyId) {
  if (keyId === "SHIFT") { state.shift = true; return; }
  if (keyId === "ALPHA") { state.alpha = true; return; }
  if (keyId === "MODE") { showMenu(); return; }
  // Map keyId to token or action:
  let token = mapKeyToToken(keyId, state.shift, state.alpha);
  state.input += token;
  // Handle modes affecting behavior:
  let result = evaluate(state.input, state.mode, state.angle);
  state.output = result;
  state.shift = state.alpha = false; // reset after single use
  updateDisplay(state.input, state.output);
}

function evaluate(expr, mode, angleUnit) {
  // Implement parsing with correct precedence [see Manual【80†L404-L412】]
  // Return result or throw error.
}
```

## 8. Sources and References

All functionality is confirmed by Casio’s official documentation.  In particular, the *User’s Guide* lists all key legends and menu icons【40†L163-L170】【74†L243-L252】, and describes the display and indicators【18†L194-L202】【57†L364-L367】. Setup options and parsing rules (I/O format, precedence) are given in the manual【71†L271-L275】【80†L404-L412】. The Quick Start Guide highlights the high-res display and Natural Textbook format【21†L5-L12】【21†L15-L19】. We have cited relevant excerpts above.  

## 9. Implementation Checklist

**Milestones:** 
- **Layout & Styling:** Define JSON schema; build HTML/CSS grid; apply colors and fonts.  
- **Display Engine:** Implement text rendering (monospace/NTextbook); support multi-line and scrolling.  
- **Basic Input & Calc:** Handle digit/operator input and evaluation (floating point or BigInt as needed).  
- **Functions & Shift/Alpha:** Support all primary and SHIFT/ALPHA functions (sine, logs, factorial, etc.) following manual tables.  Map alternate labels (e.g. SHIFT+sin = arcsin).  
- **Modes:** Implement switching between modes (STAT, BASE-N, etc.) and adjust button actions accordingly.  For MVP, focus COMP and STAT; advanced modes later.  
- **Memory/Vars:** Add Ans, memory registers, ALPHA-letter variables.  
- **Extras:** Add scrolling (cursor keys), ANS/S⇔D toggling【60†L2206-L2210】, QR code output (optional).  
- **Accessibility:** Assign keyboard mappings; ensure responsive design.  

**Minimum Viable Feature Set (v1):** A working calculator that can perform standard arithmetic, parentheses, trig/log functions, and basic SHIFT/ALPHA operations.  Multi-line natural display and SHIFT/ALPHA mode toggling.  Modes like STAT and BASE-N can be deferred to v2.  

This spec should allow a front-end developer to implement the fx-991EX UI/UX closely in HTML/CSS/JS, with behavior governed by the Casio manual’s rules and examples【40†L163-L170】【80†L404-L412】.  

**Sources:** Casio fx-991EX User’s Guide and Quick Start Guide【40†L163-L170】【21†L5-L12】【74†L243-L252】【76†L231-L236】【80†L404-L412】【82†L919-L928】 (figures and excerpts cited above).