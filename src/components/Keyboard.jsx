import React from 'react'
import Key from './Key.jsx'
import { KEY_ROWS } from './keyLayout.js'

// Navigation cross cluster — matches real fx-991EX
function NavCluster({ onPress, isShift }) {
  const btn = (label, action, style = {}) => (
    <button
      className="nav-btn"
      style={style}
      onMouseDown={e => { e.preventDefault(); onPress(action, { id: action }) }}
      onTouchStart={e => { e.preventDefault(); onPress(action, { id: action }) }}
      onContextMenu={e => e.preventDefault()}
    >
      {label}
    </button>
  )

  return (
    <div className="nav-cluster">
      {/* Row 1 */}
      <div className="nav-cell" />
      <div className="nav-cell">
        {btn('▲', 'UP')}
      </div>
      <div className="nav-cell" />
      {/* Row 2 */}
      <div className="nav-cell">
        {btn('◄', 'LEFT')}
      </div>
      <div className="nav-cell" style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
        <button
          className="nav-center"
          onMouseDown={e => { e.preventDefault(); onPress(isShift ? 'SETUP' : 'MENU', { id:'MENU' }) }}
          onTouchStart={e => { e.preventDefault(); onPress(isShift ? 'SETUP' : 'MENU', { id:'MENU' }) }}
          onContextMenu={e => e.preventDefault()}
        />
      </div>
      <div className="nav-cell">
        {btn('►', 'RIGHT')}
      </div>
      {/* Row 3 */}
      <div className="nav-cell" />
      <div className="nav-cell">
        {btn('▼', 'DOWN')}
      </div>
      <div className="nav-cell" />
    </div>
  )
}

export default function Keyboard({ isShift, isAlpha, angleMode, onAngleMode, onPress }) {
  const optnRow = KEY_ROWS[0]   // { type:'optn-row', left:[...], right:[...] }
  const dataRows = KEY_ROWS.slice(1) // rows 1–7

  return (
    <div className="keyboard-wrap">

      {/* SHIFT/ALPHA/MENU/SETUP/ON strip */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
                    padding:'0 2px', marginBottom:'4px' }}>
        {/* SHIFT */}
        <Key def={{ id:'SHIFT', label:'SHIFT', color:'shift', action:'SHIFT', width:30, height:26, shape:'round' }}
          isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
        {/* ALPHA */}
        <Key def={{ id:'ALPHA', label:'ALPHA', color:'alpha', action:'ALPHA', width:30, height:26, shape:'round' }}
          isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
        {/* MENU + SETUP + ON group */}
        <div style={{ display:'flex', gap:'3px' }}>
          <Key def={{ id:'MENU',  label:'MENU',  color:'gray', action:'MENU',
                      shiftLabel:'SETUP', shiftAction:'SETUP', width:30, height:26, shape:'round' }}
            isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
          <Key def={{ id:'SETUP', label:'SETUP', color:'gray', action:'SETUP', width:30, height:26, shape:'round' }}
            isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
          <Key def={{ id:'ON',    label:'ON',    color:'on',   action:'ON',   width:28, height:26, shape:'round' }}
            isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
        </div>
      </div>

      {/* OPTN/CALC + NAV CLUSTER + integral/x row */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
                    marginBottom:'3px', padding:'0 2px' }}>
        {/* Left: OPTN + CALC */}
        <div style={{ display:'flex', flexDirection:'column', gap:'3px' }}>
          {optnRow.left.map(def => (
            <Key key={def.id} def={def} isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
          ))}
        </div>

        {/* Center: Navigation cross */}
        <NavCluster onPress={onPress} isShift={isShift} />

        {/* Right: ∫° + x */}
        <div style={{ display:'flex', flexDirection:'column', gap:'3px' }}>
          {optnRow.right.map(def => (
            <Key key={def.id} def={def} isShift={isShift} isAlpha={isAlpha} onPress={onPress} />
          ))}
        </div>
      </div>

      {/* Angle mode strip */}
      <div className="angle-strip">
        {['DEG','RAD','GRAD'].map(m => (
          <button
            key={m}
            className={`angle-btn${angleMode === m ? ' active' : ''}`}
            onClick={() => onAngleMode(m)}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Main key rows 1–7 */}
      {dataRows.map((row, ri) => (
        <div className="key-row" key={ri}>
          {row.map(def => (
            <Key
              key={def.id}
              def={def}
              isShift={isShift}
              isAlpha={isAlpha}
              onPress={onPress}
            />
          ))}
        </div>
      ))}

      {/* CONV+ engineering converter button */}
      <button
        className="conv-plus-btn"
        onMouseDown={e => { e.preventDefault(); onPress('CONVPLUS', {}) }}
        onTouchStart={e => { e.preventDefault(); onPress('CONVPLUS', {}) }}
        onContextMenu={e => e.preventDefault()}
      >
        <span className="conv-plus-label">CONV+</span>
        <span className="conv-plus-sub">Engineering Converter</span>
      </button>

    </div>
  )
}
