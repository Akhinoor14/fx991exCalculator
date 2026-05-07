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
    label, subLabel, subLabelColor, labelColor,
    shiftLabel, alphaLabel,
    color = 'gray',
    width = 44,
    height = 30,
    shape = '',
  } = def

  const shiftLit = isShift && !!shiftLabel
  const alphaLit = isAlpha && !!alphaLabel
  const hasShift = !!shiftLabel
  const hasAlpha = !!alphaLabel
  const soloLabel = (hasShift && !hasAlpha) || (hasAlpha && !hasShift)

  const colorClass = `kc-${color}`
  const wrapClass  = [
    'key-wrap',
    pressed ? 'pressed' : '',
    def.id === 'SHIFT' && isShift ? 'shift-active' : '',
    def.id === 'ALPHA' && isAlpha ? 'alpha-active' : '',
  ].filter(Boolean).join(' ')

  // Font size for main label based on label length
  const baseSize = label.length > 4 ? '8px'
                 : label.length > 3 ? '9px'
                 : label.length > 2 ? '10px'
                 : '11px'
  const mainSize = shape === 'round'
    ? (label.length > 3 ? '7px' : '8px')
    : baseSize

  const shapeClass = shape ? `key-shape-${shape}` : ''

  const subColorClass = subLabelColor ? `lbl-sub-${subLabelColor}` : ''

  return (
    <div
      className={wrapClass}
      style={{ width: `${width}px` }}
      onMouseDown={fire}
      onTouchStart={fire}
      onContextMenu={e => e.preventDefault()}
    >
      {/* Labels above key */}
      <div className={`key-labels-top${soloLabel ? ' solo' : ''}`}>
        {hasShift && (
          <span className={`lbl-shift${shiftLit ? ' lit' : ''}${soloLabel ? ' solo' : ''}`}>
            {shiftLabel}
          </span>
        )}
        {hasAlpha && (
          <span className={`lbl-alpha${alphaLit ? ' lit' : ''}${soloLabel ? ' solo' : ''}`}>
            {alphaLabel}
          </span>
        )}
      </div>

      {subLabel && (
        <div className={`key-labels-mid ${subColorClass}`}>
          <span className="lbl-sub">{subLabel}</span>
        </div>
      )}

      {/* Key face */}
      <div
        className={`key-body ${colorClass} ${shapeClass}`}
        style={{ height: `${height}px`, width: `${width - 2}px` }}
      >
        <span className="key-main" style={{ fontSize: mainSize, color: labelColor || undefined }}>
          {label}
        </span>
      </div>
    </div>
  )
}
