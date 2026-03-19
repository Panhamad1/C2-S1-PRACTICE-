import React from 'react'

export default function Entity({entityHealth,entity}) {
  return (
    <div>
      <section className="container">
      <h2>{entity} Health</h2>
      <div className="healthbar">
        <div style={{ width: `${entityHealth}%` }} className="healthbar__value"></div>
      </div>
    </section>
    </div>
  )
}

