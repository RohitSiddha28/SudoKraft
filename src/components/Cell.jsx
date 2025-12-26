import "./Cell.css"

export default function Cell({ value, isInitial, isSelected, isThickRight, isThickBottom, onClick }) {
  const className = `cell ${isInitial ? "cell-initial" : ""} ${isSelected ? "cell-selected" : ""} ${isThickRight ? "cell-thick-right" : ""} ${isThickBottom ? "cell-thick-bottom" : ""}`

  return (
    <div className={className} onClick={onClick}>
      {value !== 0 ? value : ""}
    </div>
  )
}
