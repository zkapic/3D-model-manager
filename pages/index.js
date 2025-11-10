import dynamic from 'next/dynamic';
import Head from 'next/head';

const Scene = dynamic(() => import("../src/components/Scene.jsx"), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>3D Model Manager</title>
      </Head>
      <main style={{ height: '100vh' }}>
        <Scene />
      </main>
    </>
  );
}
