/* eslint-disable eqeqeq */
import React, { useEffect, useState } from 'react';
import {Col, Container, Row } from 'react-bootstrap';
import './Soura-Page.css'
import { FaLock } from 'react-icons/fa';
import { FaCheckCircle } from 'react-icons/fa';
//import { FaArrowLeft } from 'react-icons/fa';
import sec_img1 from '../../assets/forest.jpeg'
import sec_img2 from '../../assets/sea.jpg'
import sec_img3 from '../../assets/space.jpg'
import sec_img4 from '../../assets/sky.jpg'
import sec_img5 from '../../assets/room.jpg'
import sec_img6 from '../../assets/desert.jpg'
import sec_img7 from '../../assets/intertainment.jpg'
import sec_img8 from '../../assets/pyramids.jpeg'
import useSound from 'use-sound'
import click_sound from '../../assets/audio/click_sound.mp3'
import { Link, useParams } from 'react-router-dom';
import character from '../../assets/zain.png'
import text from '../../assets/text_souar.png'
import leef from '../../assets/leef.png'
const Soura = ({ soura,souraNumber }) => {
  return (
    <div className="soura-container">
        <div className="soura-box">
          <img src={leef} style={{width:'100%',height:'100%'}} alt='leef'/>
            <h3 style={{fontSize:'300%',position:'absolute'}}>{souraNumber>3?<FaLock style={{color:"black"}}/>:souraNumber<3?<FaCheckCircle style={{color:"#9df19e"}}/>:soura}</h3>
        </div>
    </div>
  );
};
const souar=[
    'الفاتحه',
    'الإخلاص',
    'الفلق',
    'الناس',
    'الكافرون',
    'النصر',
    'المسد',
]
const SouraPage = () => {
  const [guidel,setGuidel]=useState('0')
  useEffect(()=>{
    setGuidel('1')
    setTimeout(()=>{
      setGuidel('0')
    },4000)
  },[])
  const totalLevels = 7;
    const {id}=useParams()
    const [play] = useSound(click_sound);

    const handleLinkClick = () => {
      play();
    };
  return (
    <div className='souar-container' style={{backgroundImage:`url(${id==1?sec_img1:id==2?sec_img2:id==3?sec_img3:id==4?sec_img4:id==5?sec_img5:id==6?sec_img6:id==7?sec_img7:id==8?sec_img8:sec_img1})`}}>
      
    <Container className='souar-inner-container'>
      <Row style={{display:'flex',justifyContent:'center'}}>
        {[...Array(totalLevels)].map((level , index) => (
            <Col key={index} xs={12} md={6} lg={4} className="mb-4">
              <Link onClick={handleLinkClick} to={index<3?`./${index+1}`:''} style={{textDecoration:"none"}}>
                <Soura soura={souar[index]} souraNumber={index+1} />
              </Link>
            </Col>
        ))}
      </Row>
    </Container>
    <img style={{width:'25%',position: 'absolute',top:'45%',left:'75%',zIndex:guidel-1,transition:'1s',opacity:guidel}} src={character} alt='character'/>
    <img style={{width:'25%',borderRadius:'30px',position: 'absolute',top:'45%',left:'58%',zIndex:guidel-1,transition:'1s',opacity:guidel}} src={text} alt='character'/>
    </div>
  );
};

export default SouraPage;