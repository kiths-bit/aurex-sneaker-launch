import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Minus, Plus, RotateCcw, ShoppingBag, Sparkles, X } from 'lucide-react';

const palettes = [
  { name: 'Obsidian', upper: '#202124', sole: '#bfc0c2', accent: '#e5e5e5', swatch: '#26282b' },
  { name: 'Glacier', upper: '#d8d9d8', sole: '#f1f1ee', accent: '#8f969b', swatch: '#d8d9d8' },
  { name: 'Titanium', upper: '#777d83', sole: '#292d32', accent: '#c4c9ce', swatch: '#858b91' },
  { name: 'Signal', upper: '#a83d32', sole: '#e6dfd5', accent: '#f1c5b9', swatch: '#a83d32' }
];
const materials = [
  { name: 'Technical Knit', detail: 'Breathable engineered mesh', roughness: .88, metalness: .02 },
  { name: 'Satin Microfiber', detail: 'Soft-touch matte finish', roughness: .48, metalness: .12 },
  { name: 'Liquid Chrome', detail: 'Reflective metallic finish', roughness: .2, metalness: .78 }
];

function Sneaker({ palette, material }) {
  const group = useRef();
  const upperMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: palette.upper, roughness: material.roughness, metalness: material.metalness
  }), [palette, material]);
  const soleMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: palette.sole, roughness: .72, metalness: .08
  }), [palette]);
  const accentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: palette.accent, roughness: .34, metalness: .38
  }), [palette]);
  const darkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#111315', roughness: .9 }), []);
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * .12;
  });

  // A stylized, fully procedural sneaker silhouette made from sculpted primitives.
  return <group ref={group} rotation={[.08, -.32, .04]} scale={1.1}>
    {/* midsole: layered sculpted profile */}
    <mesh position={[0, -.48, 0]} castShadow receiveShadow material={soleMat} scale={[2.15,.34,.76]}>
      <sphereGeometry args={[1, 64, 32]} />
    </mesh>
    <mesh position={[.05, -.34, 0]} castShadow material={accentMat} scale={[1.93,.18,.72]}>
      <sphereGeometry args={[1, 64, 32]} />
    </mesh>
    {/* outsole tread */}
    {Array.from({length: 9}, (_,i) => <mesh key={i} position={[-1.25+i*.31,-.67,0]} rotation={[0,0,.02]} material={darkMat} scale={[.12,.035,.48]}>
      <boxGeometry args={[1,1,1]} />
    </mesh>)}
    {/* upper body */}
    <mesh position={[-.02,.02,0]} rotation={[0,0,-.04]} castShadow material={upperMat} scale={[1.78,.54,.68]}>
      <sphereGeometry args={[1,64,48]} />
    </mesh>
    {/* heel counter */}
    <mesh position={[-1.16,.08,0]} rotation={[0,0,-.15]} castShadow material={accentMat} scale={[.42,.48,.7]}>
      <sphereGeometry args={[1,40,32]} />
    </mesh>
    {/* toe cap */}
    <mesh position={[1.28,-.02,0]} rotation={[0,0,.05]} castShadow material={upperMat} scale={[.53,.36,.67]}>
      <sphereGeometry args={[1,48,32]} />
    </mesh>
    {/* tongue */}
    <mesh position={[.35,.54,0]} rotation={[0,0,-.32]} castShadow material={accentMat} scale={[.38,.66,.36]}>
      <capsuleGeometry args={[.24,.68,8,20]} />
    </mesh>
    {/* lace bed */}
    <mesh position={[.24,.39,0]} rotation={[0,0,-.17]} material={darkMat} scale={[.78,.055,.39]}>
      <boxGeometry args={[1,1,1]} />
    </mesh>
    {/* laces, visible from top/front */}
    {Array.from({length: 5}, (_,i) => <group key={i} position={[.05+i*.18,.43-i*.018,0]}>
      <mesh rotation={[0,0,-.24]} material={accentMat}>
        <boxGeometry args={[.52,.035,.055]} />
      </mesh>
    </group>)}
    {/* side signature stripe */}
    <mesh position={[.05,.13,.645]} rotation={[0,0,-.18]} material={accentMat} scale={[.92,.105,.025]}>
      <boxGeometry args={[1,1,1]} />
    </mesh>
    <mesh position={[.05,.13,-.645]} rotation={[0,0,-.18]} material={accentMat} scale={[.92,.105,.025]}>
      <boxGeometry args={[1,1,.025]} />
    </mesh>
    {/* heel pull tab */}
    <mesh position={[-1.25,.49,0]} rotation={[0,0,-.22]} material={accentMat}>
      <boxGeometry args={[.12,.48,.16]} />
    </mesh>
    {/* subtle ventilation perforations */}
    {Array.from({length: 4}, (_,i) => <mesh key={i} position={[.93+i*.1,.2,.57]} material={darkMat}>
      <sphereGeometry args={[.025,12,8]} />
    </mesh>)}
  </group>;
}

function ProductScene({ palette, material }) {
  return <Canvas shadows dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
    <PerspectiveCamera makeDefault position={[0, 2.2, 5.8]} fov={38} />
    <ambientLight intensity={1.15} />
    <spotLight position={[2,5,4]} intensity={95} angle={.42} penumbra={.8} castShadow />
    <pointLight position={[-4,1,-3]} intensity={35} color="#a9c1d9" />
    <pointLight position={[4,-1,2]} intensity={18} color="#ffffff" />
    <Suspense fallback={<Html center><span className="loading">Loading studio…</span></Html>}>
      <Environment preset="city" />
      <Float speed={1.1} rotationIntensity={.08} floatIntensity={.22}>
        <Sneaker palette={palette} material={material} />
      </Float>
      <ContactShadows position={[0,-1.05,0]} opacity={.48} scale={7} blur={2.8} far={3} />
    </Suspense>
    <OrbitControls enablePan={false} minDistance={4.3} maxDistance={8} minPolarAngle={.72} maxPolarAngle={2.12} />
  </Canvas>;
}

function App() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [materialIndex, setMaterialIndex] = useState(0);
  const [size, setSize] = useState('UK 8');
  const [quantity, setQuantity] = useState(1);
  const [bagOpen, setBagOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const palette = palettes[paletteIndex];
  const material = materials[materialIndex];

  const addToBag = () => {
    setAdded(true);
    setBagOpen(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return <div className="site-shell">
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹12,000 <span>—</span> DISCOVER A-X1</div>
    <header className="nav">
      <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <a className="wordmark" href="#top">AUREX<span>®</span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#story" onClick={() => setMenuOpen(false)}>THE DESIGN</a>
        <a href="#craft" onClick={() => setMenuOpen(false)}>CRAFT & MATERIALS</a>
        <a href="#details" onClick={() => setMenuOpen(false)}>DETAILS</a>
      </nav>
      <div className="nav-right"><span className="edition">OBJECTS IN MOTION / 001</span><button className="bag-button" onClick={() => setBagOpen(true)}><ShoppingBag size={17}/><span>BAG</span><b>{bagOpen ? 1 : 0}</b></button></div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> INTRODUCING A-X1 <span className="eyebrow-index">01 / 04</span></div>
          <h1>FORM<br/><em>FOLLOWS</em><br/>FORWARD.</h1>
          <p className="hero-description">A new perspective on performance. Precision-engineered comfort meets an unmistakable silhouette.</p>
          <a className="text-link" href="#configure">EXPLORE THE A-X1 <ArrowDown size={14}/></a>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="art-label label-top">A-X1 / 001<br/><span>ENGINEERED FORM</span></div>
          <div className="canvas-wrap"><ProductScene palette={palette} material={material}/></div>
          <div className="art-label label-bottom"><span>360° INTERACTIVE VIEW</span><span className="drag-hint"><RotateCcw size={13}/> DRAG TO ROTATE</span></div>
          <div className="vertical-note">ENGINEERED FOR THE EXTRAORDINARY</div>
        </div>
        <div className="hero-bottom"><span>01 — PERFORMANCE OBJECTS</span><span>DESIGNED TO MOVE DIFFERENTLY</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="ticker" aria-label="Brand statement"><div className="ticker-track">BEYOND THE EXPECTED <span>✳</span> BUILT FOR WHAT'S NEXT <span>✳</span> BEYOND THE EXPECTED <span>✳</span> BUILT FOR WHAT'S NEXT <span>✳</span></div></section>

      <section className="configure section-pad" id="configure">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"/> YOUR SIGNATURE</div><h2>MAKE IT<br/><em>YOURS.</em></h2></div>
          <p>Every detail, considered. Make the A-X1 your own with a curated selection of tones and tactile finishes.</p>
        </div>
        <div className="config-grid">
          <div className="config-visual">
            <div className="config-canvas"><ProductScene palette={palette} material={material}/></div>
            <div className="config-visual-footer"><span>A-X1 / {palette.name.toUpperCase()}</span><span>LIVE CONFIGURATION <i/></span></div>
          </div>
          <div className="config-panel">
            <div className="config-block">
              <div className="config-label"><span>01 / COLOURWAY</span><span>{palette.name}</span></div>
              <div className="swatches">{palettes.map((p,i)=><button key={p.name} className={`swatch ${i===paletteIndex?'selected':''}`} style={{'--swatch':p.swatch}} onClick={()=>setPaletteIndex(i)} aria-label={p.name} title={p.name}>{i===paletteIndex&&<Check size={14}/>}</button>)}</div>
              <div className="swatch-names"><span>SELECTED TONE</span><b>{palette.name}</b></div>
            </div>
            <div className="config-divider"/>
            <div className="config-block">
              <div className="config-label"><span>02 / MATERIAL</span><span>UPPER FINISH</span></div>
              <div className="material-options">{materials.map((m,i)=><button key={m.name} className={`material-option ${i===materialIndex?'active':''}`} onClick={()=>setMaterialIndex(i)}><span className="material-radio">{i===materialIndex&&<i/>}</span><span className="material-copy"><b>{m.name}</b><small>{m.detail}</small></span><ArrowUpRight size={15}/></button>)}</div>
            </div>
            <div className="config-divider"/>
            <div className="purchase-row"><div><span className="price-label">A-X1 / ORIGINAL SERIES</span><div className="price">₹14,990 <small>INCL. OF TAXES</small></div></div><div className="size-picker"><label htmlFor="size">SIZE / UK</label><div className="select-wrap"><select id="size" value={size} onChange={e=>setSize(e.target.value)}>{['UK 6','UK 7','UK 8','UK 9','UK 10','UK 11'].map(s=><option key={s}>{s}</option>)}</select><ChevronDown size={14}/></div></div></div>
            <button className="add-button" onClick={addToBag}>{added?'ADDED TO YOUR BAG':'ADD TO BAG'} <span><ArrowUpRight size={18}/></span></button>
            <p className="shipping-note"><Sparkles size={13}/> Complimentary shipping · 30-day returns</p>
          </div>
        </div>
      </section>

      <section className="manifesto" id="story">
        <div className="manifesto-image"><div className="image-grain"/><div className="manifesto-stamp">A / X<br/><span>001</span></div><div className="manifesto-caption">A STUDY IN MOVEMENT — 2026</div></div>
        <div className="manifesto-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE DESIGN PHILOSOPHY</div><h2>LESS, BUT<br/><em>NEVER</em><br/>ORDINARY.</h2><p>We stripped performance back to its essential elements. Every contour has a reason. Every material earns its place. The result is a considered balance of movement, structure and quiet confidence.</p><a className="text-link" href="#craft">THE A-X1 DESIGN LANGUAGE <ArrowRight size={14}/></a><div className="manifesto-number">01<span>/</span>03</div></div>
      </section>

      <section className="craft section-pad" id="craft">
        <div className="craft-header"><div><div className="eyebrow"><span className="eyebrow-line"/> ENGINEERED WITH INTENT</div><h2>THE ART OF<br/><em>WHAT'S UNDER.</em></h2></div><p>Innovation you can feel. A closer look at the details that move you forward.</p></div>
        <div className="feature-grid">
          <article className="feature-card feature-large"><div className="feature-visual knit-visual"><div className="knit-lines"/><span className="feature-number">01</span><span className="feature-tag">01 / ADAPTIVE UPPER</span></div><div className="feature-text"><h3>ENGINEERED<br/>TO BREATHE.</h3><p>Precision-knit construction adapts to your foot, delivering a supportive second-skin feel without the weight.</p><span className="feature-spec">LIGHTWEIGHT / FLEXIBLE / RESPONSIVE</span></div></article>
          <article className="feature-card"><div className="feature-visual sole-visual"><div className="sole-shape"/><span className="feature-number">02</span><span className="feature-tag">02 / AERO FOAM</span></div><div className="feature-text"><h3>SOFT LANDING.<br/>SHARP TAKEOFF.</h3><p>Responsive cushioning absorbs impact and returns energy with every stride.</p><span className="feature-spec">ENERGY RETURN / ALL-DAY COMFORT</span></div></article>
          <article className="feature-card"><div className="feature-visual detail-visual"><div className="detail-ring"/><span className="feature-number">03</span><span className="feature-tag">03 / PRECISION BUILD</span></div><div className="feature-text"><h3>NOTHING<br/>ACCIDENTAL.</h3><p>From the sculpted profile to the tonal detailing, every line is deliberate.</p><span className="feature-spec">THOUGHTFUL BY DESIGN</span></div></article>
        </div>
      </section>

      <section className="closing" id="details"><div className="closing-top"><span>THE A-X1 / ORIGINAL SERIES</span><span>DESIGNED FOR THE IN-BETWEEN</span></div><h2>MOVE WITH<br/><em>INTENTION.</em></h2><button className="closing-cta" onClick={()=>document.getElementById('configure').scrollIntoView({behavior:'smooth'})}>CONFIGURE YOUR A-X1 <ArrowUpRight size={17}/></button><div className="closing-orb"/></section>
    </main>

    <footer className="footer"><a className="wordmark" href="#top">AUREX<span>®</span></a><span>OBJECTS IN MOTION / 001</span><span>© 2026 AUREX STUDIO</span><a href="#top">BACK TO TOP ↑</a></footer>

    {bagOpen&&<div className="drawer-backdrop" onClick={()=>setBagOpen(false)}><aside className="bag-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><span>YOUR BAG <small>(01)</small></span><button className="icon-btn" onClick={()=>setBagOpen(false)} aria-label="Close bag"><X/></button></div><div className="bag-item"><div className="bag-thumb"><div className="thumb-shoe" style={{'--shoe':palette.upper,'--sole':palette.sole}}/></div><div className="bag-info"><b>A-X1 / ORIGINAL SERIES</b><span>{palette.name} · {material.name}</span><span>{size}</span><strong>₹14,990</strong><div className="quantity"><button onClick={()=>setQuantity(Math.max(1,quantity-1))}><Minus size={12}/></button><span>{quantity}</span><button onClick={()=>setQuantity(quantity+1)}><Plus size={12}/></button></div></div></div><div className="drawer-total"><span>SUBTOTAL</span><b>₹{(14990*quantity).toLocaleString('en-IN')}</b></div><button className="add-button checkout" onClick={()=>alert('Demo experience — checkout is not connected yet.')}>CONTINUE TO CHECKOUT <span><ArrowUpRight size={18}/></span></button><p className="shipping-note">Shipping and taxes calculated at checkout.</p></aside></div>}
  </div>;
}

export default App;