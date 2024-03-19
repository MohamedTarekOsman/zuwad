/* eslint-disable eqeqeq */
import React, { useEffect, useState } from 'react';
import fatiha1 from '../../assets/photoshop/sowar/1/el fatiha1.jpg';
import fatiha2 from '../../assets/photoshop/sowar/1/el fatiha2.jpg';
import ekhlas from '../../assets/photoshop/sowar/1/el ekhlas.PNG';
import falaq1 from '../../assets/photoshop/sowar/1/el falaq1.png';
import falaq2 from '../../assets/photoshop/sowar/1/el falaq2.png';
import audio_soura1 from '../../assets/audio/mohamed-el-barak-112-al-ikhlas-5352-2411.mp3';
import content_bg from '../../assets/photoshop/content_page/soura_frame.png'
import { useParams } from 'react-router-dom';
import character1 from '../../assets/zain.png';
import character2 from '../../assets/zaina.png';
import text from '../../assets/text_content1.png';

const ContentPage1 = () => {
  const { ids } = useParams();
  const { id } = useParams();
  const [guidec1, setGuidec1] = useState('0');
  

  useEffect(() => {
    setGuidec1('1');
    setTimeout(() => {
      setGuidec1('0');
    }, 4000);
  }, []);

  return (
    <div className="page1-container" style={{position: 'relative' }}>
      {/* <div className='listen-h1' style={{ marginTop: "-10vh", marginBottom: "5vh", fontWeight: 'bold', backgroundColor: "wheat", padding: ".5vh 3%", border: "2px solid red", borderRadius: "10px" }}>
        <p>جزء الإستماع</p>
      </div> */}
      <div className="centered-content">
        <img src={content_bg} alt='bg_content' className='content_bg'/>
        <img src={id==1?(ids==1?fatiha1:ids==2?fatiha2:ids==3?ekhlas:ids==4?falaq1:falaq2):""} alt="el ekhlas" className="centered-image" />
        <audio controls className="audio-element">
          <source src={audio_soura1} type="audio/mp3" />
        </audio>
      </div>


      <img style={{ width: '300px', position: 'absolute', top: '35%', left: '75%', zIndex: guidec1 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec1, pointerEvents: guidec1 === '0' ? 'none' : 'auto' }} src={ids % 2 === 0 ? character1 : character2} alt='character' />
      <img style={{ width: '300px', borderRadius: '30px', position: 'absolute', top: '35%', left: '60%', zIndex: guidec1 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec1, pointerEvents: guidec1 === '0' ? 'none' : 'auto' }} src={text} alt='character' />
    </div>
  );
};

export default ContentPage1;
