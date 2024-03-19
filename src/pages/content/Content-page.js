/* eslint-disable eqeqeq */
import React, { useState } from 'react'
import ContentPage1 from '../contentPages/Content-page1'
import ContentPage2 from '../contentPages/Content-page2'
import ContentPage3 from '../contentPages/Content-page3'
import ContentPage4 from '../contentPages/Content-page4'
import next from '../../assets/photoshop/section1/level_box.png'
import sec_img1 from '../../assets/photoshop/content_page/conent1.png'
import sec_img2 from '../../assets/sea.jpg'
import sec_img3 from '../../assets/space.jpg'
import sec_img4 from '../../assets/sky.jpg'
import sec_img5 from '../../assets/room.jpg'
import sec_img6 from '../../assets/desert.jpg'
import sec_img7 from '../../assets/intertainment.jpg'
import sec_img8 from '../../assets/pyramids.jpeg'
import { Link, useNavigate, useParams } from 'react-router-dom'
import './Content-page.css'
import {  Container, NavDropdown, Navbar } from 'react-bootstrap'
import useSound from 'use-sound'
import click_sound from '../../assets/audio/click_sound.mp3'
import success from '../../assets/audio/login_sound.mp3'
import ProgressBar from '@ramonak/react-progress-bar'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import kid1 from '../../assets/OIP.png'
import star from '../../assets/photoshop/template.png'
import img1 from '../../assets/ZUWAD LOGO-01.png'
import { FaHome } from 'react-icons/fa'
import { RiLogoutBoxLine } from 'react-icons/ri'
import settings from '../../assets/photoshop/content_page/settings_icon.png'
import progressbar from '../../assets/photoshop/content_page/progressbar.png'
import settingsMenu from '../../assets/photoshop/content_page/settings_frame.png';
import soundicon from '../../assets/photoshop/content_page/sound.png'
import muteicon from '../../assets/photoshop/content_page/mute.png'
import returnicon from '../../assets/photoshop/content_page/return.png'
import homeicon from '../../assets/photoshop/content_page/home.png'
import closeicon from '../../assets/photoshop/content_page/close.png'

const ContentPage = ({sound,toggleSound}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [settings_appear, setSettings_appear] = useState('none')
    const [content_appear, setContent_appear] = useState('block')
    const navigate=useNavigate();

    const handleNextPage = () => {
      if(currentPage === 4){
        setCurrentPage(5);
        handleSuccess()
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
        setTimeout(()=>{
          navigate(-1)
        },[2000])
      }else{
        if (isPageCompleted(currentPage)) {
          setCurrentPage((prevPage) => prevPage + 1);
          handleLinkClick()
        } else {
          handleLinkClick()
        }
      }
      
    };
  
    const handlePreviousPage = () => {
      if (currentPage > 1) {
        setCurrentPage((prevPage) => prevPage - 1);
      }
      handleLinkClick()
    };
  
    const isPageCompleted = (page) => {
        return true; 
    };

    const handelSettingsClick=() =>{
      if(settings_appear=='none'){
        setSettings_appear('block')
        setContent_appear('none')
      }else{
        setSettings_appear('none')
        setContent_appear('block')
      }
    }
    const handelSoundClick=()=>{
      toggleSound()
    }
    const {id}=useParams()

    const [play] = useSound(click_sound);
    const [finish] = useSound(success);
    const handleLinkClick = () => {
      play();
    };
    const handleSuccess = () => {
      finish();
    };
    return (
      <div>
        <div className='content-container' style={{backgroundImage:`url(${id==1?sec_img1:id==2?sec_img2:id==3?sec_img3:id==4?sec_img4:id==5?sec_img5:id==6?sec_img6:id==7?sec_img7:id==8?sec_img8:sec_img1})`,overflow:'hidden'}}>
            <nav className='QattarHeavy' style={{width:'90%',zIndex:'3',display:'flex',justifyContent:'space-between',padding:'0  5vw',height:'80px',position:'relative',margin:'0 5% 0 0',backgroundColor:'#8A092F',borderRadius:'0  0  35px  35px'}}>
                <Navbar.Brand >
                  <div className='avatar_container'>
                  <img src={star} alt='star' className='star_image' />
                  <p className='star_image_number' >2</p>
                  </div>
                
                  <img src={kid1} className='avatar_image' alt='pofile' />
                  </Navbar.Brand>
                <NavDropdown className='kid_name_content'  title='محمد طارق' >
                  <NavDropdown.Item style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>الصفحه الشخصيه </Link><FaHome style={{marginTop:'-5px'}}/></NavDropdown.Item>
                  <NavDropdown.Item onClick={handleLinkClick} style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>تسجيل الخروج </Link><RiLogoutBoxLine/></NavDropdown.Item>
                </NavDropdown>
                  <img src={img1} className='logo_avatar' alt='zuwad'/>
                  <img src={progressbar} alt='settings' style={{position:'absolute',left:'70%',top:'-10%',width:'250px'}}/>
                  <img src={settings} alt='settings' onClick={handelSettingsClick} style={{cursor:'pointer',position:'absolute',left:'90%',width:'80px',height:'80px'}}/>
                  <div style={{width:'145px',margin:'auto',backgroundColor:'#AB6102',position:'absolute',left:'71%', top:'40%',zIndex:'7',direction:'rtl'}}>
                    <ProgressBar bgColor='#AB6102' borderRadius='5px 0 0 5px' dir='rtl'  completed={currentPage===1||currentPage===0?3:currentPage===2?25:currentPage===3?50:currentPage===4?75:100} maxCompleted={100} />
                  </div>
            </nav>
            
            <div>
                {currentPage === 1 && <ContentPage1 />}
                {currentPage === 2 && <ContentPage2 />}
                {currentPage === 3 && <ContentPage3 />}
                {(currentPage === 4 || currentPage === 5) && <ContentPage4 />}
                <Container style={{display:"flex",justifyContent:"space-between",position:'absolute', top:'90vh',left:'7.5%'}}>
                    {/* <Button style={{width:"100px",height:"8vh",backgroundColor:"#4b0f16",display:content_appear}} onClick={handleNextPage} >
                        {currentPage === 4 ?'انهاء':'التالي'}
                    </Button> */}
                    <div style={{position:'relative',cursor:'pointer',width:'10%'}} onClick={handleNextPage} disabled={currentPage === 1}>
                      <img src={next} style={{width:'100%',height:'100%',marginTop:'-15%'}} alt='l1'/>
                      <h3 style={{color:currentPage!=1?'white':'wheat',position:'absolute',top:'35%',left:'50%',transform:"translate(-50%,-50%)",fontSize:'100%'}}>{currentPage === 4 ?'انهاء':'التالي'}</h3>
                    </div>
                    
                    {/* <Button style={{width:"100px",height:"8vh",backgroundColor:"#4b0f16",display:content_appear}} onClick={handlePreviousPage} disabled={currentPage === 1}>
                        السابق
                    </Button> */}
                    <div style={{position:'relative',cursor:'pointer',width:'10%'}} onClick={handlePreviousPage} disabled={currentPage === 1}>
                      <img src={next} style={{width:'100%',height:'100%',marginTop:'-15%'}} alt='l1'/>
                      <h3 style={{color:currentPage!=1?'white':'wheat',position:'absolute',top:'35%',left:'50%',transform:"translate(-50%,-50%)",fontSize:'100%'}}>السابق</h3>
                    </div>
                </Container>
            </div>
        </div>
        <div style={{position:'absolute',top:0,left:0,zIndex:'8',width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,.7)',display:settings_appear,overflow:'hidden'}}>
        <div className='settingsmenu'style={{display:settings_appear}}>
              <img src={settingsMenu} style={{width:'80%', height: '100%'}} alt='settings'/>
              <img src={sound==true?soundicon:muteicon} onClick={handelSoundClick} alt='sound' style={{width:'14.8%', position:'absolute', top:'50%', left:'30.2%', transform: 'translate(-50%, -50%)',cursor:'pointer'}}/>
              <img src={closeicon} onClick={handelSettingsClick} alt='sound' style={{width:'15%', position:'absolute', top:'50%', left:'50%', transform: 'translate(-50%, -50%)',cursor:'pointer'}}/>
              <img src={homeicon} onClick={()=>{navigate('/')}} alt='sound' style={{width:'15%', position:'absolute', top:'75%', left:'30%', transform: 'translate(-50%, -50%)',cursor:'pointer'}}/>
              <img src={returnicon} onClick={handelSettingsClick} alt='sound' style={{width:'15%', position:'absolute', top:'75%', left:'50%', transform: 'translate(-50%, -50%)',cursor:'pointer'}}/>
        </div>
        </div>
      </div>
        
  ) 
}

export default ContentPage