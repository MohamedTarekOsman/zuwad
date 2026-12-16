/* eslint-disable */
import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import './Soura-Page.css';
import { FaLock, FaCheckCircle } from 'react-icons/fa';
import sec_img1 from '../../assets/forest.jpeg';
import sec_img2 from '../../assets/sea.jpg';
import sec_img3 from '../../assets/space.jpg';
import sec_img4 from '../../assets/sky.jpg';
import sec_img5 from '../../assets/room.jpg';
import sec_img6 from '../../assets/desert.jpg';
import sec_img7 from '../../assets/intertainment.jpg';
import sec_img8 from '../../assets/pyramids.jpeg';
import useSound from 'use-sound';
import click_sound from '../../assets/audio/click_sound.mp3';
import { Link, useParams } from 'react-router-dom';
import character from '../../assets/zain.png';
import text from '../../assets/text_souar.png';
import leef from '../../assets/leef.png';
import { findLevel, isStageUnlocked, stageDone } from '../../curriculum';
import { levelOneIcons } from '../../leafGroups';

const backgrounds = [sec_img1, sec_img2, sec_img3, sec_img4, sec_img5, sec_img6, sec_img7, sec_img8];

const SouraPage = () => {
  const { id } = useParams();
  const level = findLevel(id);
  const [guide, setGuide] = useState('0');
  const [play] = useSound(click_sound);

  useEffect(() => {
    setGuide('1');
    const timer = setTimeout(() => setGuide('0'), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!level) {
    return (
      <div className="souar-container">
        <p style={{ margin: 'auto', color: '#fff', fontWeight: 'bold' }}>هذا المستوى غير موجود</p>
      </div>
    );
  }

  const background = backgrounds[(level.id - 1) % backgrounds.length];

  return (
    <div className="souar-container" style={{ backgroundImage: `url(${background})` }}>
      <Container className="souar-inner-container">
        <h2
          style={{
            textAlign: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 'clamp(18px, 4.6vw, 34px)',
            margin: '4px 0 10px',
            textShadow: '0 2px 6px rgba(0,0,0,0.45)',
          }}
        >
          {level.name}
        </h2>
        {String(level.id) === '1' ? (
          <Row style={{ display: 'flex', justifyContent: 'center' }}>
            {levelOneIcons().map((icon) => (
              <Col key={icon.id} xs={12} md={6} lg={4} className="mb-4">
                <Link onClick={() => play()} to={`/levels/${level.id}/icon/${icon.id}`} style={{ textDecoration: 'none' }}>
                  <div className="soura-container">
                    <div className="soura-box">
                      <img src={leef} style={{ width: '100%', height: '100%' }} alt="leaf" />
                      <h3 style={{ fontSize: '300%', position: 'absolute' }}>{icon.id}</h3>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        ) : (
        <Row style={{ display: 'flex', justifyContent: 'center' }}>
          {level.stages.map((stage, index) => {
            const unlocked = isStageUnlocked(level.id, stage.id);
            const done = stageDone(level.id, stage.id);
            const tile = (
              <div className="soura-container">
                <div className="soura-box">
                  <img src={leef} style={{ width: '100%', height: '100%' }} alt="leef" />
                  <h3 style={{ fontSize: '300%', position: 'absolute' }}>
                    {!unlocked ? (
                      <FaLock style={{ color: 'black' }} />
                    ) : done ? (
                      <FaCheckCircle style={{ color: '#9df19e' }} />
                    ) : (
                      `${index + 1}`
                    )}
                  </h3>
                </div>
              </div>
            );
            return (
              <Col key={stage.id} xs={12} md={6} lg={4} className="mb-4">
                {unlocked ? (
                  <Link
                    onClick={() => play()}
                    to={`/levels/${level.id}/${stage.id}`}
                    style={{ textDecoration: 'none' }}
                  >
                    {tile}
                  </Link>
                ) : (
                  tile
                )}
              </Col>
            );
          })}
        </Row>
        )}
      </Container>
      <img
        style={{ width: '25%', position: 'absolute', top: '45%', left: '75%', zIndex: guide - 1, transition: '1s', opacity: guide }}
        src={character}
        alt="character"
      />
      <img
        style={{ width: '25%', borderRadius: '30px', position: 'absolute', top: '45%', left: '58%', zIndex: guide - 1, transition: '1s', opacity: guide }}
        src={text}
        alt="character"
      />
    </div>
  );
};

export default SouraPage;
