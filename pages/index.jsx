import Head from 'next/head';
import styles from '../styles/Home.module.scss'; // Importing the SCSS module

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Fylo Landing Page</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* HEADER SECTION */}
      <header className={styles.header}>
        <img src="/images/logo.svg" alt="Fylo Logo" className={styles.logo} />
        <nav>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#signin">Sign In</a></li>
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <img src="/images/illustration-intro.png" alt="Intro Illustration" />
          <h1>All your files in one secure location, accessible anywhere.</h1>
          <p>
            Fylo stores all your most important files in one secure location. 
            Access them wherever you need, share and collaborate with friends family, and co-workers.
          </p>
          <button className={styles.btn}>Get Started</button>
        </section>

        {/* FEATURES GRID SECTION */}
        <section id="features" className={styles.features}>
          <div className={styles.featureItem}>
            <img src="/images/icon-access-anywhere.svg" alt="Access Anywhere" />
            <h3>Access your files, anywhere</h3>
            <p>The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.</p>
          </div>
          <div className={styles.featureItem}>
            <img src="/images/icon-security.svg" alt="Security" />
            <h3>Security you can trust</h3>
            <p>2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.</p>
          </div>
          <div className={styles.featureItem}>
            <img src="/images/icon-collaboration.svg" alt="Real-time collaboration" />
            <h3>Real-time collaboration</h3>
            <p>Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.</p>
          </div>
          <div className={styles.featureItem}>
            <img src="/images/icon-any-file.svg" alt="Store any file" />
            <h3>Store any type of file</h3>
            <p>Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.</p>
          </div>
        </section>

        {/* STAY PRODUCTIVE SECTION */}
        <section className={styles.productive}>
          <div className={styles.productiveImg}>
            <img src="/images/illustration-stay-productive.png" alt="Stay Productive" />
          </div>
          <div className={styles.productiveText}>
            <h2>Stay productive, wherever you are</h2>
            <p>Never let location be an issue when accessing your files. Fylo has you covered for all of your file storage needs.</p>
            <p>Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.</p>
            <a href="#" className={styles.linkArrow}>See how Fylo works <img src="/images/icon-arrow.svg" alt="arrow" /></a>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="team" className={styles.testimonials}>
          <img src="/images/bg-quotes.png" alt="quotes" className={styles.quotes} />
          
          {[
            { name: "Satish Patel", title: "Founder & CEO, Huddle", img: "/images/profile-1.jpg" },
            { name: "Bruce McKenzie", title: "Founder & CEO, Huddle", img: "/images/profile-2.jpg" },
            { name: "Iva Boyd", title: "Founder & CEO, Huddle", img: "/images/profile-3.jpg" }
          ].map((user, index) => (
            <div className={styles.card} key={index}>
              <p>Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.</p>
              <div className={styles.author}>
                <img src={user.img} alt={user.name} />
                <div>
                  <h4>{user.name}</h4>
                  <span>{user.title}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* EARLY ACCESS CTA SECTION */}
        <section className={styles.earlyAccess}>
          <h2>Get early access today</h2>
          <p>It only takes a minute to sign up and our free starter tier is extremely generous. If you have any questions, our support team would be happy to help you.</p>
          <form className={styles.ctaForm} onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="email@example.com" required />
            <button className={styles.btn} type="submit">Get Started For Free</button>
          </form>
        </section>
      </main>

      {/* FOOTER SECTION */}
      <footer className={styles.footer}>
        <img src="/images/logo.svg" alt="Fylo Logo" className={styles.footerLogo} />
        <div className={styles.footerContent}>
          <div className={styles.location}>
            <img src="/images/icon-location.svg" alt="Location" />
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
          </div>
          <div className={styles.contacts}>
            <div><img src="/images/icon-phone.svg" alt="Phone" /> +1-543-123-4567</div>
            <div><img src="/images/icon-email.svg" alt="Email" /> example@fylo.com</div>
          </div>
          <ul className={styles.footerLinks}>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Jobs</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
          <ul className={styles.footerLinks}>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
          <div className={styles.socials}>
            {/* Social Icons Placeholder */}
            <div className={styles.circle}>F</div>
            <div className={styles.circle}>T</div>
            <div className={styles.circle}>I</div>
          </div>
        </div>
      </footer>
    </div>
  );
}