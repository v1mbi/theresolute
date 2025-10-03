 // Adjust path as needed

export default function WavyHero() {
  return (
    <div
      className="relative h-96 bg-white text-white overflow-hidden"
     
    >
      {/* Gradient + Blur Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#45223A] to-transparent backdrop-blur-sm z-10"></div>

      {/* Centered Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-9xl font-dancing">Services</h1>
      </div>

      {/* Smooth Wave Bottom */}
      <div className="absolute bottom-0 rotate-180 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[100px]"
        >
          <path
            d="M0,0 C480,100 960,0 1440,100 L1440,0 L0,0 Z"
            fill="#45223A"
          />
        </svg>
      </div>
    </div>
  );
}
