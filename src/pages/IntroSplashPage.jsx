import React from 'react';
import IntroGuardian3D from '../components/3d/IntroGuardian3D';
import { useAuth } from '../context/AuthContext';

export default function IntroSplashPage({ onFinishIntro }) {
  const { completeIntro } = useAuth();

  const handleComplete = () => {
    completeIntro();
    if (onFinishIntro) onFinishIntro();
  };

  return <IntroGuardian3D onComplete={handleComplete} />;
}
