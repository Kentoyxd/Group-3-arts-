import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('Visual Elements');

  const menu = ['Visual Elements', 'Auditory Elements', 'Principles of Art'];

  return (
    <div className="art-report-root">
      <aside className="app-nav">
        <h2 className="nav-title">ARTS REPORT</h2>
        <div className="nav-links">
          {menu.map(item => (
            <button 
              key={item} 
              className={activeTab === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </aside>

      <main className="content-area">
        <header className="content-header">
          <h1>Lesson 4: Elements and Principles of Art</h1>
          <p>BSIT1- A1 Group Reporting</p>
          <p>#TeamFranCo</p>
        </header>

        <div className="content-scroll">
          {activeTab === 'Visual Elements' && <VisualElements />}
          {activeTab === 'Auditory Elements' && <AuditoryElements />}
          {activeTab === 'Principles of Art' && <PrinciplesSection />}
        </div>
      </main>
    </div>
  );
};

const VisualElements = () => (
  <div className="fade-in">
    <section className="topic-section">
      <h2>1. Line</h2>
      <p>A line refers to a point moving at an identifiable path—it has length, direction, and width. It is one-dimensional but has the capacity to define perimeters (edges) or become a substantial component of the composition. Variations in orientation, shape, and thickness suggest specific meanings.</p>
      <img src="https://artincontext.org/wp-content/uploads/2022/07/definition-of-line-in-art-infographic.jpg" alt="Abstract Lines" className="topic-media" />
      <div className="grid-list">
        <div className="list-item"><strong>Horizontal:</strong> Associated with rest or calm. Landscapes often contain these as they are parallel to the ground. Alludes to the reclined body at rest.</div>
        <div className="list-item"><strong>Vertical:</strong> Connotes elevation or height, meaning exaltation or aspiration for action. Together with horizontal, they communicate stability.</div>
        <div className="list-item"><strong>Diagonal:</strong> Convey movement and instability, though progression can be seen.</div>
        <div className="list-item"><strong>Crooked/Jagged:</strong> Reminiscent of violence, conflict, or struggle.</div>
        <div className="list-item"><strong>Curved:</strong> Lines that bend or coil. Allude to softness, grace, flexibility, or sensuality.</div>
      </div>
      <p><strong>Case Study:</strong> Keith Haring used lines to provide the outline/contour of figures in murals like <em>"Todos juntos parar el sida"</em> (1989).</p>
    </section>

    <section className="topic-section">
      <h2>2. Shape and Form</h2>
      <p>Related to each other in the sense that they define the space occupied by the object of art. Shape refers to 2D (height and width), while form refers to 3D (height, width, and depth).</p>
      <img src="https://artincontext.org/wp-content/uploads/2025/04/Madonna-in-the-Meadow-Art.jpg" alt="Geometric and Organic Form" className="topic-media" />
      <div className="grid-list">
        <div className="list-item"><strong>Geometric:</strong> Finds origin in mathematical propositions. Translation and use are often man-made (squares, triangles, cubes, spheres, cones).</div>
        <div className="list-item"><strong>Organic:</strong> Readily occurring in nature, often irregular and asymmetrical.</div>
      </div>
      <p><strong>Implied Shape:</strong> Raphael's <em>"The Madonna of the Meadows"</em> uses the position of Mary, Jesus, and John the Baptist to allude to a triangular shape.</p>
    </section>

    <section className="topic-section">
      <h2>3. Space</h2>
      <p>Usually inferred from a sense of depth, whether it is real or simulated. Real space is 3D (e.g., sculptures). In 2D, it is manifested through techniques or the use of area around a picture.</p>
      <img src="https://www.singulart.com/blog/wp-content/uploads/2024/04/Cloud-Gate-1.jpg" alt="Cloud Gate Space" className="topic-media" />
      <p><strong>Positive and Negative Space:</strong> Negative space is identified with white space; Positive space is where shadow or the subject is heavily used.</p>
      <p><strong>Example:</strong> Anish Kapoor's <em>"Cloud Gate"</em> (The Bean) occupies considerable real 3D space in Chicago.</p>
    </section>

    <section className="topic-section">
      <h2>4. Color</h2>
      <p>A property of light reflected off the object. Without light, one cannot perceive color. Newton unraveled Color Theory in 1666 using a prism.</p>
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/BYR_color_wheel.svg/600px-BYR_color_wheel.svg.png" alt="Full Color Wheel" className="color-wheel-display" />
      <div className="grid-list">
        <div className="list-item"><strong>Hue:</strong> Dimension giving color its name. Includes Primary (Red, Yellow, Blue), Secondary (Green, Orange, Violet), and Tertiary (mixed) colors.</div>
        <div className="list-item"><strong>Value:</strong> Brightness or darkness. Tint (adding white to hue) vs. Shade (adding black to hue).</div>
        <div className="list-item"><strong>Intensity:</strong> Brightness or dullness (strength of color). Warm colors = energy; Cool colors = soothing/calm.</div>
      </div>
      <p><strong>Harmonies:</strong> Monochromatic (one hue), Complementary (opposites on wheel), Analogous (neighbors on wheel), and Triadic (equidistant sites).</p>
    </section>

    <section className="topic-section">
      <h2>5. Texture</h2>
      <p>Experienced through touch and sight. Renders the art object tactile. Commonly associated with textiles (e.g., Princess Margherita’s portrait by Frans Pourbus the Younger).</p>
      <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1000" alt="Texture and Surfaces" className="topic-media" />
      <p><strong>Surface Texture:</strong> Texture of the 3D object. <strong>Implied Texture:</strong> Visual quality in 2D simulating surfaces like rough, smooth, hard, soft, or leathery.</p>
    </section>
  </div>
);

const AuditoryElements = () => (
  <div className="fade-in">
    <section className="topic-section">
      <h2>Auditory Elements (Music)</h2>
      <p>Music is sound organized in a specific time. It is an implement to cultural activities and has the capacity to transcend barriers of language.</p>
      
      <div className="audio-grid">
        <div className="audio-card">
          <h3>1. Rhythm</h3>
          <p>Situates music in time. Includes Beat (basic unit), Tempo (speed), and Meter (recognizable recurrent pattern).</p>
          <p><strong>Tempo Terms:</strong> Largo (slow), Andante (walking), Moderato (moderate), Allegro (fast), Vivace (lively).</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
        </div>

        <div className="audio-card">
          <h3>2. Dynamics</h3>
          <p>Refers to loudness or quietness. Terms: Pianissimo (very quiet), Piano (quiet), Mezzo-piano, Mezzo-forte, Forte (loud), Fortissimo (very loud).</p>
          <p><strong>Changes:</strong> Crescendo (increase), Decrescendo/Diminuendo (decrease).</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" />
        </div>

        <div className="audio-card">
          <h3>3. Melody</h3>
          <p>The linear presentation (horizontal) of pitch. Pitch refers to the highness or lowness of musical sound.</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" />
        </div>

        <div className="audio-card">
          <h3>4. Harmony</h3>
          <p>Vertical presentation; arises when pitches combine to form chords. Consonance (smooth) vs. Dissonance (harsh-sounding).</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" />
        </div>

        <div className="audio-card">
          <h3>5. Timbre</h3>
          <p>Often likened to the color of music. The quality that distinguishes a voice or an instrument from another.</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" />
        </div>

        <div className="audio-card">
          <h3>6. Texture</h3>
          <p>Number of melodies and type of layers. Monophonic (single line), Polyphonic (two or more lines), and Homophonic (melody + chords).</p>
          <audio controls src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" />
        </div>
      </div>
    </section>
  </div>
);

const PrinciplesSection = () => (
  <div className="fade-in">
    <section className="topic-section">
      <h2>Principles of Art</h2>
      <p>The "rules of grammar" and composition. These provide explicit ways in which elements are used, manipulated, and interact.</p>

      <div className="principle-card">
        <h3>1. Balance</h3>
        <p>Distribution of visual elements. Symmetrical (mirrored elements), Asymmetrical (uneven weight), and Radial (central point distribution).</p>
        <img src="https://thevirtualinstructor.com/blog/wp-content/uploads/2018/04/Balance-The-Principles-of-Art.jpg" alt="Balance" className="topic-media" />
      </div>

      <div className="principle-card">
        <h3>2. Scale and Proportion</h3>
        <p>Scale is size relative to normal. Proportion is size of components in relation to each other. Greeks held the <strong>Golden Ratio (1:1.618)</strong> as key to beauty.</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/600px-Da_Vinci_Vitruve_Luc_Viatour.jpg" alt="Vitruvian Man" className="topic-media" />
        <p>Leonardo da Vinci’s <em>"Vitruvian Man"</em> explored human body symmetry and proportion as a classical example.</p>
      </div>

      <div className="principle-card">
        <h3>3. Emphasis and Contrast</h3>
        <p>Emphasis allows attention to focal points. Contrast is the disparity between elements (e.g., negative vs. positive space).</p>
        <img src="https://i.pinimg.com/736x/97/7d/36/977d363d388aadf54eb82f70fee9e1c5.jpg" alt="Contrast" className="topic-media" />
      </div>

      <div className="principle-card">
        <h3>4. Unity and Variety</h3>
        <p>Unity provides a sense of completeness; Variety retains interest by allowing patches that excite the eye and allow it to rest.</p>
         <img src="https://i.pinimg.com/736x/8d/93/e6/8d93e66408020993be696f2fcffee7db.jpg" alt="Unity" className="topic-media" />
      </div>

      <div className="principle-card">
        <h3>5. Harmony</h3>
        <p>Elements or objects achieve a sense of flow and interconnectedness.</p>
         <img src="https://i.pinimg.com/736x/36/96/c9/3696c9eb8e4d2410f29f2e9138dc2e7e.jpg" alt="Harmony" className="topic-media" />
      </div>

      <div className="principle-card">
        <h3>6. Movement and Rhythm</h3>
        <p>Movement is the direction the viewing eye follows. Rhythm is created when an element is repeated, creating implied movement.</p>
         <img src="https://i.pinimg.com/originals/7c/18/ff/7c18ff932bd78fb1de5593d311abfc1a.jpg" alt="Movement" className="topic-media" />
      </div>

      <div className="principle-card">
        <h3>7. Repetition and Pattern</h3>
        <p>Repetition is elements appearing in a recurring manner. Pattern is the image created from repetition, imbuing security and calmness.</p>
         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgbMVBTNCaYWYC0sXbS7sl5_l42O5IlO1_VQ&s" alt="Pattern" className="topic-media" />
      </div>
    </section>
  </div>
);

export default App;