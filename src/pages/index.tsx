import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/overview">
            Mulai Baca Dokumentasi
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Payment API Documentation"
      description="Dokumentasi integrasi API pembayaran, disbursement, dan webhook">
      <HomepageHeader />
      <main className="container margin-vert--lg">
        <div className="row">
          <div className="col col--4">
            <h3>Getting Started</h3>
            <p>Panduan registrasi, verifikasi bisnis, dan setup sandbox.</p>
            <Link to="/docs/getting-started/introduction">Pelajari lebih lanjut →</Link>
          </div>
          <div className="col col--4">
            <h3>Authentication</h3>
            <p>SNAP asymmetric, symmetric, dan Open API authentication.</p>
            <Link to="/docs/authentication/asymmetric-snap">Pelajari lebih lanjut →</Link>
          </div>
          <div className="col col--4">
            <h3>Payment Widget</h3>
            <p>Binding, non-binding, dan redirect payment integration.</p>
            <Link to="/docs/widget/binding">Pelajari lebih lanjut →</Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
