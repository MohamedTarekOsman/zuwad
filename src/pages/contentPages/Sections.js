/* eslint-disable */
import React, { useEffect, useMemo, useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaMicrophone, FaPause, FaDownload, FaCheck } from 'react-icons/fa';
import { useReactMediaRecorder } from 'react-media-recorder-2';
import useSound from 'use-sound';
import click_sound from '../../assets/audio/click_sound.mp3';
import content_bg from '../../assets/photoshop/content_page/soura_frame.png';
import { audioFor } from '../../curriculum';

const ayahBox = {
  position: 'absolute',
  top: '7%',
  left: '7%',
  width: '86%',
  height: '56%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '3%',
  backgroundColor: 'rgba(255, 255, 255, 0.94)',
  borderRadius: '14px',
  direction: 'rtl',
};

const ayahText = {
  margin: 0,
  fontFamily: 'QattarHeavy',
  fontSize: 'clamp(17px, 4.6vw, 30px)',
  lineHeight: 2,
  color: '#5a2d0c',
  textAlign: 'center',
};

const banner = {
  margin: 'auto',
  marginTop: '10px',
  display: 'flex',
  justifyContent: 'center',
  fontWeight: 'bold',
  backgroundColor: 'wheat',
  border: '2px solid #8A092F',
  borderRadius: '10px',
  padding: '2px 10px',
  fontSize: 'clamp(15px, 4vw, 26px)',
};

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
};

/* Section 1: listen to the ayah */
export const ListeningSection = ({ level, stage }) => (
  <div className="page1-container" style={{ position: 'relative' }}>
    <div className="centered-content">
      <img src={content_bg} alt="frame" className="content_bg" />
      <div className="ayah-box" style={ayahBox}>
        <p className="ayah-text" style={ayahText}>{stage.text}</p>
      </div>
      <audio
        key={`${level.id}-${stage.id}`}
        controls
        className="audio-element"
        src={audioFor(level.surah, stage.ayah)}
      />
    </div>
  </div>
);

/* Section 2: put the ayah back together, word by word */
export const ArrangeSection = ({ level, stage, onComplete }) => {
  const [play] = useSound(click_sound);
  const words = stage.words;
  const tiles = useMemo(
    () => shuffle(words.map((word, index) => ({ word, key: `${index}-${word}` }))),
    [level.id, stage.id]
  );
  const [pool, setPool] = useState(tiles);
  const [picked, setPicked] = useState([]);
  const [wrong, setWrong] = useState(false);

  useEffect(() => {
    setPool(tiles);
    setPicked([]);
    setWrong(false);
  }, [tiles]);

  const complete = picked.length === words.length;

  useEffect(() => {
    if (complete && onComplete) onComplete();
  }, [complete]);

  const handlePick = (tile) => {
    play();
    if (tile.word !== words[picked.length]) {
      setWrong(true);
      setPicked([]);
      setPool(tiles);
      return;
    }
    setWrong(false);
    setPicked([...picked, tile]);
    setPool(pool.filter((item) => item.key !== tile.key));
  };

  return (
    <>
      <div className="revice-h1" style={banner}>
        <p>رتب الآية</p>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontWeight: 'bold',
          minHeight: '64px',
          fontSize: 'clamp(15px, 3.8vw, 24px)',
          padding: '2%',
          color: 'white',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          width: '92%',
          maxWidth: '760px',
          margin: '10px auto',
          direction: 'rtl',
          borderRadius: '10px',
        }}
      >
        {complete ? `${stage.text} ✓` : picked.map((tile) => tile.word).join(' ')}
        {wrong ? ' ✗ حاول مرة أخرى' : ''}
      </div>
      <div className="game-inner-container" style={{ marginTop: '8px' }}>
        <div className="row-game-container">
          {pool.map((tile) => (
            <div key={tile.key} style={{ padding: '3px' }}>
              <div
                className="game-box"
                onClick={() => handlePick(tile)}
                style={{
                  width: 'auto',
                  minWidth: '58px',
                  height: 'auto',
                  minHeight: '48px',
                  padding: '6px 12px',
                  margin: '0',
                  fontSize: 'clamp(15px, 3.4vw, 26px)',
                }}
              >
                {tile.word}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

/* Section 3: what we learn from the ayah */
export const LessonSection = ({ level, stage }) => (
  <div
    className="page3-container"
    style={{
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'rgba(91, 163, 127, 0.85)',
      width: '90%',
      minHeight: 'auto',
      padding: '12px',
      margin: 'auto',
      marginTop: '10px',
      marginBottom: '10px',
      borderRadius: '10px',
      fontWeight: 'bold',
      gap: '8px',
    }}
  >
    <div>
      <h3 style={{ fontSize: 'clamp(15px, 4vw, 24px)' }}>{level.name} - الآية {stage.ayah}</h3>
      <p style={{ ...ayahText, textAlign: 'right', fontSize: 'clamp(16px, 4.4vw, 28px)' }}>{stage.text}</p>
    </div>
    <div style={{ height: '2px', backgroundColor: 'rgba(0,0,0,0.2)' }} />
    <div>
      <h3 style={{ fontSize: 'clamp(15px, 4vw, 24px)' }}>المعنى (التفسير الميسر)</h3>
      <p style={{ fontSize: 'clamp(14px, 3.6vw, 20px)', lineHeight: 1.9, margin: 0 }}>{stage.tafsir}</p>
    </div>
  </div>
);

/* Section 4: record the ayah */
export const RecordSection = ({ level, stage, onComplete }) => {
  const { status, startRecording, stopRecording, mediaBlobUrl, error } = useReactMediaRecorder({ audio: true });
  const [isRecording, setIsRecording] = useState(false);
  const [micError, setMicError] = useState(false);
  const micBlocked = !isRecording && !mediaBlobUrl && (micError || status === 'denied' || status === 'failed' || Boolean(error));
  const statusText = isRecording
    ? 'جاري التسجيل....'
    : mediaBlobUrl
      ? 'تم التسجيل، يمكنك سماعه أو تحميله'
      : micBlocked
        ? 'تعذر الوصول إلى الميكروفون، تأكد من السماح به في المتصفح'
        : 'اضغط الميكروفون لتسجيل الآية';

  const toggle = async () => {
    if (isRecording) {
      stopRecording();
      setIsRecording(false);
      return;
    }
    /* Check the microphone before claiming to record, so a blocked mic shows a
       real message instead of a recording that captures nothing. */
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('no media devices');
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch (err) {
      setMicError(true);
      return;
    }
    setMicError(false);
    startRecording();
    setIsRecording(true);
  };

  return (
    <div className="rec-section" style={{ height: 'auto' }}>
      <div className="record-h1" style={banner}>
        <p>سجل الآية</p>
      </div>
      <div style={{ width: '92%', maxWidth: '560px', margin: 'auto', textAlign: 'center' }}>
        <p style={{ ...ayahText, padding: '8px' }}>{stage.text}</p>
        <div
          className="audio-status"
          style={{
            backgroundColor: '#8A092F',
            fontSize: 'clamp(15px, 4vw, 24px)',
            color: 'white',
            borderRadius: '10px',
            margin: '10px auto',
            width: '90%',
          }}
        >
          <p>{statusText}</p>
        </div>
        <Button
          className="record-button"
          style={{ borderRadius: '100%' }}
          variant={isRecording ? 'danger' : 'primary'}
          onClick={toggle}
        >
          {isRecording ? <FaPause size={'40%'} /> : <FaMicrophone size={'40%'} />}
        </Button>
        {mediaBlobUrl ? (
          <div style={{ margin: '12px auto' }}>
            <Button className="download-record-button" style={{ backgroundColor: '#8A092F', border: '3px solid gold', height: '50px' }}>
              <a
                style={{ textDecoration: 'none', color: 'white', fontSize: '1rem', fontWeight: 'bold' }}
                href={mediaBlobUrl}
                download={`zuwad-${level.id}-${stage.id}.webm`}
              >
                حمل التسجيل <FaDownload />
              </a>
            </Button>
          </div>
        ) : null}
        <Button
          onClick={onComplete}
          style={{
            backgroundColor: '#2e7d32',
            border: '2px solid #fff',
            margin: '10px auto 16px',
            padding: '10px 22px',
            fontSize: '1rem',
            fontWeight: 'bold',
          }}
        >
          أنهيت التسجيل <FaCheck />
        </Button>
      </div>
    </div>
  );
};
