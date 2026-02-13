import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScreenState, UserJourneyData } from './types';
import Particles from './components/Particles';
import AudioPlayer, { AudioPlayerHandle } from './components/AudioPlayer';
import { VolumetricRays } from './components/VolumetricRays';
import { EntryFlow } from './components/EntryFlow';
import { ConversionFlow } from './components/ConversionFlow';
import { CelebrationFlow } from './components/CelebrationFlow';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<ScreenState>(ScreenState.ENTRY);
  const [userData, setUserData] = useState<UserJourneyData>({
    gratitudeMessage: '',
    testimony: ''
  });
  
  const audioRef = useRef<AudioPlayerHandle>(null);

  const updateUserData = (key: string, value: any) => {
    setUserData(prev => ({ ...prev, [key]: value }));
  };

  const handleStart = () => {
    setHasStarted(true);
    audioRef.current?.play();
  };

  const getBackgroundClass = () => {
    // Screen 7-9: Celebration, Expression, Share (Ivory & Gold)
    if (currentScreen >= ScreenState.CELEBRATION) {
      return "bg-[#FDFBF7]"; 
    }
    // Screen 4-6: Repentance (Warm Twilight)
    if (currentScreen >= ScreenState.INVITATION) {
      return "sacred-twilight-gradient sacred-bg-animate";
    }
    // Screen 1-3: Entry (Cream -> Gold -> Rose)
    return "sacred-entry-gradient sacred-bg-animate";
  };

  const isDark = currentScreen >= ScreenState.INVITATION && currentScreen < ScreenState.CELEBRATION;

  return (
    <div className={`relative w-full h-screen ${getBackgroundClass()} transition-colors duration-[3000ms] overflow-hidden`}>
      <Particles intensity={currentScreen === ScreenState.CELEBRATION ? 'high' : 'normal'} />
      <VolumetricRays />
      <AudioPlayer ref={audioRef} />
      
      <main className="relative w-full h-full z-10 flex flex-col font-sans">
        <AnimatePresence mode="wait">
          {!hasStarted ? (
            <motion.div 
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 flex items-center justify-center bg-[#FDFBF7] z-50 cursor-pointer"
              onClick={handleStart}
            >
              <motion.div 
                className="text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <h1 className="text-3xl md:text-5xl font-serif text-[#291D1D] mb-4 tracking-widest divine-text-glow">
                  GOD IS LOVE
                </h1>
                <p className="text-[#E6B65C] text-sm tracking-[0.3em] uppercase mb-8 font-medium">
                  Click to Enter
                </p>
                <motion.div
                  animate={{ scale: [1, 1.05, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-16 h-16 rounded-full border border-[#E6B65C]/30 mx-auto flex items-center justify-center divine-glow"
                >
                  <div className="w-1.5 h-1.5 bg-[#E6B65C] rounded-full shadow-[0_0_10px_#E6B65C]" />
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            <div className={`flex-grow flex flex-col items-center justify-center w-full h-full transition-colors duration-1000 ${isDark ? 'text-amber-50' : 'text-[#3E2E28]'}`}>
              <AnimatePresence mode="wait">
                {currentScreen <= ScreenState.MESSAGE_SENT && (
                  <EntryFlow 
                    key="entry-flow"
                    currentState={currentScreen} 
                    setScreen={setCurrentScreen} 
                    updateData={updateUserData} 
                  />
                )}

                {currentScreen >= ScreenState.INVITATION && currentScreen <= ScreenState.CONFESSION && (
                  <ConversionFlow 
                    key="conversion-flow"
                    currentState={currentScreen} 
                    setScreen={setCurrentScreen} 
                    updateData={updateUserData} 
                  />
                )}

                {currentScreen >= ScreenState.CELEBRATION && (
                  <CelebrationFlow 
                    key="celebration-flow"
                    currentState={currentScreen} 
                    setScreen={setCurrentScreen} 
                    updateData={updateUserData}
                    userTestimony={userData.testimony}
                  />
                )}
              </AnimatePresence>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;