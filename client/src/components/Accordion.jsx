import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)
  return <div className="accordion">{items.map((item, index) => {
    const isOpen = index === openIndex
    const panelId = `faq-panel-${index}`
    return <div className={`accordion-item${isOpen ? ' open' : ''}`} key={item.question}>
      <h3><button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? -1 : index)}>{item.question}<ChevronDown size={19} /></button></h3>
      <div className="accordion-panel" id={panelId} hidden={!isOpen}><p>{item.answer}</p></div>
    </div>
  })}</div>
}
