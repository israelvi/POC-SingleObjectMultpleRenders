import { useRef, useEffect } from 'react'
import './App.css'
import LabelInput from './LabelInput'

function App() {
  const originalRef = useRef(null)
  const mirrorRef = useRef(null)
  const hasCloned = useRef(false)
  
  useEffect(() => {
    if (!originalRef.current || !mirrorRef.current) return
    if (hasCloned.current) return
    
    hasCloned.current = true
    mirrorRef.current.innerHTML = ''
    const clone = originalRef.current.cloneNode(true)
    mirrorRef.current.appendChild(clone)
    
    const clonedInputs = clone.querySelectorAll('input')
    const originalInputs = originalRef.current.querySelectorAll('input')
    const clonedLabels = clone.querySelectorAll('label')
    const originalLabels = originalRef.current.querySelectorAll('label')
    
    clonedInputs.forEach((clonedInput, index) => {
      clonedInput.addEventListener('input', (e) => {
        if (originalInputs[index]) {
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
          nativeInputValueSetter.call(originalInputs[index], e.target.value)
          
          const event = new Event('input', { bubbles: true })
          originalInputs[index].dispatchEvent(event)
        }
      })
    })
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'characterData' || mutation.type === 'childList') {
          originalLabels.forEach((label, index) => {
            if (clonedLabels[index]) {
              clonedLabels[index].textContent = label.textContent
            }
          })
          
          originalInputs.forEach((input, index) => {
            if (clonedInputs[index] && document.activeElement !== clonedInputs[index]) {
              clonedInputs[index].value = input.value
            }
          })
        }
      })
    })
    
    observer.observe(originalRef.current, {
      childList: true,
      subtree: true,
      characterData: true
    })
    
    return () => {
      observer.disconnect()
    }
  }, [])
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Multiple views of the same object</h1>
      <p style={{ color: '#888' }}>
        One object is created and two views of it are displayed.
      </p>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h3>Original (Location 1)</h3>
          <div ref={originalRef}>
            <LabelInput />
          </div>
        </div>
        
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h3>Same object in another location (Location 2)</h3>
          <div ref={mirrorRef} style={{ pointerEvents: 'auto' }}>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
