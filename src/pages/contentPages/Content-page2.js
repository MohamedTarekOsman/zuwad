/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import {Col, Container, Row } from 'react-bootstrap';
import useSound from 'use-sound'
import click_sound from '../../assets/audio/click_sound.mp3'
import success from '../../assets/audio/login_sound.mp3'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import character1 from '../../assets/zain.png';
import character2 from '../../assets/zaina.png';
import text from '../../assets/text_content2.png';
import { useParams } from 'react-router-dom';

const soura = [
	"قل هو الله أحد",
	"الله الصمد",
	"لم يلد ولم يولد",
	"ولم يكن له كفوا أحد",
];

const Level = ({ levelNumber}) => {
  return (levelNumber);
};
const ContentPage2 = () => {
  const [words,setWords] =useState([
    "قل",
    "هو",
    "الله",
    "أحد",
    "الله",
    "الصمد",
    "لم",
    "يلد",
    "ولم",
    "يولد",
    "ولم",
    "يكن",
    "له",
    "كفوا",
    "أحد",
  ]);
  const { idl } = useParams();
  const [guidec2, setGuidec2] = useState('0');

  useEffect(() => {
    setGuidec2('1');
    setTimeout(() => {
      setGuidec2('0');
    }, 4000);
  }, []);
  const [shuffledWords, setShuffledWords] = useState([]);
  const [selectedWords, setSelectedWords] = useState([]);
  const [selectedWordsshow, setSelectedWordsshow] = useState('');
  const [flag, setFlag] = useState(0);
  useEffect(() => {
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    setShuffledWords(shuffled);
  }, [words])


  const handleSelect = (word) => {
      if(word.target.style.backgroundColor==='orange'){
        word.target.style.backgroundColor='#8A092F';
        setSelectedWords(selectedWords.filter(i => i!==word.target.textContent));
        handleLinkClick()
      }else{
        setSelectedWords([...selectedWords, word.target.textContent]);
        checkMatch([...selectedWords, word.target.textContent]);
        word.target.style.backgroundColor='orange';
        handleLinkClick()
      }
  };

  const checkMatch = async(selected) => {
    const selectedText = selected.join(' ');
    if (soura[flag]===selectedText) {
      const separated=selectedText.split(' ');
      setSelectedWordsshow(selectedWordsshow+selectedText+` (${flag+1}) `)
      const updatedWords = words.filter((word) => {
        if (separated.includes(word)) {
          separated.splice(separated.indexOf(word), 1);
          return false;
        }
        return word;
      });
      setSelectedWords([]);
      setWords(updatedWords);
      handleFinishClick();
      setFlag((prevFlag) => prevFlag + 1);
      setTimeout(()=>{
        document.querySelectorAll('.game-box').forEach((item) => item.style.backgroundColor='#8A092F')
      },1)
    }
  };
  
  useEffect(() => {
    if (flag === soura.length) {
      handleFinishClick()
      const MySwal = withReactContent(Swal)
      MySwal.fire({
        title: "عمل رائع!",
        text: "لقد انهيت مهمتك",
        icon: "success",
        background: '#8A092F',
        color: 'white',
        padding:"3%",
        timer: 4000,
        showConfirmButton: false,
      })
      
      }
  }, [flag]);
  const [play] = useSound(click_sound);
  const [finish] = useSound(success);
  const handleLinkClick = () => {
    play();
  };
  const handleFinishClick = () => {
    finish();
  };
  return (
    <>
    <div className='revice-h1' style={{ margin:'auto',marginTop:"10vh",display:'flex',justifyContent:'center',fontWeight:'bold',backgroundColor:"wheat",border:"2px solid red", borderRadius:"10px"}}>
      <p>
        جزء الحفظ والمراجعة
      </p>
      </div>
    <Container className='game-inner-container'>
      <Row className='row-game-container' >
        {shuffledWords.map((word, index) => (
          <Col  key={index} style={{ display: 'flex',padding:"0",marginBottom:'1vh', justifyContent: "space-between"}} >
            <div className='game-box' onClick={handleSelect} >
              <Level
                levelNumber={word}
                selected={selectedWords}
              />
            </div>
          </Col>
        ))}
      </Row>
    </Container>
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',fontWeight:'bold',minHeight:'10vh',fontSize:'150%',padding:"1%",color:'white',backgroundColor:"rgba(0, 0, 0, 0.8)",width:"70%",margin:'auto',marginBottom:'5vh'}}>
          {selectedWordsshow}
    </div>
    <img style={{ width: '300px', position: 'absolute', top: '35%', left: '75%', zIndex: guidec2 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec2, pointerEvents: guidec2 === '0' ? 'none' : 'auto' }} src={idl % 2 === 0 ? character1 : character2} alt='character' />
      <img style={{ width: '300px', borderRadius: '30px', position: 'absolute', top: '35%', left: '60%', zIndex: guidec2 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec2, pointerEvents: guidec2 === '0' ? 'none' : 'auto' }} src={text} alt='character' />
    
    </>
    )
}

export default ContentPage2

