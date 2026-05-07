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
        alphaLabel:'SOLVE', alphaAction:'SOLVE',
        width:52 },
    ],
    right: [
      { id:'DDX', label:'d/dx', color:'gray', action:'DERIV',
        shiftLabel:'∫', shiftAction:'INTEGRAL',
        alphaLabel:'', width:44, height:24 },
      { id:'INT', label:'∫', color:'gray', action:'INTEGRAL',
        shiftLabel:'Σ', shiftAction:'SIGMA',
        alphaLabel:'', width:44, height:24 },
      { id:'XVAR', label:'x', color:'gray',
        alphaLabel:'', width:40, height:24 },
    ],
  },

  // ── Row 1: fraction, √, x², xⁿ, logₐ, ln ────────────────────────────────
  [
    { id:'FRAC',  label:'a b/c', color:'gray', action:'FRAC',
      shiftLabel:'d/c', shiftAction:'IMPROPER',
      width:48 },
    { id:'SQRT',  label:'√',  color:'gray', action:'SQRT',
      shiftLabel:'³√x', shiftAction:'CBRT',
      alphaLabel:'', width:44 },
    { id:'SQ',    label:'x²',  color:'gray', action:'SQ',
      shiftLabel:'x³', shiftAction:'CUBE',
      alphaLabel:'', subLabel:'DEC', subLabelColor:'blue', width:44 },
    { id:'POW',   label:'xⁿ',  color:'gray', action:'POW',
      shiftLabel:'√ᵥ', shiftAction:'YPOW',
      alphaLabel:'', subLabel:'HEX', subLabelColor:'blue', width:44 },
    { id:'LOGAX', label:'log□',color:'gray', action:'LOG',
      shiftLabel:'10ˣ', shiftAction:'10X',
      alphaLabel:'', subLabel:'BIN', subLabelColor:'blue', width:50 },
    { id:'LN',    label:'ln',  color:'gray', action:'LN',
      shiftLabel:'eˣ', shiftAction:'EXP',
      alphaLabel:'', subLabel:'OCT', subLabelColor:'blue', width:44 },
  ],

  // ── Row 2: (-), °'", x⁻¹, sin, cos, tan ─────────────────────────────────
  [
    { id:'NEG',   label:'(-)',  color:'gray', action:'NEG',
      shiftLabel:'log', shiftAction:'LOG', alphaLabel:'A',
      width:48 },
    { id:'DMS',   label:'°\'"',color:'gray', action:'DMS',
      alphaLabel:'FACT', alphaAction:'FACT',
      width:44 },
    { id:'RECIP', label:'x⁻¹', color:'gray', action:'RECIP',
      shiftLabel:'x³',  shiftAction:'CUBE',
      alphaLabel:'',    subLabel:'Abs', subLabelColor:'yellow', width:44 },
    { id:'SIN',   label:'sin', color:'gray', action:'SIN',
      shiftLabel:'sin⁻¹', shiftAction:'ASIN',
      alphaLabel:'B',       subLabel:'C1', subLabelColor:'blue', width:44 },
    { id:'COS',   label:'cos', color:'gray', action:'COS',
      shiftLabel:'cos⁻¹', shiftAction:'ACOS',
      alphaLabel:'C',       subLabel:'E1', subLabelColor:'blue', width:50 },
    { id:'TAN',   label:'tan', color:'gray', action:'TAN',
      shiftLabel:'tan⁻¹', shiftAction:'ATAN',
      alphaLabel:'D',       subLabel:'F1', subLabelColor:'blue', width:44 },
  ],

  // ── Row 3: STO(RCL), ENG(CONST), (, ), S⟺D, M+ ────────────────────────
  [
    { id:'STO',   label:'STO', color:'gray', action:'STO',
      shiftLabel:'RECALL', shiftAction:'RCL',
      subLabel:'↙←i', subLabelColor:'blue', width:48 },
    { id:'ENG',   label:'ENG', color:'gray', action:'ENG',
      shiftLabel:'CONST',  shiftAction:'CONST',
      subLabel:'Abs ,', subLabelColor:'yellow', width:44 },
    { id:'LPAR',  label:'(',   color:'gray', action:'LPAR',
      alphaLabel:'', width:44 },
    { id:'RPAR',  label:')',   color:'gray', action:'RPAR',
      alphaLabel:'x',
      subLabel:'ab⇔c y', subLabelColor:'blue', width:44 },
    { id:'SD',    label:'S⟺D',color:'sd',  action:'SD',
      shiftLabel:'M−', shiftAction:'MMINUS',
      alphaLabel:'', width:50 },
    { id:'MPLUS', label:'M+',  color:'gray', action:'MPLUS',
      shiftLabel:'M−', shiftAction:'MMINUS',
      alphaLabel:'M',  subLabel:'M', subLabelColor:'pink', width:44 },
  ],

  // ── Row 4: CONST, CONV, RESET, INS, UNDO, OFF ─────────────────────────────
  [
    { id:'CONST', label:'CONST', color:'gray', action:'CONST', width:48 },
    { id:'CONV',  label:'CONV',  color:'gray', action:'CONV',  width:44 },
    { id:'RESET', label:'RESET', color:'gray', action:'RESET', width:44 },
    { id:'INS',   label:'INS',   color:'gray', action:'INS',   width:50 },
    { id:'UNDO',  label:'UNDO',  color:'gray', action:'UNDO',  width:44, labelColor:'#e05090' },
    { id:'OFF',   label:'OFF',   color:'gray', action:'OFF',   width:44 },
  ],

  // ── Row 5: 7, 8, 9, DEL(blue), AC(blue) ──────────────────────────────────
  [
    { id:'7',   label:'7', color:'white', action:'7',
      shiftLabel:'CONST', width:48 },
    { id:'8',   label:'8', color:'white', action:'8',
      shiftLabel:'CONV',  width:44 },
    { id:'9',   label:'9', color:'white', action:'9',
      shiftLabel:'RESET', width:44 },
    { id:'DEL', label:'DEL', color:'del', action:'DEL',
      shiftLabel:'Abs', shiftAction:'ABS',
      subLabel:'UNDO', subLabelColor:'pink', width:50 },
    { id:'AC',  label:'AC',  color:'ac',  action:'CLR',
      shiftLabel:'OFF',  shiftAction:'OFF',
      width:44 },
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
      shiftLabel:'Pol', shiftAction:'POL', width:50 },
    { id:'DIV', label:'÷', color:'white', action:'÷',
      shiftLabel:'Rec', shiftAction:'REC', width:44 },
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
      shiftLabel:'nPr', shiftAction:'NPR',
      width:50 },
    { id:'MINUS', label:'−', color:'white', action:'−',
      shiftLabel:'nCr', shiftAction:'NCR',
      width:44 },
  ],

  // ── Row 7: 0(Rnd), .(Ran# RanInt), ×10ˣ(π e), Ans, = ────────────────────
  [
    { id:'0',   label:'0',    color:'white',  action:'0',
      shiftLabel:'Rnd', width:48 },
    { id:'DOT', label:'.',    color:'white',  action:'.',
      shiftLabel:'Ran#', shiftAction:'RAN',
      alphaLabel:'RanInt', alphaAction:'RANINT',
      subLabel:'RanInt', subLabelColor:'pink', width:44 },
    { id:'EXP', label:'×10ˣ',color:'exp',    action:'EXP10',
      shiftLabel:'e',    shiftAction:'EULER',
      alphaLabel:'π',    alphaAction:'PI',
      width:44 },
    { id:'ANS', label:'Ans',  color:'white',  action:'ANS',
      shiftLabel:'%', shiftAction:'PERCENT',
      width:50 },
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
