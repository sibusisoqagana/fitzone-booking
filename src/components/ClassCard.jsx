// this component shows one single class
// it displays the name, trainer, and available slots
// if slots > 0, it shows a Book button
// if slots = 0, it shows "Fully Booked" instead

function ClassCard({ id, name, trainer, slots, onBook }) {
  return (
    <div className="class-card">
      <h3>{name}</h3>
      <p>Trainer: {trainer}</p>
      <p>Available slots: {slots}</p>
      {slots > 0 ? (
        <button onClick={() => onBook(id)}>Book</button>
      ) : (
        <span>Fully Booked</span>
      )}
    </div>
  )
}

export default ClassCard