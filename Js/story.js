const textFrom = localStorage.getItem('text');
const picture = localStorage.getItem('img');

const darkness = document.getElementById('text');
const darknessButton = document.getElementById('darkness');

const darkbut = document.querySelector('.darkbut');
darkbut.classList.add('svgDark');
darkness.classList.add('toread');


let saber =localStorage.getItem('saber');
console.log(saber);

if( saber === 'false') {
 darkness.classList.remove('toread');
    darkbut.classList.remove('svgDark');
  
    darkness.classList.add('toreadDark');
    darkbut.classList.add('svgDarkAfter');
} else if(saber === 'true') {
  darkness.classList.add('toread');
    darkbut.classList.add('svgDark');
  
    darkness.classList.remove('toreadDark');
    darkbut.classList.remove('svgDarkAfter');
}
darknessButton.addEventListener('click', ()=> {
  if(darkbut.classList.contains('svgDark'))  {
    darkness.classList.remove('toread');
    darkbut.classList.remove('svgDark');
  
    darkness.classList.add('toreadDark');
    darkbut.classList.add('svgDarkAfter');
    saber = false;
    localStorage.setItem('saber', saber);
    console.log(saber);
  } else {
     darkness.classList.add('toread');
    darkbut.classList.add('svgDark');
  
    darkness.classList.remove('toreadDark');
    darkbut.classList.remove('svgDarkAfter');
   saber = true;;
   localStorage.setItem('saber', saber);
   console.log(saber);
  }
});

const pic = document.getElementById('pic');
pic.innerHTML = picture;
pic.classList.add('topPic')

const text = document.getElementById('text');

const texto = textFrom;
const splitText = texto.split(' ')







splitText.forEach(element => {
  const word = document.createElement('span');
  word.innerHTML = `<span style="cursor:pointer">${element} </span>`;


  text.appendChild(word);

  const audio = speechSynthesis;
  word.addEventListener('click', () => {
    const thisword = new SpeechSynthesisUtterance(word.textContent);
    console.log(word.textContent);
    thisword.lang = 'ar-SA'
    audio.speak(thisword);

  })
});

const hour = document.getElementById('hour');
const min = document.getElementById('min');
const sec = document.getElementById('sec');
const cent = document.getElementById('cent');
const mad = document.getElementById('mad');

let hours =Number(localStorage.getItem('hours')) || 0;
let mins = Number(localStorage.getItem('mins') )|| 0;
let secs = Number(localStorage.getItem('secs'))|| 0;
let cents = Number(localStorage.getItem('cents'))|| 0;
let mads = Number(localStorage.getItem('mads'))|| 0;

hour.textContent = String(hours).padStart(2, '0');
min.textContent = String(mins).padStart(2, '0');
sec.textContent = String(secs).padStart(2, '0');
cent.textContent = String(cents).padStart(3, '0').slice(0, 2);
mad.textContent = String(mads).padStart(1, '0');



 
 



let startInterval;

function test() {
  async function getStream() {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });
    return stream;
  }

  let audio = getStream;
  let allPist = [];
  async  function startAuido() {
    let pist = await audio();
    const tracks = pist.getAudioTracks();
    allPist.push(...tracks)

  const audContext = new AudioContext();
  
  const recup = audContext.createMediaStreamSource(pist);
  const analyser = audContext.createAnalyser();
  recup.connect(analyser);
  
  const graphie = new Uint8Array(analyser.fftSize);
  
  let silenceTimer = null;
  let isReading = false;
  startInterval = setInterval(function () {
    let voixDetectee = false;
  analyser.getByteTimeDomainData(graphie);

  graphie.forEach(element => {
    if(Math.abs(element - 128) > 10) {
      console.log('start');
      voixDetectee = true;
    } 
  });

  if(voixDetectee === true) {
    
   
            clearTimeout(silenceTimer);
            silenceTimer = null;
             isReading = true;

      } else if(silenceTimer === null){
        isReading = true;
       silenceTimer = setTimeout(function() {
       console.log('stop');
       isReading = false;
       }, 5000);
    }
     
    if (isReading === true) {
       secs++;

      localStorage.setItem('secs', secs);
      sec.textContent = String(secs).padStart(2, '0');
      

       
      
      
      if (secs > 59) {
        secs = 0;
        sec.textContent = String(secs).padStart(2, '0');
        localStorage.setItem('secs', secs);

        
        mins++;
        min.textContent = String(mins).padStart(2, '0');
        localStorage.setItem('mins', mins);

       
        cents+=34;
      localStorage.setItem('cents', cents);
      cent.textContent = String(cents).padStart(3, '0').slice(0, 2);

      if(cents > 986) {
        cents = 0;
        cent.textContent = String(cents).padStart(3, '0').slice(0, 2);
        mads++;
      localStorage.setItem('mads', mads);
      mad.textContent = String(mads).padStart(1, '0');
      }
        
    
        if (mins > 59) {
          mins = 0;
          localStorage.setItem('mins', mins);
    
          hours++;
          hour.textContent = String(hours).padStart(2, '0'); 
          localStorage.setItem('hours', hours);
    
        }
           }
    }
     
     }, 1000)

}
startAuido()
  

}
test();

document.addEventListener('visibilitychange', () => {
    if(document.hidden) {
        clearInterval(startInterval);
        startInterval = null;
    } else if(startInterval === null)  {
      test();
    }
      });


