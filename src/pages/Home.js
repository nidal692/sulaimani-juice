import React from "react";

function Home() {
  return (
    <div className="container">
      <header>
        <div>
          <img src="/logo.png" alt="logo" width="400px" />
        </div>

        <p>Welcome to our refreshing juice bar!</p>
        <br />
        <br />
        <p>
          we believe in the power of nature&apos;s bounty to refresh and
          rejuvenate your body and mind. Step into our vibrant world of flavors
          and experience the goodness of freshly squeezed juices that will
          awaken your taste buds and nourish your soul.
        </p>
      </header>

      <p className="para">some of our amazing juices:</p>

      <main>
        <div className="juice-menu">
          <div className="juice-item">
            <a
              href="https://www.webmd.com/diet/health-benefits-oranges"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/orange.jpeg" alt="orange" />
            </a>
            <h2>Orange Delight</h2>
            <p>A refreshing blend of fresh oranges.</p>
          </div>

          <div className="juice-item">
            <a
              href="https://health.clevelandclinic.org/mango-benefits"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/mango.jpeg" alt="mango" />
            </a>
            <h2>Mango Splash</h2>
            <p>Experience the tropical flavors of ripe mangoes.</p>
          </div>

          <div className="juice-item">
            <a
              href="https://www.everydayhealth.com/diet-nutrition/pictures/amazing-health-benefits-of-berries/"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/berry.jpeg" alt="berry" />
            </a>
            <h2>Berry Blast</h2>
            <p>A medley of mixed berries bursting with flavor.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
