import Hero from "@/components/resources/hero";
import './about.css'
import Platform from "@/components/resources/platform";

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
      <div className="content-container">
        <div className="animation-container">
          <Platform  atlas={atlas} imageSrc={imageSrc}/>
          <Hero atlas={atlas} imageSrc={imageSrc} />
        </div>
      </div>
    </div>
  );
}

export default About;
