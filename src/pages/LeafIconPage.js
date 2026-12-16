/* eslint-disable */
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { FaLock, FaCheckCircle } from 'react-icons/fa';
import leef from '../assets/leef.png';
import { findLevel, stageDone } from '../curriculum';
import { levelOneIcons, levelOneLeaves, LEAVES_PER_ICON } from '../leafGroups';

const heading = {
  textAlign: 'center',
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 'clamp(18px, 4.6vw, 34px)',
  margin: '4px 0 10px',
  textShadow: '0 2px 6px rgba(0,0,0,0.45)',
};

const LeafIconPage = () => {
  const { id, iconId } = useParams();
  const level = findLevel(id);
  const icon = levelOneIcons().find((entry) => String(entry.id) === String(iconId));
  const all = levelOneLeaves();

  if (!level || !icon) {
    return (
      <div className="souar-container">
        <p style={{ margin: 'auto', color: '#fff', fontWeight: 'bold' }}>هذه المجموعة غير موجودة</p>
      </div>
    );
  }

  return (
    <div className="souar-container">
      <Container className="souar-inner-container">
        <h2 style={heading}>
          المستوى الأول · الورقة {icon.id}
        </h2>
        <Row style={{ display: 'flex', justifyContent: 'center' }}>
          {icon.leaves.map((leaf, index) => {
            const position = (icon.id - 1) * LEAVES_PER_ICON + index;
            const previous = position > 0 ? all[position - 1] : null;
            const previousDone = previous && !previous.comingNext && previous.levelId
              ? stageDone(previous.levelId, previous.stageId)
              : true;
            const unlocked = !leaf.comingNext && (position === 0 || previousDone);
            const done = !leaf.comingNext && leaf.levelId ? stageDone(leaf.levelId, leaf.stageId) : false;
            const tile = (
              <div className="soura-container">
                <div className="soura-box">
                  <img src={leef} style={{ width: '100%', height: '100%' }} alt="leaf" />
                  <h3 style={{ fontSize: '260%', position: 'absolute' }}>
                    {leaf.comingNext ? (
                      <span style={{ fontSize: '42%', color: '#3b2a1a' }}>قريبًا</span>
                    ) : !unlocked ? (
                      <FaLock style={{ color: 'black' }} />
                    ) : done ? (
                      <FaCheckCircle style={{ color: '#9df19e' }} />
                    ) : (
                      `${position + 1}`
                    )}
                  </h3>
                </div>
              </div>
            );
            return (
              <Col key={position} xs={12} md={6} lg={4} className="mb-4">
                {unlocked ? (
                  <Link to={`/levels/${leaf.levelId}/${leaf.stageId}`} style={{ textDecoration: 'none' }}>
                    {tile}
                  </Link>
                ) : (
                  tile
                )}
              </Col>
            );
          })}
        </Row>
      </Container>
      <Link
        to={`/levels/${level.id}`}
        style={{ position: 'absolute', bottom: '14px', right: '18px', color: '#ffe082', fontWeight: 'bold', textDecoration: 'none' }}
      >
        رجوع إلى الأوراق
      </Link>
    </div>
  );
};

export default LeafIconPage;
