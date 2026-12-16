/* eslint-disable */
import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Container, NavDropdown, Navbar } from 'react-bootstrap';
import './Content-page.css';
import useSound from 'use-sound';
import click_sound from '../../assets/audio/click_sound.mp3';
import success from '../../assets/audio/login_sound.mp3';
import ProgressBar from '@ramonak/react-progress-bar';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { FaHome } from 'react-icons/fa';
import { RiLogoutBoxLine } from 'react-icons/ri';
import kid1 from '../../assets/OIP.png';
import star from '../../assets/photoshop/template.png';
import img1 from '../../assets/ZUWAD LOGO-01.png';
import settings from '../../assets/photoshop/content_page/settings_icon.png';
import settingsMenu from '../../assets/photoshop/content_page/settings_frame.png';
import soundicon from '../../assets/photoshop/content_page/sound.png';
import muteicon from '../../assets/photoshop/content_page/mute.png';
import returnicon from '../../assets/photoshop/content_page/return.png';
import homeicon from '../../assets/photoshop/content_page/home.png';
import closeicon from '../../assets/photoshop/content_page/close.png';
import next from '../../assets/photoshop/section1/level_box.png';
import sec_img1 from '../../assets/photoshop/content_page/conent1.png';
import sec_img2 from '../../assets/sea.jpg';
import sec_img3 from '../../assets/space.jpg';
import sec_img4 from '../../assets/sky.jpg';
import sec_img5 from '../../assets/room.jpg';
import sec_img6 from '../../assets/desert.jpg';
import sec_img7 from '../../assets/intertainment.jpg';
import sec_img8 from '../../assets/pyramids.jpeg';
import {
  findLevel,
  findStage,
  isStageUnlocked,
  markSectionDone,
  stageSectionsDone,
  SECTION_COUNT,
} from '../../data/curriculum';
import { ListeningSection, ArrangeSection, LessonSection, RecordSection } from '../contentPages/Sections';

const backgrounds = [sec_img1, sec_img2, sec_img3, sec_img4, sec_img5, sec_img6, sec_img7, sec_img8];

const ContentPage = ({ sound, toggleSound }) => {
  const { id, ids } = useParams();
  const level = findLevel(id);
  const stage = findStage(id, ids);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [settingsAppear, setSettingsAppear] = useState('none');
  const [play] = useSound(click_sound);
  const [finish] = useSound(success);

  if (!level || !stage) {
    return (
      <div className="content-container">
        <div style={{ margin: 'auto', textAlign: 'center', color: '#fff', fontWeight: 'bold' }}>
          <p style={{ fontSize: '1.2rem' }}>هذه المرحلة غير موجودة</p>
          <Link to='/' style={{ color: '#ffe082' }}>رجوع إلى المستويات</Link>
        </div>
      </div>
    );
  }

  if (!isStageUnlocked(level.id, stage.id)) {
    return (
      <div className="content-container">
        <div style={{ margin: 'auto', textAlign: 'center', color: '#fff', fontWeight: 'bold' }}>
          <p style={{ fontSize: '1.2rem' }}>هذه المرحلة مقفولة</p>
          <p>أكمل المرحلة السابقة أولاً</p>
          <Link to={`/levels/${level.id}`} style={{ color: '#ffe082' }}>
            رجوع إلى مراحل {level.name}
          </Link>
        </div>
      </div>
    );
  }

  const handleNextPage = () => {
    markSectionDone(level.id, stage.id, currentPage);
    play();
    if (currentPage === SECTION_COUNT) {
      finish();
      const MySwal = withReactContent(Swal);
      MySwal.fire({
        title: 'عمل رائع',
        text: 'لقد انهيت المرحلة بنجاح !',
        icon: 'success',
        background: '#8A092F',
        color: 'white',
        padding: '3%',
        timer: 2000,
        showConfirmButton: false,
      });
      setTimeout(() => navigate(-1), 2000);
    } else {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      play();
    }
  };

  const toggleSettings = () => {
    setSettingsAppear(settingsAppear === 'none' ? 'block' : 'none');
  };

  const done = stageSectionsDone(level.id, stage.id);
  const percent = Math.round((done / SECTION_COUNT) * 100);
  const background = backgrounds[(level.id - 1) % backgrounds.length];

  return (
    <div>
      <div
        className="content-container"
        style={{ backgroundImage: `url(${background})` }}
      >
        <nav
          className="QattarHeavy"
          style={{
            width: '90%',
            zIndex: '3',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 5vw',
            height: '80px',
            position: 'relative',
            margin: '0 5% 0 0',
            backgroundColor: '#8A092F',
            borderRadius: '0 0 35px 35px',
          }}
        >
          <Navbar.Brand>
            <div className="avatar_container">
              <img src={star} alt="star" className="star_image" />
              <p className="star_image_number">{level.id}</p>
            </div>
            <img src={kid1} className="avatar_image" alt="pofile" />
          </Navbar.Brand>
          <NavDropdown className="kid_name_content" title="محمد طارق">
            <NavDropdown.Item style={{ fontFamily: 'sans-serif', fontWeight: 'bold', textAlign: 'center' }}>
              <Link to={'/login'} style={{ textDecoration: 'none' }}>
                الصفحه الشخصيه <FaHome style={{ marginTop: '-5px' }} />
              </Link>
            </NavDropdown.Item>
            <NavDropdown.Item style={{ fontFamily: 'sans-serif', fontWeight: 'bold', textAlign: 'center' }}>
              <Link to={'/login'} style={{ textDecoration: 'none' }}>
                تسجيل الخروج <RiLogoutBoxLine />
              </Link>
            </NavDropdown.Item>
          </NavDropdown>
          <img src={img1} className="logo_avatar" alt="zuwad" />
          <img
            src={settings}
            alt="settings"
            onClick={toggleSettings}
            style={{ cursor: 'pointer', position: 'absolute', left: '90%', width: '80px', height: '80px' }}
          />
          <div
            style={{
              width: '145px',
              margin: 'auto',
              backgroundColor: '#AB6102',
              position: 'absolute',
              left: '71%',
              top: '40%',
              zIndex: '7',
              direction: 'rtl',
            }}
          >
            <ProgressBar bgColor='#AB6102' borderRadius='5px 0 0 5px' dir='rtl' completed={percent} maxCompleted={100} />
          </div>
        </nav>

        <div>
          {currentPage === 1 && <ListeningSection level={level} stage={stage} />}
          {currentPage === 2 && <ArrangeSection level={level} stage={stage} />}
          {currentPage === 3 && <LessonSection level={level} stage={stage} />}
          {currentPage === 4 && <RecordSection level={level} stage={stage} onComplete={handleNextPage} />}
          <Container
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              position: 'absolute',
              top: '90vh',
              left: '7.5%',
            }}
          >
            <div style={{ position: 'relative', cursor: 'pointer', width: '10%' }} onClick={handleNextPage}>
              <img src={next} style={{ width: '100%', height: '100%', marginTop: '-15%' }} alt='l1' />
              <h3
                style={{
                  color: 'white',
                  position: 'absolute',
                  top: '35%',
                  left: '50%',
                  transform: 'translate(-50%,-50%)',
                  fontSize: '100%',
                }}
              >
                {currentPage === SECTION_COUNT ? 'انهاء' : 'التالي'}
              </h3>
            </div>
            <div style={{ position: 'relative', cursor: 'pointer', width: '10%' }} onClick={handlePreviousPage}>
              <img src={next} style={{ width: '100%', height: '100%', marginTop: '-15%' }} alt='l1' />
              <h3
                style={{
                  color: currentPage === 1 ? 'wheat' : 'white',
                  position: 'absolute',
                  top: '35%',
                  left: '50%',
                  transform: 'translate(-50%,-50%)',
                  fontSize: '100%',
                }}
              >
                السابق
              </h3>
            </div>
          </Container>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: '8',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,.7)',
          display: settingsAppear,
          overflow: 'hidden',
        }}
      >
        <div className='settingsmenu' style={{ display: settingsAppear }}>
          <img src={settingsMenu} style={{ width: '80%', height: '100%' }} alt='settings' />
          <img
            src={sound === true ? soundicon : muteicon}
            onClick={toggleSound}
            alt='sound'
            style={{ width: '14.8%', position: 'absolute', top: '50%', left: '30.2%', transform: 'translate(-50%, -50%)', cursor: 'pointer' }}
          />
          <img
            src={closeicon}
            onClick={toggleSettings}
            alt='close'
            style={{ width: '15%', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', cursor: 'pointer' }}
          />
          <img
            src={homeicon}
            onClick={() => navigate('/')}
            alt='home'
            style={{ width: '15%', position: 'absolute', top: '75%', left: '30%', transform: 'translate(-50%, -50%)', cursor: 'pointer' }}
          />
          <img
            src={returnicon}
            onClick={toggleSettings}
            alt='return'
            style={{ width: '15%', position: 'absolute', top: '75%', left: '50%', transform: 'translate(-50%, -50%)', cursor: 'pointer' }}
          />
        </div>
      </div>
    </div>
  );
};

export default ContentPage;
