// fx-991EX ClassWiz — Exact key layout matching real calculator photos
// Rows match the physical calculator exactly

export const KEY_ROWS = [

  // ── Row 0: OPTN(QR), CALC(SOLVE), [NAV CLUSTER], integral, x key ─────────
  // Note: nav cluster is rendered separately in Keyboard.jsx
  // This row has: OPTN, CALC, then after nav: ∫°, x
  {
    type: 'optn-row',
    left:  [
      { id:'OPTN', label:'OPTN', color:'optn',
        shiftLabel:'QR', shiftAction:'QR',
        width:52 },
      { id:'CALC', label:'CALC', color:'calc',
        shiftLabel:'SOLVE=', shiftAction:'SOLVE',
        alphaLabel:'', width:52 },
    ],
    right: [
      { id:'INT', label:'∫°', color:'gray',
        shiftLabel:'d/dx', shiftAction:'DERIV',
        alphaLabel:':', width:44 },
      { id:'XVAR', label:'x', color:'gray',
        shiftLabel:'Σ', shiftAction:'SIGMA',
        alphaLabel:'', width:40 },
    ],
  },

  // ── Row 1: fraction, √, x², xⁿ, logₐ, ln ────────────────────────────────
  [
    { id:'FRAC',  label:'≡',    color:'gray', action:'FRAC',
      shiftLabel:'=≡', shiftAction:'IMPROPER',
      subLabel:'÷R', width:48 },
    { id:'SQRT',  label:'√x',  color:'gray', action:'SQRT',
      shiftLabel:'³√x', shiftAction:'CBRT',
      alphaLabel:'', width:44 },
    { id:'SQ',    label:'x²',  color:'gray', action:'SQ',
      shiftLabel:'x³', shiftAction:'CUBE',
      alphaLabel:'', subLabel:'DEC', width:44 },
    { id:'POW',   label:'xⁿ',  color:'gray', action:'POW',
      shiftLabel:'√ᵥ', shiftAction:'YPOW',
      alphaLabel:'', subLabel:'HEX', width:44 },
    { id:'LOGAX', label:'log□',color:'gray', action:'LOG',
      shiftLabel:'10ˣ', shiftAction:'10X',
      alphaLabel:'', subLabel:'BIN', width:50 },
    { id:'LN',    label:'ln',  color:'gray', action:'LN',
      shiftLabel:'eˣ', shiftAction:'EXP',
      alphaLabel:'', subLabel:'OCT', width:44 },
  ],

  // ── Row 2: (-), °'", x⁻¹, sin, cos, tan ─────────────────────────────────
  [
    { id:'NEG',   label:'(-)',  color:'gray', action:'NEG',
      shiftLabel:'log', alphaLabel:'A',
      subLabel:'FACT', width:48 },
    { id:'DMS',   label:'°\'"',color:'gray', action:'DMS',
      alphaLabel:'',
      subLabel:'o,,,', width:44 },
    { id:'RECIP', label:'x⁻¹', color:'gray', action:'RECIP',
      shiftLabel:'x!',  shiftAction:'FACT',
      alphaLabel:'',    subLabel:'Abs', width:44 },
    { id:'SIN',   label:'sin', color:'gray', action:'SIN',
      shiftLabel:'sin⁻¹', shiftAction:'ASIN',
      alphaLabel:'B',       subLabel:'C₁', width:44 },
    { id:'COS',   label:'cos', color:'gray', action:'COS',
      shiftLabel:'cos⁻¹', shiftAction:'ACOS',
      alphaLabel:'C',       subLabel:'E₁', width:50 },
    { id:'TAN',   label:'tan', color:'gray', action:'TAN',
      shiftLabel:'tan⁻¹', shiftAction:'ATAN',
      alphaLabel:'D',       subLabel:'F₁', width:44 },
  ],

  // ── Row 3: STO(RCL), ENG(CONST), (, ), S⟺D, M+ ────────────────────────
  [
    { id:'STO',   label:'STO', color:'gray', action:'STO',
      shiftLabel:'RECALL', shiftAction:'RCL',
      subLabel:'↙←i', width:48 },
    { id:'ENG',   label:'ENG', color:'gray', action:'ENG',
      shiftLabel:'CONST',  shiftAction:'CONST',
      subLabel:'Abs ,', width:44 },
    { id:'LPAR',  label:'(',   color:'gray', action:'LPAR',
      alphaLabel:'', width:44 },
    { id:'RPAR',  label:')',   color:'gray', action:'RPAR',
      alphaLabel:'x',
      subLabel:'ab⇔c y', width:44 },
    { id:'SD',    label:'S⟺D',color:'sd',  action:'SD',
      shiftLabel:'M−', shiftAction:'MMINUS',
      alphaLabel:'', width:50 },
    { id:'MPLUS', label:'M+',  color:'gray', action:'MPLUS',
      shiftLabel:'M−', shiftAction:'MMINUS',
      alphaLabel:'M',  subLabel:'M', width:44 },
  ],

  // ── Row 4: 7, 8, 9, DEL(blue), AC(blue) ──────────────────────────────────
  [
    { id:'7',   label:'7', color:'white', action:'7',
      shiftLabel:'CONST', subLabel:'CONST', width:48 },
    { id:'8',   label:'8', color:'white', action:'8',
      shiftLabel:'CONV',  subLabel:'CONV',  width:44 },
    { id:'9',   label:'9', color:'white', action:'9',
      shiftLabel:'RESET', subLabel:'RESET', width:44 },
    { id:'DEL', label:'DEL', color:'del', action:'DEL',
      shiftLabel:'INS', shiftAction:'INS',
      subLabel:'INS UNDO', width:50 },
    { id:'AC',  label:'AC',  color:'ac',  action:'CLR',
      shiftLabel:'OFF',  shiftAction:'OFF',
      subLabel:'OFF', width:44 },
  ],

  // ── Row 5: 4, 5, 6, ×(nPr), ÷(nCr) ──────────────────────────────────────
  [
    { id:'4',   label:'4', color:'white', action:'4',
      width:48 },
    { id:'5',   label:'5', color:'white', action:'5',
      width:44 },
    { id:'6',   label:'6', color:'white', action:'6',
      width:44 },
    { id:'MUL', label:'×', color:'white', action:'×',
      shiftLabel:'nPr', subLabel:'nPr', width:50 },
    { id:'DIV', label:'÷', color:'white', action:'÷',
      shiftLabel:'nCr', subLabel:'nCr', width:44 },
  ],

  // ── Row 6: 1, 2, 3, +(Pol), −(Rec) ───────────────────────────────────────
  [
    { id:'1',     label:'1', color:'white', action:'1',
      width:48 },
    { id:'2',     label:'2', color:'white', action:'2',
      width:44 },
    { id:'3',     label:'3', color:'white', action:'3',
      width:44 },
    { id:'PLUS',  label:'+', color:'white', action:'+',
      shiftLabel:'Pol', shiftAction:'POL',
      subLabel:'Pol', width:50 },
    { id:'MINUS', label:'−', color:'white', action:'−',
      shiftLabel:'Rec', shiftAction:'REC',
      subLabel:'Rec', width:44 },
  ],

  // ── Row 7: 0(Rnd), .(Ran# RanInt), ×10ˣ(π e), Ans, = ────────────────────
  [
    { id:'0',   label:'0',    color:'white',  action:'0',
      shiftLabel:'Rnd', subLabel:'Rnd', width:48 },
    { id:'DOT', label:'.',    color:'white',  action:'.',
      shiftLabel:'Ran#', shiftAction:'RAN',
      alphaLabel:'e',    alphaAction:'EULER',
      subLabel:'Ran# Ranint', width:44 },
    { id:'EXP', label:'×10ˣ',color:'exp',    action:'EXP10',
      shiftLabel:'π',    shiftAction:'PI',
      alphaLabel:'e',    alphaAction:'EULER',
      width:44 },
    { id:'ANS', label:'Ans',  color:'white',  action:'ANS',
      shiftLabel:'%', shiftAction:'PERCENT',
      subLabel:'%', width:50 },
    { id:'EQ',  label:'=',    color:'equals', action:'=',
      shiftLabel:'≈',
      width:44 },
  ],
]

// OPTN row nav actions
export const NAV_ACTIONS = {
  up:    'UP',
  down:  'DOWN',
  left:  'LEFT',
  right: 'RIGHT',
  menu:  'MENU',
  setup: 'SETUP',
  on:    'ON',
}
