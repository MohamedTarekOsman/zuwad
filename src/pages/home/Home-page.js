/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import HomeCarousal from '../../components/home-carousal/Home-carousal'
import character from '../../assets/zaina.png'
import text from '../../assets/text_sections.png'

const HomePage = ({sound,toggleSound}) => {
  const [guide,setGuide]=useState('0')
  
  // useEffect(()=>{
  //   setGuide('1')
  //   setTimeout(()=>{
  //     setGuide('0')
  //   },4000)
  // },[])
  useEffect(() => {
    const handleClick = () => {
      setGuide('0');
    };
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);
  useEffect(() => {
    setGuide('1');
  }, []);

  return (
    <>
    <div style={{position:'relative'}}> 
        <HomeCarousal sound={sound} toggleSound={toggleSound}/>
        <img style={{width:'30%',position: 'absolute',top:'35%',left:'70%',zIndex:guide,transition:'1s',opacity:guide}} src={character} alt='character'/>
        <img style={{width:'30%',borderRadius:'30px',position: 'absolute',top:'35%',left:'51%',zIndex:guide,transition:'1s',opacity:guide}} src={text} alt='character'/>
    </div>
        
    </>
  )
}

export default HomePage