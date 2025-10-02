import React from "react";

interface TechBoxProps {
  icon: React.ReactElement | null;
  url: string;
  name: string;
}

const TechBox: React.FC<TechBoxProps> = ({ icon, url, name }) => {
  return (
    <div className="relative w-44 h-44 flex items-center justify-center">
      {/* Glow externo como borde iluminado */}
      <div
        className="absolute inset-0
        [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)]
        bg-cyan-400/70 blur-sm"
      />

      {/* Fondo base translúcido */}
      <div
        className="absolute inset-[4px]
        [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)]
        bg-black/70 backdrop-blur-sm"
      />

      {/* Overlay gradiente luminoso */}
      <div
        className="absolute inset-[4px]
        [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)]
        bg-gradient-to-tr from-cyan-400/40 via-transparent to-pink-500/40 opacity-90"
      />

      {/* Icono */}
      <span className="z-10 drop-shadow-[0_0_8px_#06b6d4] w-20 h-20 flex items-center justify-center">
        {icon}
      </span>

      {/* Overlay de enlace */}
      <a
        href={url}
        className="absolute inset-[4px] z-20 block [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)]"
        aria-label={name}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={0}
      />
    </div>
  );
};

export default TechBox;
