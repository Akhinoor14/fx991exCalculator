import React, { useState, useCallback } from 'react'

export default function Key({ def, isShift, isAlpha, onPress }) {
  const [pressed, setPressed] = useState(false)

  const fire = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setPressed(true)
    setTimeout(() => setPressed(false), 130)

    // Determine which action fires
    let action = def.action || def.id
    if (isShift && def.shiftAction) action = def.shiftAction
    else if (isAlpha && def.alphaAction) action = def.alphaAction
    else if (isAlpha && def.alphaLabel && def.alphaLabel.length === 1) {
      action = 'ALPHA_CHAR:' + def.alphaLabel
    }
    onPress(action, def)
  }, [def, isShift, isAlpha, onPress])

  const {
    label, subLabel,
    shiftLabel, alphaLabel,
    color = 'gray',
    width = 44,
  } = def

  const shiftLit = isShift && !!shiftLabel
  const alphaLit = isAlpha && !!alphaLabel

  const colorClass = `kc-${color}`
  const wrapClass  = [
    'key-wrap',
    pressed ? 'pressed' : '',
    def.id === 'SHIFT' && isShift ? 'shift-active' : '',
    def.id === 'ALPHA' && isAlpha ? 'alpha-active' : '',
  ].filter(Boolean).join(' ')

  // Font size for main label based on label length
  const mainSize = label.length > 4 ? '8px'
                 : label.length > 3 ? '9px'
                 : label.length > 2 ? '10px'
                 : '11px'

  return (
    <div
      className={wrapClass}
      style={{ width: `${width}px` }}
      onMouseDown={fire}
      onTouchStart={fire}
      onContextMenu={e => e.preventDefault()}
    >
      {/* Labels above key */}
      <div className="key-labels-top">
        <span className={`lbl-shift${shiftLit ? ' lit' : ''}`}>
          {shiftLabel || ''}
        </span>
        <span className={`lbl-alpha${alphaLit ? ' lit' : ''}`}>
          {alphaLabel || ''}
        </span>
      </div>

      {/* Key face */}
      <div
        className={`key-body ${colorClass}`}
        style={{ height: '28px', width: `${width - 2}px` }}
      >
        <span className="key-main" style={{ fontSize: mainSize }}>
          {label}
        </span>
        {subLabel && (
          <span className="key-sub">{subLabel}</span>
        )}
      </div>
    </div>
  )
}
