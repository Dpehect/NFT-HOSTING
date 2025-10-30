import Head from "next/head";

const Meta = ({ title }) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link
        rel="shortcut icon"
        type="image/png"
        href="https://www.dpehect.app/favicon.ico"
      />
      <meta name="title" content="Dpehect" />
      <meta
        name="description"
        content="Dpehect is a website where you can generate NFT collections and create an NFT minting website. Metadata utilities available for post-generation."
      />
      <meta
        name="keywords"
        content="Dpehect, Host NFT, Mint Website, Mint NFT Website Hosting, Mint NFT, NFT, Mint, Crypto Currency, Crypto, Ethereum"
      />
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="en" />
      <meta name="theme-color" content="#753FE5" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.dpehect.app/" />
      <meta
        property="og:title"
        content="Dpehect - Generate &#38; Host your NFT Collection"
      />
      <meta
        property="og:description"
        content="Dpehect is a website where you can generate NFT collections and create an NFT minting website. Metadata utilities available for post-generation."
      />
      <meta
        property="og:image"
        content="https://www.dpehect.app/assets/dpehect-og.png"
      />
      <meta property="og:image:alt" content="Dpehect OpenGraph Picture" />
      <meta property="og:site_name" content="Dpehect" />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://www.dpehect.app/" />
      <meta
        property="twitter:title"
        content="Dpehect - Generate &#38; Host your NFT Collection"
      />
      <meta
        property="twitter:description"
        content="Dpehect is a website where you can generate NFT collections and create an NFT minting website. Metadata utilities available for post-generation."
      />
      <meta
        property="twitter:image"
        content="https://www.dpehect.app/assets/dpehect-og.png"
      />
      <meta
        property="twitter:image:alt"
        content="Dpehect TwitterCard Picture"
      />
    </Head>
  );
};

export default Meta;
