import { useState, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system/legacy';
import { getToken, API_BASE } from '@/lib/api';

export interface VoiceResult {
  transcript: string;
  response: string;
  audioBase64: string | null;
  sessionId: string;
  confidence: number | null;
  durationMs: number | null;
}

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

export function useVoice() {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | undefined>();
  const [latencyMs, setLatencyMs] = useState<number | null>(null);

  const recordingRef = useRef<Audio.Recording | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  const cleanup = useCallback(async () => {
    if (soundRef.current) {
      await soundRef.current.unloadAsync().catch(() => {});
      soundRef.current = null;
    }
  }, []);

  const startListening = useCallback(async () => {
    try {
      setError(null);
      await cleanup();

      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        setError('Microphone permission denied.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
      );
      recordingRef.current = recording;
      setVoiceState('listening');
      setTranscript('');
      setAiResponse('');
    } catch (err: any) {
      setError(err.message ?? 'Failed to start recording.');
      setVoiceState('idle');
    }
  }, [cleanup]);

  const stopAndProcess = useCallback(async () => {
    const recording = recordingRef.current;
    if (!recording) return;

    try {
      setVoiceState('processing');
      await recording.stopAndUnloadAsync();
      recordingRef.current = null;

      const uri = recording.getURI();
      if (!uri) throw new Error('No recording URI available.');

      // Reset audio mode for playback
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
      });

      const token = await getToken();
      const params = sessionId ? `?sessionId=${encodeURIComponent(sessionId)}` : '';

      const formData = new FormData();
      formData.append('audio', {
        uri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      } as any);

      const t0 = Date.now();
      const res = await fetch(`${API_BASE}/voice/process${params}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const msg = Array.isArray(body.message)
          ? body.message.join(', ')
          : (body.message ?? `HTTP ${res.status}`);
        throw new Error(msg);
      }

      const data: VoiceResult = await res.json();
      setLatencyMs(Date.now() - t0);
      setTranscript(data.transcript);
      setAiResponse(data.response);
      setSessionId(data.sessionId);

      // Play back Gideon's voice (skipped if TTS is unavailable)
      if (data.audioBase64) {
        setVoiceState('speaking');
        const audioUri = FileSystem.cacheDirectory + 'gideon_response.mp3';
        await FileSystem.writeAsStringAsync(audioUri, data.audioBase64, {
          encoding: FileSystem.EncodingType.Base64,
        });

        const { sound } = await Audio.Sound.createAsync({ uri: audioUri });
        soundRef.current = sound;
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            setVoiceState('idle');
            sound.unloadAsync().catch(() => {});
            soundRef.current = null;
          }
        });
        await sound.playAsync();
      } else {
        // TTS unavailable — show text response, return to idle
        setVoiceState('idle');
      }
    } catch (err: any) {
      setError(err.message ?? 'Voice processing failed.');
      setVoiceState('idle');
    }
  }, [sessionId]);

  const cancelListening = useCallback(async () => {
    if (recordingRef.current) {
      await recordingRef.current.stopAndUnloadAsync().catch(() => {});
      recordingRef.current = null;
    }
    await cleanup();
    setVoiceState('idle');
    setError(null);
  }, [cleanup]);

  const handleOrbPress = useCallback(() => {
    if (voiceState === 'idle') {
      startListening();
    } else if (voiceState === 'listening') {
      stopAndProcess();
    } else if (voiceState === 'speaking') {
      // Stop playback early
      cancelListening();
    }
    // 'processing' — ignore taps while waiting for AI
  }, [voiceState, startListening, stopAndProcess, cancelListening]);

  return {
    voiceState,
    transcript,
    aiResponse,
    error,
    latencyMs,
    handleOrbPress,
  };
}
