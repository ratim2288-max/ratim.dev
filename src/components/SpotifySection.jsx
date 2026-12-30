import React from 'react';
import { ArrowUpRight, Music2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function SpotifySection({ copy, playClick }) {
  return (
    <section className="spotify-section reveal-section">
      <div className="container">
        <div className="spotify-card">
          <div>
            <h3 className="spotify-headline">
              <span>
                {copy.spotify.headlineMuted.split(' ')[0]}{' '}
                <span className="muted">
                  {copy.spotify.headlineMuted.split(' ').slice(1).join(' ')}
                </span>
              </span>
              <span className="accent">{copy.spotify.headlineAccent}</span>
            </h3>
            <p className="spotify-desc">{copy.spotify.description}</p>
            <a
              href={SITE_CONFIG.spotifyPlaylistUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline btn-rect"
              onClick={() => playClick('click')}
            >
              <Music2 size={15} />
              <span>{copy.spotify.button}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="spotify-embed-wrap">
            <iframe
              src={SITE_CONFIG.spotifyEmbedUrl}
              title={copy.spotify.playlistName}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
