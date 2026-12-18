var fftSize=2048
    window.touchOnlyMode = false;
window.touchMode = false;
    window.isTouch=false;

    window.micOn = false;
    const audioAccessRate=27;

var  source={};
var analyser={};

window.touchOnlyMode=false;
var bufferSize=fftSize;
var numberOfBins=bufferSize/2.;
var inputData = new Float32Array(bufferSize).fill(0.);
var dataArray = new Uint8Array(bufferSize/2).fill(0.);
var babyBuffer = new Uint8Array(bufferSize).fill(0);

var micProcessing1 = false;//autoGainControl
var micProcessing2 = false;//echoCancellation
if(iOS)micProcessing2=true//iOS seems to need for hearing through background music
var micProcessing3 = false;//noiseSuppression
  if((location.hash.includes('.,K')||location.hash.includes(',.K'))
    //!=iOS
  )
  for(var p =0;p<location.hash.length-2;p++)
    {
        var g= location.hash.slice(p,p+3)
                   if(g==",.K"||g==".,K")
                   {
        if (location.hash[p+3]=="(")
        {
          if(location.hash[p+4]==",")micProcessing1=false
          else if(location.hash[p+4]==".")micProcessing1=true
          if(location.hash[p+5]==",")micProcessing2=false
                    else if(location.hash[p+5]==".")micProcessing2=true

          if(location.hash[p+6]==",")micProcessing3=false
                    else if(location.hash[p+6]==".")micProcessing3=true

        }
          else {
            micProcessing1=false;
            micProcessing2=false;
            micProcessing3=false;
          }
            }
          }
       
function shutdown(){

  toRemove();
            source.disconnect(analyser);
    source.disconnect();
    audioX.close().then(audioX=null);
    micOn = false;
   window.touchOnlyMode = false;
     renderer.setAnimationLoop(null)
      container.removeChild(renderer.domElement);
      renderer=null;
    window.notbooted=true;
}
var usingWadContext = false;
window.alreadyLoaded = false;

    async function startMic() {
      //https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
        navigator.mediaDevices.getUserMedia({
        audio:{
        autoGainControl: micProcessing1,
        echoCancellation: micProcessing2,
        noiseSuppression:micProcessing3//https://stackoverflow.com/questions/71978189/lag-when-playing-mic-audio-directly-to-output-using-web-audio-api
        }
        })
      .then((stream) => {
           if(!micOn)  {
try{audioX=new AudioContext({renderSizeHint:String(audioAccessRate)})}
catch{audioX=new AudioContext({})}
notbooted=false;
audioX.sampleRate=44100

analyser = audioX.createAnalyser();
source = audioX.createMediaStreamSource( stream );
analyser.fftSize = fftSize;
source.connect(analyser);

micOn = true;

window.addEventListener("beforeunload", shutdown, false);
        
      }
        else console.log("already has an audio context")
}
      ).catch((err) => {
    fallbackAUDIO()


                        })
      .finally((err) => {



      });
    }

var accelerometerX=0
var accelerometerY=0
var accelerometerZ=0
var acl = null
    function fallbackAUDIO()     /* use the stream */
    {
/*

              DeviceOrientationEvent.requestPermission(true)
.then(()=>{

 acl = new Accelerometer({ frequency: 60 });
acl.addEventListener("reading", () => {
    accelerometerX=acl.x
    accelerometerY=acl.y
        accelerometerZ=acl.z
    uniforms.coords.value.x+=accelerometerX*zoom
    uniforms.coords.value.y+=accelerometerY*zoom
         //   zoom*=acl.z


acl.start();
})
});

*/


if(!window.soundPermanentlyMuted&&window.notbooted){audioX=new AudioContext()
  window.notbooted=false;
        // engage touch only mode
                        console.log("Touch only mode!")
                        window.touchOnlyMode=true;
                        window.touchMode = true;
                                        micOn = true;
}
    }
    let letTouchThrough = "inactive";
    let bc=-1;
    while(bc<location.hash.length){
    bc++
      let startB = bc;
      if(location.hash[bc]=="(")while(location.hash[bc+1]!=")")
      {
        if(bc<location.hash.length)bc++
      else 
        {bc=startB; break;}
      }
  if(location.hash[bc]=="t")
  {
            if(location.hash[bc-1]==",")
      {if(bc>=2)
        {if(location.hash[bc-2]!=".")
        {window.isTouch=false;
letTouchThrough=false;
        break;}

        
        }

        }
              else    if(location.hash[bc-1]!=".")
  {window.isTouch=true;
                     if(letTouchThrough!=false)     letTouchThrough=true;
  }


            }

    }
    
               if(letTouchThrough&&letTouchThrough != "inactive")
                {
                  userHasGestured=true;
                }


    document.getElementById( "load message").style.textAlign="center"
            document.getElementById( "load message").innerHTML = "Press to open (once it's loaded!)";//turn off splash!


function route(){
       
    if(notbooted&&!micOn&&!window.isTouch&&!userHasGestured){
        startMic();

    }

          //  document.getElementById( "load message").innerHTML = "";//turn off splash!

    userHasGestured=true;

}

if(window.isTouch){
    
        document.getElementById( "load message").innerHTML = "Will open when loaded (-:::";
        console.log("Touch only mode!")
        window.touchOnlyMode=true;
       // window.micOn=true;
       fallbackAUDIO()
        window.touchMode = true;
    document.body.addEventListener('touchstart', function(e){  activateTouchSound();})
    document.body.addEventListener('mousedown', function(e){activateTouchSound();})
    document.body.addEventListener('keydown', function(e){activateTouchSound();})
                      }

      
var touchonlysoundactive = false
function activateTouchSound(){
if(!touchonlysoundactive)
    if( (window.touchMode&&!window.muteTouchTouchVolume)
                                                               ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                                                               ||(window.touchOnlyMode&&window.muteTouchTouchVolume)
    )
    {
      touchonlysoundactive=true
                                                               fallbackAUDIO();
                                                               bootSounds();
    }
                                                              }
                                                              

/*
    document.body.addEventListener('touchstart', function(e){  fallbackAUDIO();})
    document.body.addEventListener('mousedown', function(e){fallbackAUDIO();})
    document.body.addEventListener('keydown', function(e){fallbackAUDIO();})
*/


    document.body.addEventListener('touchstart', function(e){route();})
    document.body.addEventListener('mousedown', function(e){route();})
    document.body.addEventListener('keydown', function(e){route();})

