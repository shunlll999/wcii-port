import Hero from "@/components/resources/hero";
import './about.css'

const metadata = {
  title: 'About Us',
  description: 'Learn more about our Next.js application.',
  base: 'http://localhost:3000',
  atlas: '/resources/atlas/paperBoyAtlas.json'
}

const About = async() => {
  const data = await fetch(`${metadata.base}${metadata.atlas}`, { cache: 'no-store' });
  const atlas = await data.json();
  const imageResponse = await fetch(`${metadata.base}/resources/atlas/${atlas.meta.image}`, { cache: 'no-store' });
  const arrayBuffer = await imageResponse.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString('base64');
  const mimeType = imageResponse.headers.get('content-type') || 'image/png';
  const imageSrc = `data:${mimeType};base64,${base64}`;
  return (
    <div>
      <h1>About Us</h1>
      <p>This is the about page of our Next.js application.</p>
      <pre>{JSON.stringify(atlas.meta, null, 2)}</pre>
      <Hero atlas={atlas} imageSrc={imageSrc} />
      <div className="bg-image" style={{
        position: 'absolute',
        top: '344px',
        width: '100%',
        height: '262px',
        backgroundPosition: '0px 618px',
        backgroundImage: `url(/resources/indestructo-iphone-highway2.jpg)`,
        filter: 'grayscale(1)',
        zIndex: -1,
       }} />
    </div>
  );
}

export default About;
