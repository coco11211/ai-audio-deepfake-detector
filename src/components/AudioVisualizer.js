import React, { useEffect, useRef, useState } from 'react';
import './AudioVisualizer.css';

const AudioVisualizer = ({ file }) => {
  const waveformRef = useRef(null);
  const [audioContext, setAudioContext] = useState(null);
  const [audioBuffer, setAudioBuffer] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioSourceRef = useRef(null);
  const startTimeRef = useRef(0);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!file) return;

    const loadAudio = async () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        setAudioContext(ctx);

        const arrayBuffer = await file.arrayBuffer();
        const buffer = await ctx.decodeAudioData(arrayBuffer);
        setAudioBuffer(buffer);
        setDuration(buffer.duration);

        drawWaveform(buffer);
      } catch (error) {
        console.error('Error loading audio:', error);
      }
    };

    loadAudio();

    return () => {
      if (audioSourceRef.current) {
        audioSourceRef.current.stop();
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [file]);

  const drawWaveform = (buffer) => {
    const canvas = waveformRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const data = buffer.getChannelData(0);
    const step = Math.ceil(data.length / width);
    const amp = height / 2;

    // Draw waveform
    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;

    for (let i = 0; i < width; i++) {
      let min = 1.0;
      let max = -1.0;

      for (let j = 0; j < step; j++) {
        const datum = data[i * step + j];
        if (datum < min) min = datum;
        if (datum > max) max = datum;
      }

      ctx.lineTo(i, (1 + min) * amp);
      ctx.lineTo(i, (1 + max) * amp);
    }

    ctx.stroke();

    // Draw center line
    ctx.beginPath();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
  };

  const playPause = () => {
    if (!audioContext || !audioBuffer) return;

    if (isPlaying) {
      if (audioSourceRef.current) {
        audioSourceRef.current.stop();
        setIsPlaying(false);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      }
    } else {
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);

      const offset = currentTime;
      source.start(0, offset);
      startTimeRef.current = audioContext.currentTime - offset;
      audioSourceRef.current = source;

      source.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };

      setIsPlaying(true);
      updateTime();
    }
  };

  const updateTime = () => {
    if (audioContext && isPlaying) {
      const elapsed = audioContext.currentTime - startTimeRef.current;
      setCurrentTime(Math.min(elapsed, duration));

      if (elapsed < duration) {
        animationRef.current = requestAnimationFrame(updateTime);
      }
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="audio-visualizer fade-in">
      <h3>Audio Waveform</h3>
      <div className="waveform-container">
        <canvas
          ref={waveformRef}
          width={800}
          height={200}
          className="waveform-canvas"
        />
      </div>
      <div className="audio-controls">
        <button onClick={playPause} className="play-btn">
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span className="time-separator">/</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default AudioVisualizer;
