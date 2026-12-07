var audioX={};
    window.notbooted=true;


if(localStorage.getItem('fullScreen')=='full screen')window.maximizeScreen = true
else window.maximizeScreen = false;
localStorage.setItem('fullScreen','nope')
function fallbackAUDIO()     /* use the stream */
                        {

    if(!window.soundPermanentlyMuted&&window.notbooted)
        {
             audioX=new AudioContext()

                window.notbooted=false;
            // engage touch only mode
            console.log("Touch only mode!")
            window.touchOnlyMode=true;
            window.touchMode = true;
            micOn = true;
            }
}
function genOsc(instrumentTYPE)


{

let oscillator = new OscillatorNode(audioX, { type: instrumentTYPE, frequency: 0 });
//oscillator.connect(audioX.destination);

var gainNode = audioX.createGain();

oscillator.connect(gainNode);
gainNode.connect(audioX.destination);
gainNode.gain.setValueAtTime(-16.,audioX.currentTime)

oscillator.start()

let  combo={osc:oscillator,gan:gainNode}
    

return combo;
}
          function remOsc(s)
          {   s.gan.disconnect(audioX.destination)
                s.gan=null
            s.osc.disconnect(s.gan);
            s.osc=null
          }
        
const maxTouchSoundCount = 24;
window.osmdOscillators = 15;
let pressIndex=new Map();
let touchNumber=new Map();
    for(var v = 0; v<maxTouchSoundCount;v++)touchNumber.set(v,"off")

let instrument1 = "square"
let instrument2 = "triangle"
let instrumentGuitar = "triangle"
            


let hyperdriveTUNA = {
Overdrive:{
        outputGain: -1.,           //-42 to 0 in dB
        drive: .2,                 //0 to 1
        curveAmount: 1.,           //0 to 1
        algorithmIndex: 5,            //0 to 5, selects one of the drive algorithms
        bypass: 2000,
cutoff: 10000   //cutoff frequency of the built in lowpass-filter. 20 to 22050

    },
    Delay:{
        feedback: .0,    //0 to 1+
        delayTime: 1,    //1 to 10000 milliseconds
        wetLevel: .5,     //0 to 1+
        dryLevel: .5,       //0 to 1+
        cutoff: 20000,      //cutoff frequency of the built in lowpass-filter. 20 to 22050
        bypass: 20
    }
};

const singAlong=Array(osmdOscillators);
const singAlong2=Array(osmdOscillators);
let quietestSound=null;
let quietestSound2=null;

let DAWnodeIndexForTouchBestFitIndex  = Array(maxTouchSoundCount).fill("not set");
let SonicTouchGuitarObject = {
    x:0,
    y:0,
stringNumber:0,
    stringNumber:0,
    outputAmplitude:0.,
frequency1:0.,
    frequency2:0.,
    note:0.,
    sound1:null,
    sound2:null,
    stringInNode:0.,
    
    
}

let noteGuitarStyleStretchCOMBOString ="8,13,18,23,27,32";
let noteGuitarStyleStretchCOMBO = noteGuitarStyleStretchCOMBOString.split(",");
let SonicTouchGuitarArray  = Array(maxTouchSoundCount);
for(var ff=0;ff<SonicTouchGuitarArray.length;ff++)SonicTouchGuitarArray[ff]=Object.assign({},SonicTouchGuitarObject)
let id = 0;
function guitarGRAB(e){
    

        //-correlationForTextY;
        //widthPX=window.innerWidth-correlationForTextX
        
    noteGuitarStyleStretchCOMBO =document.getElementById("strings").value.split(" ");
     id = touchNumber.get(pressIndex.get(e.pointerId));
       let sGAObject = SonicTouchGuitarArray[id];
            
        let y = e.clientY-heightPX/2.;
        let x = e.clientX-widthPX/2.;
        screenPressCoordX[id]=x;
            screenPressCoordY[id]=y;
    
if (uniforms.brelued.value==1)
   string = e.clientX/window.innerWidth*(noteGuitarStyleStretchCOMBO.length-1.)
else    string = (e.clientX/window.innerWidth)*(noteGuitarStyleStretchCOMBO.length-1.)

        sGAObject.string1=(string)%1.;
    sGAObject.stringNumber=Math.floor(string);
    console.log("string1 :"+sGAObject.string1)
        sGAObject.string2=( 1. - sGAObject.string1)
         
    if(window.flip==-1)
        sGAObject.note = 1.-e.clientY/window.innerHeight;
    else  sGAObject.note = e.clientY/window.innerHeight;
    
    sGAObject.note=( sGAObject.note+window.twist/24)%24
    console.log("note"+sGAObject.note)
    
    for(var v=0;v<noteGuitarStyleStretchCOMBO.length;v++)
        
        sGAObject.frequency1 = (2**(sGAObject.note+noteGuitarStyleStretchCOMBO[Math.floor(sGAObject.stringNumber)]/12.-1./12.)*window.ConcertKey);
    sGAObject.frequency2 = (2**(sGAObject.note+noteGuitarStyleStretchCOMBO[Math.floor(sGAObject.stringNumber)+1.]/12.-1./12.)*window.ConcertKey);

        return sGAObject;
       

}

    function startGuitar(e){h
       let sGAObject= guitarGRAB(e)
        if(uniforms.constellation.value)grabConstellation(screenPressCoordX[id],screenPressCoordY[id])
            if(uniforms.squirgle.value==1)squirglize(screenPressCoordX[id],screenPressCoordY[id])

        if(
            (window.touchMode&&!window.muteTouchTouchVolume)
       ||(!window.touchMode&&!window.muteVoiceTouchVolume)
       ||(window.touchOnlyMode&&!window.muteTouchTouchVolume)
           )
        {
            sGAObject.sound.osc.frequency.setValueAtTime(sGAObject.frequency1,audioX.currentTime),
                          sGAObject.sound.gan.gain.setValueAtTime(sGAObject.string1,audioX.currentTime);
            
            
            sGAObject.sound2.osc.frequency.setValueAtTime(sGAObject.frequency2,audioX.currentTime)
                 sGAObject.sound2.gan.gain(sGAObject.string2);
        }
    }
    

    function followGuitar(e){
        let sGAObject= guitarGRAB(e)
        if(uniforms.constellation.value)followConstellation(screenPressCoordX[id],screenPressCoordY[id])
            if(uniforms.squirgle.value==1)squirglize(screenPressCoordX[id],screenPressCoordY[id])
        sGAObject.sound.osc.frequency.setValueAtTime(sGAObject.frequency1,audioX.currentTime);
        sGAObject.sound2.osc.frequency.setValueAtTime(sGAObject.frequency2,audioX.currentTime);
        
        sGAObject.sound2.gan.gain.setValueAtTime(sGAObject.string1,audioX.currentTime);
        sGAObject.sound.gan.gain.setValueAtTime(sGAObject.string2,audioX.currentTime);

    }
    
 










let SonicTouchObject =
    {
        angleSound:.5,
        initialAngleSound:0.,
        initialAngle:0.,
        lastSlip:0,
        octavesBoosted:0.,
        twistModulated:0.,
        initialTwist:0.,
        permanentInitialTwist:0.,
        signTwist:null,
        firstMovement:true,
        lastFrequency:null,
        octavesFlippedLastFrame:true,
        lastOctaveDistance:null,
        sound:null,
        sound2:null,
         zound:null,
         zound2:null,
         xound:null,
         xound2:null,
        tound:null,
        tound2:null,
        dawAMPLITUDE:.000000000000001,
        dawNOTE:null,
        DAWtouchId:null,
        DAWx:null,
        DAWy:null,
        DAWfrequency:1,
        DAWinitialNOTE:null,
    dawNODES:0,
    dawStartTime:null,
        
    }
let SonicTouchArray  = Array(maxTouchSoundCount);
for(var ff=0;ff<SonicTouchArray.length;ff++)SonicTouchArray[ff]=Object.assign({},SonicTouchObject)

function stopSounds(SonicTouchObjectN)
{
    if(SonicTouchObjectN.sound !=null)
    {
        SonicTouchObjectN.sound.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.sound2.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.zound.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.zound2.gan.gain.setValueAtTime(0., audioX.currentTime);
        
        SonicTouchObjectN.xound.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.xound2.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.tound.gan.gain.setValueAtTime(0., audioX.currentTime);
        SonicTouchObjectN.tound2.gan.gain.setValueAtTime(0., audioX.currentTime);
    }
}

function loadDAW(SonicTouchObjectO)
{
    //stopSounds(SonicTouchObjectO)
    
    SonicTouchObjectO.sound = genOsc(instrument1);//, tuna   : hyperdriveTUNA});

    SonicTouchObjectO.sound2 =genOsc(instrument1);//, tuna   : hyperdriveTUNA});
                      
    SonicTouchObjectO.zound = genOsc(instrument1)//, tuna   : hyperdriveTUNA});
    SonicTouchObjectO.zound2 = genOsc(instrument1)//, tuna   : hyperdriveTUNA});
    
    SonicTouchObjectO.xound =      genOsc(instrument2)//, tuna   : hyperdriveTUNA});
    SonicTouchObjectO.xound2 =     genOsc(instrument2)//, tuna   : hyperdriveTUNA});
    
    SonicTouchObjectO.tound =     genOsc(instrument2)//, tuna   : hyperdriveTUNA});
    SonicTouchObjectO.tound2 =     genOsc(instrument2)//, tuna   : hyperdriveTUNA});
    /*
    playSounds(SonicTouchObjectO.sound2,SonicTouchObjectO.sound,SonicTouchObjectO.zound2,SonicTouchObjectO.zound,
               SonicTouchObjectO.DAWfrequency,SonicTouchObjectO.dawAMPLITUDE*window.touchVolume/3.,SonicTouchObjectO.dawAMPLITUDE)//amplitude actually takes effect for some reason, probably something to do with optimization, seems to be /3 when it "should" be /2
    
    playSounds(SonicTouchObjectO.xound2,SonicTouchObjectO.xound,SonicTouchObjectO.tound2,SonicTouchObjectO.tound,
               SonicTouchObjectO.DAWfrequency,SonicTouchObjectO.dawAMPLITUDE*window.touchVolume/3.,SonicTouchObjectO.dawAMPLITUDE)
   */ 
               //timeout helps with volume optimization
    return SonicTouchObjectO;
}

function remDAW(SonicTouchObjectO)
{
    //stopSounds(SonicTouchObjectO)
    
    remOsc(SonicTouchObjectO.sound)
    remOsc(SonicTouchObjectO.sound2 )
    remOsc(SonicTouchObjectO.zound)
    remOsc(SonicTouchObjectO.zound2 )
    
   remOsc( SonicTouchObjectO.xound)
    remOsc(SonicTouchObjectO.xound2)
    
     remOsc(SonicTouchObjectO.tound)
     remOsc(SonicTouchObjectO.tound2   )
    /*
    playSounds(SonicTouchObjectO.sound2,SonicTouchObjectO.sound,SonicTouchObjectO.zound2,SonicTouchObjectO.zound,
               SonicTouchObjectO.DAWfrequency,SonicTouchObjectO.dawAMPLITUDE*window.touchVolume/3.,SonicTouchObjectO.dawAMPLITUDE)//amplitude actually takes effect for some reason, probably something to do with optimization, seems to be /3 when it "should" be /2
    
    playSounds(SonicTouchObjectO.xound2,SonicTouchObjectO.xound,SonicTouchObjectO.tound2,SonicTouchObjectO.tound,
               SonicTouchObjectO.DAWfrequency,SonicTouchObjectO.dawAMPLITUDE*window.touchVolume/3.,SonicTouchObjectO.dawAMPLITUDE)
   */ 
               //timeout helps with volume optimization
    return SonicTouchObjectO;
}
    
    
function remGUITAR(SonicTouchObjectO)
{
    //stopSounds(SonicTouchObjectO)
    
    remOsc(SonicTouchObjectO.sound)
    remOsc(SonicTouchObjectO.sound2 )
    return SonicTouchObjectO;
}
    
    
    function stopGuitar(SonicTouchObjectN)
    {
        if(SonicTouchObjectN.sound !=null)
        {
            SonicTouchObjectN.sound.gan.gain.setValueAtTime(0., audioX.currentTime);
            SonicTouchObjectN.sound2.gan.gain.setValueAtTime(0., audioX.currentTime);
        }
    }
    
    function loadGuitar(SonicTouchObjectO)
    {
        stopGuitar(SonicTouchObjectO)
        SonicTouchObjectO.sound =  
            genOsc(instrumentGuitar)

        SonicTouchObjectO.sound2 = 
                    genOsc(instrumentGuitar)

        //playsounds
        return SonicTouchObjectO;
    }
function bootSounds()
{
    try{toRemove()}
    catch{}
    if(typeof feedbackPitchsound[4] =="object")
    {
        feedbackPitchsound[4].gan.gain.setValueAtTime(0., audioX.currentTime);
    }
    feedbackPitchsound[4] = 
                genOsc(instrument2)

    for(let o=0;o<4;o++){
        
        if(typeof feedbackPitchsound[o] =="object")
        {
            feedbackPitchsound[o].gan.gain.setValueAtTime(0., audioX.currentTime);
        }
        feedbackPitchsound[o] = 
                        genOsc(instrument1)
 
        
    }
       
        for(let o=0;o<osmdOscillators;o++){
            if(typeof singAlong[o] =="object")
            {
                singAlong[o].gan.gain.setValueAtTime(0., audioX.currentTime);
                singAlong2[o].gan.gain.setValueAtTime(0., audioX.currentTime);
            }
            singAlong[o] =                          genOsc(instrument1)

            singAlong2[o] =                          genOsc(instrument2)

        }
    if( quietestSound !=null)
    {
        quietestSound.gan.gain.setValueAtTime(0., audioX.currentTime);
        quietestSound2.gan.gain.setValueAtTime(0., audioX.currentTime);
    }
    
    quietestSound =                         genOsc(instrument1)
    quietestSound2 =                         genOsc(instrument2)


    
    for(let o=0;o<maxTouchSoundCount;o++)
    {SonicTouchArray[o]={}
        SonicTouchArray[o]=loadDAW(SonicTouchArray[o]);

       //stopSounds(SonicTouchArray[o]);
    }
    
    
    for(let o=0;o<maxTouchSoundCount;o++)
    {SonicTouchGuitarArray[o]={}
        SonicTouchGuitarArray[o]=loadGuitar(SonicTouchGuitarArray[o]);
     //  stopGuitar(SonicTouchGuitarArray[o]);
    }
    
        
    for(let o=0;o<DAWSonicTouchArray.length;o++){
        DAWSonicTouchArray[o]={}
         DAWSonicTouchArray[o]=loadDAW(DAWSonicTouchArray[o])
        DAWSonicTouchArray[o]=refreshNoteDAW(DAWSonicTouchArray[o])
        setTimeout(()=>{DAWSonicTouchArray[o]=refreshNoteDAW(DAWSonicTouchArray[o])},10)
    }
    

}
let minutesTillRefresh=2;
let playDuration =60*minutesTillRefresh*1000;
function refreshOldInstrument(b){
    if(typeof DAWSonicTouchArray[b]=="object")
    {
        DAWSonicTouchArray[b]=loadDAW(DAWSonicTouchArray[b])
        //DAWarray[d].dawStartTime=date;
        setTimeout(()=>(refreshOldInstrument(b)),playDuration)
    }
}

const feedbackPitchsound=Array(5); //updated in starshipMod
let wadLOADED=false;
function initialize(){
   // if(touchOnlyMode&&audioX!={}) audioX=new AudioContext()

   // feedbackPitchsound.playy({env:{attack: 0, release:0,hold:-1},pitch:1,volume:0})
      if(!window.soundPermanentlyMuted&&!window.touchOnlyMode) bootSounds()
    attachListeners();
    wadLOADED=true;
}
           function waitLittleChild(){
if(((window.micOn||window.touchOnlyMode)&&!notbooted)||window.soundPermanentlyMuted)
           initialize();
        else
           setTimeout(waitLittleChild,10)
    }

waitLittleChild()
function length(x,y){
return Math.sqrt(x**2+y**2)
}


let bfi = null

let pressed = false;

let touchMagnitude=0.;

function startSound(e){
    let y = e.clientY-heightPX/2.;
    let x = e.clientX- widthPX/2.;
    if(uniforms.constellation.value)grabConstellation(x,y);
    if(uniforms.squirgle.value==1)squirglize(x,y);
    if(window.touchMode)window.pointerZoom=true
        
     id = touchNumber.get(pressIndex.get(e.pointerId));
    screenPressCoordX[id]=x;
    screenPressCoordY[id]=y;
    SonicTouchArray[id].firstMovement=true;
    if(window.grabStar||true){
        SonicTouchArray[id].initialAngle=-Math.atan2(-x,-y);
        window.twist=(window.twist+24*100)%24
        SonicTouchArray[id].permanentInitialTwist=twist;
        SonicTouchArray[id].initialTwist=twist;
        SonicTouchArray[id].lastSlip =0;
        SonicTouchArray[id].octavesBoosted=0
        SonicTouchArray[id].twistModulated=0
        SonicTouchArray[id].signTwist=-1.*flip;//"off";
    }
     touchMagnitude=Math.sqrt(y*y+x*x)/(Math.min(heightPX,widthPX))*2;
    let volume= window.touchVolume*-touchMagnitude/2.;
    if(radialOctaveBoost)volume= -window.touchVolume*pressure*.125;

    SonicTouchArray[id].initialAngleSound =(-Math.atan2(-x,-y)*flip+2.*pi)%(2*pi)

    //try with +2*pi)%(2*pi)+2*pi for seam at top
    SonicTouchArray[id].angleSound =SonicTouchArray[id].initialAngleSound ;
    
    let touchNote=(SonicTouchArray[id].initialAngleSound)/pi/2*12
    let touchNote24=touchNote*2.-twist
    let frequency = Math.pow(2.,(((touchNote)-window.twist/2.)-1.)/12.
                                  )*window.ConcertKey;
                                  window.lastFREQUENCyWas =window.frequency;
                                  window.slidingAMP=touchMagnitude;
                                 SonicTouchArray[id].lastFrequency=frequency;
         SonicTouchArray[id].dawAMPLITUDE=(touchMagnitude);
         SonicTouchArray[id].dawNOTE=(touchNote24);
         SonicTouchArray[id].DAWtouchId=id
         SonicTouchArray[id].DAWx=x;
         SonicTouchArray[id].DAWy=y;
        
    

                                 
                                 
                                bfi=null;
             
             DAWnodeIndexForTouchBestFitIndex[id] = "not set"
         if(DAW){
             if(touchMagnitude<.25){
                 DAWSonicTouchArray.push(Object.assign({},SonicTouchObject))
                                     DAWnodeIndexForTouchBestFitIndex[id]=DAWSonicTouchArray.length-1

        bfi= DAWSonicTouchArray[DAWnodeIndexForTouchBestFitIndex[id]];
                 
        bfi.DAWinitialNOTE=touchNote24
        bfi.initialAngleSound=((-Math.atan2(-x,-y)*flip+2.*pi)%(2*pi))
        bfi.angleSound=(SonicTouchArray[id].initialAngleSound )
                 bfi.initialAngle=-Math.atan2(-x,-y);
                                     bfi.firstMovement=true
                
        if(window.grabStar||true){
            bfi.initialAngle=(-Math.atan2(-x,-y));
            bfi.permanentInitialTwist=(twist);
            bfi.TwistModulated=0
            bfi.initialTwist=(twist);
            bfi.lastSlip=(0);
            bfi.octavesBoosted=(0)
            bfi.signTwist=(-1.*flip);//"off";
        }
        
                 bfi.dawAMPLITUDE=(touchMagnitude);
                 bfi.dawNOTE=(touchNote24);
                 bfi.DAWtouchId=id
                 bfi.DAWx=x;
                 bfi.DAWy=y;
                 bfi=loadDAW(DAWSonicTouchArray[DAWnodeIndexForTouchBestFitIndex[id]])
                              //       bfi.dawStartTime=Date.now()
                 
          //     refreshOldInstrument(DAWnodeIndexForTouchBestFitIndex[id]);//may be better called in batches, but here we're going for individually

        
        setDAWdependantSize()
    }
    else{
        
         let bestFitDAWnote = .5
        for(var h=0;h<DAWSonicTouchArray.length;h++){
            let noteDifference=
            Math.abs(touchNote24%24-(DAWSonicTouchArray[h].dawNOTE)%24)
            if(noteDifference<=bestFitDAWnote){
                bestFitDAWnote=noteDifference
                DAWnodeIndexForTouchBestFitIndex[id]=h
            }
            
            
            
            noteDifference=Math.abs(24-noteDifference)%24
            
            if(noteDifference<=bestFitDAWnote){
                bestFitDAWnote=noteDifference
                DAWnodeIndexForTouchBestFitIndex[id]=h
            }
        }
        
        if(DAWnodeIndexForTouchBestFitIndex[id] != "not set"){
            bfi =DAWSonicTouchArray[DAWnodeIndexForTouchBestFitIndex[id]]
            bfi.dawNOTE=touchNote24;
            bfi.dawAMPLITUDE=touchMagnitude;//testarContinuous;//
            bfi.DAWx=x
            bfi.DAWy=y
            
            
        }
    }
}
        /*
         let twistTRIANGLEtoSQUARE=1.
         let twistSQUAREtoTRIANGLE = 1.;
         let twistZINEtoSAW = 1.;
         let twistSAWtoZINE = 1.;
         if(event.twist!=0)//untested, unimplemented
         {
         twistTRIANGLEtoSQUARE= Math.atan2(y,x)/Math.PI-event.twist/360;
         twistSQUAREtoTRIANGLE = 1.-twistTRIANGLEtoSQUARE;
         twistZINEtoSAW= (Math.atan2(y,x)/Math.PI-event.twist/360+.5)%1;
         twistSAWtoZINE=1.-twistZINEtoSAW;
         }
         */
        
        
        
        //sound[id].pitch=frequency;
        //sound2[id].pitch=frequency*2.;
        //sound[id].volume=0.;
        //sound2[id].volume=volume;
                                 
                                 
                                 if(window.radialOctaveBoost) {
                        SonicTouchArray[id].lastOctaveDistance=touchMagnitude*9.;
                                 }
                                 
        if(typeof SonicTouchArray[id].sound=="object"&&bfi==null&& (
                                                                    (window.touchMode&&!window.muteTouchTouchVolume)
                                                               ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                                                               ||(window.touchOnlyMode&&!window.muteTouchTouchVolume)
                                                                   )
           )
        {
           // stopSounds(SonicTouchArray[id])
if(SonicTouchArray[id].sound2!=null)
            if(isFinite(volume)&&isFinite(frequency)&&frequency>0){
                playSounds(SonicTouchArray[id].sound2,SonicTouchArray[id].sound,SonicTouchArray[id].zound2,SonicTouchArray[id].zound,frequency,volume,touchMagnitude)
              playSounds(SonicTouchArray[id].xound2,SonicTouchArray[id].xound,SonicTouchArray[id].tound2,SonicTouchArray[id].tound,frequency,volume,touchMagnitude)
            }
        }
        else if(bfi!=null) bfi=refreshNoteDAW(bfi)
            

    }

                                             
                                             function playSounds(sound2,sound,zound2,zound,frequency,volume,touchMagnitude){
                  
        let cascadeSwitch1;
        let cascadeSwitch2;
        let hush2 = Number.MIN_VALUE-1./Number.MAX_VALUE
        if(window.grabStar&&flip==1)
        {
            cascadeSwitch1 =volume*(1.-bump)
            cascadeSwitch2 =bump
        }
        else
        {
             cascadeSwitch2=hush2
             cascadeSwitch1=volume*(1.-hush2)
        }
        
        let octaveDistance = 0.
        let octaveShift=0;
        
        if(window.radialOctaveBoost) {
            octaveDistance = touchMagnitude*9.;
            octaveShift=4.;
           // cascadeSwitch2*=(1.-octaveDistance%1);
           // cascadeSwitch1*=octaveDistance%1;
        }
        /*
                    playy(soniX,{env:{attack: .0, release:.0,hold:-1},
                        pitch:frequency/2.*2**Math.floor(octaveDistance-octaveShift),
                        volume:cascadeSwitch2*(1.-octaveDistance%1)})
                     playy(soniX2,{env:{attack: .0, release:.0,hold:-1},
                        pitch:frequency*2**Math.floor(octaveDistance-octaveShift),
                        volume:cascadeSwitch1*(1.-octaveDistance%1)});
*/







/*disble with webaudio nodes
*/
     //oscArray[0].osc.frequency.setValueAtTime(frequency)
     if ((window.touchMode&&!window.muteTouchTouchVolume)
                                                               ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                                                               ||(window.touchOnlyMode&&!window.muteTouchTouchVolume)
    )
                                                                {
                    sound2.osc.frequency.setValueAtTime(frequency/2.*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                     sound2.gan.gain.setValueAtTime(cascadeSwitch2*(1.-octaveDistance%1),audioX.currentTime);
                    sound.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                        sound.gan.gain.setValueAtTime(cascadeSwitch1*(1.-octaveDistance%1),audioX.currentTime);
                    if(window.radialOctaveBoost)
                    {
                        zound2.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                         zound2.gan.gain.setValueAtTime(cascadeSwitch2*(octaveDistance%1),audioX.currentTime);
                        zound.osc.frequency.setValueAtTime(frequency*2.*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                            zound.gan.gain.setValueAtTime(cascadeSwitch1*(octaveDistance%1),audioX.currentTime);
                    }
                            
                }
                }
                                         //    let soundTouchComponent= Array(maxTouchSoundCount).fill(0.);
                               

                                          //   let lastTwistSign;

function followSound(e, SonicTouchArrayK){
            let y = e.clientY-heightPX/2.;
            let x = e.clientX-widthPX/2.;
        if(uniforms.constellation.value)followConstellation(x,y)
            if(uniforms.squirgle.value==1)squirglize(x,y)
         id = touchNumber.get(pressIndex.get(e.pointerId));
        screenPressCoordX[id]=x;
            screenPressCoordY[id]=y;
        
        if(bfi!=null)
            id=DAWnodeIndexForTouchBestFitIndex[id]

            SonicTouchArrayK[id].DAWtouchId=id
            SonicTouchArrayK[id].DAWx=x
            SonicTouchArrayK[id].DAWy=y
                    
             twistIncrement=0;
             twistIncrementPI = 0.;
                let slip = ((-Math.atan2(-x,-y)-SonicTouchArrayK[id].initialAngle)*flip+8*pi)%(2*pi);
                twistIncrementPI =(slip-SonicTouchArrayK[id].lastSlip)
                SonicTouchArrayK[id].lastSlip =slip;

             twistIncrement = twistIncrementPI*(24/2)/pi;

                slipConstrainedPI=twistIncrementPI;
                slipConstrainedTwist=twistIncrement;
                if(slipConstrainedPI>pi)slipConstrainedPI-=2*pi;
                if(slipConstrainedTwist>12)slipConstrainedTwist-=24;
            if(grabStar)
            {
                 
                     SonicTouchArrayK[id].DAWinitialNOTE+=twistIncrement;//is this right???
                     SonicTouchArrayK[id].permanentInitialTwist +=twistIncrement;
                    if(!window.DAW)for(var i = 0; i<DAWSonicTouchArray.length;i++)
                    DAWSonicTouchArray[i].permanentInitialTwist+=twistIncrement
                    
                        if(!window.DAW||bfi!=null)
                     twist+=twistIncrement;
                 

             }
    if( (window.touchMode&&!window.muteTouchTouchVolume)
                                                               ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                                                               ||(window.touchOnlyMode&&!window.muteTouchTouchVolume)
                )                {

                    let b = soundRoutine(id,x,y, SonicTouchArrayK);
                    if(bfi!=null)DAWSonicTouchArray=b;
                     else SonicTouchArray=b;
             }
}
                                 
                                             
                                             
                                                
                                                let twistIncrement=0;
                                                let twistIncrementPI = 0.;

                                             
                                             
        function soundRoutine(id,x,y, SonicTouchArrayX){
                 
                    touchMagnitude=Math.sqrt(y*y+x*x)/(Math.min(heightPX,widthPX))*2.
                    let volume= window.touchVolume*pressure*-touchMagnitude/2.;

                    if(radialOctaveBoost)volume= -window.touchVolume*pressure*.25;
                    let lastAngleSound=SonicTouchArrayX[id].angleSound;

                    if(!window.grabStar) SonicTouchArrayX[id].angleSound=((( SonicTouchArrayX[id].angleSound- SonicTouchArrayX[id].initialAngleSound)+8.*pi+slipConstrainedPI)%(2*pi)+SonicTouchArrayX[id].initialAngleSound);
                    else if(!window.DAW||bfi!=null)
                        SonicTouchArrayX= bump(SonicTouchArrayX.length,id,x,y, SonicTouchArrayX)
                                   
                    
                        let twistFeed;
                        let soundTouchComponent = 0.;
                        if(!grabStar) soundTouchComponent= SonicTouchArrayX[id].angleSound
                        else soundTouchComponent=(SonicTouchArrayX[id].angleSound-SonicTouchArrayX[id].initialAngleSound)%(2*pi)+SonicTouchArrayX[id].initialAngleSound;
                 
                        twistFeed= SonicTouchArrayX[id].permanentInitialTwist+SonicTouchArrayX[id].octavesBoosted+SonicTouchArrayX[id].twistModulated;
                        let    touchNote=   soundTouchComponent/pi/2*12;
                        let frequency = Math.pow(2.,((touchNote-twistFeed/2.)-1.)/12.
                        )*window.ConcertKey;

                                                                              let frequencyRatio = frequency/SonicTouchArrayX[id].lastFrequency;
                                                     SonicTouchArrayX[id].lastFrequency=frequency;
                                                                            if(frequencyRatio>1.5||(!SonicTouchArrayX[id].firstMovement&&frequencyRatio<.75))
                                                                            {
                            var soundBuffer = SonicTouchArrayX[id].sound;
     SonicTouchArrayX[id].sound=SonicTouchArrayX[id].sound2
     SonicTouchArrayX[id].sound2=soundBuffer
                            var xoundBuffer = SonicTouchArrayX[id].xound;
     SonicTouchArrayX[id].xound=SonicTouchArrayX[id].xound2
     SonicTouchArrayX[id].xound2=xoundBuffer
                            
                            var zoundBuffer = SonicTouchArrayX[id].zound;
     SonicTouchArrayX[id].zound=SonicTouchArrayX[id].zound2
     SonicTouchArrayX[id].zound2=zoundBuffer
                            var toundBuffer = SonicTouchArrayX[id].tound;
     SonicTouchArrayX[id].tound=SonicTouchArrayX[id].tound2
     SonicTouchArrayX[id].tound2=toundBuffer

                        }
                                                     
                                                     
                                                     
                                                     let octaveDistanceChange =0;
                                                     if(window.radialOctaveBoost)
                                                     {
                                                        let octaveDistance = SonicTouchArrayX[id].dawAMPLITUDE*window.touchVolume/2.*9.;
                           // console.log(octaveDistance)
                                                        octaveDistanceChange = Math.floor(octaveDistance*4.)-Math.floor( SonicTouchArrayX[id].lastOctaveDistance*4.);
                            SonicTouchArrayX[id].lastOctaveDistance=octaveDistance;

                                                     }
                                                     
                              /*if(octaveDistanceChange>.0//&&!SonicTouchArrayX[id].octavesFlippedLastFrame
                                 )
                                                     {
                            var zound2Buffer = SonicTouchArrayX[id].zound2;
                            SonicTouchArrayX[id].zound2=SonicTouchArrayX[id].zound
                            SonicTouchArrayX[id].zound=SonicTouchArrayX[id].sound
                            SonicTouchArrayX[id].sound=SonicTouchArrayX[id].sound2
                            SonicTouchArrayX[id].sound2=zound2Buffer
                            
                            
                            
                            
   var tound2Buffer = SonicTouchArrayX[id].tound2;
   SonicTouchArrayX[id].tound2=SonicTouchArrayX[id].tound
   SonicTouchArrayX[id].tound=SonicTouchArrayX[id].xound
   SonicTouchArrayX[id].xound=SonicTouchArrayX[id].xound2
   SonicTouchArrayX[id].xound2=tound2Buffer
                            
                            
                          //  SonicTouchArrayX[id].octavesFlippedLastFrame=true
                        }
                                                     else if(octaveDistanceChange<.0 //&&!SonicTouchArrayX[id].octavesFlippedLastFrame
                                                             )
                                                     
                                                     {
                            var sound2Buffer =  SonicTouchArrayX[id].sound2
                            SonicTouchArrayX[id].sound2=SonicTouchArrayX[id].sound
                            SonicTouchArrayX[id].sound=SonicTouchArrayX[id].zound
                            SonicTouchArrayX[id].zound=SonicTouchArrayX[id].zound2
                            SonicTouchArrayX[id].zound2=sound2Buffer
                            
                            var xound2Buffer =  SonicTouchArrayX[id].xound2
                            SonicTouchArrayX[id].xound2=SonicTouchArrayX[id].xound
                            SonicTouchArrayX[id].xound=SonicTouchArrayX[id].tound
                            SonicTouchArrayX[id].tound=SonicTouchArrayX[id].tound2
                            SonicTouchArrayX[id].tound2=xound2Buffer
                           // SonicTouchArrayX[id].octavesFlippedLastFrame=true
                        }
                                                     
                else if (SonicTouchArrayX[id].octavesFlippedLastFrame)
                    {
                    SonicTouchArrayX[id].octavesFlippedLastFrame=false;
                    }
                                              */
                                                     if(isFinite(frequency)&&typeof SonicTouchArrayX[id].sound=="object"){
                            if(isFinite(frequency)&&typeof SonicTouchArrayX[id].sound=="object"){
                                SonicTouchArrayX[id].dawAMPLITUDE=touchMagnitude;//testarContinuous;//
                                SonicTouchArrayX[id].DAWfrequency=frequency;
                                SonicTouchArrayX[id].dawNOTE=touchNote*2-twistFeed;
                                
                                if(grabStar)
                                {
                                    if (
                                   (window.touchMode&&!window.muteTouchTouchVolume)
                              ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                              ||(window.touchOnlyMode&&!window.muteVoiceTouchVolume)
                                  )
                                        for(var d = 0;d<SonicTouchArray.length;d++)
                                    {
                                        SonicTouchArray[d]=refreshNoteDAW(SonicTouchArray[d]);
                                        if(bfi==null) SonicTouchArrayX=SonicTouchArray
                                            }
                                    
                                    for(var d = 0;d<DAWSonicTouchArray.length;d++)
                                    {
                                        DAWSonicTouchArray[d]=refreshNoteDAW(DAWSonicTouchArray[d]);
                                        if(bfi!=null) SonicTouchArrayX=DAWSonicTouchArray
                                    }
                                    
                                }
                                             else if (bfi!=null||
                                                      
                                                           (
                                                            (window.touchMode&&!window.muteTouchTouchVolume)
                                                       ||(!window.touchMode&&!window.muteVoiceTouchVolume)
                                                       ||(window.touchOnlyMode&&!window.muteVoiceTouchVolume)
                                                           )
                                                      )
                                             {
                                                 setSounds(frequency,soundTouchComponent,SonicTouchArrayX[id].initialAngleSound,SonicTouchArrayX[id].dawAMPLITUDE*window.touchVolume/2.,SonicTouchArrayX[id].dawAMPLITUDE, SonicTouchArrayX[id].sound2,SonicTouchArrayX[id].sound,SonicTouchArrayX[id].zound2,SonicTouchArrayX[id].zound,SonicTouchArrayX[id].xound2,SonicTouchArrayX[id].xound,SonicTouchArrayX[id].tound2,SonicTouchArrayX[id].tound);
                                             }

                                          }
                                                                   }
                                                                                              SonicTouchArrayX[id].firstMovement=false;
                                                                                              return SonicTouchArrayX;
                                           

               }
                                             
                                             
                              

    function setSounds(frequency,soundTouchComponent,initialAngleSound,volume,touchMagnitude,sound2,sound,zound2,zound,xound2,xound,tound2,tound){
                           let volumePrime=volume*((soundTouchComponent - initialAngleSound+8*pi)%(2*pi)/(2.*pi));
                           let volumeTWO =volume*(1.-(soundTouchComponent-initialAngleSound+8*pi)%(2*pi)/(2.*pi));
                          //  console.log(soundTouchComponent)
                           // console.log(volumeTWO)
                           // console.log(volumePrime)
         /*if (volumePrime==0.)
         volumePrime=.00000000001;
         else if (volumeTWO==0.)
             volumeTWO=.0000000001*/
                      
                             if(window.grabStar
                                //&&2==1
                                )
                             {
                                 let vpBuf=volumePrime
                                 volumePrime=volumeTWO
                                 volumeTWO=vpBuf
                             }
                             
                              let octaveDistance = 0
                             let octaveShift = 0;
                              if(window.radialOctaveBoost)
                              {
                                  octaveDistance = touchMagnitude*9.;
                                   octaveShift = 4;
                                  //volumePrime*=(1.-octaveDistance%1);
                                  //volumeTWO*=octaveDistance%1

                              }
                            
                              
                           /*   soniX2.osc.frequency.setValueAtTime(frequency/2.*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                              soniX.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime)
                           
                           console.log("here")
                              soniX2.gain.gain.setValueAtTime(volumePrime*(1.-octaveDistance%1),audioX.currentTime)
                              soniX.gain.gain.setValueAtTime(volumeTWO*(1.-octaveDistance%1),audioX.currentTime)
                           */
                              sound2.osc.frequency.setValueAtTime(frequency/2.*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                             sound.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                             sound2.gan.gain.setValueAtTime(volumePrime*(1.-octaveDistance%1),audioX.currentTime);
                             sound.gan.gain.setValueAtTime(volumeTWO*(1.-octaveDistance%1),audioX.currentTime);
                               if(window.radialOctaveBoost)
                               {
                                   zound.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   zound2.osc.frequency.setValueAtTime(frequency*2*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   zound.gan.gain.setValueAtTime(volumePrime*(octaveDistance%1),audioX.currentTime);
                                   zound2.gan.gain.setValueAtTime(volumeTWO*(octaveDistance%1),audioX.currentTime);
                               }
                                   xound2.osc.frequency.setValueAtTime(frequency/2.*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   xound.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   xound2.gan.gain.setValueAtTime(volumePrime*(1.-octaveDistance%1),audioX.currentTime);
                                   xound.gan.gain.setValueAtTime(volumeTWO*(1.-octaveDistance%1),audioX.currentTime);
                               if(window.radialOctaveBoost)
                               {
                                   tound.osc.frequency.setValueAtTime(frequency*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   tound2.osc.frequency.setValueAtTime(frequency*2*2**Math.floor(octaveDistance-octaveShift),audioX.currentTime);
                                   tound.gan.gain.setValueAtTime(volumePrime*(octaveDistance%1),audioX.currentTime);
                                   tound2.gan.gain.setValueAtTime(volumeTWO*(octaveDistance%1),audioX.currentTime);
                               }
                         
                                 
                         }
                                             
                                                    
                                                    let slipConstrainedTwist =0;
                                                    let slipConstrainedPI =0;
                                             
                            function bump(loops,id,x,y,SonicTouchArrayZ){
                            
                            let twistBump,twistBumpPI;
                            if(SonicTouchArrayZ[id].firstMovement)
                            {
                                twistBumpPI=slipConstrainedPI;
                                twistBump=slipConstrainedTwist
                            }
                            else
                            {
                                twistBumpPI=twistIncrementPI
                                twistBump=twistIncrement
                            }
                            
                               for(var i = 0; i<loops;i++)  {
                                   
                                   if (i==id)    {                               SonicTouchArrayZ[id].angleSound=(SonicTouchArrayZ[id].angleSound+twistBumpPI);
                                   }
                                   else  {
                                       //SonicTouchArrayZ[i].twistModulated=(SonicTouchArrayZ[i].twistModulated+twistBump+24)%24
                                       
                                        
                                        //walk
                                       SonicTouchArrayZ[i].initialAngleSound=(SonicTouchArrayZ[i].initialAngleSound-twistBumpPI);
                                     SonicTouchArrayZ[i].angleSound=(SonicTouchArrayZ[i].angleSound-twistBumpPI);
                                       
                                       
                                        // no walk
                                      /* SonicTouchArrayZ[i].initialAngleSound=(SonicTouchArrayZ[i].initialAngleSound-slipConstrainedPI-SonicTouchArrayZ[i].initialAngle+pi)%(2*pi)+SonicTouchArrayZ[i].initialAngle+pi;
                                     SonicTouchArrayZ[i].angleSound=(SonicTouchArrayZ[i].angleSound-slipConstrainedPI)
                                       */
                                       
                                      //  console.log( SonicTouchArrayZ[i].twistModulated+"TwistModulated")
                                      //  console.log( SonicTouchArrayZ[i].initialAngleSound+"initial angle"+ SonicTouchArrayZ[i].angleSound)
                                        
                                        

                                   }
                               }
                          let twisteR=(SonicTouchArrayZ[id].angleSound-SonicTouchArrayZ[id].initialAngleSound+8*pi)%(2*pi);
                            // let twisteR=(angleSound-initialAngleSound+8*pi)%(2*pi);
                               let   lastTwistSign=SonicTouchArrayZ[id].signTwist;
                               SonicTouchArrayZ[id].signTwist =Math.sign(twisteR-pi);
                               if (lastTwistSign!=SonicTouchArrayZ[id].signTwist
                                   &&(twisteR<pi/2.||twisteR>3./2.*pi)
                                   ) {
                                 //  console.log(true)
                                   SonicTouchArrayZ[id].octavesBoosted+=24*SonicTouchArrayZ[id].signTwist;
                                /*  var soniXbuffer = SonicTouchArrayZ[id].sound
                                   SonicTouchArrayZ[id].sound = SonicTouchArrayZ[id].sound2
                                   SonicTouchArrayZ[id].sound2 =soniXbuffer
                                   */
                                   console.log("HERE :"+twisteR)
                               }
                                return SonicTouchArrayZ
                           }
                                             
                                             
      function refreshNoteDAW(SonicTouchObjectD){
                           
            let twistFeed;
            let soundTouchComponent;
            if(!grabStar)
            {soundTouchComponent=SonicTouchObjectD.angleSound
            //  soundTouchComponent=(((-Math.atan2(-SonicTouchObjectD.DAWx,-SonicTouchObjectD.DAWy)*flip-SonicTouchObjectD..DAWinitialAngleSound)+8.*pi)%(2*pi)+SonicTouchObjectD..DAWinitialAngleSound);
            }
            else
            {
            soundTouchComponent=( SonicTouchObjectD.angleSound-SonicTouchObjectD.initialAngleSound)%(2*pi)+SonicTouchObjectD.initialAngleSound;
            //    soundTouchComponent=DAWarray[d].DAWangleSound
            }

            twistFeed= SonicTouchObjectD.permanentInitialTwist+SonicTouchObjectD.octavesBoosted+SonicTouchObjectD.twistModulated;
                                    let    touchNoteSpecified=   soundTouchComponent/pi/2*12;
            SonicTouchObjectD.dawNOTE=touchNoteSpecified*2-twistFeed;

                                     window.frequencySpecified = Math.pow(2.,((touchNoteSpecified-twistFeed/2.)-1.)/12.)*window.ConcertKey;
                                                 //                             console.log(frequencySpecified)
let TotalFreqDif = (window.frequencySpecified-window.lastFREQUENCyWas)
let TotalAmpDif = SonicTouchObjectD.dawAMPLITUDE-window.slidingAMP

                                                 let ch = async ()=>{
    if(Math.abs((window.lastFREQUENCyWas-window.frequencySpecified)/window.frequencySpecified)>.01)
        {
             //      let freqDif = (window.frequencySpecified-window.lastFREQUENCyWas)
                               window.lastFREQUENCyWas +=Math.abs(Math.sqrt(Math.abs(TotalFreqDif)-TotalFreqDif*TotalFreqDif+TotalFreqDif**TotalFreqDif-TotalFreqDif))/(interpolation*TotalFreqDif)///*audioAccessRate
        }                               
                               if(Math.abs((window.slidingAMP -SonicTouchObjectD.dawAMPLITUDE)/SonicTouchObjectD.dawAMPLITUDE)>.01){
 {
                    //           let ampDif = SonicTouchObjectD.dawAMPLITUDE-window.slidingAMP
                               window.slidingAMP +=Math.abs(Math.sqrt(Math.abs(TotalAmpDif)-TotalAmpDif*TotalAmpDif+TotalAmpDif**TotalAmpDif-TotalAmpDif))/(interpolation*TotalAmpDif)///*audioAccessRate
                               }
        setSounds(window.lastFREQUENCyWas,soundTouchComponent,   SonicTouchObjectD.initialAngleSound, slidingAMP*window.touchVolume/2., SonicTouchObjectD.dawAMPLITUDE, SonicTouchObjectD.sound2,   SonicTouchObjectD.sound,  SonicTouchObjectD.zound2,      SonicTouchObjectD.zound,        SonicTouchObjectD.xound2,        SonicTouchObjectD.xound,        SonicTouchObjectD.tound2,        SonicTouchObjectD.tound);
               }
    else 
        {
            setSounds(window.frequencySpecified,   SonicTouchObjectD.initialAngleSound, SonicTouchObjectD.dawAMPLITUDE*window.touchVolume/2., SonicTouchObjectD.dawAMPLITUDE, SonicTouchObjectD.sound2,   SonicTouchObjectD.sound,  SonicTouchObjectD.zound2,      SonicTouchObjectD.zound,        SonicTouchObjectD.xound2,        SonicTouchObjectD.xound,        SonicTouchObjectD.tound2,        SonicTouchObjectD.tound);
window.lastFREQUENCyWas=window.frequencySpecified;
window.slidingAMP =    SonicTouchObjectD.dawAMPLITUDE;
        }

    
return new Promise(ch())
}        
        //               setSounds(window.lastFREQUENCyWas,soundTouchComponent,   SonicTouchObjectD.initialAngleSound, SonicTouchObjectD.dawAMPLITUDE*window.touchVolume/2., SonicTouchObjectD.dawAMPLITUDE, SonicTouchObjectD.sound2,   SonicTouchObjectD.sound,  SonicTouchObjectD.zound2,      SonicTouchObjectD.zound,        SonicTouchObjectD.xound2,        SonicTouchObjectD.xound,        SonicTouchObjectD.tound2,        SonicTouchObjectD.tound);


ch()

                               return SonicTouchObjectD
           }
                          window.frequencySpecified=0.;                    
                                             
                                             let cycle=0;
var c = document.body;//document.getElementById("container")
                                 
                                 

var accelerometerX=0
var accelerometerY=0
var accelerometerZ=0
var acl = null

try{
        DeviceOrientationEvent.requestPermission(true)

 acl = new Accelerometer({ frequency: 60 });
acl.addEventListener("reading", () => {
    accelerometerX=acl.x
    accelerometerY=acl.y
        accelerometerZ=acl.z
    uniforms.coords.value.x+=accelerometerX*zoom
    uniforms.coords.value.y+=accelerometerY*zoom
         //   zoom*=acl.z

    
});


acl.start();
}
catch{console.log("no accelerometer")}



                                var pressure = 1.;
    function getPressure(event){
        if (event.pressure === 0) pressure=1;
        else if (event.pressure === 1) pressure = 1;
        else if (event.pressure === .5) pressure = 1;
        else pressure = event.pressure;
    }
                                             let cycler = 0;
                          
                                                                              var selectedConstellation=0;
var scaleCorrection = 3.5;
                                                                              function  squirglize(x,y){
                                          squirgleData[Math.round((-Math.atan2(-x,-y)+Math.PI)/(Math.PI*2.)
                                            *(uniforms.petals.value+6)
                                            *2)]=((x/minimumDimension*scaleCorrection)**2+(y/minimumDimension*scaleCorrection)**2)**.5*3./2.
                                          
                                      }

                function  grabConstellation(x,y){
                                          var min = 100000.;
                                          //cloverConstellation[1]=new THREE.Vector2(0,.5)
                                          //cloverConstellation[2]=new THREE.Vector2(0,-.5)
                                          for(var m=0;m<cloverConstellation.length;m++)
                                          {
                                              let proximity = Math.sqrt((x/minimumDimension*scaleCorrection-cloverConstellation[m].x)**2.+(y/minimumDimension*scaleCorrection-cloverConstellation[m].y)**2.)
                                              if(proximity<min){min=proximity; selectedConstellation=m;}
                                          }
                                          let f = 0;
                                          if (selectedConstellation==0)while((cloverConstellation[f].x!=0&&cloverConstellation[f].y!=0||selectedConstellation==0)&&f<cloverConstellation.length-1)
                                          {
                                              f++

                                              selectedConstellation=f;
                                          }

                }

                                                                              let cloverDistanceFromMiddle = 1;
                                                                              function followConstellation(x,y){
                                          
                    {
                        cloverConstellation[selectedConstellation].x=x*1./minimumDimension*scaleCorrection;
                        cloverConstellation[selectedConstellation].y=y*1./minimumDimension*scaleCorrection;
                        
                        cloverDistanceFromMiddle =  (cloverConstellation[selectedConstellation].x**2+ cloverConstellation[selectedConstellation].y**2)**.5
                    }
                                      
                                      }
                                                                              function setConstellation(){
                                          if(cloverDistanceFromMiddle<1./3.)
                                          {
                                              cloverConstellation.splice(selectedConstellation, 1)
                                              cloverConstellation.push(new THREE.Vector2(0.,0.));
                                          }
                                          cloverDistanceFromMiddle=1;
                                      }
                                                                              function loadData(vectors,linearArray)
                                                                              {
                                          for (var v=0;v<vectors.length;v++)
                                          {
                                              linearArray[v]=vectors[v].x;
                                              
                                              linearArray[(linearArray.length/2.)+v]=vectors[v].y;
                                          }

                                      }
                                      let hasMaximized = false
                                      let numberOfTouches = 0;
 function attachListeners(){
            c.addEventListener('pointerdown', function(e)
                               {
numberOfTouches++
                                if(!hasMaximized)
                                {
                  console.log("Go full screen? "+window.maximizeScreen)

                if(window.maximizeScreen&&(numberOfTouches>1||!touchOnlyMode))
                    {openFullscreen();
                  hasMaximized=true;
                    }
                   else if(!window.maximizeScreen)                  hasMaximized=true;

                                }

                if(typeof requestWakeLock=="function")requestWakeLock();
//console.log   ( e.srcElement.nodeName)
                if(e.srcElement.nodeName=="CANVAS"  ||
                   e.srcElement.id=="menuDivider"||window.iOS&&e.srcElement.name=="menuButton"||
                   e.srcElement.nodeName=="DIV"//for textWindow as name and id are erased
                   ){
                    
                    let touchLimit=0;
                    while (touchNumber.get(cycler)!="off"&&touchLimit<maxTouchSoundCount)
                    {
                        cycle=(cycle+1)%maxTouchSoundCount;
                        cycler=(cycler+1)%maxTouchSoundCount;
                        
                        touchLimit++;
                    }
                    
                    pressIndex.set (e.pointerId,cycler)
                    touchNumber.set(cycler,cycle)
                    getPressure(e);
                    if(!guitarMODE)
                    startSound(e);
                    else startGuitar(e);
                }
            }, false);
            c.addEventListener('pointermove', function(e) {
                if(e.srcElement.nodeName=="CANVAS"  ||
                   e.srcElement.id=="menuDivider"||window.iOS&&e.srcElement.name=="menuButton"||
                   e.srcElement.nodeName=="DIV"//for textWindow as name and id are erased
                   ){
                    let tn = touchNumber.get(pressIndex.get(e.pointerId));
                    if(typeof tn == "number"){
                        getPressure(e);
                        if(!guitarMODE)
                        {
                            if(bfi==null) followSound(e,SonicTouchArray);
                            else followSound(e,DAWSonicTouchArray);
                            
                        }
                        else followGuitar(e);
                    }
                }
                // e.stopImmediatePropagation();// e.preventDefault();
            }, false);
            
            c.addEventListener('pointerup', function(e){
                window.pointerZoom=false;
                let tn = touchNumber.get(pressIndex.get(e.pointerId));
                if(typeof tn == "number" ){
                    screenPressCoordX[tn]=0;
                    screenPressCoordY[tn]=0;
                    
                    disengageDAWpetal(tn);
                    setConstellation();

                    stopSounds(SonicTouchArray[tn])
                    stopGuitar(SonicTouchGuitarArray[tn])

                    touchNumber.set(pressIndex.get(e.pointerId),"off");

                }
                //e.preventDefault(); e.stopImmediatePropagation();
            }
                               , false);
            
            c.addEventListener('pointercancel', function(e){
                window.pointerZoom=false;
                
                let tn = touchNumber.get(pressIndex.get(e.pointerId));
                if(typeof tn == "number" ){
                    disengageDAWpetal(tn);
                    setConstellation();

                        screenPressCoordX[tn]=0;
                        screenPressCoordY[tn]=0;
                    stopSounds(SonicTouchArray[tn])
                    stopGuitar(SonicTouchGuitarArray[tn])

                    touchNumber.set(pressIndex.get(e.pointerId),"off");

                    //e.preventDefault(); e.stopImmediatePropagation();
                }
            }, false);
            
            c.addEventListener('pointerleave', function(e){
                window.pointerZoom=false;
                
                let tn = touchNumber.get(pressIndex.get(e.pointerId));
                if(typeof tn == "number"){
                   disengageDAWpetal(tn);
                    setConstellation();
                       screenPressCoordX[tn]=0;
                        screenPressCoordY[tn]=0;
                    stopSounds(SonicTouchArray[tn])
                    stopGuitar(SonicTouchGuitarArray[tn])

                    touchNumber.set(pressIndex.get(e.pointerId),"off");

                    //e.preventDefault(); e.stopImmediatePropagation();
                }
            }, false);
        }

    function disengageDAWpetal(tn){
            if(touchMagnitude<.25&&DAWnodeIndexForTouchBestFitIndex[tn]!="not set") {
                stopSounds(DAWSonicTouchArray[DAWnodeIndexForTouchBestFitIndex[tn]])
                DAWSonicTouchArray.splice(DAWnodeIndexForTouchBestFitIndex[tn], 1);
                setDAWdependantSize()
                DAWnodeIndexForTouchBestFitIndex[tn] = "not set"
            }
            bfi=null;
        }

function toRemove(){

    for(let o=0;o<maxTouchSoundCount;o++)
    {remDAW(SonicTouchArray[o]);
    }

    
    for(let o=0;o<maxTouchSoundCount;o++)
    {remGUITAR(SonicTouchGuitarArray[o]);
    }
    
    for(let o=0;o<DAWSonicTouchArray.length;o++){
       remDAW( DAWSonicTouchArray[o])
    }
remOsc(feedbackPitchsound[4])
    for(let o=0;o<4;o++)
        
      remOsc(  feedbackPitchsound[o])

        for(let o=0;o<osmdOscillators;o++){
         
           remOsc( singAlong[o] )
           remOsc( singAlong2[o])
        }
   remOsc( quietestSound )
   remOsc( quietestSound2 )
    
}