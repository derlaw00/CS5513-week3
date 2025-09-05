//importing the nextjs <Head> tag to add more info in the HTML <head> tag
import Head from 'next/head';
//importing the <Layout> that was made and the siteTitle variable 
import Layout, { siteTitle } from '../components/layout';
//importing util styles for more css
import utilStyles from '../styles/utils.module.css';
 
//creating the <Home> tag
export default function Home() {
  //exporting to nextjs to compile and display
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>just making a website for college</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}