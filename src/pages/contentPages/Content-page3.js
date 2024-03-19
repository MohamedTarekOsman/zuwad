import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import character1 from '../../assets/zain.png';
import character2 from '../../assets/zaina.png';
import text from '../../assets/text_content3.png';
const ContentPage3 = () => {
  const { idl } = useParams();
  const [guidec3, setGuidec3] = useState('0');

  useEffect(() => {
    setGuidec3('1');
    setTimeout(() => {
      setGuidec3('0');
    }, 4000);
  }, []);
  return (
    <>
    <div className='page3-container' style={{display:'flex',flexDirection:'column',backgroundColor:'rgba(91, 163, 127, 0.8)',width:"90%",minHeight:'75vh',padding:"1%",margin:'auto',marginTop:"5vh",marginBottom:'4vh',justifyContent:'space-between',borderRadius:'10px',fontWeight:'bold'}}>
      <div>
      <h3>فضل سورة الاخلاص</h3>
      <p>أن النبي صلى الله عليه وسلم سمع رجلاً يصلي يدعو يقول: اللهم إني أسالك بأني أشهد أن لا إله إلا أنت الأحد الصمد الَّذِي لم يلد ولم يولد، ولم يكن له كفوًا أحد. قال: والذي نفسي بيده، لقد سأله باسمه الأعظم، الَّذِي إذا سُئل به أعطى، وإذا دُعي به أجاب</p>
      ---------------------------------------------------------------
      </div>
      <div>
      <h3>قصة جميلة. عن فضل سورة الاخلاص</h3>
      <p>أنس قال: “كان رجل من الأنصار يؤمهم في مسجد قباء، وكان كلما أفسح سورة يقرأ بها لهم في الصلاة مما يقرأ به افتتح بـ “قل هو الله أحد” حتى يفرغ منها، ثم يقرأ سورة أخرى معها، وكان يصنع ذلك في كل ركعة”، وذكر الحديث وفيه: “فَقَالَ النبي – صلى الله عليه وسلم -: يا فلان، ما حملك عَلَى لزوم هذه السورة في كل ركعة؛ فَقَالَ: إني أحبها. فَقَالَ: حبك إياها أدخلك الجنة”.</p>
      ---------------------------------------------------------------
      </div>
      <div>
      <h3>نعمل بما نتعلم</h3>
      <p>١--_نكثر من قول لا اله الا الله
        <br />
٢__ نقول بعد التشهد اللهم انى........
سيدنا محمد صلى الله عليه وسلم.سمع رجلا يتشهد ويقول: اللَّهُمَّ إِنِّي أَسْأَلُكَ يَا اَللَّهُ الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ، أَنْ تَغْفِرَ لِي ذُنُوبِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ، فَقَالَ: (قَدْ غُفِرَ لَهُ، قَدْ غُفِرَ لَهُ، قد غفر له)</p>
      </div>
    </div>
    <img style={{ width: '300px', position: 'absolute', top: '35%', left: '75%', zIndex: guidec3 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec3, pointerEvents: guidec3 === '0' ? 'none' : 'auto' }} src={idl % 2 === 0 ? character1 : character2} alt='character' />
      <img style={{ width: '300px', borderRadius: '30px', position: 'absolute', top: '35%', left: '60%', zIndex: guidec3 === '0' ? '-1' : '1', transition: 'opacity 1s', opacity: guidec3, pointerEvents: guidec3 === '0' ? 'none' : 'auto' }} src={text} alt='character' />
    
    </>
    
  )
}

export default ContentPage3