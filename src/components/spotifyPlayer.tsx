const SpotifyPlayer = () => {
  return (
    <iframe data-testid="embed-iframe" 
    src="https://open.spotify.com/embed/track/2pImIa6FL1e1qVKKNHJf28?utm_source=generator&theme=0" 
    width="100%" height="152" 
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
    loading="lazy" />
  )
}

export default SpotifyPlayer;