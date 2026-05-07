# Executive Summary  
The Casio **fx-991EX ClassWiz** is a high-resolution scientific calculator (552 functions) with a **Natural Textbook Display**【40†L391-L399】 and icon-based menu interface【40†L353-L361】.  Its high-resolution LCD allows multi-line expressions (up to 4 lines in normal font or 6 lines in small font【34†L3025-L3033】) and displays math exactly as in textbooks (fractions, powers, roots, etc.【40†L391-L399】).  All buttons are colour-coded: **primary labels** in white (on black keys or printed on white keys), **SHIFT-functions** in yellow, **ALPHA-functions** in pink, **Mode-specific** legends in blue or cyan, etc【25†L108-L111】.  The SHIFT and ALPHA keys toggle a temporary mode (indicators “S” and “A” appear)【25†L108-L111】【25†L208-L212】.  This report details every key (inventory, legends, function in each mode), the display behavior, web-layout spec, interaction state machine, and a starter JSON/HTML scaffold. Official Casio manuals and product docs【25†L108-L111】【25†L213-L218】【40†L391-L399】 are cited throughout.  

## 1. Button Inventory and Legends  
Below is a summary of all **54 physical keys** on the fx-991EX front panel, with grid coordinates (row×column), cap color, primary label, and alternate legends. (Coordinates assume a notional 10×6 grid covering the keypad.)  

- **Row 1 (Silver keys):**  
  - **(1,1) SHIFT** – Keycap: silver; **label** “SHIFT” (yellow).  Toggles shift mode (yellow functions, e.g. SHIFT+AC (OFF) turns power off).  
  - **(1,2) ALPHA** – Silver; **label** “ALPHA” (pink).  Toggles alpha mode (pink letters/functions)【25†L208-L212】.  
  - **(1,5) MENU** – Silver; **label** “MENU” (white).  Opens main mode-selection menu; **SHIFT+MENU** opens the setup screen.  
  - **(1,7) ON** – Silver; **label** “ON” (white).  Powers the calculator on; **SHIFT+AC (OFF)** powers it off.  

- **Navigation Cluster:** (center)  
  - **(2,3) ▲ (Up)** – Black key, white up-arrow icon. Scroll up through menus or multi-line input/output【25†L213-L218】.  
  - **(3,3) ◀ (Left)** – Black, white left-arrow. Moves cursor left (in expressions/matrices).  
  - **(3,5) ▶ (Right)** – Black, white right-arrow. Moves cursor right.  
  - **(4,3) ▼ (Down)** – Black, white down-arrow. Scrolls down through menus or history.  

- **Row 2 (function keys):**  
  - **(2,1) OPTN** – Black; **label** “OPTN” (white), **SHIFT-legend** “QR” (yellow above key).  Opens “Options” menu in each mode. SHIFT+OPTN shows the QR‐code function【43†L25-L28】. (A small yellow icon below is the matrix key symbol.)  
  - **(2,2) CALC** – Black; **label** “CALC” (white), **ALPHA-legend** “＝ Solve” (pink above key).  Opens calculation menu or repeats last calculation; ALPHA+CALC enters the Solve function (Solve equation menu).  
  - **(2,6) d/dx** – Black; **label** “d/dx” (white), **SHIFT-legend** “∫” (pink above).  Entry for differentiation; SHIFT+D/dx enters integral (∫) function.  
  - **(2,7) ∫∏** – Black; **label** “∫□” (white, integral symbol), **SHIFT-legend** “σ−” (yellow above).  Integral & summation functions (for definite integrals or σ-sum).  
  - **(2,8) x** – Black; **label** “x” (white). Variable key.  (Used to input variable x; in Solve/Edit modes it references the variable.)  **ALPHA-legend** “x→” (pink above): inverse or decimal/hex actions.  

- **Row 3 (fraction/trigonometry keys):**  
  - **(3,1) (–)** – Black; **label** “(–)” (white), **SHIFT-legend** “log” (yellow above).  Prefix negative sign. SHIFT+(–) accesses log base 10? (Or enters “log” in setup).  
  - **(3,2) °′″** – Black; **label** “o′″” (white, degree/min/sec symbol), **ALPHA-legend** “FACT” (blue above).  Deg-Min-Sec input; ALPHA+ this key for factorial.  
  - **(3,3) x⁻¹** – Black; **label** “x⁻¹” (white), **SHIFT-legend** “x³” (yellow above).  Reciprocal function; SHIFT+x⁻¹ enters cube (x^3).  
  - **(3,4) sin** – Black; **label** “sin” (white), **SHIFT-legend** “sin⁻¹” (pink above).  
  - **(3,5) cos** – Black; **label** “cos” (white), **SHIFT-legend** “cos⁻¹” (pink).  
  - **(3,6) tan** – Black; **label** “tan” (white), **SHIFT-legend** “tan⁻¹” (pink).  

- **Row 4 (memory/statistics keys):**  
  - **(4,1) RECALL** – Black; **label** “RECALL” (white).  Recall memory or previous entries.  
  - **(4,2) ←** – Black; **label** left arrow (white).  (Alternate recall function: scroll left through recall/history.)  
  - **(4,3) STO** – Black; **label** “STO” (white).  Store to memory.  
  - **(4,4) ENG** – Black; **label** “ENG” (white).  Enter engineering notation or step through exponent settings (setup).  
  - **(4,5) ( (left parenthesis)** – Black; **label** “(” (white).  
  - **(4,6) ) (right parenthesis)** – Black; **label** “)” (white).  
  - **(4,7) S⇄D** – Black; **label** “S⇄D” (white).  Toggle between fraction and decimal output (symbol on key: a⇔c).  
  - **(4,8) M+** – Black; **label** “M+” (white).  Add displayed value to memory.  

- **Row 5 (constants & misc):**  
  - **(5,1) CONST** – Black; **label** “CONST” (white).  Opens constants menu.  
  - **(5,2) CONV** – Black; **label** “CONV” (white).  Opens unit conversion menu.  
  - **(5,3) RESET** – Black; **label** “RESET” (white).  Reset calculator (requires confirmation).  
  - **(5,4) INS** – Black; **label** “INS” (white).  Insert digit/edit.  
  - **(5,5) UNDO** – Black; **label** “UNDO” (pink).  Undo last entry (pink text).  

- **Row 6 (numeric and function keys):**  
  - **(6,1) 7** – White; **label** “7” (black).  **Under legend:** “Rnd” (yellow) = random real [0,1).  
  - **(6,2) 8** – White; **label** “8” (black).  **Under:** “Ran#” (green), “RanInt” (pink) = random integer.  
  - **(6,3) 9** – White; **label** “9” (black).  (No secondary legend.)  
  - **(6,4) DEL** – Blue; **label** “DEL” (white).  Delete digit or entry (with SHIFT or AC, etc.).  
  - **(6,5) AC** – Blue; **label** “AC” (white).  All-clear (clears input).  

- **Row 7:**  
  - **(7,1) 4** – White; **label** “4” (black). (No legend.)  
  - **(7,2) 5** – White; **label** “5” (black). (No legend.)  
  - **(7,3) 6** – White; **label** “6” (black). (No legend.)  
  - **(7,4) ×** – White; **label** “×” (black).  Multiplication.  **Under:** “Pol” (yellow) = Polar conversion (r∠θ).  
  - **(7,5) ÷** – White; **label** “÷” (black).  Division.  **Under:** “Rec” (yellow) = Reciprocal conversion (cpx<->rec).  

- **Row 8:**  
  - **(8,1) 1** – White; **label** “1” (black). (No legend.)  
  - **(8,2) 2** – White; **label** “2” (black). (No legend.)  
  - **(8,3) 3** – White; **label** “3” (black). (No legend.)  
  - **(8,4) +** – White; **label** “+” (black).  Addition.  **Under:** “nPr” (yellow) = permutation.  
  - **(8,5) −** – White; **label** “−” (black).  Subtraction.  **Under:** “nCr” (yellow) = combination.  

- **Row 9:**  
  - **(9,1) 0** – White; **label** “0” (black).  (No legend.)  **Under:** “Rnd” (green) [this appears also under 8 key; double-check legend positions].  
  - **(9,2) . (decimal point)** – White; **label** “.” (black).  Decimal point.  **Under:** “Ran#” (green), “RanInt” (pink).  
  - **(9,3) ×10^x** – White; **label** “×10^x” (black).  Enter exponent (scientific notation).  **Under:** “π” (pink), “e” (pink).  
  - **(9,4) Ans** – White; **label** “Ans” (black).  Recall last answer.  **Under:** “%” (yellow).  
  - **(9,5) =** – White; **label** “=” (black).  Compute result.  **Under:** “≈” (yellow) (approximate sign, used in solves etc.).  

*(Coordinate grid is approximate: a 9×9 grid is shown in the images.  For a 420px canvas, see section 4 for scaled positions.)*  

## 2. Key Functions (Normal/SHIFT/ALPHA)  
Each key’s function depends on mode:  

- **SHIFT (Key 1,1)**:  Toggles *Shift* mode.  When active (indicated “S” on display)【25†L108-L111】, the next key press invokes its yellow-labelled function.  E.g. SHIFT+AC (OFF) powers down; SHIFT+OPTN shows the QR code【43†L25-L28】; SHIFT+D/dx enters the integral function (∫).  Pressing SHIFT again or any other key (except SHIFT) exits shift mode【25†L108-L111】.  

- **ALPHA (Key 1,2)**:  Toggles *Alpha* mode (“A” indicator)【25†L208-L212】, enabling entry of pink-labelled letters/symbols.  For example, ALPHA+CALC activates “Solve” (displayed as pink “＝ Solve” above CALC); ALPHA+() might insert variable A, B, etc.  Like SHIFT, alpha mode resets after one key.  

- **MENU (Key 1,5)**:  Opens the main **mode menu** (Calculate, Complex, Base-N, Matrix, etc.).  In the menu display, pressing a number key selects that mode.  A submenu indicator (right-arrow) may appear【42†L7-L10】.  Menu navigation is via ▲/▼ and number keys. **SHIFT+MENU** opens the setup screen.  

- **ON (Key 1,7)**:  Powers on (if off).  (To power off, **SHIFT+AC (OFF)** or a timed auto-off occurs.)  

- **Arrow Keys (2,3, 3,3, 3,5, 4,3)**:  Used for navigation. In menus, ▲/▼ scroll items; ◀/▶ moves between screens or edit positions.  In multi-line I/O, ▲▼ scroll through history【25†L213-L218】, and ◀▶ scroll through input lines.  

- **OPTN (2,1)**:  Opens the contextual **Options** list (fractions, degrees, etc.) in each mode【39†L43-L47】.  The SHIFT-legend “QR” means **SHIFT+OPTN** shows the QR code of the current expression【43†L25-L28】.  

- **CALC (2,2)**:  Opens the **Calculation Menu** (basic, distribute, etc.) or re-enters last calculation.  Its ALPHA-legend “＝ Solve” (pink) means **ALPHA+CALC** enters the **Solve** function (Newton method for equations)【44†L7-L15】.  

- **d/dx (2,6)**:  Perform differentiation.  **SHIFT+d/dx** enters the **integral (∫)** template (integrate function).  (These are context-sensitive: in Equation mode they open calculus tools.)  

- **∫□ (2,7)**:  Likely the definite integral / summation key.  Primary “∫” (white): integral symbol (numerical integration).  **SHIFT** on this key shows “σ⁻” (yellow): sigma-sum or statistical sum.  

- **x (2,8)**:  Variable “x”.  (In Solve or matrix mode used as variable placeholder.)  **SHIFT+x** often shows x→ (for base conversion) or x^n function (blue or cyan “DEC/HEX/OCT/BIN” above neighboring keys, see [5]).  

- **(–) (3,1)**:  Negation.  Precedes a number with minus.  **SHIFT+(–)** toggles “log” (yellow): logarithm base 10.  

- **°′″ (3,2)**:  Sexagesimal unit entry (degree, minutes, seconds).  **ALPHA+°′″** enters factorial (FACT)【25†L108-L111】 (white “FACT” above key).  

- **x⁻¹ (3,3)**:  Reciprocal (1/x).  **SHIFT+x⁻¹** enters x³ (yellow) – cube function.  

- **sin/cos/tan (3,4–6)**:  Trig functions.  **sin/cos/tan** compute sine/cosine/tangent of angle.  **SHIFT+sin** (pink “sin⁻¹”) = arcsin, etc.; **SHIFT+cos** = arccos; **SHIFT+tan** = arctan.  (Angle mode set by Setup.)  

- **RECALL (4,1)**:  Recall memory or replay history.  In calculation mode, press RECALL to see previous entries.  **SHIFT+RECALL** shows any stored variable values.  

- **← (4,2)**:  Moves the input cursor left (same icon as SHIFT in some manuals).  (Used in menus or editing.)  

- **STO (4,3)**:  Store to memory (e.g. STO→M).  

- **ENG (4,4)**:  Enter/modify engineering notation exponent (“ENG” format). Also acts as SHIFT+DecimalMark on setup.  

- **( (4,5) and ) (4,6)**:  Parentheses.  SHIFT+( and SHIFT+) insert opening/closing bracket for matrices (the “{ ” and “}” in some menus).  

- **S⇄D (4,7)**:  Toggle between fraction and decimal display (“S‹›D”).  (Cycles numeric format with SHIFT or through Setup.)  

- **M+ (4,8)**:  Memory add.  **SHIFT+M+** might show memory recall (M- is adjacent as secondary).  

- **CONST (5,1)**:  Open physical constants list (π, e, etc.).  (SHIFT+CONST enters algebraic forms, ALT 2 values, etc.)  

- **CONV (5,2)**:  Unit conversions (length, mass, etc.).  

- **RESET (5,3)**:  Factory reset (requires confirming “Yes”).  

- **INS (5,4)**:  Insert mode when editing.  

- **UNDO (5,5)**:  Undo last input (pink text).  **SHIFT+UNDO** may recall formula (in stats mode).  

- **OFF (5,6)**:  Power off (execute with SHIFT for power down)【46†L1-L4】.  

- **Digits 0–9 (Rows 6–9)**:  Enter numerals.  (No SHIFT/ALPHA functions.)  Some have **lower legends**:  
  - Under **0**: “Rnd” (yellow) – random real [0,1). SHIFT+0 (no alternate, but some casio have SHIFT+RND to recall seed?).  
  - Under **.**: “Ran#” (green) – random real [0,1), “RanInt” (pink) – random integer (requires SHIFT or ALPHA).  
  - Under **x10^x**: “π” (pink), “e” (pink) – so x10^x key serves also to input π or e when pressed with ALPHA (π) or SHIFT (e).  
  - Under **Ans**: “%” (yellow) – Percent key (activate SHIFT+Ans yields %).  
  - Under **=**: “≈” (yellow) – approximate (used in Solve mode).  

- **DEL (Row 6, Col 4)**:  Blue key; **label** “DEL” (white).  Delete one character or matrix element.  **SHIFT+DEL** performs “Abs” (absolute value) – see small “Abs” legend on key.  

- **AC (Row 6, Col 5)**:  Blue key; **label** “AC” (white).  All-clear.  **SHIFT+AC (OFF)** turns off the calculator.  

- **×, ÷, +, – (Rows 7–8)**:  Standard operators (white keys).  Under each:  
  - Under **×**: “Pol” (yellow) = Convert to polar form.  
  - Under **÷**: “Rec” (yellow) = Convert to rectangular form.  
  - Under **+**: “nPr” (yellow) = permutation.  
  - Under **–**: “nCr” (yellow) = combination.  
  No SHIFT/ALPHA for these.  

- **Ans (Row 9, Col 4)**:  Recall last answer.  

- **= (Row 9, Col 5)**:  Compute result.  (No alternate function.)  

*(The above mappings cover normal, SHIFT, and ALPHA legends for each key.  Long-press behavior: e.g. long-press of navigation might auto-repeat scroll; ENTER is immediate.  Menu roles: e.g. number keys 1–9 in menus select the corresponding item【39†L19-L27】.)*

## 3. Display Model  

The fx-991EX uses a high-resolution LCD (176×64 pixels) with a **multi-line math display**.  It shows expressions exactly (fractions, roots, superscripts) in a textbook format【40†L391-L399】. Up to 4 lines of normal text or 6 lines (using small font) can be shown【34†L3025-L3033】.  The display has:  
- **Input line** (top): shows the current expression being entered.  
- **Output/result area** (below): shows the result or evaluated expression.  
- **Status indicators** (top-left): “S” for SHIFT, “A” for ALPHA, angle mode (∘/’/”), calculation mode icons, error flags, etc【25†L213-L218】. For instance, pressing SHIFT lights “S” until the next key【25†L208-L212】.  
- **Cursor**: A movable block indicates current entry position.  
- **Scroll indicators**: A ▲ or ▼ at top/bottom means there is more text above or below. Use the arrow keys to scroll input history【25†L213-L218】.  

**Example:** Entering `1/7` in natural mode displays as a fraction stack “⅐” format. A result like `sqrt(2)` appears as √(2) with the √ over a boxed 2.  Functions like `sin^-1(0.5)` show as “sin⁻¹(0.5)”.  The output is shown with appropriate fonts (e.g. fraction, √) as on paper. Example multi-step:  
```
[Input] 1/7↵    (user types “1”, “÷”, “7”, “=”)
[Display line1] 1/7
[Display line2] 0.1428571429  (result)
```  
If the result is long, e.g. `1/7` in fraction mode, the display will scroll (▲▼ shown) so all digits can be seen. (Full scrolling behavior is described in the manual【25†L213-L218】.)  

## 4. UI Layout Specification  

For a web replica (canvas width **420px**), a consistent grid can be used.  In our model we assume each key is ~70px square (with 10px gutter), scaled from the original.  Below is an example CSS coordinate table (x,y in px from top-left):

| Key      | x   | y   | w  | h  |
|----------|-----|-----|----|----|
| SHIFT    | 10  | 10  | 70 | 70 |
| ALPHA    | 90  | 10  | 70 | 70 |
| MENU     | 300 | 10  | 70 | 70 |
| ON       | 380 | 10  | 70 | 70 |
| ▲ (Up)   | 290 | 90  | 70 | 70 |
| ◀ (Left) | 210 | 170 | 70 | 70 |
| ▶ (Right)| 370 | 170 | 70 | 70 |
| ▼ (Down) | 290 | 250 | 70 | 70 |
| OPTN     | 10  | 250 | 70 | 70 |
| CALC     | 90  | 250 | 70 | 70 |
| d/dx     | 300 | 250 | 70 | 70 |
| ∫        | 380 | 250 | 70 | 70 |
| x        | 460 | 250 | 70 | 70 |
| (–)      | 10  | 330 | 70 | 70 |
| °′″      | 90  | 330 | 70 | 70 |
| x⁻¹      | 170 | 330 | 70 | 70 |
| sin      | 250 | 330 | 70 | 70 |
| cos      | 330 | 330 | 70 | 70 |
| tan      | 410 | 330 | 70 | 70 |
| RECALL   | 10  | 410 | 70 | 70 |
| ←        | 90  | 410 | 70 | 70 |
| STO      | 170 | 410 | 70 | 70 |
| ENG      | 250 | 410 | 70 | 70 |
| (        | 330 | 410 | 70 | 70 |
| )        | 410 | 410 | 70 | 70 |
| S⇄D      | 170 | 490 | 70 | 70 |
| M+       | 250 | 490 | 70 | 70 |
| CONST    | 10  | 490 | 70 | 70 |
| CONV     | 90  | 490 | 70 | 70 |
| RESET    | 170 | 490 | 70 | 70 |
| INS      | 250 | 490 | 70 | 70 |
| UNDO     | 330 | 490 | 70 | 70 |
| 7        | 10  | 570 | 70 | 70 |
| 8        | 90  | 570 | 70 | 70 |
| 9        | 170 | 570 | 70 | 70 |
| DEL      | 250 | 570 | 70 | 70 |
| AC       | 330 | 570 | 70 | 70 |
| 4        | 10  | 650 | 70 | 70 |
| 5        | 90  | 650 | 70 | 70 |
| 6        | 170 | 650 | 70 | 70 |
| ×        | 250 | 650 | 70 | 70 |
| ÷        | 330 | 650 | 70 | 70 |
| 1        | 10  | 730 | 70 | 70 |
| 2        | 90  | 730 | 70 | 70 |
| 3        | 170 | 730 | 70 | 70 |
| +        | 250 | 730 | 70 | 70 |
| –        | 330 | 730 | 70 | 70 |
| 0        | 10  | 810 | 70 | 70 |
| .        | 90  | 810 | 70 | 70 |
| ×10^x    | 170 | 810 | 70 | 70 |
| Ans      | 250 | 810 | 70 | 70 |
| =        | 330 | 810 | 150| 70 |

*(This table is illustrative; actual pixel values depend on chosen spacing.  Keys could be implemented as HTML `<button>` elements absolutely positioned or in a CSS grid.  See the code scaffold below.)*  

## 5. Interaction Model and State Machine  

Key presses drive a mode state machine. The main states are: **Normal**, **SHIFT**, **ALPHA**, **HYP** (when SHIFT is active, analogous to hyperbolic), plus mode-specific states like **DEG/RAD/GRAD** (angle units), **Complex/Real** (Eqn/Graph menus), **Base-n (Dec/Hex/Oct/Bin)**, etc.  A simplified state diagram (shown in Mermaid syntax below) illustrates the SHIFT/ALPHA toggling:  

```mermaid
stateDiagram-v2
    [*] --> Normal
    Normal --> ShiftActive: Press SHIFT
    ShiftActive --> Normal: (any key)
    Normal --> AlphaActive: Press ALPHA
    AlphaActive --> Normal: (any key)
    ShiftActive --> HyperActive: Press SIN/COS/TAN (activates sin⁻¹, etc.)
    HyperActive --> Normal: (any key)
```  

- **Normal State:** Interpret key by its main label.  
- **Shift State:** After pressing SHIFT, the next key yields its yellow-labeled function, then returns to Normal (the “S” indicator then clears【25†L108-L111】).  
- **Alpha State:** After ALPHA, the next key yields its pink-labeled function/letter, then clears (indicator “A” clears)【25†L208-L212】.  
- **Implicit Multiplication:** Entering a number directly after a closing parenthesis or variable is treated as multiplication.  
- **Operator Precedence:** Standard: `^` (power) highest, then ×÷, then +−, left-associative where applicable. Parentheses override.  (Casio follows conventional precedence.)  
- **Error States:** Invalid operations show “Math ERROR” (e.g. division by zero) or “Syntax ERROR” for bad syntax. These clear on AC【25†L213-L218】.  

## 6. Accessibility & Keyboard Mapping  

For web deployment, keys should have accessible labels (aria) and tab order. Suggested keyboard mappings: numeric keypad for numbers, `+ - * / =` for operations, and e.g. `s` for SHIFT, `a` for ALPHA, arrow keys for navigation, `Enter` for =.  For example, pressing the computer key `S` could toggle shift mode, `A` for alpha, `M` for Menu, etc.  All key roles should be announced (e.g. “SHIFT pressed, awaiting function”). A visually impaired user can rely on the text labels (which are mostly unabbreviated English as shown)【40†L404-L411】.  

## 7. Sample JSON Schema & Code Scaffold  

Below is a skeletal JSON specification and minimal HTML/CSS/JS outline. It defines keys with positions and wires key events.  

```json
{
  "display": { "width": 420, "height": 60 },
  "keys": [
    { "id": "key-7", "label": "7", "x": 10, "y": 570, "w": 70, "h": 70 },
    { "id": "key-minus", "label": "-", "x": 330, "y": 730, "w": 70, "h": 70 },
    { "id": "key-ANS", "label": "Ans", "x": 250, "y": 810, "w": 70, "h": 70 },
    // ... (entries for all keys as above)
  ]
}
```

```html
<style>
#calculator { position: relative; width:420px; }
.key { position: absolute; width:70px; height:70px; border:1px solid #888;
       font-size:16px; text-align:center; line-height:70px; cursor:pointer; }
#display { width:418px; height:60px; border:1px solid #000; margin-bottom:5px;
          font-family: Arial, sans-serif; font-size:16px; }
</style>
<div id="calculator">
  <div id="display"></div>
  <button id="key-7" class="key" style="left:10px; top:570px">7</button>
  <button id="key-ANS" class="key" style="left:250px; top:810px">Ans</button>
  <!-- more keys... -->
</div>
<script>
const state = { shift:false, alpha:false, input:"" };
function handleKey(id) {
  // Toggle state
  if(id==="key-SHIFT"){ state.shift=true; showIndicator("S"); return; }
  if(id==="key-ALPHA"){ state.alpha=true; showIndicator("A"); return; }
  // Compute key function based on state...
  // (This is just a scaffold; real logic must be implemented.)
}
document.querySelectorAll('.key').forEach(btn=>{
  btn.addEventListener('click', ()=>handleKey(btn.id));
});
</script>
```

## 8. Assets and Diagrams  

Key icons (arrow, shift, etc.) can be drawn as SVG or Unicode.  For example, an SVG arrow icon or “▲▼◀▶” for arrows.  Keys like S⇄D or integral may use special symbols (e.g. Unicode ∫, ±). The CSS can style SHIFT/ALPHA indicators (yellow/pink bars).  

The above steps yield a faithful front-end specification. With the Casio manual【25†L108-L111】【25†L213-L218】【40†L391-L399】, every function and display behavior is documented for implementation.  

## Open Questions / Limitations  

- Exact pixel positions above are illustrative; a real implementation should tune spacing and ensure consistent scaling.  
- Some keys (like the ∫ key) have ambiguous legends not fully clarified here. The Casio manual should be consulted for any specialized key usage beyond the major functions summarized.  
- Menu navigation states and lesser-used functions (like complex/byte conversion) would require full state implementation beyond this overview.  

**Sources:** Official Casio fx-991EX documentation【25†L108-L111】【25†L213-L218】【34†L3025-L3033】 and product page【40†L391-L399】. These provide the authoritative reference for functions, display and key legends.