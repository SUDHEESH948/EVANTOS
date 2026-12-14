'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

import { services } from '@/data/services';

export default function EventStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="event-strip" aria-labelledby="event-heading">
      <div className="wrap event-heading">
        <h2 id="event-heading">Event services</h2>
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
          {paused ? <Play size={17}/> : <Pause size={17}/>}
        </button>
      </div>
      <div className="event-window">
        <div className="event-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          {[0, 1, 2, 3].map(copy => (
            <ul key={copy} aria-hidden={copy !== 0}>
              {services.map(({ title: name, image }) => (
                <li key={name}>
                  <span style={{ backgroundImage: 'url(' + image + ')' }}/>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
