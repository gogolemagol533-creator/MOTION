import { useState } from 'react';
import { MotionReveal } from '../motion';
import { ProductViewer } from '../product3d';
import styles from './App.module.css';

const products = [
  { id: '01', name: 'Aural Studio', category: 'Wireless headphones', price: '$349', tag: 'Sound, refined', tone: 'headphones' },
  { id: '02', name: 'Arc Phone', category: 'Smartphone', price: '$899', tag: 'Everyday, elevated', tone: 'phone' },
  { id: '03', name: 'Tempo Watch', category: 'Smart watch', price: '$429', tag: 'Time in your hands', tone: 'watch' },
] as const;

const categories = ['Audio', 'Phones', 'Wearables', 'Accessories'];

export default function App() {
  const [saved, setSaved] = useState<string[]>([]);
  const [cartCount, setCartCount] = useState(0);

  const toggleSaved = (id: string) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <main className={styles.home}>
      <div className={styles.announcement}>A considered collection of technology. <a href="#collection">Explore the collection ↗</a></div>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top" aria-label="MOTION home">MOTION<span>®</span></a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#collection">Shop</a>
          <a href="#story">Our approach</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.searchLink} href="#collection">Search</a>
          <button className={styles.cartButton} type="button" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}>Bag <span>{cartCount}</span></button>
        </div>
      </header>

      <section id="top" className={styles.hero}>
        <div className={styles.heroCopy}>
          <MotionReveal preset="rise" triggerOnScroll={false}>
            <p className={styles.eyebrow}>DESIGNED FOR WHAT'S NEXT</p>
            <h1>Technology<br /><em>in its element.</em></h1>
            <p className={styles.heroDescription}>A thoughtful edit of the devices that move with you. Less noise. More meaning.</p>
            <a className={styles.cta} href="#collection">Discover the collection <span>↗</span></a>
          </MotionReveal>
        </div>
        <div className={styles.heroVisual} aria-label="Abstract sculptural metallic object" role="img">
          <div className={styles.heroOrb} />
          <div className={styles.heroHalo} />
          <div className={styles.heroCaption}><span>01 / 03</span><span>Form meets function</span></div>
        </div>
        <div className={styles.heroBottom}><span>CURATED TECHNOLOGY</span><span>SCROLL TO EXPLORE ↓</span><span>EST. 2026</span></div>
      </section>

      <section className={styles.categorySection} aria-label="Shop by category">
        <p className={styles.sectionEyebrow}>FIND YOUR FREQUENCY</p>
        <div className={styles.categoryGrid}>
          {categories.map((category, index) => <a href="#collection" key={category}><span>0{index + 1}</span>{category}<b>↗</b></a>)}
        </div>
      </section>

      <section id="collection" className={styles.collection}>
        <div className={styles.sectionHeader}>
          <div><p className={styles.sectionEyebrow}>THE MOTION EDIT</p><h2>Objects of<br /><em>everyday wonder.</em></h2></div>
          <a className={styles.textLink} href="#story">View all products ↗</a>
        </div>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <article className={styles.productCard} key={product.id}>
              <div className={`${styles.productVisual} ${styles[product.tone]}`}>
                <span className={styles.productNumber}>{product.id} / FEATURED</span>
                <ProductViewer model={product.tone} />
                <button className={styles.saveButton} type="button" aria-pressed={saved.includes(product.id)} aria-label={saved.includes(product.id) ? `Remove ${product.name} from saved` : `Save ${product.name}`} onClick={() => toggleSaved(product.id)}>{saved.includes(product.id) ? '♥' : '♡'}</button>
              </div>
              <div className={styles.productInfo}>
                <div><h3>{product.name}</h3><p>{product.category}</p></div><strong>{product.price}</strong>
              </div>
              <p className={styles.productTag}>{product.tag}</p>
              <button className={styles.addButton} type="button" onClick={() => setCartCount((count) => count + 1)}>Add to bag <span>+</span></button>
            </article>
          ))}
        </div>
      </section>

      <section id="story" className={styles.story}>
        <div className={styles.storyVisual} aria-hidden="true"><div className={styles.storyDisc} /><div className={styles.storyLine} /></div>
        <div className={styles.storyCopy}>
          <p className={styles.sectionEyebrow}>A DIFFERENT KIND OF STORE</p>
          <h2>Less, but<br /><em>better chosen.</em></h2>
          <p>We believe the best technology doesn't ask for attention. It earns a place in your life through thoughtful design, lasting quality and a feeling that just fits.</p>
          <a className={styles.cta} href="#journal">Our point of view <span>↗</span></a>
        </div>
      </section>

      <section id="journal" className={styles.journal}>
        <div><p className={styles.sectionEyebrow}>NOTES ON THE NEW</p><h2>Curiosity,<br /><em>kept in motion.</em></h2></div>
        <p>Ideas, details and discoveries from a world where design and technology meet.</p>
        <a className={styles.textLink} href="#top">Explore the journal ↗</a>
      </section>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href="#top">MOTION<span>®</span></a>
        <span>TECHNOLOGY WITH INTENTION.</span>
        <span>© MOTION 2026</span>
      </footer>
    </main>
  );
}
