import Head from "next/head";

interface MetaProps {
  title?: string;
  description?: string;
}

const Meta = ({ title, description }: MetaProps) => {
  const defaultSiteName = "SmartGeek";
  const fullTitle = title ? `${title} | ${defaultSiteName}` : defaultSiteName;

  const defaultDesc =
    "SmartGeek — your guide to the world of smart technology. Gadget reviews, the latest IT news, and useful tips for geeks.";

  return (
    <Head>
      <title>{fullTitle}</title>
      <link rel="icon" href="/iconLogo.png" type="image/svg+xml" />
      <meta name="description" content={description || defaultDesc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  );
};

export default Meta;
