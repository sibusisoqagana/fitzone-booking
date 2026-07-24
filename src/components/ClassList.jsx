
// this component loops through all the classes
// and renders a ClassCard for each one

import ClassCard from './ClassCard'

function ClassList({ classes, onBook }) {
  return (
    <div>
      <h2>Available Classes</h2>
      <div className="class-list">
        {classes.map(c => (
          <ClassCard
            key={c.id}
            id={c.id}
            name={c.name}
            trainer={c.trainer}
            slots={c.availableSlots}
            onBook={onBook}
          />
        ))}
      </div>
    </div>
  )
}

export default ClassList