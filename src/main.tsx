import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { PortfolioPrint } from './PortfolioPrint'
import './styles.css'

const printView = new URLSearchParams(window.location.search).get('print') === '1'
if (printView) document.title = 'Victor Godoy | Selected Work'

createRoot(document.getElementById('root')!).render(
  <StrictMode>{printView ? <PortfolioPrint /> : <App />}</StrictMode>,
)
