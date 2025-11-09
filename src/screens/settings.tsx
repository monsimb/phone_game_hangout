import React, { useState, useEffect } from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';
import { playBackgroundMusic, pauseBackgroundMusic } from '../context/MusicContext';
import { styles } from '../styles/settings.js';

const PageThree = () => {
  const [isMusicOn, setIsMusicOn] = useState(true);

  // useEffect to start the music when the page is first loaded
  useEffect(() => {
    if (isMusicOn) {
      playBackgroundMusic(); 
    } else {
      pauseBackgroundMusic();
    }
    
    // cleanup function to pause music when the component unmounts
    return () => {
      if (isMusicOn) {
        pauseBackgroundMusic();
      }
    };
  }, [isMusicOn]);

  // toggle music on/off when the button is pressed
  const toggleMusic = () => {
    setIsMusicOn((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is Page Three</Text>
      
      {/* Button to toggle music */}
      <TouchableOpacity 
        style={styles.button} 
        onPress={toggleMusic}
      >
        <Text style={styles.buttonText}>
          {isMusicOn ? "Turn Music Off" : "Turn Music On"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};


export default PageThree;
