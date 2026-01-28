import { motion } from "framer-motion"
import "./EpisodesPanel.css"

const EpisodesPanel = ({ onClose }) => {
  return (
    <motion.div
      className="episodes-panel"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button className="close-btn" onClick={onClose}>✕</button>

      <h1>Episodes</h1>

      <div className="season">
        <h2>Season 1</h2>

        <div className="episodes-grid">
          <div className="episode-card">
            <img src="/epi1.jpeg" />
            <h4>Chapter One</h4>
            <p>⭐ 8.7</p>
          </div>

<div className="episode-card">
      <img src="/epi6.jpeg" />
      <h4>Chapter six</h4>
      <p>⭐ 8.5</p>
    </div>

    <div className="episode-card">
      <img src="/epi7.jpeg" />
      <h4>Chapter seven</h4>
      <p>⭐ 9.0</p>
    </div>


          <div className="episode-card">
            <img src="/epi2.jpeg" />
            <h4>Chapter Two</h4>
            <p>⭐ 8.5</p>
          </div>
        </div>
      </div>



      <div className="season">
        <h2>Season 2</h2>
        <div className="episodes-grid">
          <div className="episode-card">
            <img src="/epi3.jpeg" />
            <h4>Madmax</h4>
            <p>⭐ 8.9</p>
          </div>

        <div className="episode-card">
              <img src="/ep8.jpeg" />
              <h4>Chapter Two</h4>
              <p>⭐ 8.6</p>
            </div>
        <div className="episode-card">
              <img src="/epi10.jpeg" />
              <h4>Chapter Four</h4>
              <p>⭐ 9.0</p>
            </div>
        
            <div className="episode-card">
              <img src="/epi11.jpeg" />
              <h4>Chapter Five</h4>
              <p>⭐ 8.7</p>
            </div>
            <div className="episode-card">
              <img src="/ep9.jpeg" />
              <h4>Chapter Three</h4>
              <p>⭐ 8.3</p>
            </div>  
        </div>
      </div>

    </motion.div>
  )
}

export default EpisodesPanel
