const readerImg = document.getElementById('readerImg');

readerImg.innerHTML = `${localStorage.getItem('mamaImg')} <span class="logo-text">${localStorage.getItem('mamaName')}</span>`;
console.log(localStorage.getItem('mamaName'));



const textFrom = localStorage.getItem('text');
const picture = localStorage.getItem('img');
//image en haut header


/*
const darkness = document.getElementById('text');
const darknessButton = document.getElementById('darkness');

const darkbut = document.querySelector('.darkbut');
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
//darkness
*/





const text = document.getElementById('text');

const texto = textFrom;
let splitText = texto.split(' ')


const hour = document.getElementById('hour');
const min = document.getElementById('min');
const sec = document.getElementById('sec');
const cent = document.getElementById('cent');
const mad = document.getElementById('mad');

let hoursLoaye = Number(localStorage.getItem('hoursLoaye')) || 0;
let minsLoaye = Number(localStorage.getItem('minsLoaye')) || 0;
let secsLoaye = Number(localStorage.getItem('secsLoaye')) || 0;
let centsLoaye = Number(localStorage.getItem('centsLoaye')) || 0;
let madsLoaye = Number(localStorage.getItem('madsLoaye')) || 0;

let hoursChada = Number(localStorage.getItem('hoursChada')) || 0;
let minsChada = Number(localStorage.getItem('minsChada')) || 0;
let secsChada = Number(localStorage.getItem('secsChada')) || 0;
let centsChada = Number(localStorage.getItem('centsChada')) || 0;
let madsChada = Number(localStorage.getItem('madsChada')) || 0;

let hoursMama = Number(localStorage.getItem('hoursMama')) || 0;
let minsMama = Number(localStorage.getItem('minsMama')) || 0;
let secsMama = Number(localStorage.getItem('secsMama')) || 0;
let centsMama = Number(localStorage.getItem('centsMama')) || 0;
let madsMama = Number(localStorage.getItem('madsMama')) || 0;







if (readerImg.innerHTML === `<img style="height: 2rem; border-radius: 50%; margin-right: 0.5rem;" src="img/loaye.jpeg"> <span class="logo-text">الْأُسْتَاذَ لُؤَاي</span>`) {
  
  const speech = new SpeechRecognition();
  speech.lang =  'fr-FR'
   speech.start();
  let resultArray = [];

  speech.addEventListener('result', (event) => {
  let reslts = event.results[event.results.length - 1].isFinal;
  if(reslts === true) {
  let rslt = event.results[0][0].transcript
  resultArray.push(...rslt.split(' '));
  }
  });

  speech.onend = () => {
    speech.start();
  }
  
  

  console.log('satrt');
  hour.textContent = String(hoursLoaye).padStart(2, '0');
  min.textContent = String(minsLoaye).padStart(2, '0');
  sec.textContent = String(secsLoaye).padStart(2, '0');
  cent.textContent = String(centsLoaye).padStart(3, '0').slice(0, 2);
  mad.textContent = String(madsLoaye).padStart(1, '0');


  splitText.forEach(element => {
    const word = document.createElement('span');
    word.innerHTML = `<span style="cursor:pointer">${element} </span>`;

    

    text.appendChild(word);

    const audio = speechSynthesis;
    word.addEventListener('click', () => {
      const thisword = new SpeechSynthesisUtterance(word.textContent);
      console.log(word.textContent);
      thisword.lang = 'fr-FR'
      audio.speak(thisword);

    })
  });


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
    async function startAuido() {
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
          if (Math.abs(element - 128) > 10) {
            console.log('start');
            voixDetectee = true;
          }
        });
        
        console.log(resultArray[resultArray.length-1]);
       const continu = splitText.some(element => {
          return element ===  resultArray[resultArray.length-1];
       });
    
        if(continu) {
          console.log('oh yeah');
        }
        
        if (voixDetectee === true && continu) {
          
          clearTimeout(silenceTimer);
          silenceTimer = null;
          isReading = true;
          
        } else if (silenceTimer === null) {
          isReading = true;
          silenceTimer = setTimeout(function () {
            console.log('stop');
            isReading = false;
          }, 5000);
        }
        
        if (isReading === true) {
          secsLoaye++;

          localStorage.setItem('secsLoaye', secsLoaye);
          sec.textContent = String(secsLoaye).padStart(2, '0');





          if (secsLoaye > 59) {
            secsLoaye = 0;
            sec.textContent = String(secsLoaye).padStart(2, '0');
            localStorage.setItem('secsLoaye', secsLoaye);


            minsLoaye++;
            localStorage.setItem('minsLoaye', minsLoaye);


            centsLoaye += 17;
            localStorage.setItem('centsLoaye', centsLoaye);
            cent.textContent = String(centsLoaye).padStart(3, '0').slice(0, 2);

            if (centsLoaye > 986) {
              centsLoaye = 0;
              cent.textContent = String(centsLoaye).padStart(3, '0').slice(0, 2);
              madsLoaye++;
              localStorage.setItem('madsLoaye', madsLoaye);
              mad.textContent = String(madsLoaye).padStart(1, '0');
            }


            if (minsLoaye > 59) {
              minsLoaye = 0;
              localStorage.setItem('minsLoaye', minsLoaye);
            min.textContent = String(minsLoaye).padStart(2, '0');

              hoursLoaye++;
              hour.textContent = String(hoursLoaye).padStart(2, '0');
              localStorage.setItem('hoursLoaye', hoursLoaye);

            }
          }
        }

      }, 1000)

    }
    startAuido()


  }
  test();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(startInterval);
      startInterval = null;
    } else if (startInterval === null) {
      test();
    }
  });







} else if (readerImg.innerHTML === `<img style="height: 2rem; border-radius: 50%; margin-right: 0.5rem;" src="img/chada.jpeg"> <span class="logo-text">الْأُسْتَاذَةُ شَدَى</span>`) {

const speech = new SpeechRecognition();
speech.lang = 'ar-SA';
speech.start();

 let rsltsArray = [];
speech.addEventListener('result', (event) => {
 let reslts= event.results[event.results.length - 1].isFinal;
 if(reslts === true) {
 let rslt = event.results[0][0].transcript;
  rsltsArray.push(...rslt.split(' '));
 }
});

 speech.onend = () => {
  speech.start();
 }

  hour.textContent = String(hoursChada).padStart(2, '0');
  min.textContent = String(minsChada).padStart(2, '0');
  sec.textContent = String(secsChada).padStart(2, '0');
  cent.textContent = String(centsChada).padStart(3, '0').slice(0, 2);
  mad.textContent = String(madsChada).padStart(1, '0');

  splitText.forEach(element => {
    const word = document.createElement('span');
    word.innerHTML = `<span style="cursor:pointer">${element} </span>`;


    text.appendChild(word);

    const audio = speechSynthesis;
    word.addEventListener('click', () => {
      const thisword = new SpeechSynthesisUtterance(word.textContent);
      console.log(word.textContent);
      thisword.lang = 'ar-SA';
      audio.speak(thisword);

    })
  });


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
    async function startAuido() {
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
          if (Math.abs(element - 128) > 10) {
            console.log('start');
            voixDetectee = true;
          }
        });

        splitText = splitText.map(word => word.replace(/[\u064B-\u065F\u0670]/g, ''));


        console.log(rsltsArray[rsltsArray.length -1]);
        const continu = splitText.some(element => {
          return element === rsltsArray[rsltsArray.length -1]
        })
        if(continu) {
          console.log('go');
        }

        if (voixDetectee === true && continu) {


          clearTimeout(silenceTimer);
          silenceTimer = null;
          isReading = true;

        } else if (silenceTimer === null) {
          isReading = true;
          silenceTimer = setTimeout(function () {
            console.log('stop');
            isReading = false;
          }, 3000);
        }

        if (isReading === true) {
          secsChada++;

          localStorage.setItem('secsChada', secsChada);
          sec.textContent = String(secsChada).padStart(2, '0');





          if (secsChada > 59) {
            secsChada = 0;
            sec.textContent = String(secsChada).padStart(2, '0');
            localStorage.setItem('secsChada', secsChada);


            minsChada++;
            localStorage.setItem('minsChada', minsChada);


            centsChada += 17;
            localStorage.setItem('centsChada', centsChada);
            cent.textContent = String(centsChada).padStart(3, '0').slice(0, 2);

            if (centsChada > 986) {
              centsChada = 0;
              cent.textContent = String(centsChada).padStart(3, '0').slice(0, 2);
              madsChada++;
              localStorage.setItem('madsChada', madsChada);
              mad.textContent = String(madsChada).padStart(1, '0');
            }


            if (minsChada > 59) {
              minsChada = 0;
             min.textContent = String(minsChada).padStart(2, '0');
              localStorage.setItem('minsChada', minsChada);

              hoursChada++;
              hour.textContent = String(hoursChada).padStart(2, '0');
              localStorage.setItem('hoursChada', hoursChada);

            }
          }
        }

      }, 1000)

    }
    startAuido()


  }
  test();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(startInterval);
      startInterval = null;
    } else if (startInterval === null) {
      test();
    }
  });






} else if (readerImg.innerHTML === `<img style="height: 2rem; border-radius: 50%; margin-right: 0.5rem;" src="img/mama.jpeg"> <span class="logo-text">الْأُسْتَاذَةُ خَدِيجَةُ</span>`) {

  const speech = new SpeechRecognition();
speech.lang = 'ar-SA';
speech.start();

 let rsltsArray = [];
speech.addEventListener('result', (event) => {
 let reslts= event.results[event.results.length - 1].isFinal;
 if(reslts === true) {
 let rslt = event.results[0][0].transcript;
  rsltsArray.push(...rslt.split(' '));
 }
});

 speech.onend = () => {
  speech.start();
 }


  hour.textContent = String(hoursMama).padStart(2, '0');
  min.textContent = String(minsMama).padStart(2, '0');
  sec.textContent = String(secsMama).padStart(2, '0');
  cent.textContent = String(centsMama).padStart(3, '0').slice(0, 2);
  mad.textContent = String(madsMama).padStart(1, '0');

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
    async function startAuido() {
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
          if (Math.abs(element - 128) > 10) {
            console.log('start');
            voixDetectee = true;
          }
        });


        splitText = splitText.map(word => word.replace(/[\u064B-\u065F\u0670]/g, ''));


        console.log(rsltsArray[rsltsArray.length -1]);
        const continu = splitText.some(element => {
          return element === rsltsArray[rsltsArray.length -1]
        })
        if(continu) {
          console.log('go');
        }

        if (voixDetectee === true && continu) {


          clearTimeout(silenceTimer);
          silenceTimer = null;
          isReading = true;

        } else if (silenceTimer === null) {
          isReading = true;
          silenceTimer = setTimeout(function () {
            console.log('stop');
            isReading = false;
          }, 3000);
        }

        if (isReading === true) {
          secsMama++;

          localStorage.setItem('secsMama', secsMama);
          sec.textContent = String(secsMama).padStart(2, '0');





          if (secsMama > 59) {
            secsMama = 0;
            sec.textContent = String(secsMama).padStart(2, '0');
            localStorage.setItem('secsMama', secsMama);


            minsMama++;
            localStorage.setItem('minsMama', minsMama);


            centsMama += 17;
            localStorage.setItem('centsMama', centsMama);
            cent.textContent = String(centsMama).padStart(3, '0').slice(0, 2);

            if (centsMama > 986) {
              centsMama = 0;
              cent.textContent = String(centsMama).padStart(3, '0').slice(0, 2);
              madsMama++;
              localStorage.setItem('madsMama', madsMama);
              mad.textContent = String(madsMama).padStart(1, '0');
            }


            if (minsMama > 59) {
              minsMama = 0;
             min.textContent = String(minsMama).padStart(2, '0');
              localStorage.setItem('minsMama', minsMama);

              hoursMama++;
              hour.textContent = String(hoursMama).padStart(2, '0');
              localStorage.setItem('hoursMama', hoursMama);

            }
          }
        }

      }, 1000)

    }
    startAuido()


  }
  test();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(startInterval);
      startInterval = null;
    } else if (startInterval === null) {
      test();
    }
  });


}





