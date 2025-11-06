import { useState, useRef } from 'react'

function LabelInput() {
  const [data, setData] = useState('')
  const instanceId = useRef(Math.random().toString(36).substring(7))
  
  const handleChange = (e) => {
    setData(e.target.value)
  }
  
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #646cff', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#1a1a1a'
    }}>
      <div style={{ marginBottom: '5px', fontSize: '0.8em', color: '#888' }}>
        Instance ID: {instanceId.current}
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ 
          fontSize: '1.5em', 
          color: '#646cff',
          fontWeight: 'bold'
        }}>
          {data || 'Write something...'}
        </label>
      </div>
      <input
        type="text"
        value={data}
        onChange={handleChange}
        placeholder="Type here"
        style={{
          padding: '10px',
          fontSize: '1em',
          borderRadius: '4px',
          border: '1px solid #646cff',
          width: '100%',
          backgroundColor: '#2a2a2a',
          color: 'white'
        }}
      />
    </div>
  )
}

export default LabelInput