import SpotifyPlayer from "../components/spotifyPlayer"

const Music = () => {
    return(
        <section id="music" className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white py-20 px-4">
          <SpotifyPlayer />
        </section>
    )
}

export default Music