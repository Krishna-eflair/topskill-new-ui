import Head from "next/head";
import React from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

interface WebsiteLayoutProps {
  children: React.ReactNode;
  title: string;
}

const WebsiteLayout: React.FC<WebsiteLayoutProps> = ({ children, title }) => {
  return (
    <>
      <Head>
        <title>{title} - TopSkill</title>
        <meta
          name="description"
          content="TopSkill - Connect talented professionals with great opportunities"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default WebsiteLayout;
