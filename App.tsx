import React from 'react';
import { useGeminiLive } from './hooks/useGeminiLive';
import Visualizer from './components/Visualizer';

const App: React.FC = () => {
  const { connect, disconnect, status, volume, error } = useGeminiLive();

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';

  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-purple opacity-10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-blue opacity-10 blur-[100px] rounded-full"></div>
        <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] bg-neon-pink opacity-5 blur-[80px] rounded-full"></div>
      </div>

      <header className="z-10 mb-8 text-center">
        <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue drop-shadow-lg animate-pulse-fast">
          IMPROV<br/>BATTLE
        </h1>
        <p className="mt-4 text-neon-blue tracking-[0.5em] text-sm md:text-base font-bold uppercase">
          Hosted by CortexX
        </p>
      </header>

      <main className="z-10 w-full max-w-4xl flex flex-col items-center gap-8 px-4">
        
        {/* Stage Area */}
        <div className={`relative w-full aspect-video md:aspect-[21/9] bg-dark-card border-2 ${isConnected ? 'border-neon-green shadow-[0_0_30px_rgba(0,255,0,0.3)]' : 'border-gray-800'} rounded-2xl flex items-center justify-center transition-all duration-500`}>
          
          {/* Status Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-xs font-mono text-gray-400 uppercase">{status}</span>
          </div>

          {!isConnected && !isConnecting && (
             <div className="text-center p-8">
                <p className="text-gray-400 mb-6 max-w-lg mx-auto">
                   Step into the arena. Connect your microphone to start the show.
                   CortexX is waiting to test your improv skills.
                </p>
                <button 
                  onClick={connect}
                  className="group relative px-8 py-4 bg-transparent border-2 border-neon-pink text-neon-pink font-bold uppercase tracking-widest hover:bg-neon-pink hover:text-white transition-all duration-300 rounded-none transform hover:scale-105"
                >
                  <span className="relative z-10">Start Show</span>
                  <div className="absolute inset-0 bg-neon-pink opacity-0 group-hover:opacity-20 blur-lg transition-opacity"></div>
                </button>
             </div>
          )}

          {isConnecting && (
            <div className="text-center">
              <div className="inline-block w-12 h-12 border-4 border-t-neon-blue border-r-transparent border-b-neon-purple border-l-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-neon-blue font-mono animate-pulse">ESTABLISHING LINK...</p>
            </div>
          )}

          {isConnected && (
            <div className="flex flex-row items-end justify-center w-full h-full pb-12 gap-8 md:gap-20">
               <Visualizer 
                  volume={volume.output} 
                  color="bg-neon-purple" 
                  label="CortexX (Host)" 
               />
               
               <div className="flex flex-col items-center justify-center mb-12">
                  <div className="w-1 h-24 bg-gray-800 rounded-full mb-4"></div>
                  <span className="text-4xl">VS</span>
                  <div className="w-1 h-24 bg-gray-800 rounded-full mt-4"></div>
               </div>

               <Visualizer 
                  volume={volume.input} 
                  color="bg-neon-blue" 
                  label="You (Player)" 
               />
            </div>
          )}
        </div>

        {/* Controls */}
        {isConnected && (
           <div className="flex gap-4">
              <button 
                onClick={disconnect}
                className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded uppercase text-sm font-bold tracking-wider"
              >
                End Show
              </button>
           </div>
        )}

        {error && (
          <div className="w-full p-4 bg-red-900/50 border border-red-500 text-red-200 rounded text-center">
            Error: {error}
          </div>
        )}

        <div className="text-xs text-gray-600 font-mono mt-8">
           POWERED BY GEMINI LIVE API • VOICE FIRST EXPERIENCE
        </div>

      </main>
    </div>
  );
};

export default App;
