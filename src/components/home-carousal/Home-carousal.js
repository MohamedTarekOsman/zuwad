/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from 'react'
import sec_img1 from '../../assets/photoshop/section1/leve1_background.png'
import sec1_levelbox from '../../assets/photoshop/section1/level_box.png'
import sec_img2 from '../../assets/photoshop/section2/3.png'
import sec2_levelbox from '../../assets/photoshop/section2/template (2).png'
import sec_img3 from '../../assets/photoshop/section3/4.png'
import sec3_levelbox from '../../assets/photoshop/section3/template.png'
import sec_img4 from '../../assets/photoshop/section4/5.png'
import sec4_levelbox from '../../assets/photoshop/section4/template.png'
import sec4_lockbox from '../../assets/photoshop/section4/template (2).png'
import sec_img5 from '../../assets/photoshop/secton5/6.png'
import sec5_levelbox from '../../assets/photoshop/secton5/template.png'
import sec_img6 from '../../assets/photoshop/secton6/7.png'
import sec6_levelbox from '../../assets/photoshop/secton6/template (1).png'
import sec_img7 from '../../assets/photoshop/section7/8.png'
import sec7_levelbox from '../../assets/photoshop/section7/template.png'
import sec_img8 from '../../assets/photoshop/section8/9.png'
import sec8_levelbox from '../../assets/photoshop/section8/template (1).png'
import kid1 from '../../assets/OIP.png'
import useSound from 'use-sound'
import click_sound from '../../assets/audio/click_sound.mp3'
import forest_sound from '../../assets/audio/المستوى الاول الحديقة .mp3'
import second_sound from '../../assets/audio/صوت اعماق البحار المستوى الثاني .mp3'
import third_sound from '../../assets/audio/صوت صحراء المستوى الثالث.mp3'
import fourth_sound from '../../assets/audio/المستوى الرابع الفضاء.mp3'
import fifth_sound from '../../assets/audio/مركب صوت بحر المستوى الخامس.mp3'
import sixth_sound from '../../assets/audio/صوت الجليد المستوى السادس.mp3'
import seventh_sound from '../../assets/audio/صوت طائرات المستوى السابع.mp3'
import last_sound from '../../assets/audio/المستوى الاخير الدينصورات.mp3'
import './Home-carousal.css'
import { Link } from 'react-router-dom';
import img1 from '../../assets/ZUWAD LOGO-01.png'
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Navigation} from 'swiper/modules'
import { NavDropdown, Navbar } from 'react-bootstrap'
import { RiLogoutBoxLine } from 'react-icons/ri';
import { FaHome } from 'react-icons/fa';
import star from '../../assets/photoshop/template.png'
import lock from '../../assets/photoshop/lock.png'
const HomeCarousal = ({sound,toggleSound}) => {
  const [play] = useSound(click_sound);
  const [forest, { stop }] = useSound(forest_sound,{loop:true});
  const [second, { stop:stop2 }] = useSound(second_sound,{loop:true});
  const [third, { stop:stop3 }] = useSound(third_sound,{loop:true});
  const [fourth, { stop:stop4 }] = useSound(fourth_sound,{loop:true});
  const [fifth, { stop:stop5 }] = useSound(fifth_sound,{loop:true});
  const [sixth, { stop:stop6 }] = useSound(sixth_sound,{loop:true});
  const [seventh, { stop:stop7 }] = useSound(seventh_sound,{loop:true});
  const [last, { stop:stop8 }] = useSound(last_sound,{loop:true});
  const handleLinkClick = () => {
    play();
  };
  const [currentSlide, setCurrentSlide] = useState(0);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);
  const handleSlideChange = (swiper) => {
    setCurrentSlide(swiper.realIndex);
  };
  useEffect(() => {
    if (sound && currentSlide === 0 ) {
      forest();
      stop2();
      stop3();
      stop4();
      stop5();
      stop6();
      stop7();
      stop8();
    } else if(sound &&currentSlide === 1) {
      second();
      stop();
      stop3();
      stop4();
      stop5();
      stop6();
      stop7();
      stop8();
    }
    else if(sound &&currentSlide === 2) {
      third();
      stop();
      stop2();
      stop4();
      stop5();
      stop6();
      stop7();
      stop8();
    }
    else if(sound &&currentSlide === 3) {
      fourth();
      stop();
      stop3();
      stop2();
      stop5();
      stop6();
      stop7();
      stop8();
    }
    else if(sound &&currentSlide === 4) {
      fifth();
      stop();
      stop3();
      stop4();
      stop2();
      stop6();
      stop7();
      stop8();
    }
    else if(sound &&currentSlide === 5) {
      sixth();
      stop();
      stop3();
      stop4();
      stop5();
      stop2();
      stop7();
      stop8();
    }
    else if(sound &&currentSlide === 6) {
      seventh();
      stop();
      stop3();
      stop4();
      stop5();
      stop6();
      stop2();
      stop8();
    }
    else if(sound &&currentSlide === 7) {
      last();
      stop();
      stop3();
      stop4();
      stop5();
      stop6();
      stop7();
      stop2();
    }
    return ()=>{
      stop();
      stop2();
      stop3();
      stop4();
      stop5();
      stop6();
      stop7();
      stop8();
    }
    
  }, [currentSlide, forest, stop]);

  return (
    <div className="center-container">
      <nav className='QattarHeavy' style={{width:'90%',zIndex:'3',display:'flex',justifyContent:'space-between',padding:'0  5vw',height:'80px',position:'absolute',margin:'0 0 0 5%',backgroundColor:'#8A092F',borderRadius:'0  0  35px  35px'}}>
      <Navbar.Brand >
        <div className='avatar_container'>
        <img src={star} alt='star' className='star_image' />
        <p className='star_image_number' >2</p>
        </div>
       
        <img src={kid1} className='avatar_image' alt='pofile' />
        </Navbar.Brand>
      <NavDropdown className='kid_name'  title='محمد طارق' >
        <NavDropdown.Item style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>الصفحه الشخصيه </Link><FaHome style={{marginTop:'-5px'}}/></NavDropdown.Item>
        <NavDropdown.Item onClick={handleLinkClick} style={{fontFamily:'sans-serif',fontWeight:'bold',textAlign:'center'}}><Link to={'/login'} style={{textDecoration:'none'}}>تسجيل الخروج </Link><RiLogoutBoxLine/></NavDropdown.Item>
      </NavDropdown>
			  <img src={img1} className='logo_avatar' alt='zuwad'/>
        <h5 className='level_selection' style={{}}>
         حدد المستوى
        </h5>
			</nav>
    <div className="rotate-hint" aria-hidden="false">
      <div className="rotate-icon">&#128241;</div>
      <p>اقلب الشاشة</p>
    </div>
    <Swiper
    modules={[Navigation]}
    navigation={{
      prevEl: prevButtonRef.current,
      nextEl: nextButtonRef.current,
    }}
    onSlideChange={handleSlideChange}
    className="general_swipe"
    pagination={{ clickable: true }}
    slidesPerView={1}
  >
    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img1})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img1} alt="Slide 1" />
      <div className="overlay">
        <div className='section_row section_row_1'>
          <Link to={'/levels/1/1'}>
            <div className='section_level_container' onClick={handleLinkClick}>
                <img src={sec1_levelbox} className='section_level_image' alt='l1'/>
                <h3 className='section_level_number'>1</h3>
            </div>
          </Link>
          <Link to={'/levels/1/2'}>
          <div className='section_level_container' onClick={handleLinkClick}>
                <img src={sec1_levelbox} className='section_level_image' alt='l1'/>
                <h3 className='section_level_number'>2</h3>
            </div>
          </Link>
          <Link to={'/levels/1/3'}>
          <div className='section_level_container' onClick={handleLinkClick}>
                <img src={sec1_levelbox} className='section_level_image' alt='l1'/>
                <h3 className='section_level_number'>3</h3>
            </div>
          </Link>
        </div>
        <div className='section_row section_row_2'>
            <Link to={''}>
            <div className='section_level_container'onClick={handleLinkClick}>
              <img src={sec1_levelbox} className='section_level_image' alt='l1'/>
              {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'3vh',left:'0'}}>4</h3> */}
              <img src={lock} className='section_level_lock' alt='lock'/>
            </div>
            </Link>
            <Link to={''}>
            <div className='section_level_container'onClick={handleLinkClick}>
              <img src={sec1_levelbox} className='section_level_image' alt='l1'/>
              {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'3vh',left:'0'}}>4</h3> */}
              <img src={lock} className='section_level_lock' alt='lock'/>
            </div>
            </Link>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img2})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img2} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay" style={{marginTop:'-7vh',width:'45vw',marginLeft:'-5vw'}}>
        <div className='seceton2_row ' style={{marginTop:'-10px'}}>
          <Link  to={'/levels/2/1'} onClick={handleLinkClick}>
            <div className='section_level2_container ' >
                <img src={sec2_levelbox}  className='section_level2_image' alt='l1'/>
                <h3 className='section_level2_number'>1</h3>
              </div>
          </Link>
          <Link  to={'/levels/2'} onClick={handleLinkClick}>
            <div className='section_level2_container ' >
                <img src={sec2_levelbox}  className='section_level2_image' alt='l1'/>
                <h3 className='section_level2_number'>2</h3>
              </div>
          </Link>
          <Link  to={'/levels/3'} onClick={handleLinkClick}>
            <div className='section_level2_container' >
                <img src={sec2_levelbox}  className='section_level2_image' alt='l1'/>
                <h3 className='section_level2_number'>3</h3>
              </div>
          </Link>
          <Link  to={'/levels/4'} onClick={handleLinkClick}>
            <div className='section_level2_container' >
                <img src={sec2_levelbox}  className='section_level2_image' alt='l1'/>
                <h3 className='section_level2_number' >4</h3>
              </div>
          </Link>
        </div>
        <div className='seceton2_row' style={{marginTop:'-20px'}}>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level2_container'>
                <img src={sec2_levelbox} className='section_level2_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level2_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level2_container'>
                <img src={sec2_levelbox} className='section_level2_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level2_lock' alt='lock'/>
              </div>
            </Link>
            <Link to={''} onClick={handleLinkClick}>
            <div className='section_level2_container'>
                <img src={sec2_levelbox} className='section_level2_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level2_lock' alt='lock'/>
              </div>
            </Link>
            <Link to={''} onClick={handleLinkClick}>
            <div className='section_level2_container'>
                <img src={sec2_levelbox} className='section_level2_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level2_lock' alt='lock'/>
              </div>
            </Link>
        </div>
        
      </div>
    </SwiperSlide>
    
    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img3})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img3} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay3">
      <div className='seceton3_row' >
          <Link to={'/levels/3/1'} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                <h3 className='section_level3_number'>1</h3>
              </div>
          </Link>
          <Link to={'/levels/2'} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                <h3 className='section_level3_number'>2</h3>
              </div>
          </Link>
          <Link to={'/levels/3'} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                <h3 className='section_level3_number'>3</h3>
              </div>
          </Link>
          <Link to={'/levels/4'} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                <h3 className='section_level3_number' >4</h3>
              </div>
          </Link>
        </div>
        <div className='seceton3_row' >
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
        </div>
        <div className='seceton3_row'>
        <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level3_container'>
                <img src={sec3_levelbox} className='section_level3_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level3_lock' alt='lock'/>
              </div>
          </Link>
            
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img4})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img4} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className='overlay4_container'>
      <div className="overlay4">
        <div className='seceton4_row'>
          <Link to={'/levels/4/1'}>
            <div className='section_level4_container1'>
                <img src={sec4_levelbox} style={{width:'100%',height:'100%'}} alt='l1'/>
                <h3 className='section_level4_number'>1</h3>
            </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container2'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container3'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container4'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container5'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container6'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container7'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container8'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container9'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level4_container10'>
                <img src={sec4_lockbox} style={{width:'100%'}} alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'white',top:'4vh',left:'6.5vh'}}>1</h3> */}
              </div>
          </Link>
        </div>
      </div>
      </div>
      
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img5})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img5} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay"style={{top:'35vh',left:'20vw'}}>
      <div className='seceton5_row'>
          <Link to={'/levels/5/1'} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox} className='section_level5_image' alt='l1'/>
                <h3 className='section_level5_number'>1</h3>
              </div>
          </Link>
          <Link to={'/levels/5/2'} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox} className='section_level5_image' alt='l1'/>
                <h3 className='section_level5_number'>2</h3>
              </div>
          </Link>
          <Link to={'/levels/5/3'} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox} className='section_level5_image' alt='l1'/>
                <h3 className='section_level5_number'>3</h3>
              </div>
          </Link>
          <Link to={'/levels/5/4'} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox} className='section_level5_image' alt='l1'/>
                <h3 className='section_level5_number'>4</h3>
              </div>
          </Link>
          <Link to={'/levels/5/5'} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox} className='section_level5_image' alt='l1'/>
                <h3 className='section_level5_number'>5</h3>
              </div>
          </Link>
      </div>
        <div className='seceton5_row' style={{marginTop:'20px'}}>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox}  className='section_level5_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock}  className='section_level5_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox}  className='section_level5_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock}  className='section_level5_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox}  className='section_level5_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock}  className='section_level5_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox}  className='section_level5_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock}  className='section_level5_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level5_container'>
                <img src={sec5_levelbox}  className='section_level5_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock}  className='section_level5_lock' alt='lock'/>
              </div>
          </Link>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img6})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img6} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay"style={{top:'35vh',left:'30vw'}}>
        <div className='seceton6_row' style={{display:'flex',justifyContent:'space-between'}}>
          <Link to={'/levels/6/1'} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                <h3 className='section_level6_number'>1</h3>
              </div>
          </Link>
          <Link to={'/levels/6/2'} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                <h3 className='section_level6_number'>2</h3>
              </div>
          </Link>
          <Link to={'/levels/6/3'} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                <h3 className='section_level6_number'>3</h3>
              </div>
          </Link>
          <Link to={'/levels/6/4'} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                <h3 className='section_level6_number'>4</h3>
              </div>
          </Link>
        </div>
        <div className='seceton6_row' style={{display:'flex',marginTop:'20px',justifyContent:'space-between'}}>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
        </div>
        <div className='seceton6_row' style={{display:'flex',marginTop:'20px',justifyContent:'space-evenly'}}>
        <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
            <div className='section_level6_container'>
                <img src={sec6_levelbox} className='section_level6_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level6_lock' alt='lock'/>
              </div>
          </Link>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img7})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img7} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay"style={{top:'35vh',left:'40vw',marginTop:'5vh'}}>
        <div className='seceton7_row' style={{display:'flex',justifyContent:'space-between'}}>
        <Link to={'/levels/7/1'} onClick={handleLinkClick}>
            <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                <h3 className='section_level7_number'>1</h3>
              </div>
          </Link>
          <Link to={'/levels/7/2'} onClick={handleLinkClick}>
            <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                <h3 className='section_level7_number'>2</h3>
              </div>
          </Link>
          <Link to={'/levels/7/3'} onClick={handleLinkClick}>
            <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                <h3 className='section_level7_number'>3</h3>
              </div>
          </Link>
          <Link to={'/levels/7/4'} onClick={handleLinkClick}>
            <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                <h3 className='section_level7_number'>4</h3>
              </div>
          </Link>
        </div>
        <div className='seceton7_row' style={{display:'flex',justifyContent:'space-between'}}>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
        </div>
        <div style={{display:'flex',width:"120%",justifyContent:'space-evenly'}}>
        <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level7_container'>
                <img src={sec7_levelbox} className='section_level7_image'alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level7_lock' alt='lock'/>
              </div>
          </Link>
        </div>
      </div>
    </SwiperSlide>

    <SwiperSlide style={{ position: 'relative'}}>
      <div className="sw-backdrop" style={{ backgroundImage: `url(${sec_img8})` }} aria-hidden="true" />
      <img className='sw-img-sections' src={sec_img8} alt="Slide 1" style={{width: "100%", height: '100vh' }} />
      <div className="overlay"style={{top:'45vh',left:'0', width: '80vw'}}>
        <div className='seceton8_row1' style={{display:'flex',justifyContent:'space-between'}}>
          <Link to={'/levels/8/1'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>1</h3>
              </div>
          </Link>
          <Link to={'/levels/8/2'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>2</h3>
              </div>
          </Link>
          <Link to={'/levels/8/3'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>3</h3>
              </div>
          </Link>
          <Link to={'/levels/8/4'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>4</h3>
              </div>
          </Link>
          <Link to={'/levels/8/5'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>5</h3>
              </div>
          </Link>
          <Link to={'/levels/8/6'} onClick={handleLinkClick}>
            <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                <h3 className='section_level8_number'>6</h3>
              </div>
          </Link>
        </div>
        <div className='seceton8_row2' style={{display:'flex',justifyContent:'center'}}>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level8_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level8_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level8_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level8_lock' alt='lock'/>
              </div>
          </Link>
          <Link to={''} onClick={handleLinkClick}>
          <div className='section_level8_container'>
                <img src={sec8_levelbox} className='section_level8_image' alt='l1'/>
                {/* <h3 style={{fontSize:'300%',position:'absolute',color:'black',top:'3vh',left:'0'}}>1</h3> */}
                <img src={lock} className='section_level8_lock' alt='lock'/>
              </div>
          </Link>
        </div>
      </div>
    </SwiperSlide>
        <div ref={prevButtonRef} onClick={handleLinkClick} className="custom-navigation-button prev" >
          <div style={{position:'absolute',top:'9%',left:'9%',width:'85%',height:'83%',backgroundColor:'white',opacity:'.4',borderRadius:'50%', display: currentSlide === 0 ? 'block' : 'none'}}>
          </div>
        </div>
        <div ref={nextButtonRef} onClick={handleLinkClick} className="custom-navigation-button next" >
        <div style={{position:'absolute',top:'9%',left:'9%',width:'85%',height:'83%',backgroundColor:'white',opacity:'.4',borderRadius:'50%', display: currentSlide === 7 ? 'block' : 'none'}}>
          </div>
        </div>
    </Swiper>
    </div>
  )
}


export default HomeCarousal