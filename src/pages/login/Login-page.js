/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import './Login-page.css'
import img1 from '../../assets/ZUWAD LOGO-01.png'
import useSound from 'use-sound'
import click_sound from '../../assets/audio/login_sound.mp3'
import { Link } from 'react-router-dom'
import { FaUser, FaLock } from 'react-icons/fa';
import { Button } from 'react-bootstrap'

const LoginPage = () => {
	const [play] = useSound(click_sound);

	const handleLinkClick = () => {
	  play();
	};
  return (
    <div className='login-body'>
        <div className="main">
			<nav className='QattarHeavy' style={{width:'90%',display:'flex',justifyContent:'space-evenly',height:'80px',position:'absolute',margin:'0 0 0 5%',backgroundColor:'#8A092F',borderRadius:'0  0  35px  35px'}}>
			<h2 style={{color:'white',marginTop:'3vh',fontWeight:'bold'}}>
				مع زياد وزينة
			</h2>
			<img src={img1} alt='zuwad'style={{width:'12vw',height:'24vh',minHeight:'150px',minWidth:'180px'}}/>
			<h2 style={{color:'white',marginTop:'3vh',fontWeight:'bold'}}>
				العب وتعلم
			</h2>
			</nav>


			<div className='QattarHeavy' style={{width:'27%',height:'77vh',marginLeft:'60%',marginTop:'20vh',borderRadius:'10px',boxShadow:'0 0 5px black'}}>
			<div style={{height:'50%',width:'100%',backgroundColor:'#8A092F',display:'flex',flexDirection:'column',borderRadius:'10px 10px 0 0'}}>
				<h2 style={{textAlign:'center',color:'white',fontWeight:'bold',marginTop:'5vh'}}>Welcome</h2>
				<img src={img1} alt='zuwad'style={{width:'200px',marginLeft:'23%',marginTop:'-5vh',height:'200px'}}/>
			</div>
			<div style={{height:'50%',width:'100%',backgroundColor:'#FFFFFF',borderRadius:'0  0  10px 10px'}}>
			<div style={{ position: 'relative', width: '100%' }}>
  				  <FaUser style={{ position: 'absolute', left: '23%',zIndex:'1', top: '8vh', transform: 'translateY(-50%)', color: '#8A092F' }} />
  				  <input style={{ width: '60%', marginLeft: '20%', marginTop: '5vh', borderRadius: '20px', marginBottom: 0, border: '2px solid #8A092F', height: '7vh', backgroundColor: 'white', paddingLeft: '40px' }} type='text' placeholder='Username' />
			</div>
			<div style={{ position: 'relative', width: '100%' }}>
  			<FaLock style={{ position: 'absolute', left: '23%',zIndex:'1', top: '4vh', transform: 'translateY(-50%)', color: '#8A092F' }} />
  			<input style={{ width: '60%', marginLeft: '20%', marginTop: '1vh', borderRadius: '20px', border: '2px solid #8A092F', height: '7vh', backgroundColor: 'white', paddingLeft: '40px' }} type='password' placeholder='Password' />
			</div>
			<Link style={{color:'#ffffff',textDecoration:'none'}} to={'/'}><Button  onClick={handleLinkClick} style={{ marginLeft: '20%',marginTop:'3vh', width: '60%', borderRadius: '20px', color: '#FFFFFF', backgroundColor: '#8A092F',outline:'0',border:0,fontWeight:'bold' }}>
  				Login
			</Button></Link> 
			<p style={{color:'#8A092F',textAlign:'center',marginTop:'1vh'}}>forget password ?</p>
			<div style={{display:'flex', marginTop:'-2vh',width:'90%',marginLeft:'5%',justifyContent:'space-between'}}>
				<p style={{color:'#8A092F'}}>Remember</p>
				<p style={{color:'#8A092F'}}>Create Account</p>
			</div>
			</div>
		    </div>
		</div>
    </div>
  );
}

export default LoginPage