//this adds the <Link> tag which enables client side navigation in the same nextjs app making it so the styles cleanly transfer rather than loading in everything like the <a> element would
import Link from 'next/link';
//imports my CSS components 
import Layout from '../../components/layout';
//importing the <Head> component that's built into nextjs that allows us to make adjustments to what's in the html <head> tags
import Head from 'next/head';

//imports the <Script> component that allows for third party scripts 
//import Script from 'next/script';
/*
  <Script
        src="https://connect.facebook.net/en_US/sdk.js"
        strategy="lazyOnload"
        onLoad={() =>
          console.log(`script loaded correctly, window.FB has been populated`)
        }
      />
*/

//component can be any name, but it must be exported as default to work
//page's url is the same as the file paths
//exporting to nextjs to compile and display
export default function FirstPost() {
  //what gets compiled and will be delivered as html/jsx when page is called
  return(
    <>
      <Head>
        <title>First Post</title>
      </Head>
      <h1>First Post</h1>
      <h2>
        <Link href='/'>Back to home</Link>
      </h2>
    </>
    );
}