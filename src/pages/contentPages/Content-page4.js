/* eslint-disable array-callback-return */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { useReactMediaRecorder } from 'react-media-recorder-2';
import {FaMicrophone,FaPause,FaDownload } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import character1 from '../../assets/zain.png';
import character2 from '../../assets/zaina.png';
import text from '../../assets/text_content4.png';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import quran from 'quran_sharif'
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';

const ContentPage4 = () => {
  const [isRecording, setIsRecording] = useState(false);
  const { idl } = useParams();
  const [guidec4, setGuidec4] = useState('0');
  const fateha_part1=quran.getAllSurah()[0].ayahs.map((item,index)=>item.text).slice(0, 4)
  const [showing_ayat,setShowing_ayat]=useState('')
  const [flag, setFlag] = useState(0);
  const [transtext, setTransText] = useState('');
  const fatha=["بسم الله الرحمن الرحيم","الحمد لله رب العالمين","الرحمن الرحيم","ما لك يوم الدين"]
  useEffect(() => {
    setGuidec4('1');
    setTimeout(() => {
      setGuidec4('0');
    }, 6000);
  }, []);
  

  const { status, startRecording, stopRecording, mediaBlobUrl } =useReactMediaRecorder({audio:true})
  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();
  useEffect(() => {
      if (fatha[flag] === transcript.replace(/\./g, '')&&flag<fatha.length) {
        setShowing_ayat(showing_ayat + "  " + fateha_part1[flag]);
        setFlag(flag+1)
        resetTranscript()
      }else if(flag === fatha.length){
        const MySwal = withReactContent(Swal)
        MySwal.fire({
          title: "عمل رائع",
          text: "لقد انهيت المرحلة بنجاح !",
          icon: "success",
          background: '#8A092F',
          color: 'white',
          padding:"3%",
          timer: 2000,
          showConfirmButton: false,
        })
        stopRecording();
        SpeechRecognition.stopListening();
        resetTranscript();
        setIsRecording(false);
      }
      else{
        setTransText(transcript)
      }
      setTimeout(() => {
        if(transcript.replace(/[.؟]/g, '')===transtext&&transcript!==''){
          const MySwal = withReactContent(Swal)
          MySwal.fire({
          title: "خطأ",
          text: "حاوي مره اخري",
          icon: "error",
          background: '#8A092F',
          color: 'white',
          padding:"3%",
          timer: 2000,
          showConfirmButton: false,
        })
        handleRecordToggle()
        }
        console.log(transcript.replace(/[.؟]/g, ''))
        console.log(transtext)
      }, 1000);
      
  }, [flag,transcript]);
  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }
  const handleRecordToggle = () => {
    if (isRecording) {
      stopRecording();
      SpeechRecognition.stopListening();
      resetTranscript();
    } else {
      startRecording();
      SpeechRecognition.startListening({continuous:true,language:'ar'});
    }
    setIsRecording(!isRecording);
  };
  
  const downloadLink = mediaBlobUrl ? (
    <Button className='download-record-button' style={{backgroundColor:'#8A092F',border:'3px solid gold',height:'10vh',marginBottom:'5vh'}}>
          <a style={{textDecoration:'none',color:'white',fontSize:'1.5rem',fontWeight:'bold'}} href={mediaBlobUrl} download="التسجيل.mp3">
          حمل التسجيل الآن <FaDownload/>
    </a>
    </Button>
  ) : null;

 
  return (
    <>
    <div className='rec-section' style={{height:'80vh'}}>
    <div className='record-h1' style={{ margin:'auto',display:'flex',justifyContent:'center',fontWeight:'bold',backgroundColor:"wheat",border:"2px solid #8A092F", borderRadius:"10px"}}>
    <p>
    جزء التسجيل
    </p>
    </div>
        <div style={{width:"80%",height:'55vh',margin:'auto',textAlign:'center'}}>
    <div className='audio-status' style={{backgroundColor:'#8A092F',fontSize:'2rem',color:'white',borderRadius:'10px',margin:'auto',marginTop:'2vh'}}>
      <p >{(status==='idle'||status==='stopped')?'متوقف':(status==='acquiring_media'||status==='recording')?'جاري التسجيل....':''}</p>
    </div>
    
    <Button className='record-button' style={{borderRadius:'100%'}} variant={isRecording ? 'danger' : 'primary'} onClick={handleRecordToggle}>
        {isRecording ? <FaPause size={'50%'}/> : <FaMicrophone size={'50%'}/>}
    </Button>
    
    {/* <audio style={{width:'100%'}} src={mediaBlobUrl} controls/> */}
    <p style={{transition:'.5s'}}>{showing_ayat}</p>
    </div>
    {downloadLink}
    </div>

    <img style={{ width: '300px', position: 'absolute', top: '35%', left: '75%', zIndex: guidec4 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec4, pointerEvents: guidec4 === '0' ? 'none' : 'auto' }} src={idl % 2 === 0 ? character1 : character2} alt='character' />
    <img style={{ width: '300px', borderRadius: '30px', position: 'absolute', top: '35%', left: '60%', zIndex: guidec4 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec4, pointerEvents: guidec4 === '0' ? 'none' : 'auto' }} src={text} alt='character' />
    
    </>
  )
}

export default ContentPage4