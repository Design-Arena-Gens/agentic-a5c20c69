'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [currentLine, setCurrentLine] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const storyLines = [
    { text: "एक जंगल में रहते थे तीन दोस्त यार,", character: "all", duration: 3000 },
    { text: "तोता मिट्ठू, बंदर चिंटू, और खरगोश प्यार!", character: "all", duration: 3000 },
    { text: "एक दिन चिंटू बोला, 'चलो करें कुछ काम,'", character: "monkey", duration: 3000 },
    { text: "'ढूंढें आम का पेड़, मीठा हो बेनाम!'", character: "monkey", duration: 3000 },
    { text: "मिट्ठू उड़ा आसमान में, देखा दूर दराज,", character: "parrot", duration: 3500 },
    { text: "'वो देखो पेड़ आम का, चमक रहा है आज!'", character: "parrot", duration: 3500 },
    { text: "खरगोश बोला, 'रुको भाई, नदी है बीच में,'", character: "rabbit", duration: 3000 },
    { text: "'कैसे पार करेंगे हम इस मुश्किल घड़ी में?'", character: "rabbit", duration: 3000 },
    { text: "तीनों ने मिलकर सोचा, फिर बनाई तरकीब,", character: "all", duration: 3000 },
    { text: "लकड़ी का पुल बनाया, था बहुत अजीब!", character: "all", duration: 3000 },
    { text: "पार हुए नदी के पास, पहुँचे आम के पेड़,", character: "all", duration: 3000 },
    { text: "साथ मिलकर तोड़े आम, खाए सब अड़े-फड़े!", character: "all", duration: 3500 },
    { text: "मिट्ठू बोला, 'वाह वाह! ये मीठे हैं भाई,'", character: "parrot", duration: 3000 },
    { text: "चिंटू हँसा, 'साथ में तो हर मुश्किल है आसान!'", character: "monkey", duration: 3500 },
    { text: "खरगोश ने कहा, 'दोस्ती है सबसे बड़ा खजाना,'", character: "rabbit", duration: 3500 },
    { text: "'मिलजुल के रहें तो जीवन है सुहाना!'", character: "all", duration: 3500 }
  ]

  useEffect(() => {
    let timer
    if (isPlaying && currentLine < storyLines.length) {
      timer = setTimeout(() => {
        setCurrentLine(currentLine + 1)
      }, storyLines[currentLine].duration)
    } else if (currentLine >= storyLines.length) {
      setIsPlaying(false)
    }
    return () => clearTimeout(timer)
  }, [isPlaying, currentLine])

  const handlePlay = () => {
    if (currentLine >= storyLines.length) {
      setCurrentLine(0)
    }
    setIsPlaying(true)
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  const handleReset = () => {
    setCurrentLine(0)
    setIsPlaying(false)
  }

  const getCharacterEmoji = (character) => {
    switch(character) {
      case 'parrot': return '🦜'
      case 'monkey': return '🐒'
      case 'rabbit': return '🐰'
      default: return '🦜🐒🐰'
    }
  }

  const getBackgroundColor = () => {
    const progress = currentLine / storyLines.length
    if (progress < 0.3) return '#87CEEB' // Sky blue
    if (progress < 0.6) return '#98FB98' // Pale green
    if (progress < 0.8) return '#FFD700' // Golden
    return '#FF69B4' // Hot pink (happy ending)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${getBackgroundColor()} 0%, #f0f0f0 100%)`,
      transition: 'background 0.5s ease',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '32px',
          marginBottom: '30px',
          color: '#333',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          🌟 तोता, बंदर और खरगोश की कहानी 🌟
        </h1>

        <div style={{
          minHeight: '200px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '30px'
        }}>
          {currentLine < storyLines.length ? (
            <>
              <div style={{
                fontSize: '80px',
                marginBottom: '20px',
                animation: 'bounce 1s infinite',
              }}>
                {getCharacterEmoji(storyLines[currentLine].character)}
              </div>
              <p style={{
                fontSize: '24px',
                lineHeight: '1.6',
                color: '#444',
                fontWeight: '500',
                animation: 'fadeIn 0.5s ease'
              }}>
                {storyLines[currentLine].text}
              </p>
              <div style={{
                marginTop: '20px',
                color: '#888',
                fontSize: '16px'
              }}>
                {currentLine + 1} / {storyLines.length}
              </div>
            </>
          ) : (
            <div>
              <div style={{ fontSize: '80px', marginBottom: '20px' }}>
                🎉✨🌈
              </div>
              <p style={{
                fontSize: '28px',
                color: '#FF69B4',
                fontWeight: 'bold'
              }}>
                कहानी समाप्त!
              </p>
              <p style={{
                fontSize: '20px',
                color: '#666',
                marginTop: '15px'
              }}>
                Moral: मिलजुल कर रहें, हर मुश्किल आसान!
              </p>
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {!isPlaying ? (
            <button onClick={handlePlay} style={{
              padding: '15px 30px',
              fontSize: '18px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s'
            }} onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
               onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
              ▶️ {currentLine === 0 ? 'शुरू करें' : 'जारी रखें'}
            </button>
          ) : (
            <button onClick={handlePause} style={{
              padding: '15px 30px',
              fontSize: '18px',
              background: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s'
            }} onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
               onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
              ⏸️ रुकें
            </button>
          )}

          <button onClick={handleReset} style={{
            padding: '15px 30px',
            fontSize: '18px',
            background: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s'
          }} onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
             onMouseOut={(e) => e.target.style.transform = 'scale(1)'}>
            🔄 फिर से शुरू करें
          </button>
        </div>

        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#f9f9f9',
          borderRadius: '10px',
          fontSize: '14px',
          color: '#666'
        }}>
          <p style={{ margin: '5px 0' }}>
            <strong>💡 उपयोग:</strong> YouTube Shorts के लिए एनिमेशन और voice-over के साथ उपयोग करें
          </p>
          <p style={{ margin: '5px 0' }}>
            <strong>⏱️ अवधि:</strong> ~45 सेकंड
          </p>
          <p style={{ margin: '5px 0' }}>
            <strong>🎯 Moral:</strong> दोस्ती और टीमवर्क से हर मुश्किल आसान हो जाती है
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
