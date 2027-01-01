var THREE;
if (window.useCDN) import("three").then(module => { THREE = module })
    .catch((err) => {
        console.log(err)

        console.log("Error loading threeJS module;load old Threejs instead");
        document.getElementById("threeJSscript").src = "https://cdn.jsdelivr.net/gh/Z1X1Z/zonex_jsdelivr/three.min.js"//iOS needs a local module, so we give it this instead
    })
    .finally((err) => {    //console.log(err)
    });
else {

    console.log("load old Threejs for offline")
    document.getElementById("threeJSscript").src = "three.js";
}

const container = document.getElementById('container');

var timeSinceLastLetter=0.;
var letterIndex = 0.;



//var wordPile = "";//inheritanceFromEastToWest//
function stallTillTHREELoaded() {//this is a lurker. it waits for the three.js loader to resolve to a loaded library, then initializes the game.
    if (!runningHash && typeof THREE == "object" && document.visibilityState == "visible"
   ) {
        if (window.isTouch) {
            window.touchOnlyMode = true;
        }
        init();
    }
    else setTimeout(stallTillTHREELoaded, 10);

}//setTimeout waits for 10ms then runs stallTillTHREELoaded()
stallTillTHREELoaded();

        let b = async () => {

            await renderer.setAnimationLoop(animate)
        }

function waitForMic() {//this is a lurker. it waits for the three.js loader to resolve to a loaded library, then initializes the game.
    if (document.visibilityState == "visible"
        && (window.micOn || window.touchOnlyMode)) {
        document.getElementById("load message").innerHTML = "";

        document.getElementById("background_wrap").style = "height: 0px; width: 0px;"
        //"background-image: none;";//turn off splash!
        document.body.style = "background-color:black";

renderer.setAnimationLoop(null)     
    started = true;
   if( typeof THREE == "object")
b();
        // animate()
    }
    else {
        /*    
           if(occasionToResize==20) //don't feel like using extra power for something that hardly ever helps!
             {   onWindowResize()
                 occasionToResize=0
             }
                  occasionToResize++
            */
           
        setTimeout(waitForMic, 100);
    }

}//setTimeout waits for 10ms then runs stallTillTHREELoaded()
var occasionToResize = 0;
const dotSize = starshipSize;
   var starWitnessSizeBase = 53. / 64. * ((1. - l3) / 2. + 1.)
                    //shrinks from fullsize
                    var starnShrink = l3*l3*logStabilizationConstant;
                    var starWitnessSize = starWitnessSizeBase /1.35//shrinks from fullsize
var starWitnessSizeFULL=starWitnessSizeBase/(1+(starnShrink-1.)**2)
var coringValue = 1. / -leaf / gr;
window.pointerZoom = false;
window.zoomCageSize = window.pixelShaderSize / 4.;//radius of zoom bounding

window.uniformsLoaded = false;

//if (navigator.maxTouchPoints <1) rez = window.devicePixelRatio;//redefine resolution for desktop

var colorSound;
var colorSoundPURE;
var loopsRun = 0;
var drawSpirograph;
//vvvvbelow line partly from https://code-boxx.com/detect-mobile-device-javascript/




//key press handling vvvv


var framesLong;


function disposeArray() {

    this.array = null;

}


var zoomOutEngage = false;
var frequencies,


    testar,

    mustarD,
    star, starColors,
    starAndDots, starColorsAndDots,
    
    crownBar, crownBarColors;

                          var crownHeadBoost,timeOfCast,crownBarBoost , twoOctaves, lastTestar ;
                          if(EldersLeg>0.){

                           crownHeadBoost= Array(EldersLeg*2).fill(0);
                           timeOfCast= Array(EldersLeg*2).fill(0);
     crownBarBoost = Array(EldersLeg*2).fill(0);
     twoOctaves = Array(EldersLeg*2).fill(0);
     lastTestar = Array(EldersLeg*2).fill(0.);
     crownBarDegree = Array(EldersLeg*2).fill(.5);

                          }

let testarContinuous = [];//

var DAWstar, DAWstarColors;
let Fret = { x: null, y: null, index: null, volume: 1., note: -12 };
const loudestFret = Array(4).fill(Fret);
//uniform.

function vectorize4() {


    for (var g = 0; g < loudestFret.length; g++)loudestFret[g] = Object.assign({}, Fret);
    let fretCount;
    if (onO) fretCount = starArms
    else fretCount = 1024;

    let minDifference = 1.7;
    for (var g = 0; g < fretCount; g++)if (isFinite(mustarD[g])) {

        if (Math.abs(mustarD[g] % 24 - loudestFret[0].note % 24) > minDifference && dataArray[g] > loudestFret[0].volume) {
            {
                loudestFret[3] = Object.assign({}, loudestFret[2]);
                loudestFret[2] = Object.assign({}, loudestFret[1]);
                loudestFret[1] = Object.assign({}, loudestFret[0]);
            }

            loudestFret[0].index = g;
            loudestFret[0].volume = dataArray[g]; loudestFret[0].note = mustarD[g];
            loudestFret[0].frequency = frequencies[g];
        }

        else if (Math.abs(mustarD[g] % 24 - loudestFret[0].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[1].note % 24) > minDifference && dataArray[g] > loudestFret[1].volume) {
            {
                loudestFret[3] = Object.assign({}, loudestFret[2]);
                loudestFret[2] = Object.assign({}, loudestFret[1]);
            }
            loudestFret[1].index = g;
            loudestFret[1].volume = dataArray[g];
            loudestFret[1].frequency = frequencies[g];
            loudestFret[1].note = mustarD[g];

        }
        else if (Math.abs(mustarD[g] % 24 - loudestFret[0].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[1].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[2].note % 24) > minDifference && dataArray[g] > loudestFret[2].volume) {

            loudestFret[2].index = g; loudestFret[2].volume = dataArray[g];
            loudestFret[2].frequency = frequencies[g];
            loudestFret[2].note = mustarD[g]
        }
        else if (Math.abs(mustarD[g] % 24 - loudestFret[0].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[1].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[2].note % 24) > minDifference && Math.abs(mustarD[g] % 24 - loudestFret[3].note % 24) > minDifference && dataArray[g] > loudestFret[3].volume) {
            loudestFret[3].index = g; loudestFret[3].volume = dataArray[g];

            loudestFret[3].frequency = frequencies[g];

            loudestFret[3].note = mustarD[g];
        }
    }
    for (var g = 0; g < loudestFret.length; g++) {
        var arm = (flip * mustarD[loudestFret[g].index] + twist + 12) % 24. / 24. * pi * 2.;
        //var rpio2 = arm+pi;
        loudestNote[g] = mustarD[loudestFret[g].index] / 2.;
        loudestFret[g].x = -Math.sin(arm);//*loudestFret[g].volume;
        loudestFret[g].y = -Math.cos(arm);//*loudestFret[g].volume;

    }
}
                    var shellBoost =3.;

                                        var loopOfCulling = 0;

var loudestNote = Array(4).fill(0.)
var averagedAmp = 0;
var len = 0;
var phase = 0;
var phase2 = 0;
var colorInstant = 0.;
var updateInstant = false;
var innerSpirographFractionalSize = 0;

const bufferPortion = 2048;//should be 2048
const spirray0 = new Float64Array(bufferPortion).fill(.5);
const spirray1 = new Float64Array(bufferPortion).fill(.5);
const point = new Float32Array(bufferPortion * 3 * 2);
const pointColor = new Float32Array(bufferPortion * 4 * 2);
const adjConstant = 2.;//shouldn't be buffersize needs to be revised
var maxSamp = 0.;
var minSamp = Number.MAX_VALUE
function makeSpirograph() {
    phase = phase % (pi * 2);
    phase2 = phase2 % (pi * 2);
    len = 0;
    let adjAdjusted = pitch / 2 ** 14;
let finalPointIndex = 0;
    let lps = 0;
    let biggestSize = 0.;
    for (var m = 0; m < bufferPortion; m++) {
        phase += adjAdjusted;//spira_pitch;
        let dilation = inputData[m] / maxSamp / 2.;

/*
        let outside = (1 + dilation) / 2.;
        let inside = (1. - dilation) / 8.;
        */
/*


        let outside = (1. + dilation)/2.;
        let inside = (1. - dilation)/2.;
        var size = (outside + inputData[m] * inside);// inputData[m]/maxSamp;//.75+inputData[m]/4./maxSamp;
*/

/*
        let outside =( (1. + dilation**3.)/3.)**3.*1.5;
        let inside = ((1. - dilation**3.)*1.5)**3./3.;

*/

        let outside =( (1. + dilation**3.)/3)**3.*3;
        let inside = ((1. - dilation**3.)/3)**3.;
        var size = ((outside + inputData[m] * inside)*3);// inputData[m]/maxSamp;//.75+inputData[m]/4./maxSamp;
    //     size = ((size**3-size**2+size))
                if(biggestSize<size)biggestSize=size
        /*         
        let outside =( (1. + dilation**2.) / 2.)**2./3.*1.5;
        let inside = ((1. - dilation) )**1.5/ 8.;
        var size = (outside + inputData[m] * inside)*2.;// inputData[m]/maxSamp;//.75+inputData[m]/4./maxSamp;
    */
        spirray0[m] = -Math.sin(-phase) * size;
        spirray1[m] = -Math.cos(-phase) * size;
        if (phase > Math.PI * 2&&finalPointIndex!=0.) {
            lps++;
            phase = phase % (pi * 2);
            finalPointIndex = m
        }
        if (lps > 5)//only allow lps number of circuits
        {
            spirray0[m] = spirray0[finalPointIndex]
            spirray1[m] = spirray0[finalPointIndex]
        }
    }

    spirray0[0] = spirray0[1];
    spirray1[0] = spirray1[1];//remove line from center
     /*  if(biggestSize>4.) 
            for (var m = 0; m < bufferPortion; m++) 
        {
                  spirray0[m] = 0
                   spirray1[m] = 0
}

*/


    //                                 spirray0[bufferPortion-1]=spirray0[bufferPortion-2];
    //                                spirray1[bufferPortion-1]=spirray1[bufferPortion-2];

}
let callibratorArray = new Float32Array(1024).fill(0);
let stack12Array = new Float32Array(12).fill(0);
function build_staff(){

                let maxtwoOctaves = Number.MIN_VALUE;
                let mintwoOctaves = Number.MAX_VALUE;

                for (var g = 0; g < EldersLeg*2; g++) {
                    if (twoOctaves[g] > maxtwoOctaves) { maxtwoOctaves = twoOctaves[g]; }
                    if (twoOctaves[g] < mintwoOctaves) mintwoOctaves = twoOctaves[g];
                }
                if (maxtwoOctaves == mintwoOctaves) mintwoOctaves = 0;
                for (var g = 0; g < EldersLeg*2; g++)              
                  {
                                        let G=g;//(g + EldersLeg / 2.)%(EldersLeg*2)
                       if(maxtwoOctaves!=mintwoOctaves) lengt = ((twoOctaves[(G+EldersLeg/2.) % (EldersLeg*2)]) - mintwoOctaves) / (maxtwoOctaves - mintwoOctaves);
                        if (mintwoOctaves == twoOctaves[G % EldersLeg] || twoOctaves[G % (EldersLeg*2)] < 0.) lengt = 0.;//cull miniumum throughput
                      
                    var interpDth = 1./2./interpolation;
                     //   if(crownBarDegree[g]>.5)

                    {
                                          //  if(lengt>.5)
let fulcrum = 1.//1 is middle, .8 works well
     crownBarDegree[G] *=((((2*(crownBarDegree[G])**(crownBarDegree[G]*2-1.)
        )
        ))**(lengt*2-fulcrum))**interpDth
                //                if(G>EldersLeg) crownBarDegree[G] =0.;

     /*
    else
             crownBarDegree[g] /=(2*crownBarDegree[g])**interpDth
*/
                    }
               //     else
                    {
                                         //   if(lengt>.5)

    // crownBarDegree[g] *=((2/crownBarDegree[g])**(lengt*2-1.))**interpDth
     
  //  else
        //     crownBarDegree[g] /=(2/crownBarDegree[g])**interpDth
                    }
                    
                                        if(crownBarDegree[G]<.125)crownBarDegree[G]=.25;
                                        else if(crownBarDegree[G]>1.)crownBarDegree[G]=1.;    
                                        else if (!isFinite(crownBarDegree[G]))crownBarDegree[G]=.49;
                                       // if(g==44)crownBarDegree[g]=2

                }
}
function spiral_compress() {
    let freq = 0;
    // let freqUnInterpolated = 0;
    //let interval = 2**(13./12.)
    //let interval2 = 2**(11./12.)
    //  notesAverage = 0.;
    //  let notesAverageCOUNTER = 0.;

    const z = [...dataArray];

    testarContinuous.fill(0); testar.fill(0); mustarD.fill(0); stack12Array.fill(0.); twelveNotesData.fill(0.);
    if(EldersLeg>0.)twoOctaves.fill(0.)
    for (let n = 0; n < numberOfBins; n++) {
        //if ( z[n]>z[n-1] && z[n] > z[n+1] ){
        let d = 1.;
        if (n != 0) d = (z[n + 1] - z[n - 1]) / (z[n - 1] + z[n + 1]);
        else d = z[n + 1] / z[n];
        var nAdj = n + d * 6.;//seems like it should be times 4 for rationality, but 5 works better with continuous star, 6 seems effectively correct
        // if (Math.abs(d)<2&&isFinite(d))
      if(!isFinite(nAdj)) nAdj=n;
         freq = (((audioX.sampleRate) * (nAdj)) / numberOfBins);

        //  freqUnInterpolated = audioX.sampleRate*n/numberOfBins
        //let freqRation = freq/freqUnInterpolated;
        // if (!((freqRation>1&&freqRation<interval)||(freqRation<1.&&freqRation>interval2)))
        /*if(Math.abs(d)>1.5)
            {freq = freqUnInterpolated;
                console.log("here")
            }
                */
        //   freq = 440; //check for concert A
        var note24 = 24 * Math.log(freq / window.ConcertKey) / Math.log(2) + 49 * 2;
        if (unitTest) {
            freq = audioX.sampleRate * n / numberOfBins //ensures uses n not n adj for test
            note24 = 24 * Math.log(freq / window.ConcertKey) / Math.log(2) + 49 * 2;

            var noteToTest = (window.TIMESTAMP / 1000. + 20) % 120.
            // noteToTest =60.;
            if (Math.abs(note24 / 2. - noteToTest) <= .5//&&Math.abs(note24/2.-noteToTest)>.25
            ) {
                callibratorArray[n] = 1.; console.log(note24 / 2.);
                frequencies[n] = 1.;
                z[n] = 1
                dataArray[n] = 1


            }// test witness in pixel shader, add to setMicInputToPIXEL()
            else {
                callibratorArray[n] = .0001;
                frequencies[n] = .0001;
                z[n] = .0001
                dataArray[n] = .0001
            }
        }
        else frequencies[n] = freq;

        let toShift = 0.;
        if (uniforms.major.value <= 2) toShift = -note;
        else if (uniforms.major.value == 3) toShift = window.twist / 2.;
        //                          if(Math.round(note24/2.)%12.==0.) 

        twelveNotesData[(Math.round(note24 / 2. + toShift//+6.-flip
            + 12 * 10000)) % 12] += Math.abs(z[n]);//this is for the twelve note texture


        if (EldersLeg != 0.) testar[Math.round(note24 * EldersLeg / 24.) % EldersLeg] += Math.abs(z[n]) * radialWarp;
        
            

        if (EldersLeg > 0.) twoOctaves[Math.round((note24) * EldersLeg / 24.) % (EldersLeg*2)] += Math.abs(z[n]) * radialWarp;
        stack12Array[Math.round(note24 / 2.) % 12] += Math.abs(z[n]);
        testarContinuous[n] = Math.abs(z[n]);
        mustarD[n] = note24;
    }

    for (var g = 0; g < EldersLeg; g++)   innerFrets[g] = testar[g];

    if (window.extremeFrets && EldersLeg > 2) {

        for (var b = 0; b < EldersLeg; b++)if (testar[b] != 0.) {
                       /* if (testar[b]*totalAMP< 1.&&loopsRun>100) 
                            {
                                testar[b]=1./totalAMP
                                console.log("under one")
                            }
                                */

            testar[b] = ((1. - 1. / (testar[b]* totalAMP*2.) ** (1./2.))/2.) ** 2./2.
            //  testar[b]=(1.-1./(testar[b]*ampThresh)**(.5))**2.
            if (!isFinite(testar[b]) || testar[b] < 0.) {
                testar[b] = 0.
                console.log("woops");
            }
        }
        //    for(var b = 0; b<12; b++)if(testar[b]!=0.) stack12Array[b]=(1.-1./stack12Array[b]**(1./Math.E))**(Math.E)
    }



    const numbers = Array.from(frequencies);
const order = z;  

 sorted = numbers//thanks AnI!
  .map((value, i) => ({ value, key: order[i] }))
  .sort((a, b) => a.key - b.key)
  .map(item => item.value);

  


};
var sorted = [];
var exFactor = 2. / 3.;
var innerFrets = new Float64Array((EldersLeg > 0) ? EldersLeg : 0.);//could be refactored



const twelve = Array(12);
let binsInFingerStarWitnesses = Array(12);
if(!window.touchOnlyMode)
for (let n = 0; n < 12; n++) {
    twelve[n] = new Float32Array(10).fill(0);
    binsInFingerStarWitnesses[n] = Array(10).fill(1.)
}


let pitchHandsFingersArray = new Float32Array(10).fill(0);
let firstHandsFingersArray = new Float32Array(10).fill(0);
let secondHandsFingersArray = new Float32Array(10).fill(0);
let thirdHandsFingersArray = new Float32Array(10).fill(0);
let fourthHandsFingersArray = new Float32Array(10).fill(0);


var smoothTwelve = false;
function fiveAndSeven() {

    for (let n = 0; n < 12; n++)
        for (let m = 0; m < 10; m++) {
            twelve[n][m] = 0;

            binsInFingerStarWitnesses[n][m] = 0;
        }

    for (let m = 0; m < 10; m++) {


        pitchHandsFingersArray[m] = 0.
        firstHandsFingersArray[m] = 0.
        secondHandsFingersArray[m] = 0.
        thirdHandsFingersArray[m] = 0.
        fourthHandsFingersArray[m] = 0.
    }
    let binsInFingerP = Array(10).fill(0.);
    let binsInFinger1 = Array(10).fill(0.);
    let binsInFinger2 = Array(10).fill(0.);
    let binsInFinger3 = Array(10).fill(0.);
    let binsInFinger4 = Array(10).fill(0.);


    let finger = 0 //ranges up to <10
    let starNote = 0 //ranges up to <12
    let fingerPitch = 0.;

    for (let n = 0; n < numberOfBins; n++) {
        //mustard is in 24ths, here we want 12ths so we divide by two
        let twelfths = (mustarD[n] / 2. + 1) * radialWarp//A1 is 1 with +12
        // twelfths = 60.;
        if (twelfths >= -.5) {
            starNote = Math.round(twelfths) % (12);
            finger = Math.floor((twelfths - .5) / 12);
            // fingerPitch = Math.floor((twelfths-.5-6.)/12);
            if (finger < 10 && finger >= 0 && isFinite(finger) && isFinite(starNote) && isFinite(dataArray[n])) {

                twelve[starNote][finger] += dataArray[n]///twelfths;
                binsInFingerStarWitnesses[starNote][finger]++

                if (Math.abs(twelfths % 12. - loudestNote[0] % 12.) < .5) {
                    binsInFinger1[finger]++
                    firstHandsFingersArray[finger] += dataArray[n];
                }
                if (Math.abs(twelfths % 12. - loudestNote[1] % 12.) < .5) {
                    binsInFinger2[finger]++
                    secondHandsFingersArray[finger] += dataArray[n];
                }
                if (Math.abs(twelfths % 12. - loudestNote[2] % 12.) < .5) {
                    binsInFinger3[finger]++
                    thirdHandsFingersArray[finger] += dataArray[n];
                }
                if (Math.abs(twelfths % 12. - loudestNote[3] % 12.) < .5) {
                    binsInFinger4[finger]++
                    fourthHandsFingersArray[finger] += dataArray[n];
                }
            }
            if (finger < 10 && finger >= 0 && isFinite(finger) && isFinite(starNote)) {
                pitchHandsFingersArray[finger] += dataArray[n];
                binsInFingerP[finger] += 1.;
            }




        }
    }



    for (let n = 0; n < 12; n++)
        for (let m = 0; m < 10; m++) {
            // if(extremeFrets)      twelve[n][m]=(1.-1./(twelve[n][m]/ampThresh)**(.5))**2.

            if (binsInFingerStarWitnesses[n][m] != 0.) twelve[n][m] /= binsInFingerStarWitnesses[n][m];
            twelve[n][m]=twelve[n][m]**2
            if (!isFinite(twelve[n][m]) || twelve[n][m] < 0) twelve[n][m] = 0.;
        }

    let cutoff = 1.5;
    let cutoff2 = .5;
    let shrink = ampThresh * 255. * 6.;//32.;//255.;
    // if (zoomOutRatchetThreshold*2.<ampThresh)shrink*=ampThresh*32.;
    for (let m = 0; m < 10; m++) {
        /*
         if(extremeFrets&&0==1)    
                                        {

                                        firstHandsFingersArray[finger]=(1.-1./(firstHandsFingersArray[finger]*ampThresh)**(.5))**2.
                                        secondHandsFingersArray[finger]=(1.-1./(secondHandsFingersArray[finger]*ampThresh)**(.5))**2.
                                        thirdHandsFingersArray[finger]=(1.-1./(thirdHandsFingersArray[finger]*ampThresh)**(.5))**2.
                                        fourthHandsFingersArray[finger]=(1.-1./(fourthHandsFingersArray[finger]*ampThresh)**(.5))**2.
                                        pitchHandsFingersArray[finger]=(1.-1./(pitchHandsFingersArray[finger]*ampThresh)**(.5))**2.
                                        
                                    }
                                        */
        if (ampThresh != 0.) {


            pitchHandsFingersArray[m] /= binsInFingerP[m] * shrink
            firstHandsFingersArray[m] /= binsInFinger1[m] * shrink
            secondHandsFingersArray[m] /= binsInFinger2[m] * shrink
            thirdHandsFingersArray[m] /= binsInFinger3[m] * shrink
            fourthHandsFingersArray[m] /= binsInFinger4[m] * shrink

            if (!isFinite(pitchHandsFingersArray[m]) || (pitchHandsFingersArray[m]) < 0.)
                pitchHandsFingersArray[m] = 0.;
            if (!isFinite(firstHandsFingersArray[m]) || (firstHandsFingersArray[m]) < 0.)
                firstHandsFingersArray[m] = 0.;
            if (!isFinite(secondHandsFingersArray[m]) || secondHandsFingersArray < 0.)
                secondHandsFingersArray[m] = 0.;
            if (!isFinite(thirdHandsFingersArray[m]) || thirdHandsFingersArray < 0.)
                thirdHandsFingersArray[m] = 0.;
            if (!isFinite(fourthHandsFingersArray[m]) || fourthHandsFingersArray < 0.)
                fourthHandsFingersArray[m] = 0.;


        }
        //console.log(pitchHandsFingersArray[m])

        //for(var c = 0; c<12;c++)twelve[c][m]/= binsInFingerStarWitnesses[c][m]
        /*
        if(pitchHandsFingersArray[m]>cutoff)pitchHandsFingersArray[m]=0;
        if(firstHandsFingersArray[m]>cutoff)firstHandsFingersArray[m]=0.;
        if(secondHandsFingersArray[m]>cutoff)secondHandsFingersArray[m]=0;
        if(thirdHandsFingersArray[m]>cutoff)thirdHandsFingersArray[m]=0;
        if(fourthHandsFingersArray[m]>cutoff)fourthHandsFingersArray[m]=0;
        */
        if (pitchHandsFingersArray[m] > cutoff2) pitchHandsFingersArray[m] = cutoff2;
        if (firstHandsFingersArray[m] > cutoff2) firstHandsFingersArray[m] = cutoff2;
        if (secondHandsFingersArray[m] > cutoff2) secondHandsFingersArray[m] = cutoff2;
        if (thirdHandsFingersArray[m] > cutoff2) thirdHandsFingersArray[m] = cutoff2;
        if (fourthHandsFingersArray[m] > cutoff2) fourthHandsFingersArray[m] = cutoff2;


    }

    let pitchFingerTexture = new THREE.DataTexture(pitchHandsFingersArray, 10, 1, THREE.RedFormat, THREE.FloatType);
    pitchFingerTexture.unpackAlignment = 1
    pitchFingerTexture.needsUpdate = true;
    uniforms.pitchHandsFingers.value = pitchFingerTexture;
    uniforms.pitchHandsFingers.needsUpdate = true;

    let firstFingerTexture = new THREE.DataTexture(firstHandsFingersArray, 10, 1, THREE.RedFormat, THREE.FloatType);
    firstFingerTexture.unpackAlignment = 1
    firstFingerTexture.needsUpdate = true;
    uniforms.firstHandsFingers.value = firstFingerTexture;
    uniforms.firstHandsFingers.needsUpdate = true;



    let secondFingerTexture = new THREE.DataTexture(secondHandsFingersArray, 10, 1, THREE.RedFormat, THREE.FloatType);
    secondFingerTexture.unpackAlignment = 1
    secondFingerTexture.needsUpdate = true;
    uniforms.secondHandsFingers.value = secondFingerTexture;
    uniforms.secondHandsFingers.needsUpdate = true;




    let thirdFingerTexture = new THREE.DataTexture(thirdHandsFingersArray, 10, 1, THREE.RedFormat, THREE.FloatType);
    thirdFingerTexture.unpackAlignment = 1
    thirdFingerTexture.needsUpdate = true;
    uniforms.thirdHandsFingers.value = thirdFingerTexture;
    uniforms.thirdHandsFingers.needsUpdate = true;


    let fourthFingerTexture = new THREE.DataTexture(fourthHandsFingersArray, 10, 1, THREE.RedFormat, THREE.FloatType);
    fourthFingerTexture.unpackAlignment = 1
    fourthFingerTexture.needsUpdate = true;
    uniforms.fourthHandsFingers.value = fourthFingerTexture;
    uniforms.fourthHandsFingers.needsUpdate = true;
    //    console.log(uniforms.pitchHandsFingers.value);
}
         


const LogTwoPowerOfTwelfth = Math.log(2 ** (1. / 12.))
var AbsolutePositionX=0;
var AbsolutePositionY=0;
var trailComponents = {
    AbsolutePositionX:0,
 AbsolutePositionY:0,
 cx : new Float64Array(0).fill(0),//c is the center of the frame moved from the origin
 cy : new Float64Array(0).fill(0),
 xPerp : new Float64Array(0).fill(0),//perp is the perpendicular from c
 yPerp : new Float64Array(0).fill(0),
 trailWidth : new Float64Array(0).fill(0),
 trailTimeOfRecording : new Float64Array(0).fill(0),
 trailSegmentExpired : Array(0).fill(false),
 pitchCol : Array(0),

 trail:new Float32Array(0 * 3 * 6 * 2),
 trailColor : new Float32Array(0 * 4 * 6 * 2),
 f:0,
angle:0.,


 trailDepth : 0,
 d_x : 0, d_y : 0,

 circleX : 0., circleY : -.5,



 trailPositionAttribute:null,
 trailColorAttribute:null,
 meshTrail:null, 
 materialTrail:null,
  geomeTrail:null


}
var watershed=Array(jerseyMarathon);
         for(var w=0.; w<jerseyMarathon; w++)
   watershed[w]={}



var cx = new Float64Array(0).fill(0);//c is the center of the frame moved from the origin
var cy = new Float64Array(0).fill(0);
var xPerp = new Float64Array(0).fill(0);//perp is the perpendicular from c
var yPerp = new Float64Array(0).fill(0);
var trailWidth = new Float64Array(0).fill(0);
var trailTimeOfRecording = new Float64Array(0).fill(0);
var trailSegmentExpired = Array(0).fill(false);
var pitchCol = Array(0);

var trail = new Float32Array(0 * 3 * 6 * 2);
var trailColor = new Float32Array(0 * 4 * 6 * 2);


function setTrailSize() {
// watershed = Array(jerseyMarathon);

    for(var w=0.; w<jerseyMarathon; w++)
    {
      watershed[w]={}

       let ww = watershed[w]
    trailLength = Math.ceil(zoomFrames * trailSecondsLong);
    ww.starShipDepthInSet = (trailSecondsLong) / ((trailSecondsLong > 0) ? trailSecondsLong : 1);//base Z value
    ww.cx = new Float64Array(trailLength).fill(0);//c is the center of the frame moved from the origin
    ww.cy = new Float64Array(trailLength).fill(0);
    ww.xPerp = new Float64Array(trailLength).fill(0);//perp is the perpendicular from c
    ww.yPerp = new Float64Array(trailLength).fill(0);
    ww.trailWidth = new Float64Array(trailLength).fill(0);
    ww.trailTimeOfRecording = new Float64Array(trailLength).fill(0);
    ww.trailSegmentExpired = Array(trailLength).fill(false);
    ww.pitchCol = Array(trailLength);
    ww.trail = new Float32Array(trailLength * 3 * 6 * 2);
    ww.trailColor = new Float32Array(trailLength * 4 * 6 * 2);
    
    if (window.INITIALIZED) {
        
         if(typeof ww.geomeTrail !== "undefined"){
        scene.remove(ww.meshTrail)
      ww.geomeTrail.dispose();
    }

    ww.materialTrail = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
        ww.geomeTrail = new THREE.BufferGeometry();
        ww.geomeTrail.setAttribute('position', new THREE.Float32BufferAttribute(ww.trail, 3));
        ww.geomeTrail.setAttribute('color', new THREE.Float32BufferAttribute(ww.trailColor, 4));
        ww.geomeTrail.dynamic = true;

        ww.meshTrail = new THREE.Mesh(ww.geomeTrail, ww.materialTrail);
        scene.add(ww.meshTrail)


        ww.trailPositionAttribute = ww.geomeTrail.getAttribute('position');
        ww.trailColorAttribute = ww.geomeTrail.getAttribute('color');

        for (var n = 0; n < trailLength; n++)
            ww.pitchCol[n] = new THREE.Color()


        for (var v = 0; v < 6 * ww.trailDepth; v++)
            ww.geomeTrail.getAttribute('position').setXYZ(v, 0, 0, 0);

    ww.trailPositionAttribute =  ww.geomeTrail.getAttribute('position');
    ww.trailColorAttribute =  ww.geomeTrail.getAttribute('color');


    }
    ww.trailDepth = 0.;
    ww.f = 0;

    ww.AbsolutePositionX=0;
 ww.AbsolutePositionY=0;
}

}
setTrailSize();
var trailDepth = 0;

var d_x = 0, d_y = 0;
var staticX = 0, staticY = 0;

var circleX = 0., circleY = .0;
var cirXstart = -1., cirYstart = -1.;
var f = 0;



var pitch = -1;

var reset = 6;
var on = false;
var spirafreq = 1;
var angle = 0.;//this has nothing to do with the spin function below, it's for the pitch
function spin(f, angle) {    //https://en.wikipedia.org/wiki/Rotation_matrix
    const fxb = f[0];
    f[0] = -f[0] * -Math.cos(-angle) - f[1] * -Math.sin(-angle);
    f[1] = fxb * -Math.sin(-angle) - f[1] * -Math.cos(-angle);
    return f;
}

var aboveThreshold;
var xAdjusted=0, yAdjusted=0;
var pushBackCounter = 0;
var flatline = 1.;
const lightingScaleTrail = 72;//note range for color scheme
const lightingScaleStar = lightingScaleTrail * 2. * 2.;//convert 12 to 24 and expand by factor of 2 for a divide between the octaves of the voice (trail) and the hearing (star)
var note = 0., lastNote = 0.;
var BlackOrWhiteTrail = .5;//also for star
var BlackOrWhiteNOTE = .5
var starMajorMinor = .5;
var cloverPerimeter = 0.;

var radius = 0.;
function move() {
    if (!isFinite(coordX) ) coordX = 0.;
    if (!isFinite(coordY) ) coordY = 0.;








    if (window.FeedbackSound) {
        const feedBackReduction = 4;
        if (wadLOADED && aboveThreshold) {
            //    feedbackPitchsound[4].stop();




   //         feedbackPitchsound[4].play(  { env: { attack: 0., hold: interpolation / 60. * 2, release: FPS / 60. }, pitch: pitch, volume: (ampThresh < 1.) ? ampThresh / feedBackReduction * window.touchVolume : window.touchVolume })
 feedbackPitchsound[4].osc.frequency.setValueAtTime(pitch,audioX.currentTime)
 feedbackPitchsound[4].gan.gain.setValueAtTime((ampThresh < 1.) ? ampThresh / feedBackReduction * window.touchVolume : window.touchVolume, audioX.currentTime)
            for (var v = 0; v < 4; v++) if(isFinite(loudestFret[v].frequency)){

              //  feedbackPitchsound[v].play({
              //      env: { attack: 0., hold: interpolation / 60. * 2, release: FPS / 60. }, pitch: loudestFret[v].frequency, volume://loudestFret[v].volume
              //          1. / feedBackReduction / (4 - v) * window.touchVolume})
               feedbackPitchsound[v].osc.frequency.setValueAtTime( loudestFret[v].frequency,audioX.currentTime)
feedbackPitchsound[v].gan.gain.setValueAtTime(  1. / feedBackReduction / (4 - v) * window.touchVolume, audioX.currentTime)

            }

        }
        else if (wadLOADED) {

            //feedbackPitchsound[4].play({env:{attack: 0,                   release:0,hold:0}, pitch:0,volume:0});
            // feedbackPitchsound[4].stop();

            for (var v = 0; v < 4; v++) {
                // feedbackPitchsound[v].play({env:{attack: 0,                   release:0,hold:0},pitch:0, volume:0});
                //feedbackPitchsound[v].stop();

            }

        }
    }
    //wadaw webaudiodaw code








    lastNote = note;



          let   radius = interpolation * MR * 4. / window.pixelShaderSize;

 let reversableColor =null


function frequency2direction(pitch, riverNum,reTwist, reFlip){

    note = 12 * Math.log(pitch / window.ConcertKey) / Math.log(2) + 49;//https://en.wikipedia.org/wiki/Piano_key_frequencies
    const t = (note + twist +reTwist / 2) * flip*reFlip;
    if (isFinite(t)) angle = -(t * radialWarp);
   
   
   
   
    //angle-=1/radialWarp;
    let speedy = 0.;
    if (window.frenzy) {
        speedy = ((d_x ** 2 + d_y ** 2) ** .5)
        let rate = 108.;
        if (speedy > 1.) speedy = speedy ** (1. - rate / window.buildUp)
        if (speedy == 0.) speedy = .5
        let interpSmoothed = interpolation
        if (!on) {
            let slowDown = (1. - 1 / rate) ** (interpolation);
            if (isFinite(slowDown)) {
                d_x *= slowDown; d_y *= slowDown;
            }

            window.buildUp *= slowDown;
            if (window.buildUp < .5) window.buildUp = .5;
            if (window.buildUp > 1.) window.buildUp -= interpolation;
            //  else window.buildUp=1.;
        }
        else window.buildUp += interpolation
    }
    // console.log(window.buildUp)
    if (!isFinite(window.buildUp) || window.buildUp <= 0.) window.buildUp = 1.

     reversableColor = ((uniforms.brelued.value * angle / 12. / ((radialWarp > 0) ? radialWarp : 1)) * flip *reFlip+( twist+reTwist) / 24. * uniforms.brelued.value + 1. / 3.) % 1.;
    //if(uniforms.brelued.value==-1)reversableColor=.25-reversableColor;
    const colortone = note / lightingScaleTrail;
    colorSound.setHSL(reversableColor, 1., (colortone <= .875) ? ((colortone > .125) ? colortone : .25) : .875);//lighting {note/x} should be 120 but it's out of the vocal range
 
        
   if (on) 
        {
            
         colorSoundPURE = new THREE.Color().setHSL(reversableColor, 1., .5);
 if (riverNum <= 4  )watershed[riverNum].pitchCol[watershed[riverNum].f] = colorSoundPURE.clone();
else watershed[riverNum].pitchCol[watershed[riverNum].f] = colorSound.clone();


        }


    angle = ((angle + 6 * radialWarp) / 12.) % 1 * 2 * pi;
    if (!window.frenzy) {
        d_x = -Math.sin(-angle);
        d_y = -Math.cos(-angle);
    }

    else {

        d_x = -Math.sin(-angle) * (.5 + speedy);
        d_y = -Math.cos(-angle) * (.5 + speedy);

    }
    d_x *= flatline;
    d_y *= flatline;

    d_x *= (1. + INcreaseBoost / 2.);
    d_y *= (1. + INcreaseBoost / 2.);

    if  ( uniforms.blitz.value)
    {

  //  d_x *= window.reframe;
   // d_y *= window.reframe;

    }
    if (!isFinite(d_x)) d_x = 0;
    if (!isFinite(d_y)) d_y = 0;

//for (let d_w = 0.;d_w<watershed.length;d_w++)
    {
        watershed[riverNum].d_x=d_x
        watershed[riverNum].d_y=d_y
        watershed[riverNum].angle=angle
       /* if(d_w==0.)
        {

        watershed[d_w].d_x*=8.;
        watershed[d_w].d_y*=8.;
        }
        */
    
       }


if (//riverNum==1&&
    on && totalAMP > .000001&&isFinite(d_x)&&isFinite(radius)) {
        
if(riverNum==0)
{
    AbsolutePositionX+=d_x*radius;
    AbsolutePositionY+=d_y*radius;
}

    watershed[riverNum].AbsolutePositionX+=d_x*radius;
    watershed[riverNum].AbsolutePositionY+=d_y*radius;
}

}

if(jerseyMarathon>0.)
for (let d_w = window.riverTally+1;d_w<jerseyMarathon;d_w++)
frequency2direction(sorted[sorted.length-d_w],d_w,0.,1.)


let tributaries = 1.;

if(window.coRiver1)
    {
        frequency2direction(pitch,tributaries,0.,1.)
        tributaries++
    }

if(window.coRiver2){
    frequency2direction(pitch,tributaries,12.,1.)
    tributaries++
}
if(window.coRiver3){
    frequency2direction(pitch,tributaries,0,-1.)
    tributaries++
}

if(window.coRiver4){
    frequency2direction(pitch,tributaries,12,-1.)
    tributaries++
}

   
    frequency2direction(pitch,0,0.,1.)

    if (!isFinite(note)) note = 0.;
    uniforms.note.value = note;
    if (Math.abs(window.noteWhenDirectionSet - note) > .5 && on) {
        uniforms.upOrDown.value = Math.sign(note - window.noteWhenDirectionSet);
        window.noteWhenDirectionSet = note;
    }


    if (on) {
        uniforms.noteFrozen.value = note;
     //   colorSoundPURE = new THREE.Color().setHSL(reversableColor, 1., .5);


        const nt = Math.round(note) % 12;
        if (nt == 7 || nt == 5 || nt == 2 || nt == 0 || nt == 10) BlackOrWhiteNOTE = 0.;
        else BlackOrWhiteNOTE = 1.;


        let bwPRIMER = .125;
        starMajorMinor = (BlackOrWhiteNOTE + bwPRIMER) / (1. + bwPRIMER) / 2. + bwPRIMER * 2.;

        bwPRIMER = .5;
        BlackOrWhiteTrail = (BlackOrWhiteNOTE - bwPRIMER) / (1. - bwPRIMER);
    }
    else {
        starMajorMinor = .5;
        BlackOrWhiteNOTE = .5
        BlackOrWhiteTrail = .5;
    }

    if (!Oreo) {
        starMajorMinor = .5;

    }
    if (!window.stylusON) BlackOrWhiteTrail = .5;

    flatline = window.movementRate;
    //    if(window.movementRate<movementRateORIGINAL) flatline = 1.;



if (on && totalAMP > .000001) {


        if (uniforms.spinner.value) {


            let rotation = (Math.atan2(d_y, d_x) + Math.PI * 2 + Math.PI / 2.) % (Math.PI * 2);

            window.spinnerTwist = (-rotation / Math.PI * 12. + 12 * 12.) % 24.;
            window.twist -= window.spinnerTwist*window.flip
            uniforms.twistStar.value = (window.twist / 24. + 1.) % 1. * 2. * Math.PI;


        }



        if (shouldShowStar && touchMode) {
            uniforms.d.value.x += d_x;
            uniforms.d.value.y += d_y;
        }
        else {

            uniforms.d.value.x = d_x;
            uniforms.d.value.y = d_y;
        }


        FEEDBACKuniforms.d.value = new THREE.Vector2(d_x, d_y);
        FEEDBACKuniformsFlip.d.value = new THREE.Vector2(d_x, d_y);
    }
    if (isFinite(volume) && volume > 0) {
        d_x *= volume;
        d_y *= volume;
    }
    var spunD = [d_x, d_y];

    if (uniforms.spinner.value) spunD = spin(spunD, twist / 12. * Math.PI + Math.PI);
    //  d_x*=zoomBoost;
    //  d_y*=zoomBoost;

    if (uniforms.carousel.value != 0. && uniforms["time"].value > 0) spunD = spin(spunD, -uniforms.carousel.value * (uniforms["time"].value * uniforms["rate"].value + Math.PI) % (Math.PI * 2.));
    const d_xS = spunD[0] * interpolation;
    const d_yS = spunD[1] * interpolation;
    
    
    
    
    
        if(fromCenter>skyInterSection||(fromCenter>skyInterSection/1.5&&Math.abs(coordY) > jesusJetsThresholdY&&!(Math.abs(coordX) > jesusJetsThresholdX&&Math.abs(coordY) < jesusJetsThresholdY)))
          {
               if(!window.rezUpgradeBypass)

                wrapMovementBoost=1.
                else wrapMovementBoost=1.
          }
                
        else if (((fromCenter - zoom**(logStabilizationConstant))  > uniforms.SEVEYEStart.value && uniforms.seventhOUTside.value && uniforms.colorCombo.value <= 0.)) {
            
            if(Math.abs(coordX) < jesusJetsThresholdX&&Math.abs(coordY) < jesusJetsThresholdY)
        {
                if(!window.rezUpgradeBypass)
                wrapMovementBoost =4*l3/fromCenter**.5;
                else  wrapMovementBoost =4*l3/fromCenter**.5 
} 


                      else if (Math.abs(coordY) > jesusJetsThresholdY)
                      {

   if(!window.rezUpgradeBypass)
wrapMovementBoost=2.-Math.log(3);
                else wrapMovementBoost=wrapMovementBoost=2.-Math.log(3);

                   }
                      else if (Math.abs(coordX) > jesusJetsThresholdX)
                        {

                               if(!window.rezUpgradeBypass)

                            wrapMovementBoost=.75*l3**2
                            else   wrapMovementBoost=.75*l3**2



                        }
                        /*
                      else

                        {
                            console.log("there")
                if(!window.rezUpgradeBypass)
                wrapMovementBoost = .75*l3**2;
                else              wrapMovementBoost = .75*l3**2;
}*/
        }
            else
             wrapMovementBoost = 1;

    timeSinceLastLetter+=interpolation;
      if(GateNames.length!=0. &&on&&window.eloquence!=100)
      {
        
   if(timeSinceLastLetter>7.5)
    {
    timeSinceLastLetter=0
    letterIndex++
letterIndex=letterIndex%wordPile.length    
     letterPosition[letterIndex]=null
    letterPosition[letterIndex]=new Array(2).fill(0)
     GateNames[letterIndex].style.display="block"
    }

    for (var ii=0.; ii<wordPile.length;ii++)
    {
        letterPosition[ii][0]+= d_x*interpolation*8
        letterPosition[ii][1]+= d_y*interpolation*8
            //   GateNames[ii].style.transform = "origin(50% 50%)"
            let fs = GateNames[ii].style.fontSize
            fs=fs.slice(0,fs.length-2);
        GateNames[ii].style.transform = 
"translate("+String(( letterPosition[ii][0]+innerWidth/2.+innerWidth*2-fs/2.)%innerWidth)+"px,"
+String(( -letterPosition[ii][1]+innerHeight/2.+innerHeight*2-fs/2.)%innerHeight)+"px) "
    }
    }

    const bx = coordX + d_xS * MR * zoom * wrapMovementBoost;
    const by = coordY + d_yS * MR * zoom * wrapMovementBoost;

    preFromCenter = Math.sqrt(bx * bx + by * by);

    if (isFinite(d_x) && isFinite(d_y) && ampThresh > zoomOutRatchetThreshold && on) {
        fromCenter = preFromCenter;

        if (!TaS&&!window.touchMode//&&!DAW
        ) {
            coordX = bx;
            coordY = by;
staticX += d_xS;
            staticY += d_yS;
  
        }
    }


    // if (uniforms.Spoker.value)expandedZoomCage=4./3.
    if (!uniforms.seventhOUTside.value) {
        if (cloverPerimeter >= window.zoomCageSize * expandedZoomCage) {//adjust back in if too far from the center
            pushBackCounter += 60. / FPS;

            coordX *= window.zoomCageSize / fromCenter * expandedZoomCage;
            coordY *= window.zoomCageSize / fromCenter * expandedZoomCage;
        }
        else pushBackCounter = 0
        if (pushBackCounter > 0.) { coordX = 0; coordY = 0; }//teleport to center if continuously flying into perimeter, set to 0 for off
    }


for(let river = 0.; river<jerseyMarathon;
    river++)
{
    let wr = watershed[river]
    if (wr.trailDepth <trailLength) wr.trailDepth++;

    wr.xPerp[wr.f] = -Math.sin(-wr.angle + pi / 2) * volume * flatline;
    wr.yPerp[wr.f] = -Math.cos(-wr.angle + pi / 2) * volume * flatline;
    if (!window.flame) wr.trailWidth[wr.f] = 0;
    else wr.trailWidth[wr.f] = starshipSize;//0.;
    wr.trailTimeOfRecording[wr.f] = uniforms["time"].value-audioX.baseLatency;
    wr.trailSegmentExpired[wr.f] = false;
    if (trailSecondsLong != 0 &&// trailDepth<trailLength||
        on) {

        wr.f++;//this is the primary drive chain for the trail. it should be a global
        if (wr.f >= wr.trailDepth) wr.f = 0;
            
        wr.xAdjusted = wr.d_x * radius;
        wr.yAdjusted = wr.d_y * radius;
          /*  if(river>=1)
            {
                xAdjusted= wr.xAdjusted
                yAdjusted= wr.yAdjusted
            }
*/
        let decrement;
        if (!window.flame) decrement = radius * starshipSize;
        else decrement = -starshipSize / ((trailSecondsLong > 0) ? trailSecondsLong : 1) * interpolation * MR;
        if (isFinite(wr.d_x) && isFinite(wr.d_y) && on) for (let n = 0; n < wr.trailDepth; n++) if (!wr.trailSegmentExpired[n] && n != wr.f - 1) {
            
                  // if(river==0)
 {
                wr.cx[n] += wr.xAdjusted;
            wr.cy[n] += wr.yAdjusted;
 }
            // wr.cx[n] += wr.xAdjusted;
            //wr.cy[n] += wr.yAdjusted;
            wr.trailWidth[n] += decrement;

        }


        wr.cx[(wr.trailDepth + wr.f) % wr.trailDepth] = 0;
        wr.cy[(wr.trailDepth + wr.f) % wr.trailDepth] = 0;
                if(river>=1)

                {
        wr.cx[(wr.trailDepth + wr.f) % wr.trailDepth] = cirXstart;
        wr.cy[(wr.trailDepth + wr.f) % wr.trailDepth] =cirYstart;
                }

        wr.trailWidth[(wr.trailDepth + wr.f) % wr.trailDepth] = 0.;
    }
}

}
let camera, renderer;
let harmonicPzyghtheGeometry, harmonicPzyghtheMaterial, harmonicPzyghtheMesh;
//this section could use some naming clearing up

let mesh;
let feedbackStarshipmesh, feedbackStarshipmeshFlip;
let feedbackStarshipmaterialShader;

let materialShader;


let geometryP;








let lineMat, lineGeometry, line;
let circleGeometry, circleMaterial, circle;

let meshTrail, materialTrail, geomeTrail;
let stackMesh, stackMaterial, stackGeometry;
let numberOfMetaTriangles = 4;
let fibgeMesh = Array(numberOfMetaTriangles),
    fibgeMaterial = Array(numberOfMetaTriangles),
    fibgeGeometry = Array(numberOfMetaTriangles),
            fibgeFixedGeometry = Array(numberOfMetaTriangles);

    ;

let starMesh, starGeometry, starMaterial;
let starAndDotsMesh, starAndDotsGeometry, starAndDotsMaterial;

let crownBarMesh, crownBarGeometry, crownBarMaterial;
let DAWstarMesh, DAWstarGeometry, DAWstarMaterial;

let radialMaterial, radialLine, radialGeometry;
let starsANDwitnessesMesh, starsANDwitnessesGeometry;
let starStreamColors, starStreamPoints;//window.starCount
let starStreamMesh, starStreamMaterial, starStreamGeometry;
let scene, shaderScene, feedbackScene, feedbackSceneFlip,fibgetScene;



let FEEDBACKuniforms, FEEDBACKuniformsFlip, wipeUniforms;


var minimumDimension = Math.min(window.innerHeight, window.innerWidth);
var maximumDimension = Math.max(window.innerHeight, window.innerWidth);
var heightPX = window.innerHeight, widthPX = window.innerWidth;
var height = heightPX / minimumDimension, width = window.innerWidth / minimumDimension;

let renderTarget, cloverRenderTarget,fibgeRenderTarget;
let backBufferFlip = false;
let FeedbackrenderTarget, FeedbackrenderTargetFlipSide;


const xenOctaveFactor = 4.;
const harmonicPzyghtheVertices = new Float32Array(xenOctaveFactor * 12 * 3 * 6)
const harmonicPzyghtheColor = new Float32Array(xenOctaveFactor * 12 * 4 * 6)

const stackVertices = new Float32Array(12 * 3 * 6 * 2)
const stackColor = new Float32Array(12 * 4 * 6 * 2)

var fr = 1.;
//if (0 == 1)
var safeNumberOfFibgeTriangles = 0;
var rowsOfTrianglesToGenerate = 34;
      //  for (var fibGen = 0; fibGen <= rowsOfTrianglesToGenerate; fibGen++) {

    for (var fmt = 0; fmt < rowsOfTrianglesToGenerate; fmt++) {
                                safeNumberOfFibgeTriangles += fr

            fr += 2;

        }
    var fibgeTriangles = Array(numberOfMetaTriangles).fill(0);
    for (var kc = 0;kc<numberOfMetaTriangles;kc++)
        fibgeTriangles[kc]=safeNumberOfFibgeTriangles
  //  safeNumberOfFibgeTriangles-=fr*3

var fibgeVertices = Array(numberOfMetaTriangles)
var fibgeColor = Array(numberOfMetaTriangles)

for (var yo = 0.; yo < numberOfMetaTriangles; yo++) {
    fibgeVertices[yo] = new Float32Array(fibgeTriangles[yo] * 3 * 3)
    fibgeColor[yo] = new Float32Array(fibgeTriangles[yo] * 4 * 3)
}
const starsANDwitnessesPoints = new Float32Array(120 * 3 * 6);
const starsANDwitnessesColors = new Float32Array(120 * 3 * 6);




let xyStarParticleArray = Array();

zoomOutEngage = false;
pi = Math.PI;

function setDAWdependantSize() {

    window.dawNODES = (DAWSonicTouchArray.length)
    if (dawNODES < 0) dawNODES = 0;
    DAWstar = new Float32Array(dawNODES * 3 * 6);//Elders take EldersLeg*3*2*2 and that as it stands is always less than numberOfBins
    DAWstarColors = new Float32Array(dawNODES * 4 * 6);
    if (window.INITIALIZED) {
        scene.remove(DAWstarMesh)
        DAWstarGeometry.dispose();
        DAWstarGeometry = new THREE.BufferGeometry();
        DAWstarGeometry.dynamic = true;
        DAWstarGeometry.setAttribute('position', new THREE.Float32BufferAttribute(DAWstar, 3));
        DAWstarGeometry.setAttribute('color', new THREE.Float32BufferAttribute(DAWstarColors, 4));
        DAWstarMesh = new THREE.Mesh(DAWstarGeometry, DAWstarMaterial);
        scene.add(DAWstarMesh)
        loadAttributes();

    }
}

function setFFTdependantSizes() {
    analyser.fftSize = fftSize;
    bufferSize = fftSize;
    numberOfBins = fftSize / 2.;
    frequencies = new Float64Array(numberOfBins).fill(1);
    inputData = new Float32Array(bufferSize).fill(0);
    dataArray = new Uint8Array(numberOfBins).fill(0);
    babyBuffer = new Uint8Array(bufferSize).fill(0);
    // window.zoomOutRatchetThreshold=starSHIPVOLUMEdefaultLowVolume;//5./1024;////or 1/1024.//maybe shouldn't need to be here could be solved away

let eldersBoundUp =    (EldersLeg > 0) ? EldersLeg : 0.

    star = new Float32Array(eldersBoundUp * 3 * 2 * 3*3);//Elders take EldersLeg*3*2*2 and that as it stands is always less than numberOfBins
    starColors = new Float32Array(eldersBoundUp * 6 * 4 * 3*3);

    starAndDots = new Float32Array(numberOfBins * 3 * 3 );//Elders take EldersLeg*3*2*2 and that as it stands is always less than numberOfBins
    starAndDotsColors = new Float32Array(numberOfBins * 3 * 4 );
    
    crownBar = new Float32Array( eldersBoundUp * 3 * 2*3 );//Elders take EldersLeg*3*2*2 and that as it stands is always less than numberOfBins
    crownBarColors = new Float32Array( eldersBoundUp * 6 * 4 *3);
    
    starArms = numberOfBins;
    window.starCount = Math.ceil(starArms * 60 * secondsToEdge*1.5//*shellBoost*2.
        );
    xyStarParticleArray = Array(starCount).fill(null)
    starStreamPoints = new Float32Array(starCount * 3 * 6);
    starStreamColors = new Float32Array(starCount * 4 * 6);



    testar = new Float64Array(eldersBoundUp);
    innerFrets = new Float64Array(eldersBoundUp);

    testarContinuous = new Float64Array(starArms);
    mustarD = new Float64Array(starArms);
    if (window.INITIALIZED) {
        
        scene.remove(starMesh)
        starGeometry.dispose();
        starGeometry = new THREE.BufferGeometry();
        starGeometry.dynamic = true;
        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(star, 3));
        starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 4));
        starMesh = new THREE.Mesh(starGeometry, starMaterial);
        scene.add(starMesh)


        scene.remove(starAndDotsMesh)
        starAndDotsGeometry.dispose();
        starAndDotsGeometry = new THREE.BufferGeometry();
        starAndDotsGeometry.dynamic = true;
        starAndDotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starAndDots, 3));
        starAndDotsGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starAndDotsColors, 4));
        starAndDotsMesh = new THREE.Mesh(starAndDotsGeometry, starAndDotsMaterial);
        scene.add(starAndDotsMesh)

              shaderScene.remove(crownBarMesh)
        crownBarGeometry.dispose();
        crownBarGeometry = new THREE.BufferGeometry();
        crownBarGeometry.dynamic = true;
        crownBarGeometry.setAttribute('position', new THREE.Float32BufferAttribute(crownBar, 3));
        crownBarGeometry.setAttribute('color', new THREE.Float32BufferAttribute(crownBarColors, 4));
        crownBarMesh = new THREE.Mesh(crownBarGeometry, crownBarMaterial);
        shaderScene.add(crownBarMesh)




if(EldersLeg>0.)
{


    crownBar = new Float32Array( EldersLeg * 3 * 2*3 );//Elders take EldersLeg*3*2*2 and that as it stands is always less than numberOfBins
    crownBarColors = new Float32Array( EldersLeg * 6 * 4 *3);

     crownBarBoost = Array(EldersLeg*2).fill(0)

crownHeadBoost = Array(EldersLeg*2).fill(0);
      timeOfCast = Array(EldersLeg*2).fill(0);
                              crownBarDegree = Array(EldersLeg*2).fill(.5)
     twoOctaves = Array(EldersLeg*2).fill(0)
}
        for (var n = 0; n < EldersLeg; n++) {

            if(crownHead[n]!=0.&&typeof myVar !== 'undefined')
            {
                        crownHead[n].material.dispose();
                        crownHead[n].geometry.dispose();
                    crownHeadGeometry[n].dispose();
                    crownHeadMaterial[n].dispose();
                         crownHead[n].needsUpdate=true;

            }
    }


if(EldersLeg>0.)
{

 crownHead = Array(EldersLeg).fill(0);
 crownHeadGeometry =Array(EldersLeg).fill(0);
 crownHeadMaterial =Array(EldersLeg).fill(0);
}

 

        for (var n = 0; n < EldersLeg; n++) {

                        shaderScene.remove(crownHead[n]);

            let c = new THREE.Color;
            c.setStyle("white");
                        crownHeadGeometry[n] = new THREE.CircleGeometry(0, 24, 1);

            crownHeadMaterial[n] = new THREE.MeshBasicMaterial({ color: c });
            crownHead[n] = new THREE.Mesh(crownHeadGeometry[n], crownHeadMaterial[n]);
            //crownHead[n].position.set(polygons[n].centerX, polygons[n].centerY, -.99);
            shaderScene.add(crownHead[n]);


        }



    //  if(RockInTheWater==1||RockInTheWater==2||RockInTheWater==3) 
        scene.remove(starStreamMesh);
        starStreamGeometry.dispose();
         starStreamMesh=null;
        starStreamGeometry = new THREE.BufferGeometry();
        starStreamGeometry.dynamic = true;
        starStreamGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starStreamPoints, 3));
        starStreamGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starStreamColors, 4));
        starStreamMesh = new THREE.Mesh(starStreamGeometry, starStreamMaterial);
        scene.add(starStreamMesh);

        loadAttributes();

    }


}
function setRenderTargetSize(w, h) {
    renderTarget = new THREE.WebGLRenderTarget(w, h);
    cloverRenderTarget = new THREE.WebGLRenderTarget(w, h);
    fibgeRenderTarget = new THREE.WebGLRenderTarget(w, h);
    FeedbackrenderTarget = new THREE.WebGLRenderTarget(w, h);
    FeedbackrenderTargetFlipSide = new THREE.WebGLRenderTarget(w, h);
}

let linePositionAttribute;
let lineColorAttribute;

let starPositionAttribute;
let starColorAttribute;
let starAndDotsPositionAttribute;
let starAndDotsColorAttribute;
let crownBarPositionAttribute;

let crownBarColorAttribute;

let DAWstarPositionAttribute;
let DAWstarColorAttribute;

let starStreamPositionAttribute;
let starStreamColorAttribute;
let starStreamIndex = 0;
let harmonicPositionAttribute;
let harmonicColorAttribute;
let stackPositionAttribute;
let stackColorAttribute;
let fibgePositionAttribute = Array(numberOfMetaTriangles)
let fibgeColorAttribute = Array(numberOfMetaTriangles)

let trailPositionAttribute;
let trailColorAttribute;

let starsANDwitnessesPositionAttribute;
let starsANDwitnessesColorAttribute;


function loadAttributes() {

    linePositionAttribute = lineGeometry.getAttribute('position');
    lineColorAttribute = lineGeometry.getAttribute('color');

    stackPositionAttribute = stackGeometry.getAttribute('position');
    stackColorAttribute = stackGeometry.getAttribute('color');

    for (var go = 0.; go < numberOfMetaTriangles; go++) {
        fibgePositionAttribute[go] = fibgeGeometry[go].getAttribute('position');
        fibgeColorAttribute[go] = fibgeGeometry[go].getAttribute('color');
    }
    starPositionAttribute = starGeometry.getAttribute('position');
    starColorAttribute = starGeometry.getAttribute('color');

    starAndDotsPositionAttribute = starAndDotsGeometry.getAttribute('position');
    starAndDotsColorAttribute = starAndDotsGeometry.getAttribute('color');

    crownBarPositionAttribute = crownBarGeometry.getAttribute('position');
    crownBarColorAttribute = crownBarGeometry.getAttribute('color');

    DAWstarPositionAttribute = DAWstarGeometry.getAttribute('position');
    DAWstarColorAttribute = DAWstarGeometry.getAttribute('color');

    starStreamPositionAttribute = starStreamGeometry.getAttribute('position');
    starStreamColorAttribute = starStreamGeometry.getAttribute('color');


    harmonicPositionAttribute = harmonicPzyghtheGeometry.getAttribute('position');
    harmonicColorAttribute = harmonicPzyghtheGeometry.getAttribute('color');

for(let watt = 0.; watt<jerseyMarathon; watt++)
{
    watershed[watt].trailPositionAttribute =  watershed[watt].geomeTrail.getAttribute('position');
    watershed[watt].trailColorAttribute =  watershed[watt].geomeTrail.getAttribute('color');
}
    starsANDwitnessesPositionAttribute = starsANDwitnessesGeometry.getAttribute('position');
    starsANDwitnessesColorAttribute = starsANDwitnessesGeometry.getAttribute('color');
}
function setVectors() {
    uniforms.coordSHIFT.value = new THREE.Vector2(0, 0);
    uniforms.resolution.value = new THREE.Vector2(window.innerWidth, window.innerHeight);
    uniforms.coords.value = new THREE.Vector2(0., 0.);
    uniforms.constellationCoord.value = new THREE.Vector2(0., 0.);
    uniforms.d.value = new THREE.Vector2(0., 1. / 10000.);
    uniforms.dotCoord.value = new THREE.Vector2(0., 0.);


    uniforms.pongBallCoords.value = new THREE.Vector2(0., Date.now() % innerHeight);
    ballVectorY = (Date.now() % 2 - .5) * 2
    zoomPong(uniforms.pongBallCoords.value.x, uniforms.pongBallCoords.value.y)

    uniforms.loudestFret1.value = new THREE.Vector2(0, 0);
    uniforms.loudestFret2.value = new THREE.Vector2(0, 0)
    uniforms.loudestFret3.value = new THREE.Vector2(0, 0)
    uniforms.loudestFret4.value = new THREE.Vector2(0, 0);


}
function init() {

    for (var m = 0; m < cloverConstellation.length; m++)cloverConstellation[m] = new THREE.Vector2(0., 0.);
    for (var m = 0; m < squirgleSize; m++)uniforms.squirgleDynamic.value[m] = 0.;
    // for(var m=0;m<cloverSquirgle.length;m++)cloverSquirgle[m]=new THREE.Vector2(0.,0.)

    colorSound = new THREE.Color();
    colorSoundPURE = new THREE.Color();

    // setFFTdependantSizes();
    //setTrailSize();
    setVectors();
    setRenderTargetSize(window.innerWidth, window.innerHeight)

    renderer = new THREE.WebGLRenderer({// antialias: true,
        powerPreference: 'high-performance'//,outputBufferType:'HalfFloatType'
         });

        // renderer.getContext().powerPreference='high-performance';
     //    renderer.getContext().outputBufferType='HalfFloatType'

        //    renderer.antialias=true


    renderer.autoClear = true;//so the starship can be isolated
    renderer.setClearAlpha(0.)

    // renderer.debug.checkShaderErrors = false;
fibgetScene= new THREE.Scene();
    scene = new THREE.Scene();
    finalSceneRerenderedering = new THREE.Scene();
    feedbackScene = new THREE.Scene();
    feedbackSceneFlip = new THREE.Scene();
    shaderScene = new THREE.Scene();


    lineMat =
        new THREE.LineBasicMaterial({
            //vertexColors: true,
            color: 0xffffff,
            // opacity: .5,
            linewidth: 1.84,//ignored by some WebGLRenderer
            linecap: 'round', //ignored by WebGLRenderer
            linejoin: 'round' //ignored by WebGLRenderer
        });

    lineGeometry = new THREE.BufferGeometry();
    lineGeometry.dynamic = true;
    lineMat.dynamic = true;
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(point, 3));
    lineGeometry.setAttribute('color', new THREE.Float32BufferAttribute(pointColor, 3));
    // line = new THREE.LineSegments(lineGeometry,lineMat);
    line = new THREE.Line(lineGeometry, lineMat);

    starMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    starGeometry = new THREE.BufferGeometry();
    starGeometry.dynamic = true;
    starMesh = new THREE.Mesh(starGeometry, starMaterial);


    starAndDotsMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    starAndDotsGeometry = new THREE.BufferGeometry();
    starAndDotsGeometry.dynamic = true;
    starAndDotsMesh = new THREE.Mesh(starAndDotsGeometry, starMaterial);

    crownBarMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    crownBarGeometry = new THREE.BufferGeometry();
    crownBarGeometry.dynamic = true;
    crownBarMesh = new THREE.Mesh(crownBarGeometry, crownBarMaterial);


        for (var n = 0; n < EldersLeg; n++) {
            crownHeadGeometry[n] = new THREE.CircleGeometry(0, 24, 1);

            let c = new THREE.Color;
            c.setStyle("white");
            crownHeadMaterial[n] = new THREE.MeshBasicMaterial({ color: c });
            crownHead[n] = new THREE.Mesh(crownHeadGeometry[n], crownHeadMaterial[n]);
            //crownHead[n].position.set(polygons[n].centerX, polygons[n].centerY, -.99);
            shaderScene.add(crownHead[n]);


        }




    DAWstarMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    DAWstarGeometry = new THREE.BufferGeometry();
    DAWstarGeometry.dynamic = true;
    DAWstarMesh = new THREE.Mesh(DAWstarGeometry, DAWstarMaterial);



    starStreamGeometry = new THREE.BufferGeometry();
    starStreamMesh = new THREE.Mesh(starStreamGeometry, starMaterial);


    starsANDwitnessesGeometry = new THREE.BufferGeometry();

    starsANDwitnessesGeometry.dynamic = true;
    starsANDwitnessesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsANDwitnessesPoints, 3));
    starsANDwitnessesGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starsANDwitnessesColors, 3));
    starsANDwitnessesMesh = new THREE.Mesh(starsANDwitnessesGeometry, starMaterial);


    starStreamMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });

for(let rf = 0.; rf<jerseyMarathon; rf++)
{
    let trailBlazer = watershed[rf];
    
    trailBlazer.materialTrail = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    trailBlazer.geomeTrail = new THREE.BufferGeometry();
    trailBlazer.geomeTrail.dynamic = true;
    trailBlazer.geomeTrail.setAttribute('position', new THREE.Float32BufferAttribute(trailBlazer.trail, 3));
   trailBlazer.geomeTrail.setAttribute('color', new THREE.Float32BufferAttribute(trailBlazer.trailColor, 4));
    trailBlazer.meshTrail = new THREE.Mesh(trailBlazer.geomeTrail, trailBlazer.materialTrail);
}

    harmonicPzyghtheMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    harmonicPzyghtheGeometry = new THREE.BufferGeometry();
    harmonicPzyghtheGeometry.dynamic = true;
    harmonicPzyghtheGeometry.setAttribute('position', new THREE.Float32BufferAttribute(harmonicPzyghtheVertices, 3));
    harmonicPzyghtheGeometry.setAttribute('color', new THREE.Float32BufferAttribute(harmonicPzyghtheColor, 4));
    harmonicPzyghtheMesh = new THREE.Mesh(harmonicPzyghtheGeometry, harmonicPzyghtheMaterial);


    stackMaterial = new THREE.MeshBasicMaterial({
        opacity: 1.,
        transparent: true,
        vertexColors: true,
        // side: THREE.DoubleSide
    });
    stackGeometry = new THREE.BufferGeometry();
    stackGeometry.dynamic = true;
    stackGeometry.setAttribute('position', new THREE.Float32BufferAttribute(stackVertices, 3));
    stackGeometry.setAttribute('color', new THREE.Float32BufferAttribute(stackColor, 4));
    stackMesh = new THREE.Mesh(stackGeometry, stackMaterial);


    for (var go = 0.; go < numberOfMetaTriangles; go++) {
        fibgeMaterial[go] = new THREE.MeshBasicMaterial({
            opacity: 1.,
            transparent: true,
            vertexColors: true,
            // side: THREE.DoubleSide
        });
        fibgeFixedGeometry[go] = new THREE.BufferGeometry();
        fibgeGeometry[go] = new THREE.BufferGeometry();
        fibgeGeometry[go].dynamic = true;
        fibgeGeometry[go].setAttribute('position', new THREE.Float32BufferAttribute(fibgeVertices[go], 3));
        fibgeGeometry[go].setAttribute('color', new THREE.Float32BufferAttribute(fibgeColor[go], 4));
        fibgeMesh[go] = new THREE.Mesh(fibgeGeometry[go], fibgeMaterial[go]);
    }


    circleMaterial = new THREE.MeshBasicMaterial({
        opacity: .8,
        transparent: true
    });
    circle = new THREE.Mesh(new THREE.CircleGeometry(dotSize, 3, 0.), circleMaterial);

    radialMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    radialGeometry = new THREE.BufferGeometry()
    radialLine = new THREE.Line(radialGeometry, radialMaterial);

    loadAttributes();
    shaderScene.add(stackMesh)
    shaderScene.add(crownBarMesh)

    for (var ko = 0.; ko < numberOfMetaTriangles; ko++)
    {
                fibgetScene.add(fibgeMesh[ko])//

        /*
        if(!("brother" in window))//temporary
        scene.add(fibgeMesh[ko])//
        else 
       shaderScene.add(fibgeMesh[ko])
    */
    }
    scene.add(harmonicPzyghtheMesh)
    for (let mt = 0; mt<jerseyMarathon;mt++)
       scene.add(watershed[mt].meshTrail)
        
    shaderScene.add(line);
    //scene.add(line);
    scene.add(starMesh);    
    scene.add(starAndDotsMesh);    
    
   // scene.add(crownBarMesh);

    scene.add(DAWstarMesh);
    scene.add(starsANDwitnessesMesh)
    scene.add(starStreamMesh)

    // shaderScene.add( circle );
    // shaderScene.add(radialLine);


    FEEDBACKuniforms = THREE.UniformsUtils.merge([
        THREE.UniformsLib.lights,
        {
            STAR: { value: null },
            FIBGE: { value: null },
            EDEN: { value: null },
            eden: { value: 0 },
            loudestFret1: { value: new THREE.Vector2(0., 0.) },
            loudestFret2: { value: new THREE.Vector2(0., 0.) },
            loudestFret3: { value: new THREE.Vector2(0., 0.) },
            loudestFret4: { value: new THREE.Vector2(0., 0.) },

            volumeFret1: { value: 0. },
            volumeFret2: { value: 0. },
            volumeFret3: { value: 0. },
            volumeFret4: { value: 0. },

            resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
            d: { value: new THREE.Vector2(0., 0.) },

        }])

    FEEDBACKuniformsFlip = Object.assign({}, FEEDBACKuniforms);
    var characterCheck = 0.;
    //if(location.hash.includes("U")) characterCheck = -1;
    // else  characterCheck= Date.now()%3;

    uniforms = THREE.UniformsUtils.merge([
        THREE.UniformsLib.lights, uniforms
    ]);
    window.uniformsLoaded = true;

    materialShader = new THREE.ShaderMaterial({
        uniforms: uniforms,
        vertexShader: document.getElementById('vertexShader').textContent,
        fragmentShader: document.getElementById('fragmentShader').textContent,

    });
    geometryP = new THREE.PlaneGeometry(2, 2);
    geometryP.translate(0, 0, 0.);
    mesh = new THREE.Mesh(geometryP, materialShader);

    shaderScene.add(mesh);


    //repeat PixelShader loader for The four Rivers


    feedbackStarshipmaterialShader = new THREE.ShaderMaterial({
        uniforms: FEEDBACKuniforms,
        vertexShader: document.getElementById('vertexShader').textContent,
        fragmentShader: document.getElementById('FourRiversfragmentShader').textContent,

    });
    feedbackStarshipmesh = new THREE.Mesh(geometryP, feedbackStarshipmaterialShader);
    feedbackScene.add(feedbackStarshipmesh);

    //and now for the flip frame for the feedback buffer
    feedbackStarshipmeshFlip = new THREE.Mesh(geometryP, feedbackStarshipmaterialShader);
    feedbackSceneFlip.add(feedbackStarshipmeshFlip)


    wipeUniforms = THREE.UniformsUtils.merge([
        THREE.UniformsLib.lights,
        {
            cloverSampler: { value: null },
            resolution: { value: null }
        }
    ]);

    wipeMaterialShader = new THREE.ShaderMaterial({
        uniforms: wipeUniforms,
        vertexShader: document.getElementById('vertexShader').textContent,
        fragmentShader: document.getElementById('wipeFragmentShader').textContent,

    });
    wipeStarshipMesh = new THREE.Mesh(geometryP, wipeMaterialShader);
    finalSceneRerenderedering.add(wipeStarshipMesh);
        for (let nn = 0; nn < jerseyMarathon; nn++) 
    for (let n = 0; n < trailLength; n++) 
        watershed[nn].pitchCol[n] = new THREE.Color()
    

    window.INITIALIZED = true;
    setDAWdependantSize();

    setFFTdependantSizes();
    setTrailSize();

    setDynamicSampler2ds();
         if(!window.rezUpgradeBypass)    renderer.setPixelRatio(wingsOfRighteousness2);
        else    renderer.setPixelRatio(rez);

        if(window.reZSet&&!window.rezUpgradeBypass)   renderer.setPixelRatio(rez);



    onWindowResize();
    adjustThreeJSWindow();
    container.appendChild(renderer.domElement);//engage THREEJS visual out
    //if(renderer.hasFeatureAsync())
    //renderer.compile(scene).then(() => {
    // Code to execute after shaders are compiled
    //});
    //renderer.setAnimationLoop(bootShaders);
    /*
    
        renderer.compile(  scene, camera );
        renderer.compile(  shaderScene, camera );
        renderer.compile(  feedbackScene, camera );
        renderer.compile(  feedbackSceneFlip, camera );
    */
       
        if(!(!window.starClover&&window.blankBackground))
        {
   animate();

    scene.background = null;//to make logo visible again if blank background

   if(!("brother" in window))
   {
        renderer.render(  scene, camera );
        renderer.render(  shaderScene, camera );
        renderer.render(  feedbackScene, camera );
        renderer.render(  feedbackSceneFlip, camera );

           }
    else        renderer.render(scene, camera);
     if(!window.rezUpgradeBypass&&!window.reZSet) 
     {
            renderer.setPixelRatio(window.devicePixelRatio/Number(piE)*root2);
        }
    }
    renderer.clear();
    document.getElementById("load message").innerHTML = "Loaded, press to open!";

    waitForMic()

}
var started = false;
window.INITIALIZED = false;

function loadFrequencyTextures() {
    let radialIncrements = Math.max(window.innerHeight, window.innerWidth);
    uniforms.radialIncrements.value = radialIncrements
    let radialAMP = new Float32Array(radialIncrements).fill(0.);
    let bin;
    // console.log(radialIncrements)
    let shrunKey = ConcertKey
    if(isFinite(shrunKey))while(shrunKey>2)shrunKey/=2.;
    if (numberOfBins > 5) {
        for (var ts = 0.; ts < radialIncrements; ts++) {
            let angleb = ts * 1. / radialIncrements;
            // if(Math.round(angleb*12.)==0.)
            for (var y = 0; y < 15; y++) {

                let frequency = 2 ** (angleb + y) * shrunKey;
                bin = Math.round(frequency * numberOfBins / audioX.sampleRate);
                //             freq =((( audioX.sampleRate)*(nAdj))/numberOfBins);
               // if(Math.round(angleb)%12==1)
            //    if(y==5)console.log(bin)

                if (bin < numberOfBins ) {
                    if (isFinite(dataArray[bin])) radialAMP[ts] += dataArray[bin]*(bin/numberOfBins)**(1./3.)*6.421;
                }
              //  else console.log(y)
            }
        }
        for (var ts = 0; ts < radialIncrements; ts++)radialAMP[ts] /= 255.;
        // console.log(bin)

        //console.log(radialAMP[100])
        let radFreTexture = new THREE.DataTexture(radialAMP, radialIncrements, 1, THREE.RedFormat, THREE.FloatType);
        radFreTexture.unpackAlignment = 1
        radFreTexture.needsUpdate = true;
        uniforms.radialFrequenciesSummed.value = radFreTexture;
        uniforms.radialFrequenciesSummed.needsUpdate = true;
    }

}
function setDynamicSampler2ds() {
    let omniTexture = new THREE.DataTexture(omniData, 40, 1, THREE.RedFormat, THREE.FloatType);
    omniTexture.unpackAlignment = 1
    omniTexture.needsUpdate = true;
    uniforms.omniDynamic.value = omniTexture;
    uniforms.omniDynamic.needsUpdate = true;


    let coreTexture = new THREE.DataTexture(coreData, 40, 1, THREE.RedFormat, THREE.FloatType);
    coreTexture.unpackAlignment = 1
    coreTexture.needsUpdate = true;
    uniforms.coreTextureSampler.value = coreTexture;
    uniforms.coreTextureSampler.needsUpdate = true;


    loadData(cloverConstellation, constellationData);//defined in wad, transfers from Vector2 to array
    /* let constellationTexture = new THREE.DataTexture( window.constellationData, window.constellationSize, 2,THREE.RedFormat,THREE.FloatType);
    // console.log(constellationTexture)
     constellationTexture.unpackAlignment=1
     constellationTexture.needsUpdate=true;
     uniforms.constellationDynamic.value=constellationTexture;
     uniforms.constellationDynamic.needsUpdate = true;
    // console.log(uniforms.constellationDynamic)
     
    // loadData(cloverSquirgle,squirgleData);//defined in wad, transfers from Vector2 to array
     let squirgleTexture = new THREE.DataTexture( window.squirgleData, window.squirgleData.length, 1,THREE.RedFormat,THREE.FloatType);
    // console.log(constellationTexture)
     squirgleTexture.unpackAlignment=1
     squirgleTexture.needsUpdate=true;
     uniforms.squirgleDynamic.value=squirgleTexture;
     uniforms.squirgleDynamic.needsUpdate = true;*/
    uniforms.constellationDynamic.value = cloverConstellation;
    uniforms.squirgleDynamic.value = squirgleData;


}
var nyquistFilter = true;
function setMicInputToStarPIXEL() {
    if (!touchMode//&&!DAW
        || (window.shouldShowStar)) {

        let withinMaxsafeSizeBins = (numberOfBins <= 2 ** 13)//(EldersLeg<=682);
        let withinMaxsafeSizeFFT = (fftSize <= 2 ** 13)//(EldersLeg<=682);
        uniforms.sampleRate.value = audioX.sampleRate;
        uniforms.fftSize.value = analyser.fftSize;
        uniforms.nyq.value = audioX.sampleRate / analyser.fftSize;

        //console.log(nyq)
        if (withinMaxsafeSizeBins) {
            let size = (withinMaxsafeSizeBins) ? numberOfBins : 1;
            let dataArrayBuffer = new Float32Array(size).fill(0.);


            for (var x = 0; x < numberOfBins; x++)if (isFinite(dataArray[x])) dataArrayBuffer[x] = dataArray[x] / 255.;


            // callibratorArray //dataArrayBuffer
            let micThrough = null;
            if (unitTest) micThrough = callibratorArray;
            else micThrough = dataArrayBuffer;
            let micTexBuf = new THREE.DataTexture(micThrough, size, 1, THREE.RedFormat, THREE.FloatType);
            micTexBuf.needsUpdate = true;

            uniforms["micIn"].value = micTexBuf;
            uniforms.micIn.needsUpdate = true;

        }
        if (withinMaxsafeSizeFFT) {
            let size = (withinMaxsafeSizeFFT) ? fftSize : 1;

            let inputDataBuffer = new Float32Array(size).fill(0.);

            for (var x = 0; x < fftSize; x++)inputDataBuffer[x] = inputData[x];



            let RAWaudioTexBuf = new THREE.DataTexture(inputDataBuffer, size, 1, THREE.RedFormat, THREE.FloatType);
            RAWaudioTexBuf.needsUpdate = true;

            uniforms["audioBuffer"].value = RAWaudioTexBuf;
            uniforms.audioBuffer.needsUpdate = true;
        }










    }
    else {
        //uniforms["volume"].value = 0.;

        uniforms["audioBuffer"].value = null;
        uniforms.audioBuffer.needsUpdate = true;

        uniforms["micIn"].value = null;
        uniforms.micIn.needsUpdate = true;

    }

    //console.log(uniforms.micIn.value[0])

}

let bottomOfScreenHeight = 0;
let correlationForTextX = 0;
let correlationForTextY = 0;
let maxToMin = 1;
function setTwelveNotes() {
    if (!touchMode//&&!DAW
        || (window.shouldShowStar)) {
        var maxNoteAmp = Number.MIN_VALUE;
        var minNoteAmp = Number.MAX_VALUE;


        for (var g = 0; g < 12; g++) {
            if (isFinite(twelveNotesData[g])) {
                if (twelveNotesData[g] > maxNoteAmp) maxNoteAmp = twelveNotesData[g];
                if (twelveNotesData[g] < minNoteAmp) minNoteAmp = twelveNotesData[g];
            }
        }
        if (maxNoteAmp == minNoteAmp) minNoteAmp = 0;
        for (var g = 0; g < 12; g++) {

            twelveNotesData[g] = (twelveNotesData[g] - minNoteAmp

            ) / (maxNoteAmp - minNoteAmp);

        }

        let twelveTexBuffer = new THREE.DataTexture(window.twelveNotesData, 12, 1, THREE.RedFormat, THREE.FloatType);
        twelveTexBuffer.needsUpdate = true;
        uniforms["twelveNotesTex"].value = twelveTexBuffer;
        uniforms.twelveNotesTex.needsUpdate = true;
    }
    else {

        uniforms["twelveNotesTex"].value = null;
        uniforms.twelveNotesTex.needsUpdate = true;
    }

}
let screenRatio = 1.;
function adjustThreeJSWindow() {

    renderer.setSize(widthPX, heightPX);
    if (streaming) {
        video.setAttribute("width", window.innerWidth);
        video.setAttribute("height", window.innerHeight);

        videoCanvas.setAttribute("width", window.innerWidth);
        videoCanvas.setAttribute("height", window.innerHeight);
    }

    uniforms.resolution.value = new THREE.Vector2(widthPX, heightPX);

    FEEDBACKuniforms.resolution.value = new THREE.Vector2(widthPX, heightPX);
    wipeUniforms.resolution.value = new THREE.Vector2(widthPX, heightPX);
    minimumDimension = Math.min(widthPX, heightPX);
    maximumDimension = Math.max(widthPX, heightPX);
     screenRatio = maximumDimension/minimumDimension

    setRenderTargetSize(widthPX, heightPX);
    height = heightPX / minimumDimension;
    width = widthPX / minimumDimension;
    maxToMin = Math.max(height, width) / Math.min(height, width);

    camera = new THREE.OrthographicCamera(-width, width, height, -height, 1, -1);


}
function onWindowResize() {
uniforms.smush.value = minimumDimension/maximumDimension*smushFactor;
    if (!sheetTranslucent && "osmd" in window && osmd != null) {
        correlationForTextY = document.getElementById("osmdCanvas").offsetHeight + document.getElementById("textWindow").offsetHeight
        bottomOfScreenHeight = correlationForTextY;
    }
    else { correlationForTextY = 0; bottomOfScreenHeight = 0 }
    if (((((document.getElementById("reader").value == 0 && readerSet) || (bibleWithText))) || mobile) && window.BibleON == 0)

        correlationForTextX = document.getElementById("Bible").offsetWidth * .5
    else correlationForTextX = 0.;
    heightPX = window.innerHeight - correlationForTextY;
    widthPX = window.innerWidth - correlationForTextX;

    mf = (Math.max(heightPX, widthPX) / Math.min(heightPX, widthPX));//advantage of translation over zoom (right?)
    MR = mf / zoomFrames;
    //  if(BibleON==0)document.getElementById("Bible").height=window.innerHeight/-leaf;

    if ("osmd" in window && osmd != null) {
        osmd.width = widthPX;
        osmdResize();//osmdResize defined in fileSelectAndLoadOSMD.js
    }

    if (INITIALIZED) adjustThreeJSWindow();
    resizeMessage()
    //menuBoxes declared in manny.html
    let numberOfColumns = Math.round(widthPX / heightPX * 4.)
    for (var box = 0.; box < menuBoxes.length; box++)menuBoxes[box].style.columnCount = numberOfColumns;
    rezBox.style.columnCount = 2;//this is a bit repetitious
    scoreBox.style.columnCount = 4;//this is a bit repetitious
    let numberInputElements = document.getElementsByClassName("num")
    for (var n = 0; n < numberInputElements.length; n++)
        numberInputElements[n].style.width = widthPX / (numberOfColumns + 1.) + "px";

}
window.addEventListener('resize', onWindowResize, false);
window.addEventListener("orientationchange", onWindowResize, false);


let lastTime = 0.;
let ticker = 0;
// window.FPS=60; //declared in hotkeys
let fpsSET = 0;
const interval = 250.;//sample window of FPS meter for FPS frame averaging, think 1000/FPS. 1 is more or less off. Used to keep off jitter. Think 200ms maybe
let elapsedTimeBetweenFrames = 0.;
let lastPitch = 1;

let lastFrameTime = 0.;
let interpolation = 1.;
let finalAverageAmp = 1.;
let averageFrameTotalAmp = [];

let lastVolume = 1.;
function setZoomRate() {
    let volumeProcessed = (volume / lastVolume) ** .5;//should be volume not volumeBoosted
    if (!on || !isFinite(volumeProcessed)) volumeProcessed = 1.;

    if (zoomRate > 0) return Math.E ** (Math.log(.5) / zoomFrames * zoomRate * interpolation * (volumeProcessed));//the square root of volume is to make it grow slower than in d_xy
    else return 0;
}


let cloverSuperCores = 0;
var singleHyperCoreDepth = 54.;//240/54=4.44444444.. I like this, also 240/48 = 5 that's okay too, since the 60th core is kindof gone to the hypercore dot
let expandedZoomCage = 1.;
let verticalStretch = 1.;


function infinicore() {

    if (zoom <= 1. / 2. ** (singleHyperCoreDepth + 3)) {
        let lastCoord = coordX
        zoom *= 2. ** (singleHyperCoreDepth); coordY *= 2. ** (singleHyperCoreDepth); coordX *= 2. ** (singleHyperCoreDepth);
        fromCenter *= 2. ** (singleHyperCoreDepth);
        preFromCenter *= 2. ** (singleHyperCoreDepth);
        lastZoom *= 2. ** singleHyperCoreDepth;

        cloverSuperCores++;

    }
    if (cloverSuperCores < 0.) cloverSuperCores = 0.;

    if (zoom > 1. / 2 ** 2 && cloverSuperCores > 0) {
        zoom /= 2. ** singleHyperCoreDepth;
        if (zoom < 1.&&!(uniforms.SEVEYEStart.value<fromCenter&&fromCenter/ zoom ** .5< uniforms.SEVEYEStart.value)
&&!(fromCenter>skyInterSection)) {
            coordY /= 2. ** singleHyperCoreDepth; coordX /= 2. ** singleHyperCoreDepth;
            fromCenter /= 2. ** singleHyperCoreDepth;
            preFromCenter /= 2. ** singleHyperCoreDepth;
        }
        else {
            
            while (zoom > 1. && isFinite(zoom)) zoom /= 2.;
       if(fromCenter < 2. / 3.) 
        {triggerRailSet=false
     zoom /= 2.;
        }

            while (fromCenter < 2. / 3.&&isFinite(fromCenter)&&fromCenter>0) {
                coordY *= 2.
                coordX *= 2.
                fromCenter *= 2.
                preFromCenter *= 2.;

            }


        }
        lastZoom /= 2. ** singleHyperCoreDepth;
        cloverSuperCores--;


    }
//shallow depths
    if (("brother" in window &&zoom < 1 / 2. ** 14 && fromCenter / zoom < 1.5 && uniforms.colorCombo.value <= 0)||(!("brother" in window)&&uniforms.seventhEYE.value == 3. && zoom < 1 / 2. ** 4.5 && fromCenter / zoom < 1.5 && uniforms.colorCombo.value <= 0)) {
        zoom *= 2.;
        coordX *= 2.;
        coordY *= 2.;
        fromCenter *= 2.;
        preFromCenter *= 2.;
        lastZoom *= 2.;
    }

    if (!isFinite(cloverSuperCores)) {
        cloverSuperCores = 0;
        zoom = 1.;
    }





    if (ONbypass || (on &&
        zoom < 1.)) preserveOuterCore = true;
    else preserveOuterCore = false

    expandedZoomCage = 1;
    if (uniforms.Spoker.value) expandedZoomCage *= 2.
    if (uniforms.continuumClover.value) expandedZoomCage /= 1.5

    else expandedZoomCage = 1.;//logic here seems choppy

    if (uniforms.nGenesis > 0.) verticalStretch *= 2.;
    if (uniforms.polyNomialStretch.value) expandedZoomCage *= 4. / 3.;
    if ((!uniforms.seventhOUTside.value &&
        cloverPerimeter >= zoomCageSize * expandedZoomCage || zoom >= 1.
    ) && !zoomOutEngage && uniforms.MetaCored.value && !(preserveOuterCore)) {
        coordX = (coordX / 2.) % 1.; coordY = (coordY / 2.) % 1.; zoom = (zoom / 2.) % 1.;
        if (window.cycleCores) uniforms.upCoreCycler.value = (uniforms.upCoreCycler.value - 1) % 60;//this is for the heart to expand and contract//does modulo -60%60=0?-0 it seems
        else uniforms.upCoreCycler.value = 0.;
    }
}




let preserveOuterCore = true;

window.railX = 0.
window.railY = 0.;
window.railZ = 0.;
window.railC = 0.;

window.lastRailX = 0.
window.lastRailY = 0.;
window.lastRailZ = 0.;
window.lastRailC = 0.;
var triggerRailSet = false
const zoomCap32 = .000001;
const skyInterSection = 2**8/3.
const jesusJetsThresholdX =3*3*3;
const jesusJetsThresholdY = 3*3*3/logStabilizationConstant;
const jesusJetsThreshold = 3*3*3*Math.log(3);
const upperJesusJets = 2**63/3.;
    var magnifier = 2;
    var unreDilate=false
     if(unreDilate)zoomRate*=magnifier
    var zoomee = 1
function zoomRoutine() {
    /*
    let sealBoost = 0.
    if(!window.superseal)sealBoost=4.;
*/
let jesusJetsBoost = 0;
if(zoom>2**64)
    {zoom=1.;
        coordX=0.;
        coordY=0.

    }
            if ((Math.abs(coordX) > jesusJetsThresholdX||Math.abs(coordY) > jesusJetsThresholdY)&&fromCenter<skyInterSection)
            {
                jesusJetsBoost+=4;
            }
                
    var metaDepth = (!dupered) ? zoomCap32 : zoomCap32 ** 2;//due to pixelization limits
    
     if(fromCenter>upperJesusJets&&("brother" in window))
        {
            metaDepth=metaDepth*2**(1./fromCenter);
        }
             else if(fromCenter>skyInterSection/2.&&fromCenter<skyInterSection*skyInterSection/4.&&("brother" in window))
                {
                    metaDepth=metaDepth*2**(1./fromCenter+10.);
                }

     else if(fromCenter>skyInterSection)metaDepth=metaDepth*2**(3.+1./fromCenter);
    else if (seventhOUTside && (fromCenter - zoom) * (1. - zoom) > uniforms.SEVEYEStart.value) {
        metaDepth = metaDepth * 2 ** (uniforms.SEVEYEpow.value / (coordX ** 2 + coordY ** 2) ** .5 + 3 - uniforms.squeezeN.value + 1-jesusJetsBoost)
 
    }
    else if (seventhOUTside && fromCenter * (1. - zoom) - zoom ** .5 > (uniforms.SEVEYEStart.value - 1. / 2 ** uniforms.SEVEYEpow.value * uniforms.SEVEYEpow.value / 2.))
        metaDepth = metaDepth * 2 ** (uniforms.SEVEYEpow.value + 1.)
    else if (uniforms.seventhEYE.value == 3. && uniforms.jubileyes.value != 0. && fromCenter < 1. / 3.)
        metaDepth *= 2**.5;

    let zoomCone = metaDepth * fromCenter;
    if (uniforms["colorCombo"].value == 16) zoomCone /= 1.33333333 / 2.;
    if (zoom >= 1.&&(fromCenter<skyInterSection||zoom>=fromCenter*.5)&&(fromCenter<upperJesusJets&&("brother" in window)||zoom>=fromCenter/4))//could work as one (also below) but my phone was partially crashing on continuum clover zoomout
        zoomOutEngage = false;
    ZR=setZoomRate();
 
    // ZR=ZR**(zoom/(magnifier))

 
 
   // ZR=ZR**(zoom**magnifier*magnifier)//really rather stable!
 
 
 
    // ZR=ZR**(zoom/((magnifier-1)**2+1))

if(unreDilate)ZR=ZR**(zoom**((magnifier-1.)**(magnifier-1))/magnifier)
 //  ZR=ZR**(zoom/(magnifier**2/2)) works pretty well at magnifier 4
//    ZR=ZR**(zoom/2.**((magnifier-1)))


   if (!isFinite(ZR)) ZR = 1;
    if (!zoomAtl41 && !zoomOutEngage && zoomRate > 0.) {
        if ((zoom > zoomCone && ampThresh > zoomOutRatchetThreshold && (on && !window.touchMode)) || xTouch + yTouch != 0) zoom *= ZR ** ((1. + INcreaseBoost) * zoomBoost);
      else   if (fromCenter>upperJesusJets&&("brother" in window)&&zoom>fromCenter*16){
            zoom = zoomINITiaLizer;
            lastZoom = zoomINITiaLizer;
            coordX = 0.;
            coordY=0.;
        }

        else if (uniforms.MetaCored.value ||(zoom < 1.||
//||(fromCenter<skyInterSection&&uniforms.SEVEYEStart.value<fromCenter&&fromCenter/ zoom ** .5> uniforms.SEVEYEStart.value)||
(fromCenter>skyInterSection&&zoom<fromCenter*.5))) {
            zoom /= ZR;
            if (center) { coordX *= ZR * 2. / 3.;; coordY *= ZR * 2. / 3.; }
        }
        //        uniforms.SEVEYEStart.value=1.75+(zoom/fromCenter)**.5*fromCenter;
    }

    //.000000000000000000000001
    if (zoom < zoomCone || (zoom < 1. / 2 ** singleHyperCoreDepth * metaDepth &&
        cloverSuperCores < -.5)
    ) {
        zoomOutEngage = true;
                    triggerRailSet = true

    }
    if (zoomOutEngage == true) {
        if (triggerRailSet) {
            window.railX = window.lastRailX
            window.railY = window.lastRailY
            window.railZ = window.lastRailZ
            window.railC = window.lastRailC
        }
        triggerRailSet = false;
        zoom *= 1.5 / ZR;
    }
    window.lastRailX = window.coordX
    window.lastRailY = window.coordY
    window.lastRailZ = window.zoom
    window.lastRailC = uniforms["upCoreCycler"].value

    //  if(zoom<1./2**singleHyperCoreDepth*metaDepth)zoom = 1.;





    if (uniforms["MetaCored"].value) {

        var precores = .25 / Math.log(.5);
        //if(clvrVariant4&&cloverSlide) precores=precores-1./Math.log(.5);
        //else if(clvrVariant4)precores=0.;

        if (refactorCores != 1.) precores = -.0;
        var equilibriator = 1.;

        uniforms["centralCores"].value = Math.log(zoom) / -Math.log(2) + precores;
        // if(uniforms[ "morph" ].value!=0.)uniforms[ "centralCores" ].value*=3./2.;//stabilize morph dance collaboration

        uniforms["externalCores"].value = uniforms["centralCores"].value / 1.5 + Math.log(fromCenter) * logStabilizationConstant;
        ;

    }
//if(on)zoom*=setZoomRate()

    zoomee = zoom;
  
if(unreDilate)  zoomee=Math.pow(.5,(Math.log(zoom)/Math.log(2))**(magnifier));
uniforms.zoomie.value=zoom;


}



function zoomPong(BallCoordsx, BallCoordsy) {//this could be done with algebraic intercepts too, but that's harder
    let VectorY = ballVectorY
    let isFinished = false;
    let diag = 1;//higher values reduce precision of trace
    while (!isFinished) {
        BallCoordsx += diag * ballVectorX;//-.1*ballVectorX;//
        BallCoordsy += diag * VectorY//=d_y/minimumDimension*50;//0.;/

        if (BallCoordsx > innerWidth) {
            isFinished = true;
        }
        else if (BallCoordsx < 0) {
            isFinished = true;
        }

        if (BallCoordsy < 0) {
            VectorY *= -1.;
            BallCoords = 0

        }
        else if (BallCoordsy > innerHeight) {
            VectorY *= -1.;
            BallCoordsy = innerHeight

        }

    }
    uniforms.pongIntercept.value = BallCoordsy

}





function pongRoutine(x, y) {
    let diag = (uniforms.resolution.value.x ** 2 + uniforms.resolution.value.y ** 2) ** .5 * window.movementRate * interpolation / 60. / 5.;
    uniforms.pongBallCoords.value.x += diag * ballVectorX;//-.1*ballVectorX;//
    uniforms.pongBallCoords.value.y += diag * ballVectorY//=d_y/minimumDimension*50;//0.;//
    let xEdge = widthPX;
    let yEdge = heightPX;
    let paddleStrikePosition = (uniforms.pongBallCoords.value.y /
        uniforms.resolution.value.y - ((uniforms.noteFrozen.value * flip + twist / 2.) + 12 * 100) % 12. / 12. + 13. / 12.) % 1;
    let paddleHitBall = (paddleStrikePosition < 2. / 12.);
    if (uniforms.pongBallCoords.value.x > xEdge) {
        if (paddleHitBall) {
            uniforms.pongBallCoords.value.x = xEdge;
            ballVectorX *= -1
            ballVectorY =//Math.sign(ballVectorY)*
                (paddleStrikePosition * 12. - 1);

        }
        else uniforms.pongBallCoords.value.x = 0.

        zoomPong(uniforms.pongBallCoords.value.x, uniforms.pongBallCoords.value.y)

    }
    else if (uniforms.pongBallCoords.value.x < 0) {
        if (paddleHitBall) {
            uniforms.pongBallCoords.value.x = 0;
            ballVectorX *= -1
            ballVectorY =//Math.sign(ballVectorY)*
                (paddleStrikePosition * 12. - 1);


        } else uniforms.pongBallCoords.value.x = xEdge

        zoomPong(uniforms.pongBallCoords.value.x, uniforms.pongBallCoords.value.y)

    }

    if (uniforms.pongBallCoords.value.y < 0) {
        ballVectorY *= -1.;
        uniforms.pongBallCoords.value.y = 0

    }
    else if (uniforms.pongBallCoords.value.y > yEdge) {
        ballVectorY *= -1.;
        uniforms.pongBallCoords.value.y = yEdge

    }


}


let thisChunk = 0, lastChunk = 0;
let vibrateArray = Array();
let error;
function mcphrth() {
    if (window.haptic) {
        let vibrateArrayNew = [];
        let vibFreq = 51.9130871975 * 2. ** ((note + 24) % 48. / 12.);//51.9130871975=440*2^(-1/12)/8
        if (on) {
            for (var t = 0; t < 4; t++) {
                vibrateArrayNew.push(vibFreq);
                vibrateArrayNew.push(vibFreq);
                vibrateArrayNew.push(vibFreq);
                vibrateArrayNew.push(vibFreq);
            }
        }
        else {
            vibrateArrayNew.push(0);
            vibrateArrayNew.push(1);
        }
        thisChunk = 0.;

        try { error = navigator.vibrate(vibrateArrayNew); }
        catch (e) { error += e; }

        setTimeout(mcphrth, vibFreq * 2.);// may work on touch instead of recursive calls which seems to bug
    }
}
//this doesn't work, and it only would work on android not on firefox

var volume = 1;
var skipNext = false;
var lvs;

let polygons = [];
let level = 0;
let metaLevel = 1;
let polyRad = .1;

let targets = [];
let pG = [];
let pM = [];
let crownHead ;
let crownHeadGeometry;
let crownHeadMaterial;
if(EldersLeg>0){
 crownHead = Array(EldersLeg).fill(0);
 crownHeadGeometry =Array(EldersLeg).fill(0);
 crownHeadMaterial =Array(EldersLeg).fill(0);
}
let lastNoteTimeInScore = 0;
window.noteHit = false;
let timeStampLastNoteEnded = 0.;
let currentMeasure = 1;
let cursorMeasure = 1;
let scoreColorInversion = false;
function takeNextScoreSlice(start) {

    osmd.setOptions({
        drawFromMeasureNumber: start,
        drawUpToMeasureNumber: start + 3. + Math.floor(window.innerWidth / window.innerHeight * 2.)//remove +3 if not renderSingleHorizontalStaffline set to true in osmd settings
    }) // requires re-render
}
let timestamplast = 0;


window.date = Date.now();
window.startTimeSecondMantissaMagnified = ((date / 1000. - Math.round(date / 1000.))) * 144000;//for orienting the dance to time

window.ChristoDecrypto = 0.;
window.timeRESET = 0;
window.TIMESTAMP = 0;

/*
//https://www.khronos.org/webgl/wiki/HandlingContextLost
container.addEventListener("webglcontextlost", function(event) {
event.preventDefault();
console.log("context lost")
cancelAnimationFrame(animateLoopId);               }, false);

container.addEventListener(
"webglcontextrestored", init, false);
 
*/

function setOSMDcolors() {
    if (osmd != null) {
        if (sheetTranslucent) {


            if (scoreColorInversion)
                osmd.setOptions({ defaultColorMusic: "#000000FF" });
            else
                osmd.setOptions({ defaultColorMusic: "#FFFFFFFF" });


            osmd.EngravingRules.PageBackgroundColor = "#00000000";
        }
        else {
            let blackWhiteHASH = ""
            if (!scoreColorInversion) {
                osmd.setOptions({ defaultColorMusic: "#000000FF" });
                blackWhiteHASH = "#FFFFFFFF"
            }
            else {
                osmd.setOptions({ defaultColorMusic: "#FFFFFFFF" });
                blackWhiteHASH = "#000000FF"
            }
            osmd.EngravingRules.PageBackgroundColor = blackWhiteHASH;
        }
    }
}
function runOSMD() {
    /*
    if (sheetTranslucent) osmd.EngravingRules.PageBackgroundColor = "#ffffff00";//translucent background
    else osmd.EngravingRules.PageBackgroundColor = "#ffffffff";
*/
    let thelastnotehit;

    //Here starts OPEN SHEET MUSIC DISPLAY score code
    //https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/746
    var nts = osmd.cursor.NotesUnderCursor();//the argument 0 hopefully specifies first instrument
    let noteLength = nts[0].length.realValue
    let noteExpired = noteLength < (window.TIMESTAMP - timeStampLastNoteEnded) / 1000. / 4;
    for (var n = 0.; n < nts.length; n++) {
        let noteOfScore = (nts[n].halfTone - 8) % 12;

        let notesDifferent = (nts[n].halfTone - 8 != thelastnotehit);
        if (

            (noteExpired || (!notesDifferent && window.osmdSound == 0)) //let you hit the next note before the last note finishes unless the notes are the same just once
            && ((Math.round(note) % 12 == noteOfScore && on
                //-8 should callibrate from a halfstep count of 48 == C4 natural into concert pitch of A# == 49
                || osmd.cursor.NotesUnderCursor()[0].isRestFlag//exempt from having to hit the note if rest or cue
                || osmd.cursor.NotesUnderCursor()[0].isCueNote
            ) || window.osmdSound == 2)
        ) {

            // singAlong2[o] =  new Wad({source : instrument2})

            
            thelastnotehit = nts[n].halfTone - 8;
            noteHit = true;
            break;
        }


    }



    //https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/710
    if (noteExpired && (noteHit || window.osmdSound == 2)) {




        osmd.cursor.next(); // advance the cursor one note

        if (osmd.cursor.Iterator.endReached) {
            // osmd.setOptions({darkMode: scoreColorInversion}); // or false. sets defaultColorMusic and PageBackgroundColor.
            if (!(document.getElementById("scoreBlack").checked == true || document.getElementById("scoreWhite").checked == true)
            ) scoreColorInversion = !scoreColorInversion;
            setOSMDcolors()

            takeNextScoreSlice(1);


            osmd.cursor.hide();
            osmd.render();
            osmd.cursor.reset();
            osmd.cursor.show();
        }


        var notesUnderCursor = osmd.cursor.NotesUnderCursor();//the argument 0 hopefully specifies first instrument

        for (var i = 0; i < window.osmdOscillators; i++)  for (var o = 0; o < window.osmdOscillators; o++) {
            singAlong[o].gan.gain.setValueAtTime(0., audioX.currentTime);
            singAlong2[o].gan.gain.setValueAtTime(0., audioX.currentTime);
        }
        for (var n = 0.; n < notesUnderCursor.length; n++) {
            let noteOfScore = (notesUnderCursor[n].halfTone - 8) % 12;

            if (window.osmdSound != 0) {
                let frequencyOfNote = Math.pow(2., (((noteOfScore)) - 1.) / 12.
                ) * window.ConcertKey;

                if (n < osmdOscillators) {
                   /* singAlong[n].play({
                        env: { attack: .1, release: .0, hold: -1 },
                        pitch: frequencyOfNote,
                        volume: window.touchVolume
                    })*/
                      singAlong[n].osc.frequency.setValueAtTime(frequencyOfNote,audioX.currentTime)
singAlong[n].gan.gain.setValueAtTime(window.touchVolume, audioX.currentTime)
/*
                    singAlong2[n].play({
                        env: { attack: .1, release: .0, hold: -1 },
                        pitch: frequencyOfNote,
                        volume: window.touchVolume
                    })*/
 singAlong2[n].gan.gain.setValueAtTime(window.touchVolume, audioX.currentTime)
                }
            }
        }
        for (var n = 0.; n < notesUnderCursor.length; n++) {
            let noteToHitColor = new THREE.Color();
            noteToHitColor.setHSL((-notesUnderCursor[n].halfTone) % 12 / 12., 1., .5);
            notesUnderCursor[n].noteheadColor = "#" + noteToHitColor.getHexString();;
        }

        noteHit = false;
        timeStampLastNoteEnded = window.TIMESTAMP;

        cursorMeasure = osmd.cursor.Iterator.currentMeasureIndex + 1;
        takeNextScoreSlice(cursorMeasure);

        onWindowResize();//this calls window.osmd.render() by osmdResize()




    }



    osmd.cursor.cursorOptions.color = "#" + colorSoundPURE.getHexString();//this is a frame behind if it is above colorSounds definition
    osmd.cursor.show();
    osmd.cursor.wantedZIndex = "0";


}
//function    OSMDUPDATER(){   runOSMD();  setTimeout(OSMDUPDATER,1000/60.);}
//OSMDUPDATER();
let TouchMicroizer = false;
let lastTouchAngle = 0.;
window.wrapMovementBoost = 1
var loc = 0.;
var TaS = false
function executeTouchRegime() {
    if (!shouldShowStar|| window.touchOnlyMode) {
        uniforms.d.value.x = 0.;
        uniforms.d.value.y = 0.;

        uniforms.pongBallCoords.value.x = -window.innerWidth / 2.;
        uniforms.pongBallCoords.value.y = window.innerHeight / gr;

    }
    let coordinator = pixelShaderSize / minimumDimension/2. * movementRate;//pixelShaderSize/2 is the frame size in the shader: "p=vec2(...."
    if (xTouch == 0 && yTouch == 0 && !TouchMicroizer) {
        xTouchMicroBuffer = xTouchMicroBuffer / 10000.;
        yTouchMicroBuffer = yTouchMicroBuffer / 10000.;
        if(window.touchAndSing)
        {
                uniforms.d.value.x = xTouchMicroBuffer;
        uniforms.d.value.y = -yTouchMicroBuffer;
        }

        TouchMicroizer = true;

    }
    xTouch = 0;
    yTouch = 0;
    for (n = 0; n < screenPressCoordX.length; n++) {
        xTouch += screenPressCoordX[n] * coordinator;
        yTouch += screenPressCoordY[n] * coordinator;
    }

    let touchAngle = Math.atan2(yTouch, xTouch)
    if (touchAngle != lastTouchAngle) uniforms.upOrDown.value = -Math.sign(touchAngle - lastTouchAngle)


    lastTouchAngle = touchAngle

    if (xTouch != 0) {
        xTouchMicroBuffer = xTouch;
        TouchMicroizer = false;
                        TaS = true

    }
    if (yTouch != 0) {
        yTouchMicroBuffer = yTouch;
        TouchMicroizer = false;
                        TaS = true


    }
    if ( !zoomAtl41) {
        lastZoom = zoom;
          if(TaS||!window.touchAndSing)  zoomRoutine();
        if (((((coordX ** 2 + coordY ** 2) ** .5 / zoom ** .5< uniforms.SEVEYEStart.value || fromCenter == 0.) && uniforms.seventhOUTside.value ) || !uniforms.seventhOUTside.value|| uniforms.colorCombo.value > 0))
            infinicore();

    }
    else lastZoom = zoom;
;

    //if(pointerZoom)
    {
        ONbypass = true;
        //uniforms.d.value.x = 0.;
        //uniforms.d.value.y = 0.;
        let touchMovement = [0, 0];
        let speedy = zoom;
        if (zoomRate != 0 && !zoomAtl41) touchMovement = [-Math.abs(zoom - lastZoom) * xTouch, Math.abs(zoom - lastZoom) * yTouch];
        else touchMovement = [-xTouch / zoomFrames * zoom * interpolation, yTouch / zoomFrames * zoom * interpolation]
        if (!window.shouldShowStar || window.touchOnlyMode||TaS) {
            uniforms["volume"].value = 1.;
            uniforms["zoomOutRatchetThreshold"].value = 0.;
        }
        let dxVolumized = xTouchMicroBuffer
        let dyVolumized = yTouchMicroBuffer

        if (uniforms["volume"].value > zoomOutRatchetThreshold) {
            dxVolumized /= uniforms["volume"].value
            dyVolumized /= uniforms["volume"].value
        }
        else uniforms["volume"].value = 1.;
        if(!TouchMicroizer||window.touchMode||window.touchOnlyMode)
        {
        uniforms.d.value.x = dxVolumized;
        uniforms.d.value.y = -dyVolumized;
        }

        var spunTouch = touchMovement;
        if (uniforms.carousel.value != 0. && uniforms["time"].value > 0)
            spunTouch = spin(touchMovement, -uniforms.carousel.value * (uniforms["time"].value * uniforms["rate"].value + Math.PI) % (Math.PI * 2.));
    
    
    
    
        if(fromCenter>skyInterSection||(fromCenter>skyInterSection/1.5&&Math.abs(coordY) > jesusJetsThresholdY&&!(Math.abs(coordX) > jesusJetsThresholdX&&Math.abs(coordY) < jesusJetsThresholdY)))
          {
               if(!window.rezUpgradeBypass)

                wrapMovementBoost=1.
                else wrapMovementBoost=1.
          }
                
        else if (((fromCenter - zoom**(logStabilizationConstant))  > uniforms.SEVEYEStart.value && uniforms.seventhOUTside.value && uniforms.colorCombo.value <= 0.)) {
            
            if(Math.abs(coordX) < jesusJetsThresholdX&&Math.abs(coordY) < jesusJetsThresholdY)
        {
                if(!window.rezUpgradeBypass)
                wrapMovementBoost =4*l3/fromCenter**.5;
                else  wrapMovementBoost =4*l3/fromCenter**.5 
} 


                      else if (Math.abs(coordY) > jesusJetsThresholdY)
                      {

   if(!window.rezUpgradeBypass)
wrapMovementBoost=2.-Math.log(3);
                else wrapMovementBoost=wrapMovementBoost=2.-Math.log(3);

                   }
                      else if (Math.abs(coordX) > jesusJetsThresholdX)
                        {

                               if(!window.rezUpgradeBypass)

                            wrapMovementBoost=.75*l3**2
                            else   wrapMovementBoost=.75*l3**2



                        }
                        /*
                      else

                        {
                            console.log("there")
                if(!window.rezUpgradeBypass)
                wrapMovementBoost = .75*l3**2;
                else              wrapMovementBoost = .75*l3**2;
}*/
        }
            else
             wrapMovementBoost = 1;
        
        coordX += spunTouch[0] * wrapMovementBoost;

        coordY += spunTouch[1] * wrapMovementBoost;

        uniforms.coordSHIFT.value.x += spunTouch[0];
        uniforms.coordSHIFT.value.y += spunTouch[1];


        if (!window.shouldShowStar) uniforms.maxSamp.value = 0.;
        //else  uniforms.coordSHIFT.value=new THREE.Vector2(0,0);

    }
    uniforms["zoom"].value = zoom/reframe;
    uniforms.coords.value = new THREE.Vector2(coordX//*fromCenter
        /reframe, coordY
        //*fromCenter
        /reframe);
    constellationCoordFind();
    uniforms.STAR.value = null;
    uniforms.EDEN.value = null;

    uniforms.pitchHandsFingers.value = null;
    uniforms.firstHandsFingers.value = null;
    uniforms.secondHandsFingers.value = null;
    uniforms.thirdHandsFingers.value = null;
    uniforms.fourthHandsFingers.value = null;

    freezeTop();
    shaderScene.remove(line)

    renderer.setRenderTarget(null)
    renderer.render(shaderScene, camera);
    shaderScene.add(line)



    if (textON) {
        document.getElementById("textWindow").innerHTML =

            "cores: " + (Math.floor(uniforms["centralCores"].value) + cloverSuperCores * singleHyperCoreDepth + uniforms.upCoreCycler.value) +
            " metaCores: " + Math.floor(uniforms["externalCores"].value) + ", <p style='margin : 0px'></p>" +

            "zoom: " + (zoom / 2. ** (singleHyperCoreDepth * cloverSuperCores)) + "<p style='margin : 0px'></p>" +
            "real part: " + coordY + "<p style='margin : 0px'></p>" +
            "imaginary part: " + coordX + "<p style='margin : 0px'></p>" +
            "FPS: " + Math.round(FPS)
            ;

    }
    else document.getElementById("textWindow").innerHTML = "";




}
let upOrDown = 1;
let hyperCorePixel = new Uint8Array(4).fill(0.);


let firstAnimation = true;
let ONbypass;
let lastTIMEUNIFORM = 0.;

let lowAmpFreq = 1;
let meditation = "We love Jesus and God! We love God and Jesus!"
function SingPraise(meditation){
      for(let songOfPraise = 0; songOfPraise<meditation.length-1; songOfPraise++)
    {
        meditation+=(meditation.slice(0,1))
        meditation=meditation.slice(1,meditation.length)
        return meditation
    }
}
function animate(timestamp) {
  SingPraise(meditation);


  if(!window.rezUpgradeBypass&&!window.reZSet) 
     {
        var piEslice = piE;
if(zoom<.5)
{
    for(var piEslices = 0; piEslices>9;piEslices++)pieSlice=Math.log(piE.slice(0.,Math.log(piEslice)/zoom))//1./Math.log(piE)/zoom has auto aim for spokes and Math.log(piE)/zoom has auto aim for clovers
            renderer.setPixelRatio(window.devicePixelRatio/piEslice);
           // uniforms.baseN.value = piEslice.slice(0.,Math.log(piEslice)/zoom)
        }
    }

    setSevStart();

    //                                                            if(on&&ampThresh>.000001)
    //window.twist-=window.spinnerTwist                     

    window.TIMESTAMP = timestamp;//used in hotkeys to set window.timeRESET
    uniforms["time"].value = timestamp / 1000. + window.startTimeSecondMantissaMagnified;


    // console.log('colorCombo '+uniforms.colorCombo.value+' colorCombo2 '+uniforms.colorCombo2.value)
    if (window.streaming) {
        const context = videoCanvas.getContext("2d");

        context.drawImage(window.video, 0, 0, window.innerWidth, window.innerHeight);

        const myImageData = context.getImageData(0, 0, window.innerWidth, window.innerHeight);

        let videoTexture = new THREE.DataTexture(myImageData.data, window.innerWidth, window.innerHeight, THREE.RGBAFormat, THREE.UnsignedByteType);
        videoTexture.needsUpdate = true;
        uniforms.videoTexture.value = videoTexture;
        uniforms.videoTexture.needsUpdate = true;



    }
    else {
        //https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas the eponymous hippopotamus
        let videoTexture = new THREE.DataTexture(new Uint8Array(window.innerWidth * window.innerHeight * 4.), window.innerWidth, window.innerHeight, THREE.RGBAFormat, THREE.UnsignedByteType);
        videoTexture.needsUpdate = true;
        uniforms.videoTexture.value = videoTexture;
        uniforms.videoTexture.needsUpdate = true;
    }





    if (window.streaming2) {

        const context2 = videoCanvas2.getContext("2d");

        context2.drawImage(window.video2, 0, 0, window.innerWidth, window.innerHeight);

        const myImageData2 = context2.getImageData(0, 0, window.innerWidth, window.innerHeight);

        let videoTexture2 = new THREE.DataTexture(myImageData2.data, window.innerWidth, window.innerHeight, THREE.RGBAFormat, THREE.UnsignedByteType);
        videoTexture2.needsUpdate = true;
        uniforms.videoTexture2.value = videoTexture2;
        uniforms.videoTexture2.needsUpdate = true;


    }
    else {
        //https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas the eponymous hippopotamus
        let videoTexture2 = new THREE.DataTexture(new Uint8Array(window.innerWidth * window.innerHeight * 4.), window.innerWidth, window.innerHeight, THREE.RGBAFormat, THREE.UnsignedByteType);
        videoTexture2.needsUpdate = true;
        uniforms.videoTexture2.value = videoTexture2;
        uniforms.videoTexture2.needsUpdate = true;
    }






    ONbypass = false;
            TaS = false

    if (window.touchMode//&&!DAW
        || window.touchOnlyMode||window.touchAndSing) {

                 for (let r = 0.; r < EldersLeg * 3 * 2*3; r++)
                {crownBarPositionAttribute.setXYZ(r, 0, 0, 0);
                    crownBarColorAttribute.setXYZ(r, 0, 0, 0,0);
                }
            for (let e = 0; e < 12 * 6; e++)  stackPositionAttribute.setXYZ(e, 0, 0, 0);

        for (var n = 0; n < EldersLeg; n++) {

         crownHead[n].position.set(2,2,1);;         
     crownHead[n].needsUpdate=true;

            }
            crownBarPositionAttribute.needsUpdate = true;

            stackPositionAttribute.needsUpdate = true;

        setDynamicSampler2ds();//normally does nothing

        setMicInputToStarPIXEL();
       if(!window.touchOnlyMode) loadFrequencyTextures();
        setTwelveNotes();
        executeTouchRegime();
    }

    fromCenter = (coordX * coordX + coordY * coordY) ** .5;
    preFromCenter = fromCenter;
    let cpX = uniforms.constellationCoord.value.x;
    let cpY = uniforms.constellationCoord.value.y;
    if (uniforms.chirality.value == -1) {
        cpX = uniforms.constellationCoord.value.y;
        cpY = uniforms.constellationCoord.value.x;
    }
    if (uniforms.cloverOffset.value != 0) {
        var cp = spin([cpX, cpY], uniforms.cloverOffset.value * Math.PI * 2);
        cpX = cp[0]
        cpY = cp[1]
    }
    //                     if(uniforms.chirality.value!=3)
    cloverPerimeter = 0.;///((((cpX*cpX*cpX - 3.*cpX*cpY*cpY)**2.
    // +(-cpY*cpY*cpY+ 3.*cpX*cpX*cpY)**2.)))**(.5)/2.
    //  else cloverPerimeter=(cpY*cpY+cpX*cpX)**.5*1.5


















    if (window.DAW) {

        let DAWstarStride = 0.;

        var maxTestar = .5;
        var minTestar = 1.;

        /*
        
        for (var g=0; g<dawNODES; g++) {
            if(isFinite(dawAMPLITUDE[g])){
                if(dawAMPLITUDE[g]>maxTestar) maxTestar=dawAMPLITUDE[g];
                if(dawAMPLITUDE[g]<minTestar) minTestar=dawAMPLITUDE[g];
            }
            
        }*/




        for (var g = 0; g < DAWSonicTouchArray.length;
            g++) {
            let dawNOTE = DAWSonicTouchArray[g].dawNOTE
            let dawNOTEbase = DAWSonicTouchArray[g].DAWinitialNOTE
            let dawAMPLITUDE = DAWSonicTouchArray[g].dawAMPLITUDE

            if (isFinite(dawAMPLITUDE) && dawAMPLITUDE != 0. && isFinite(dawNOTE) && dawNOTE != 0.) {

                let arm = flip * ((dawNOTE + twist + 12) * radialWarp) % 24 / 24 * pi * 2.;
                const lengtOriginal = dawAMPLITUDE;//twice applied
                var widt = pi / 24.;
                //if (widt==0)widt=starshipSize;
                //   console.log(arm+"arm DAW widt"+widt+" node"+g)
                // console.log(lengtOriginal+"lengtOriginal node"+g)
                //var widt =starshipSize;
                const colorNoteCurrent = new THREE.Color();
                const colorNoteCurrentOctave = new THREE.Color();
                //  const octaveColor = (-DAWarray[g].DAWoctavesBoosted+5.)/24/10./2.;
                colorNoteCurrent.setHSL(((-dawNOTE + 8 * uniforms.brelued.value) * uniforms.brelued.value) % 24 / 24., 1., .5);
                //colorNoteOctave.setHSL(((-dawNOTE+8*uniforms.brelued.value)*uniforms.brelued.value)%24/24., .5+octaveColor,.25+octaveColor);
                const colorNoteInitial = new THREE.Color();
                colorNoteInitial.setHSL(((-dawNOTEbase + 8 * uniforms.brelued.value) * uniforms.brelued.value) % 24 / 24., 1., .5);//297 is around the highest heard note
                const rpio2 = arm + pi / 2.;
                const x = widt * -Math.sin(rpio2);
                const y = widt * -Math.cos(rpio2);
                const xr = lengtOriginal * -Math.sin(arm);
                const yr = lengtOriginal * -Math.cos(arm);
                const depth = -.0;//+lengtOriginal/maxToMin*starShipDepthInSet;//shortest bar on top
                /*          DAWstarColorAttribute.setXYZW(DAWstarStride,.5,.5,.5,1.)
                          DAWstarColorAttribute.setXYZW(DAWstarStride+1,vop.r,vop.g,vop.b,.0)
                          DAWstarColorAttribute.setXYZW(DAWstarStride+2,vop.r,vop.g,vop.b,1.)
                          DAWstarPositionAttribute.setXYZ(DAWstarStride,(xr-x), (yr-y),  depth)
                          DAWstarPositionAttribute.setXYZ(DAWstarStride+1, 0., 0.,  0.)
                          DAWstarPositionAttribute.setXYZ(DAWstarStride+2,(xr+x), (yr+y),  depth)
                          DAWstarStride+=3
*/

                let colorA = colorNoteCurrent;
                let colorB = colorNoteInitial;
                let BlackOrWhite = 1.;

                if (Oreo != 0) {
                    let t = Math.round(dawNOTE % 24 / 2.)
                    if (t == 7 || t == 5 || t == 2 || t == 0 || t == 10) {
                        BlackOrWhite = -.5;
                        colorA.r *= 2.;
                        colorA.g *= 2.;
                        colorA.b *= 2.;
                        colorB.r *= 2.;
                        colorB.g *= 2.;
                        colorB.b *= 2.;

                    }
                }
                else BlackOrWhite = 0.5;
                DAWstarColorAttribute.setXYZW(DAWstarStride, colorA.r, colorA.g, colorA.b, 1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride + 1, BlackOrWhite, BlackOrWhite, BlackOrWhite, 1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride + 2, colorA.r, colorA.g, colorA.b, 1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride, (xr - x), (yr - y), -1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride + 1, 0., 0., -1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride + 2, (xr + x), (yr + y), -1.)
                DAWstarStride += 3

                //      console.log(DAWstarStride)

                const x2 = x;
                const y2 = y;
                const xrTIPTRIANGLE = widt * -Math.sin(arm) * 2.;
                const yrTIPTRIANGLE = widt * -Math.cos(arm) * 2.;
                DAWstarColorAttribute.setXYZW(DAWstarStride, colorB.r, colorB.g, colorB.b, 1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride + 1, BlackOrWhite, BlackOrWhite, BlackOrWhite, 1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride + 2, colorB.r, colorB.g, colorB.b, 1.)

                DAWstarPositionAttribute.setXYZ(DAWstarStride, (xr + x2) - xrTIPTRIANGLE, (yr + y2) - yrTIPTRIANGLE, -1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride + 1, xr + xrTIPTRIANGLE / 3., yr + yrTIPTRIANGLE / 3., -1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride + 2, (xr - x2) - xrTIPTRIANGLE, (yr - y2) - yrTIPTRIANGLE, -1.)
                DAWstarStride += 3

                /*working tip, wrong direction
                 const xTIPTRIANGLE =widt*-Math.sin(rpio2)/2.;
                const yTIPTRIANGLE = widt*-Math.cos(rpio2)/2.;
                const xrTIPTRIANGLE = widt*-Math.sin(arm);
                const yrTIPTRIANGLE = widt*-Math.cos(arm);
                DAWstarColorAttribute.setXYZW(DAWstarStride,.5,.5,.5,1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride+1,.5,.5,.5,1.)
                DAWstarColorAttribute.setXYZW(DAWstarStride+2,.5,.5,.5,1.)
                DAWstarPositionAttribute.setXYZ(DAWstarStride+2,(xr-x), (yr-y),  depth)
                DAWstarPositionAttribute.setXYZ(DAWstarStride+1, xr+xrTIPTRIANGLE, yr+yrTIPTRIANGLE,  1.)
                
                DAWstarPositionAttribute.setXYZ(DAWstarStride,(xr+x), (yr +y),  depth)
                DAWstarStride+=3
*/
                //      console.log(DAWstarStride)
            }
        }



        DAWstarPositionAttribute.needsUpdate = true; // required after the first render
        DAWstarColorAttribute.needsUpdate = true; // required after the first render

    }

















    if (window.playMovie && uniforms.movieTime.value != -2) {
        uniforms.movieTime.value = (window.TIMESTAMP - window.movieStartTime) / 1000. / window.movieSpeed;
    }
    // console.log(uniforms.movieTime.value)
    // console.log(     window.playMovie)
    if (!sheetTranslucent && bottomOfScreenHeight != document.getElementById("osmdCanvas").offsetHeight + document.getElementById("textWindow").offsetHeight) onWindowResize();//readjust for verbose

    if (uniforms.starSpin.value != 0 && isFinite(uniforms["time"].value) && isFinite(lastTIMEUNIFORM)) {
        let timeTwistIncrement = ((uniforms["time"].value - lastTIMEUNIFORM) * uniforms["rate"].value * -uniforms.starSpin.value * 12. / Math.PI) % 24.;//Needs 12/PI to synchronize with carousel.
        window.twist -= timeTwistIncrement;
        for (var v = 0; v < maxTouchSoundCount; v++) {

            // SonicTouchArray[v].initialTwist[v]-=timeTwistIncrement;
            SonicTouchArray[v].permanentInitialTwist[v] -= timeTwistIncrement;
            // SonicTouchArray[v].twistModulated-=timeTwistIncrement;

        }

        for (var v = 0; v < DAWSonicTouchArray.length; v++) {
            //  DAWSonicTouchArray[v].twistModulated-=timeTwistIncrement;
            //DAWSonicTouchArray[v].initialTwist[v]-=timeTwistIncrement;
            DAWSonicTouchArray[v].permanentInitialTwist[v] -= timeTwistIncrement;
        }
    }
    lastTIMEUNIFORM = uniforms["time"].value;
    uniforms.twistStar.value = (window.twist / 24. + 1.) % 1. * 2. * Math.PI;


    if (window.ChristoDecrypto != 0) uniforms.metaCarousel.value = 1. / (window.ChristoDecrypto * uniforms.externalCores.value) * (timestamp - window.timeRESET) / 10.;



    elapsedTimeBetweenFrames = (timestamp - lastTime);
    //        if(uniforms.starSpin.value!=0)window.twist+=(elapsedTimeBetweenFrames/1000.*flip*uniforms[ "rate" ].value*uniforms.starSpin.value*4.)%24.;//Needs 12/PI to synchronize with carousel
    if (loopsRun < 3) elapsedTimeBetweenFrames = 0;

    if (elapsedTimeBetweenFrames > interval) {
        FPS = ticker / elapsedTimeBetweenFrames * 1000.; ticker = 0.; lastTime = timestamp;
        if (fpsSET < 10) fpsSET++;
    };
    ticker++;


    if (firstAnimation) { lastFrameTime = timestamp; firstAnimation = false; }
    if (document.visibilityState == "hidden" || lvs == "hidden") lastFrameTime = timestamp;
    lvs = document.visibilityState
    interpolation = (timestamp - lastFrameTime) / 1000. * 60.;
    if (!isFinite(interpolation) || interpolation == 0.) interpolation = 1.;
    if (loopsRun < 3) interpolation = 1.;//this is to prevent frametime leak on mobile

    if (interpolation > 60) interpolation = 1.;//this is to prevent frametime leak on mobile
    if (!generated || bigCloverGapSync) { interpolation = 1; bigCloverGapSync = false; }
    lastFrameTime = timestamp;
    if (!window.touchMode) pointerZoom = false;
    else on = false;


    if (window.micOn && !window.touchOnlyMode) {

        // var inputData = new Float32Array(bufferSize);

        //   analyser.getByteTimeDomainData(babyBuffer); // fill the Float32Array with data returned from getFloatTimeDomainData()
        // for(var n=0;n<inputData.length;n++)inputData[n]=babyBuffer[n]/255.*2-1.  ;//if getByteTimeDomainData not getFloatTimeDomainData
        analyser.getFloatTimeDomainData(inputData); // fill the Float32Array with data returned from getFloatTimeDomainData()
        //     for(var n=0;n<inputData.length;n++)inputData[n]-=babyBuffer[n]/255.*2-1.  ;//look for close to zero amplitude!

        analyser.getByteFrequencyData(dataArray);

        if (window.playMovie) {
            for (var n = 0; n < dataArray.length; n++)dataArray[n] = dataArray[n] / 2.;//quieter
            for (var n = 0; n < inputData.length; n++)inputData[n] = inputData[n] / 2.;//quieter
        }

        setMicInputToStarPIXEL();
      if(!window.touchOnlyMode)  loadFrequencyTextures();

    }

    totalAMP = 0.;
    ampThresh = 0;

    /*
    for(var n=0; n<inputData.length;n++)
        totalAMP+=-Math.abs(inputData[n])
        +(Math.abs(inputData[n])**.5)*Math.sign(inputData[n])
        -(Math.abs(inputData[n+1])**2)*Math.sign(inputData[n+1]);
                                        */
    for (var n = 0; n < fractionOfFrame; n++)
        totalAMP += -Math.abs(inputData[n])
            + (Math.abs(inputData[n]) ** .5) * Math.sign(inputData[n])
            - (Math.abs(inputData[n]) ** 2) * Math.sign(inputData[n]);
    /* totalAMP+=-Math.abs(inputData[inputData.length-1])
     +(Math.abs(inputData[inputData.length-1])**.5)*Math.sign(inputData[inputData.length-1])
     -(Math.abs(inputData[0])**2)*Math.sign(inputData[0]); 
     */
    totalAMP = Math.abs(totalAMP);
    totalAMP /= fractionOfFrame;
    //  ampThresh=totalAMP;
    for (var n = 0; n < inputData.length; n++)ampThresh += Math.abs(inputData[n]);
    ampThresh /= inputData.length;

    // if(window.android)ampThresh=ampThresh**.5/8.;//may not work as intended on all platforms, if at all
    //   else if(iOS)ampThresh=ampThresh*2.;//may not work as intended on all platforms, if at all
    if (isFinite(ampThresh)) uniforms["totalAmp"].value = ampThresh;
    if (window.ISdilated)
        uniforms.coreDilation.value = .5 + .5 * ampThresh ** 2. * Math.sqrt(24.) * 2.;
    //   console.log(uniforms.coreDilation.value)
    else uniforms.coreDilation.value = 0.;

    lastPitch = pitch;
    if ((!window.touchMode || (window.shouldShowStar)) && !window.touchOnlyMode) {

    if (ampThresh > .0000001) {
        // pitch =   (totalAMP>zoomOutRatchetThreshold)? audioX.sampleRate/tone2note():pitch;
        pitch = audioX.sampleRate / tone2note();
        const notNyquist = Math.abs(pitch - audioX.sampleRate / numberOfBins) > 2.;
        if ((!notNyquist && nyquistFilter && ampThresh > 0.) || !isFinite(pitch)) pitch = lastPitch;



        if (isFinite(pitch) && pitch > 0 && notNyquist && pitch != -1 && ampThresh > zoomOutRatchetThreshold) {
            aboveThreshold = true;
            on = true;
        }
        else { aboveThreshold = false; on = false; if (!touchMode || window.shouldShowStar) uniforms.volume.value = 0.00001 }


        //                            if(!notNyquist)console.log(on)

    } else { aboveThreshold = false; on = false; if (!touchMode || window.shouldShowStar) uniforms.volume.value = 0.00001 }



        if (window.volumeSpeed && on) {
            if (lastVolume != 0.) lastVolume = volume;
            volume = (ampThresh - zoomOutRatchetThreshold) * audioX.sampleRate / bufferSize;
            if (volume < 0.) volume = 0.;
            if (lastVolume == 0.) lastVolume = volume;
            if (!isFinite(volume)) { volume = 1.; lastVolume = 1. }
        }
        else { volume = 1.; lastVolume = 1.; }


        if ((!TaS)&&!window.touchMode//&&!DAW
        ) {
            if (!zoomAtl41 && zoomRate != 0.) {
                    {zoomRoutine();
                if ((((coordX ** 2 + coordY ** 2) ** .5/ zoom ** .5< uniforms.SEVEYEStart.value || fromCenter == 0.) && uniforms.seventhOUTside.value ) || !uniforms.seventhOUTside.value|| uniforms.colorCombo.value > 0)
                    infinicore();
            }   
            }
        }
        //if(on)
        move();
        if ("osmd" in window && osmd != null) runOSMD();

        pongRoutine(d_x, d_y);

        spiral_compress();
if(window.staff)build_staff();
        vectorize4();
        setTwelveNotes();
        let lowNote = Number.MAX_VALUE;
        lowAmpFreq = 1;

        lowAmpFreq = 1;
        for (var kappa = 0.; kappa < EldersLeg; kappa++)if (lowNote > testar[kappa] && isFinite(testar[kappa] && testar[kappa] != 0.)
        ) {
            lowNote = testar[kappa]/kappa
            lowAmpFreq = frequencies[kappa]
            uniforms.lownote.value = kappa * 12. / EldersLeg;
        }
        if (window.playQuietestSound&&isFinite(lowAmpFreq)) {
           // quietestSound.play({ env: { attack: 0., hold: interpolation / 60. * 2, release: FPS / 60. }, pitch: lowAmpFreq, volume: window.touchVolume })
           quietestSound.osc.frequency.setValueAtTime(lowAmpFreq,audioX.currentTime)
quietestSound.gan.gain.setValueAtTime(window.touchVolume, audioX.currentTime)
            //quietestSound2.play({ env: { attack: 0., hold: interpolation / 60. * 2, release: FPS / 60. }, pitch: lowAmpFreq, volume: window.touchVolume })
        quietestSound2.osc.frequency.setValueAtTime(lowAmpFreq,audioX.currentTime)
        
quietestSound2.gan.gain.setValueAtTime(window.touchVolume , audioX.currentTime)
        }
        //uniforms.lownote.value=lowNote;
        let coreShift = 0;
        for (var shift = 0.; shift < 4; shift++)//find maximally different loudest note
            if (Math.abs(Math.abs((note * 2) % 24 - loudestFret[shift].note % 24) - 24 / 2.) < Math.abs(coreShift - 24 / 2.))
                coreShift = Math.abs((note * 2) % 24 - loudestFret[shift].note % 24) / 24.

        renderer.readRenderTargetPixels(cloverRenderTarget, Math.floor(window.innerWidth / 2.), Math.floor(window.innerHeight / 2.), 1, 1, hyperCorePixel)
        //hyperCorePixel[0]/=4.;
        // hyperCorePixel[1]/=4.;
        let hyperCoreOffset = Math.ceil(hyperCorePixel[0]);
        if (!isNaN(loudestFret[0].volume) && window.dynamicCoring)
            coreData[hyperCoreOffset] = Math.abs(coreShift) + 2. / 3.;//24*1.3247;

        if (!isNaN(loudestFret[0].volume) && omniDynamicEngaged)
            omniData[hyperCoreOffset] = coreShift / 2.;

        if (true//||!DAW
        ) setDynamicSampler2ds();


        maxSamp = 0.;
        for (var t = 0; t < bufferPortion; t++) if (inputData[t] > Math.abs(maxSamp)) maxSamp = Math.abs(inputData[t]);
        if (isFinite(maxSamp) && maxSamp != 0) uniforms.maxSamp.value = maxSamp;

        minSamp = Number.MAX_VALUE;
        for (var t = 0; t < bufferPortion; t++) if (inputData[t] < maxSamp) minSamp = inputData[t];
        if (isFinite(minSamp)) uniforms.minSamp.value = minSamp;

            drawSpirograph=(on && spirographMODE != 0 && pitch != lastPitch && pitch<5000
                
             )
        if (drawSpirograph) makeSpirograph();


        if (computeFPS && fpsSET > 1) {
            framesLong = FPS

            averageFrameTotalAmp.push(ampThresh);
            if (averageFrameTotalAmp.length > framesLong) computeFPS = false;
            if (computeFPS == false) {
                finalAverageAmp = 0.;
                for (var l = 0.; l < averageFrameTotalAmp.length; l++)finalAverageAmp += averageFrameTotalAmp[l];
                finalAverageAmp /= framesLong;
                zoomOutRatchetThreshold = finalAverageAmp;
                for (var g = 0.; g < location.hash.length; g++) {
                    if (location.hash[g] == "o") zoomOutRatchetThreshold *= l3;
                    else if (location.hash[g] == "i") zoomOutRatchetThreshold /= l3
                }
                averageFrameTotalAmp = [];

            }
        }
        if (Math.round(note) == -854) note = "undefined";
        const noteNameNumber = Math.floor(Math.round(note)) % 12;
        const noteTwisted = (note + twist * flip / 2. + 12 * 10000) % 12
        var hour = Math.floor(Math.floor(noteTwisted)) % 12;
        if (hour == 0) hour = 12;
        const minute = (noteTwisted - Math.floor(noteTwisted)) * 60;
        const second = (minute - Math.floor(minute)) * 60
        const timeOfTheSound = Math.floor(hour) + ":" + Math.floor(minute) + ":" + Math.floor(second);
        const notes = ["G#", "A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G"];



        const noteName = notes[noteNameNumber];
        const cents = Math.round((note - Math.round(note)) * 100);
        const fr = Math.round(pitch);

        const n_n = Math.round(note);
        const cores = Math.floor(uniforms["centralCores"].value) + cloverSuperCores * singleHyperCoreDepth + uniforms.upCoreCycler.value;

        if (textON) {
            document.getElementById("textWindow").innerHTML =
            "<div sytle='font-size: 16px;'>" +
            "<p style='margin : 0px'></p>" +
            "quietest: " + notes[Math.round(uniforms.lownote.value) % 12] + " _ " + uniforms.lownote.value + "<p style='margin : 0px'></p>" +
            "note: " + noteName + ", noteNum: " + n_n + "<p style='margin : 0px'></p>"
            + "cents: " + cents + "<p style='margin : 0px'></p>" +
            "freq: " + fr + "<p style='margin : 0px'></p>" +
            "time: " + timeOfTheSound + "<p style='margin : 0px'></p>" +
            "cores: " + cores + ", metaCores: " + uniforms.externalCores.value + "<p style='margin : 0px'></p>" +
            "zoom: " + zoom / 2. ** (singleHyperCoreDepth * cloverSuperCores) + "<p style='margin : 0px'></p>" +                // style='margin : 0px'
            "InOutThresh: " + zoomOutRatchetThreshold + "<p style='margin : 0px'></p>" +
            "amplitude: " + ampThresh + "<p style='margin : 0px'></p>" +
            "FPS: " + Math.round(FPS) + ", above threshold: " + aboveThreshold
            //+"<p style='margin : 0px'></p>"+"hears:"+totalAMP+"<p style='margin : 0px'></p>"

            //+"<p style='margin : 0px'></p>"+"X: "+String(-coordX)+" Y: "+String(-coordY);
            + "<p></div>";
        }
        else document.getElementById("textWindow").innerHTML = "";


        if (isFinite(audioX.sampleRate)) uniforms["time2dance"].value += audioX.sampleRate / bufferSize * ampThresh;
        uniforms["zoomOutRatchetThreshold"].value = zoomOutRatchetThreshold;

        if (!shouldShowStar || ampThresh > zoomOutRatchetThreshold && on) uniforms["volume"].value = audioX.sampleRate / bufferSize * ampThresh / (1. + zoomOutRatchetThreshold);
        uniforms["zoom"].value = zoom;


        uniforms.coordSHIFT.value.x += d_x;
        uniforms.coordSHIFT.value.y += d_y;


        if (!window.touchMode//&&!DAW
        ) uniforms.coords.value = new THREE.Vector2(coordX, coordY);
        constellationCoordFind();

        if (EldersLeg >= 0//&&!DAW
        ) {


            let metroPhase = -Math.sin(-uniforms["time"].value * uniforms["metronome"].value * pi)
            let frameCount = ((loopsRun % 2) - .5) * 2;

            if (spirographMODE == 2) {

                lineMat.color = colorSoundPURE
            }
            else if (uniforms["metronome"].value > 1) lineMat.color = new THREE.Color("").setRGB(metroPhase, metroPhase, metroPhase)
            else if (spirographMODE == 1) lineMat.color = new THREE.Color("").setRGB(frameCount, frameCount, frameCount);



            let tx = spirray0[0], ty = spirray1[1], greyness = 1., greynessLast = -1;

            var lineStride = 0;

            //scene.add(line)
            let depthSpirograph = -.98;

            if (drawSpirograph&&(uniforms.movieTime.value == -1 || uniforms.movieTime.value > 5.)) for (let r = 0.; r < bufferPortion; r += 1) {//spirray size supports upto r <buffersize*2
                const txlast = tx;
                const tylast = ty;
                tx = spirray0[r];
                ty = spirray1[r];
                //  greynessLast = greyness
                //  if(uniforms[ "metronome" ].value>1.)greyness=.5-.5*Math.sqrt(tx*tx+ty*ty)**-leaf*metroPhase;//seems wrong
                //else
                // if(r%3==0)greyness=-1;
                // greyness=r/bufferPortion;
                // pointColor.push( greynessLast, greynessLast, greynessLast,greyness, greyness, greyness );
                if (isFinite(tx) && isFinite(ty) && isFinite(txlast) & isFinite(tylast)) {
                    linePositionAttribute.setXYZ(lineStride, txlast, tylast, depthSpirograph)
                    linePositionAttribute.setXYZ(lineStride + 1, tx, ty, depthSpirograph)

                    //  lineColorAttribute.setXYZ(lineStride,greyness, greyness, greyness);
                    //  lineColorAttribute.setXYZ(lineStride+1,greyness, greyness, greyness );

                    // lineStride+=2;
                    lineStride += 2;

                    ;
                }
            }
            else for (let r = 0.; r < bufferPortion * 2; r += 1) linePositionAttribute.setXYZ(r, 0, 0, 0)


            linePositionAttribute.needsUpdate = true;
            lineColorAttribute.needsUpdate = true;



            var maxStack = Number.MIN_VALUE;
            var minStack = Number.MAX_VALUE;






            if (window.orderedStack)
                for (var g = 0; g < 12; g++) {
                    if (isFinite(stack12Array[g])) {
                        if (stack12Array[g] > maxStack) maxStack = stack12Array[g];
                        if (stack12Array[g] < minStack) minStack = stack12Array[g];
                    }
                }



            const incrementHeight = .2;
            const incrementWidthToStart = starshipSize / 1.25;

            const stackTransparency = .75;




            let stackStride = 0.;
            if (window.orderedStack)
                for (var g = 0; g < 12; g++) {
                    let elevation = (stack12Array[g] - minStack) / (maxStack - minStack);
                    const vop = new THREE.Color();
                    vop.setHSL(((-g + 4 * uniforms.brelued.value) * uniforms.brelued.value) % 12 / 12., 1., .5);//297 is around the highest heard note

                    let y1 = (elevation + incrementHeight) / 1.5 - 1.
                    let y2 = (elevation) / 1.5 - 1.;
                    let depth = -1. + (1. - elevation) / 1000.;
                    let incrementWidth = ((incrementWidthToStart * ((g * window.flip + twist / 2. + 12.) % 12 + .5)) / 12. - incrementWidthToStart / 2.);
                    let incrementWidth2 = ((incrementWidthToStart * ((g * window.flip + twist / 2. + 12.) % 12 - 1 + .5)) / 12. - incrementWidthToStart / 2.);

                    stackColorAttribute.setXYZW(stackStride, vop.r, vop.g, vop.b, stackTransparency)
                    stackColorAttribute.setXYZW(stackStride + 1, vop.r, vop.g, vop.b, stackTransparency)
                    stackColorAttribute.setXYZW(stackStride + 2, vop.r, vop.g, vop.b, stackTransparency)

                    stackColorAttribute.setXYZW(stackStride + 3, vop.r, vop.g, vop.b, stackTransparency)
                    stackColorAttribute.setXYZW(stackStride + 4, vop.r, vop.g, vop.b, stackTransparency)
                    stackColorAttribute.setXYZW(stackStride + 5, vop.r, vop.g, vop.b, stackTransparency)



                    stackPositionAttribute.setXYZ(stackStride, incrementWidth2, y1, depth)
                    stackPositionAttribute.setXYZ(stackStride + 1, incrementWidth, y2, depth)
                    stackPositionAttribute.setXYZ(stackStride + 2, incrementWidth, y1, depth)



                    stackPositionAttribute.setXYZ(stackStride + 4, incrementWidth2, y1, depth)
                    stackPositionAttribute.setXYZ(stackStride + 3, incrementWidth, y2, depth)
                    stackPositionAttribute.setXYZ(stackStride + 5, incrementWidth2, y2, depth)


                    stackStride += 6;
                }



            stackPositionAttribute.needsUpdate = true; // required after the first render
            stackColorAttribute.needsUpdate = true; // required after the first render






   window.newStartTime = performance.now();






            var maxTestar = Number.MIN_VALUE;
            var minTestar = Number.MAX_VALUE;






            let starStride = 0;
            
            if (onO||(pebbles)||RockInTheWater==3) {
                for (var g = 0; g < starArms; g++) {
                    if (isFinite(testarContinuous[g])) {
                        if (testarContinuous[g] > maxTestar) maxTestar = testarContinuous[g];
                        if (testarContinuous[g] < minTestar) minTestar = testarContinuous[g];
                    }

                }
                if (maxTestar == minTestar) minTestar = 0;
                const fill = 1000. / (timestamp - timestamplast) * secondsToEdge;//This should be set to either sampleRate/fftSize or by predicted FPS
                timestamplast = timestamp;
                const waterRadiusScalar = 7. / 8.;





                for (var g = 0; g < starArms; g++) {

                    if (isFinite(testarContinuous[g]) && testarContinuous[g] != 0. && isFinite(mustarD[g]) && mustarD[g] != 0.) {
                        //arm =flip*(g*radialWarp+twist*EldersLeg/24.)%EldersLeg/EldersLeg*pi*2.;

                        let arm = flip * ((mustarD[g] + twist + 12) * radialWarp) % 24 / 24 * pi * 2.;
                        const lengtOriginal = (testarContinuous[g] - minTestar) / (maxTestar - minTestar);//twice applied
                        var widt = (1. - lengtOriginal) * starshipSize;
                        if (widt == 0) widt = starshipSize;
                        //var widt =starshipSize;

                        const vop = new THREE.Color();
                        vop.setHSL(((-mustarD[g] + 8 * uniforms.brelued.value) * uniforms.brelued.value) % 24 / 24., 1., Math.pow(mustarD[g] / lightingScaleStar,2));//297 is around the highest heard note

                        const rpio2 = arm + pi / 2.;
                        if (pebbles||RockInTheWater == 0 || RockInTheWater == 1) {

                            let x=-Math.sin(rpio2);
                            let y=-Math.cos(rpio2);
                            let pebbleSize = .1;
                            if(onO&&!pebbles)
                            {
                             x *= widt ;
                             y *= widt ;
                            }
                            else
                            {
                                x*=pebbleSize/2;
                                y*=pebbleSize/2;
                            }
                            const xr = lengtOriginal * -Math.sin(arm);
                            const yr = lengtOriginal * -Math.cos(arm);
                            const depth = -1. + lengtOriginal / maxToMin * waterRadiusScalar * starShipDepthInSet;//shortest bar on top

                            if (pebbles&&!onO)
                            {
                                let greenT = 1.;
                                let rType=1;
                                let bType=0
                                if(uniforms.brelued.value!=1)
                                {
                                    rType=0;
                                 bType=1
                                }
                                starAndDotsColorAttribute.setXYZW(starStride + 0, rType,0,bType, 1.)
                                starAndDotsColorAttribute.setXYZW(starStride + 1, 0,greenT,0, .999)
                                starAndDotsColorAttribute.setXYZW(starStride + 2, bType,0,rType, 1.)

                            }
                            else if (RockInTheWater == 1) {
                                let greyTone = (mustarD[g] + 72) / lightingScaleStar;//may not be an exact value
                                let maxVop = Math.max(vop.r, Math.max(vop.g, vop.b))
                                let vopr = vop.r / maxVop;
                                let vopg = vop.g / maxVop;
                                let vopb = vop.b / maxVop;
                                //for(var yy=0;yy<3;yy++)
                                starAndDotsColorAttribute.setXYZW(starStride + 0, vop.r, vop.g, vop.b, 1.)
                                starAndDotsColorAttribute.setXYZW(starStride + 1, vop.r, vop.g, vop.b, .5)
                                starAndDotsColorAttribute.setXYZW(starStride + 2, vop.r, vop.g, vop.b, 1.)

                            }
                            else {
                                starAndDotsColorAttribute.setXYZW(starStride, vop.r, vop.g, vop.b, 1.)
                                starAndDotsColorAttribute.setXYZW(starStride + 1, vop.r, vop.g, vop.b, -1.5)
                                starAndDotsColorAttribute.setXYZW(starStride + 2, vop.r, vop.g, vop.b, 1.)
                            }

                            if(pebbles&&!onO)
                            {
                            starAndDotsPositionAttribute.setXYZ(starStride, (xr - x), (yr - y), depth)
                            starAndDotsPositionAttribute.setXYZ(starStride + 1, xr*(1.-pebbleSize), yr*(1.-pebbleSize), 0.)
                            starAndDotsPositionAttribute.setXYZ(starStride + 2, (xr + x), (yr + y), depth)
                            }
                            else
                            {

                            starAndDotsPositionAttribute.setXYZ(starStride, (xr - x), (yr - y), depth)
                            starAndDotsPositionAttribute.setXYZ(starStride + 1, 0., 0., 0.)
                            starAndDotsPositionAttribute.setXYZ(starStride + 2, (xr + x), (yr + y), depth)
                            }
                        }
                        /* rectangular star    star.push(
                         
                         -x,    -y,  depth,
                         x,    y,  depth,
                         (xr+x), (yr+y),  depth,
                         -x, -y,  depth,
                         (xr+x), (yr+y),  depth,
                         (xr-x), (yr-y),  depth,
                         ) ;
                         */
                        if (RockInTheWater == 1 || RockInTheWater == 2||RockInTheWater==3) {
                            if (RockInTheWater == 2) {

                                starAndDotsPositionAttribute.setXYZ(starStride, 0, 0, 0)
                                starAndDotsPositionAttribute.setXYZ(starStride + 1, 0., 0., 0.)
                                starAndDotsPositionAttribute.setXYZ(starStride + 2, 0, 0, 0)
                            }
                            var wideness = (testarContinuous[g] / 255 * ampThresh ** .5 - zoomOutRatchetThreshold) * starshipSize;//ampThresh is signal average, it may or may not be an equivalent to fft bin amp/255, but it works to prevent jamming at high volumes
                            if (wideness <= 0) wideness = 1. / 255. * starshipSize;
                            var xyStarParticle = {};
                            xyStarParticle.x = wideness * -Math.sin(rpio2);//this is the
                            xyStarParticle.xr = -Math.sin(arm) / fill;//this is the outwards length of each pulse
                            xyStarParticle.y = wideness * -Math.cos(rpio2);
                            xyStarParticle.yr = -Math.cos(arm) / fill;
                            xyStarParticle.vop = vop;
                            xyStarParticle.widt = wideness;
                            xyStarParticle.lengt = 1. / fill
                            xyStarParticle.time = uniforms["time"].value;
                            xyStarParticle.interpolation = interpolation;
                            xyStarParticle.interpolationFramesScaled = interpolation / 60. / 4.;
                            xyStarParticle.amp = testarContinuous[g]/255.
                            xyStarParticle.staticX = staticX;
                            xyStarParticle.staticY = staticY;

                            starStreamIndex = (starStreamIndex + 1) % starCount;
                            xyStarParticleArray[starStreamIndex] = xyStarParticle;
                       
                          }
                        starStride += 3;

                    }
                    else {
                        starAndDotsColorAttribute.setXYZW(starStride, 0, 0, 0, 0)
                        starAndDotsColorAttribute.setXYZW(starStride + 1, 0, 0, 0, 0)
                        starAndDotsColorAttribute.setXYZW(starStride + 2, 0, 0, 0, 0)

                        starAndDotsPositionAttribute.setXYZ(starStride, 0, 0, 0)
                        starAndDotsPositionAttribute.setXYZ(starStride + 1, 0, 0, 0)
                        starAndDotsPositionAttribute.setXYZ(starStride + 2, 0, 0, 0)
                        starStride += 3;

                    }
                }



5



                if ((RockInTheWater == 1 || RockInTheWater == 2||RockInTheWater == 3)) {

                    //scene.add(starStreamMesh)

                    let loopsToCull = starCount;
                    
loopOfCulling=starStreamIndex
//console.log(xyStarParticleArray[loopOfCulling] )

for(let jkl = 0.; jkl<starCount*2; jkl++)
{
                            starStreamPositionAttribute.setXYZ(jkl *3 , 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 1, 0, 0, 0, 0)

                            starStreamPositionAttribute.setXYZ(jkl *3 +1, 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 1, 0, 0, 0, 0)

                            starStreamPositionAttribute.setXYZ(jkl *3 +2, 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 2, 0, 0, 0, 0)

    }
                
let speed = 2.
                    if (xyStarParticleArray[loopOfCulling] != null) 
while (loopsToCull >0) {
if ((
(uniforms["time"].value - xyStarParticleArray[loopOfCulling].time)
>secondsToEdge*1.5*speed&&RockInTheWater == 3) || 
((RockInTheWater == 1||RockInTheWater==2.)&&
uniforms["time"].value - xyStarParticleArray[loopOfCulling].time > maxToMin * secondsToEdge * shellBoost)
)
{
xyStarParticleArray[loopOfCulling] = null;

}   if (xyStarParticleArray[(loopOfCulling-1+starCount)%starCount] == null) break ;



loopOfCulling = (loopOfCulling -1+ starCount) % starCount;
//console.log("HERE")

loopsToCull--

}
//console.log("loopOfCullin+ "+loopOfCulling)
                    let OUTERSHELL = maxToMin * secondsToEdge;
                    let m = xyStarParticleArray[starStreamIndex];
                    if (m != null) {
                        let lastLoopTime = m.time;
                        let timeShift = 0.;
                        let w = timeShift / m.lengt / secondsToEdge;
                        let withinRadialDelimiter = timeShift + m.lengt < OUTERSHELL;
                        let depthINNER = (-starShipDepthInSet + timeShift / OUTERSHELL) * starShipDepthInSet;
                        let depthOUTER = depthINNER + m.lengt;
                        let starStreamStride = 0;
let fitin =l3/logStabilizationConstant/logStabilizationConstant
                        let starMoment = starStreamIndex;
                        let sizeSpeed =1./3.*logStabilizationConstant;//theres no way this math is right! Yet it's so close to exactly right that I don't want to strive against the wind

                        while (xyStarParticleArray[starMoment] != null && starMoment != (starStreamIndex + 1) % starCount) {
                 //  if(takingToLong(100))break;
                            m = xyStarParticleArray[starMoment];
                            if (lastLoopTime != m.time) {
                              if(RockInTheWater == 1||RockInTheWater==2.)
                                timeShift = uniforms["time"].value - m.time;
else
                                            timeShift = (-((uniforms["time"].value - m.time)/speed-1.)*sizeSpeed+1.+.5/sizeSpeed);
                                    w = timeShift / m.lengt / secondsToEdge;
                                withinRadialDelimiter = timeShift + m.lengt < OUTERSHELL * shellBoost;// OUTERSHELL times 1.1 to prevent remnant pieces around edge
                                depthINNER = -starShipDepthInSet + timeShift / OUTERSHELL * (1. - starShipDepthInSet);
                                depthOUTER = depthINNER + m.lengt;

                                lastLoopTime = m.time;
                            }



                            if (m.interpolation<20&&m.interpolation!=1&&
                          
                                withinRadialDelimiter) {
                                let bulletY = 0;
                                let bulletX = 0;
                                if (window.BulletMine != 0) {
                                    let blt = m.interpolationFramesScaled * BulletMine;
                                    bulletY = (m.staticY - staticY) * blt;
                                    bulletX = (m.staticX - staticX) * blt;
                                }
                                var outSetX = (w * m.xr - bulletX);;//apparently something is flipped
                                var outSetY = (w * m.yr - bulletY);
                               if(RockInTheWater==3)
                               {
                                outSetX*=sizeSpeed
                                outSetY*=sizeSpeed
                               }
                                //let alph = timeShift*starShipDepthInSet;
                                for (var yy = 0; yy < 6; yy++) starStreamColorAttribute.setXYZW(starStreamStride + yy, m.vop.r, m.vop.g, m.vop.b, timeShift*.32 )//alpha is beta
                                //if(xyStarParticleArray[(starMoment-1+starCount)%starCount])console.log(timeShift)
                                const nx = -m.x + outSetX
                                const ny = -m.y + outSetY
                                var xShift = m.x + outSetX;
                                var yShift = m.y + outSetY;
                                var xrShifted = m.xr + xShift;
                                var yrShifted = m.yr + yShift;
//xShift/=fitin;
//yShift/=fitin;
                                starStreamPositionAttribute.setXYZ(starStreamStride, nx, ny, depthINNER)
                                starStreamPositionAttribute.setXYZ(starStreamStride + 1, xShift, yShift, depthINNER)
                                starStreamPositionAttribute.setXYZ(starStreamStride + 2, xrShifted, yrShifted, depthOUTER)
                                starStreamPositionAttribute.setXYZ(starStreamStride + 3, nx, ny, depthINNER)
                                starStreamPositionAttribute.setXYZ(starStreamStride + 4, xrShifted, yrShifted, depthOUTER)
                                starStreamPositionAttribute.setXYZ(starStreamStride + 5, m.xr + nx, m.yr + ny, depthOUTER)

                            }
                            else if(timeShift>0) break;
                            starStreamStride += 6;
                            starMoment = (starMoment - 1 + starCount) % starCount;

                        }
                    }

                    starStreamPositionAttribute.needsUpdate = true;
                    starStreamColorAttribute.needsUpdate = true;
                }

                    starAndDotsPositionAttribute.needsUpdate = true;
                    starAndDotsColorAttribute.needsUpdate = true;

            }




             maxTestar = Number.MIN_VALUE;
             minTestar = Number.MAX_VALUE;


            starStride = 0;
            if(!onO) {//start drawing of just twenty four frets here 

                if((!pebbles)||onO)
                {
                for (var g = 0; g < starArms * 3; g++) {//wipe out the after image of the 1024 frets
                    starAndDotsColorAttribute.setXYZW(g, 0, 0, 0, 0.)
                    starAndDotsPositionAttribute.setXYZ(g, 0, 0, 0)
                }

                    starAndDotsPositionAttribute.needsUpdate = true;
                    starAndDotsColorAttribute.needsUpdate = true;
            }


                for (var g = 0; g < EldersLeg; g++) {
                    if (testar[g] > maxTestar) { maxTestar = testar[g]; }
                    if (testar[g] < minTestar) minTestar = testar[g];
                }
                if (maxTestar == minTestar) minTestar = 0;

                let maxFret = Number.MIN_VALUE;
                let minFret = Number.MAX_VALUE;

                for (var g = 0; g < EldersLeg; g++) {
                    if (innerFrets[g] > maxFret) { maxFret = innerFrets[g]; }
                    if (innerFrets[g] < minFret) minFret = innerFrets[g];
                }
                if (maxFret == minFret) minFret = 0;

                let maxMinDiff = maxFret - minFret;
                let growTopAndBottom = false;
                let twoOr1 = EldersLeg <= 2
                if (twoOr1) { maxTestar = 1; minTestar = 0; }
                let bottomNote = Math.round(-twist + 24) % 24;
                let topNote = Math.round(-twist + 60) % 24;
                let bigness = 4./9.;//3./7.;
                let centerDisplacement = 1. / 2 * bigness;//4./7.;//9./14.;

                var TransparencyStar = 1.;//.5?
                var TransparencyStar2 = 1.;

                let inset = 1.;
                let depBuffer = (-starShipDepthInSet + (1. - starShipDepthInSet)) / inset - 1. + 1. / inset;
                let oddSkew = EldersLeg % 2 / 2;
                let fretMultiplied = oddSkew + EldersLeg / ((radialWarp < 1) ? radialWarp : 1);
                let crownBarStride = 0;
                for (var g = oddSkew; g < fretMultiplied; g++) {
                    let incrementation = (EldersLeg % 2 == 0) ? g % 2 : (g + 1) % 2;
                    //incrementation/=2.;
                    incrementation++;
                    ;

                    let arm = 0;
                    let lengt = 0;
                    let widt = 0;
                    if (EldersLeg > 0.) {
                        widt = starshipSize / (EldersLeg / 24.) ** .5 / incrementation / 2.;
                        if (growTopAndBottom) {
                            if (g == bottomNote && EldersLeg == 24) widt *= 2.;
                            else if (g == topNote && EldersLeg == 24) widt *= 1.5;
                        }

                        arm = flip * (g * radialWarp + twist * EldersLeg / 24.) % EldersLeg / EldersLeg * pi * 2.;
                       if(maxTestar!=minTestar) lengt = ((testar[(g + EldersLeg / 2.) % EldersLeg]) - minTestar) / (maxTestar - minTestar);
                        if (minTestar == testar[(g + EldersLeg / 2.) % EldersLeg] || testar[(g + EldersLeg / 2.) % EldersLeg] < 0.) lengt = 0.;//cull miniumum throughput
                        if (twoOr1) {
                            lengt /= 2. ** 15. / EldersLeg;
                            lengt = lengt ** .25;
                        }
                    }
                    gEven=(Math.round(g-oddSkew)%EldersLeg);
                    if(lengt>crownBarBoost[gEven])
                    {
                           crownBarBoost[gEven]=lengt
                    }

                    else 
                        {
                            crownBarBoost[gEven] -= interpolation/45.

                        }
                           if(lengt>crownHeadBoost[gEven])
                    {
                           crownHeadBoost[gEven]=lengt
                           timeOfCast[gEven]=uniforms.time.value
                    }

                    else if(uniforms.time.value-timeOfCast[gEven]>2./3. )
                            crownHeadBoost[gEven]-= interpolation/75.;

                    let dep = -.99;//depBuffer/1.001**(lengt);

                    let BlackOrWhiteFRET = .5;
                    //   lengt=1.;
                    if (EldersLeg % 2 == 0 &&
                        Oreo != 0) {
                        const nt = Math.round(g / EldersLeg * 12 + 6) % 12;
                        if ((nt == 7 || nt == 5 || nt == 2 || nt == 0 || nt == 10) == (Oreo == 1)) BlackOrWhiteFRET = -1.;
                        else BlackOrWhiteFRET = .875;
                    }

                    const vop = new THREE.Color();
                    const pureColor = new THREE.Color();

                    let h = ((20 / 24. * EldersLeg * uniforms.brelued.value - g) * uniforms.brelued.value) % EldersLeg / EldersLeg;
                    {
                        if (g == topNote && (uniforms.Character.value == 2 || uniforms.Character.value == 1)) {
                            pureColor.setRGB(.75, .75, .75);
                            vop.setRGB(.75, .75, .75);
                        }
                        else if (g == bottomNote && (uniforms.Character.value == 2 || uniforms.Character.value == 1)) {
                            let blackFret = .49;
                            pureColor.setRGB(blackFret, blackFret, blackFret);
                            vop.setRGB(blackFret, blackFret, blackFret);
                        }

                        else {
                            vop.setHSL(h, 1., BlackOrWhiteFRET);
                            pureColor.setHSL(h, 1., .5);

                        }
                    }



                    //inner Star inspired by https://www.youtube.com/watch?v=_MTbjHKtobY Neffex song
                    const rpio2 = arm + pi / 2.;
                    let xBoost = -Math.sin(arm) * centerDisplacement;
                    let yBoost = -Math.cos(arm) * centerDisplacement;

                    let x = widt * -Math.sin(rpio2) * bigness;
                    let y = widt * -Math.cos(rpio2) * bigness;
                    let xr = lengt * -Math.sin(arm) * bigness;
                    let yr = lengt * -Math.cos(arm) * bigness;
                    // if(vop.r==vop.g||vop.b==vop.g)TransparencyStar=.875;
                    //  else
                    //         if(vop.g==0.)   TransparencyStar*=(vop.r+vop.b*2.)/Math.max(vop.b,vop.r)/3.;

                    //else TransparencyStar/=2.;



                    starColorAttribute.setXYZW(starStride, pureColor.r, pureColor.g, pureColor.b, 1.)
                    starColorAttribute.setXYZW(starStride + 1, pureColor.r, pureColor.g, pureColor.b, 1.)
                    starColorAttribute.setXYZW(starStride + 2, vop.r, vop.g, vop.b, 1.)
                    starColorAttribute.setXYZW(starStride + 3, pureColor.r, pureColor.g, pureColor.b, 1.)
                    starColorAttribute.setXYZW(starStride + 4, vop.r, vop.g, vop.b, 1.)
                    starColorAttribute.setXYZW(starStride + 5, vop.r, vop.g, vop.b, 1.)

                    starPositionAttribute.setXYZ(starStride, -x + xBoost, -y + yBoost, dep)
                    starPositionAttribute.setXYZ(starStride + 1, x + xBoost, y + yBoost, dep)
                    starPositionAttribute.setXYZ(starStride + 2, (xr + x), (yr + y), dep)

                    starPositionAttribute.setXYZ(starStride + 3, -x + xBoost, -y + yBoost, dep)
                    starPositionAttribute.setXYZ(starStride + 4, (xr + x), (yr + y), dep)
                    starPositionAttribute.setXYZ(starStride + 5, (xr - x), (yr - y), dep)



                    starStride += 6;
if(window.staff)
{
                    var interpDth = 1./2./interpolation;

/*
let fulcrum = .8
     crownBarDegree[gEven] *=((((2*crownBarDegree[gEven]//((Math.abs(.5-crownBarDegree[gEven])*2))
     **(crownBarDegree[gEven]*2-1.)
        )
        ))**(lengt-fulcrum/2.))**interpDth
        */
                                        if(crownBarDegree[gEven]<.125)crownBarDegree[gEven]=.2;
                                        else if(crownBarDegree[gEven]>1.)crownBarDegree[gEven]=1.;    
                                        else if (!isFinite(crownBarDegree[gEven]))crownBarDegree[gEven]=.49;

                    var halfWayBump = 0;
            let c = new THREE.Color;
                    let crownHeightFixed = (1.-logStabilizationConstant)/l3;
                    let crownHeight =crownHeightFixed;
                    let headCrownAlternator = 0;
                    let lineOrSpace =-1;
                    let boost = crownBarBoost[gEven];
                    let boostalternated = crownHeadBoost[gEven]
                    let octaveSwitch = EldersLeg*2;
                    if(g>=EldersLeg/4.&&g<=EldersLeg*3./4.)
                    {
                     // lineOrSpace*=-1;
                        halfWayBump+=2.;
                        headCrownAlternator=crownHeight;
                        crownHeight=0;
                        let boostbuffer = boost;
                        boost=boostalternated;
                        boostalternated=boostbuffer;
                        octaveSwitch=EldersLeg*3;

                    }
                             let xBoostCrown = -Math.sin(arm) * (centerDisplacement+boost/4.+headCrownAlternator);
                    let yBoostCrown = -Math.cos(arm) * (centerDisplacement+boost/4.+headCrownAlternator);

                    let xCrown = widt * -Math.sin(rpio2) * bigness*crownBarDegree[(gEven+octaveSwitch-EldersLeg)%(EldersLeg*2)];
                    let yCrown = widt * -Math.cos(rpio2) * bigness*crownBarDegree[(gEven+octaveSwitch-EldersLeg)%(EldersLeg*2)];

                             let xrCrown = -Math.sin(arm) * (centerDisplacement+boost/4.+headCrownAlternator+crownHeightFixed);
                    let yrCrown = -Math.cos(arm) * (centerDisplacement+boost/4.+headCrownAlternator+crownHeightFixed);
                    let depCrown = dep;//*crownBarDegree;

                    {
                    if((EldersLeg==24)&&(g+2+halfWayBump)%(EldersLeg/6.)==0)lineOrSpace=1./3.;

                    else if((g+halfWayBump)%(EldersLeg/3.)==0)lineOrSpace*=-1;
                    else if((EldersLeg==24)&&incrementation==2)lineOrSpace=.2
                    if(lineOrSpace==-1)  c.setStyle("white");
                    else if (Math.abs(lineOrSpace)!=1.)                      c.setRGB(lineOrSpace,lineOrSpace,lineOrSpace)

                    else                         c.setStyle("black");
                    }

                    let staffColor = lineOrSpace;
                           if(g==0)staffColor=2./3.;
                    let staffAlpha = 1.;

                    
                    // if(vop.r==vop.g||vop.b==vop.g)TransparencyStar=.875;
                    //  else
                    //         if(vop.g==0.)   TransparencyStar*=(vop.r+vop.b*2.)/Math.max(vop.b,vop.r)/3.;

                    //else TransparencyStar/=2.;

                             let xBoostHead = -Math.sin(arm) * (centerDisplacement+boostalternated/4.+crownHeight*2);
                    let yBoostHead = -Math.cos(arm) * (centerDisplacement+boostalternated/4.+crownHeight*2);
                    crownHead[gEven].geometry.dispose();
            crownHead[gEven].material.color=c;
            
                                crownHead[gEven].geometry = new THREE.CircleGeometry((1.-logStabilizationConstant)*(crownBarDegree[(gEven
                                    +octaveSwitch)%(EldersLeg*2)]/2+1./3.)/incrementation, 24, 1);
                                crownHead[gEven].position.set(xBoostHead, yBoostHead, -.99);
     crownHead[gEven].needsUpdate=true;



  /*
                    crownBarColorAttribute.setXYZW(crownBarStride, pureColor.r, pureColor.g, pureColor.b, 1.)
                    crownBarColorAttribute.setXYZW(crownBarStride + 1, pureColor.r, pureColor.g, pureColor.b, 1.)
                    crownBarColorAttribute.setXYZW(crownBarStride + 2, vop.r, vop.g, vop.b, 1.)
                    crownBarColorAttribute.setXYZW(crownBarStride + 3, pureColor.r, pureColor.g, pureColor.b, 1.)
                    crownBarColorAttribute.setXYZW(crownBarStride + 4, vop.r, vop.g, vop.b, 1.)
                    crownBarColorAttribute.setXYZW(crownBarStride + 5, vop.r, vop.g, vop.b, 1.)
               */   
              
                    crownBarColorAttribute.setXYZW( crownBarStride, staffColor, staffColor, staffColor, staffAlpha)
                     crownBarColorAttribute.setXYZW( crownBarStride + 1,staffColor, staffColor, staffColor, staffAlpha)
                     crownBarColorAttribute.setXYZW( crownBarStride + 2, staffColor, staffColor, staffColor, staffAlpha)
                     crownBarColorAttribute.setXYZW( crownBarStride + 3,staffColor, staffColor, staffColor, staffAlpha)
                     crownBarColorAttribute.setXYZW( crownBarStride + 4, staffColor, staffColor, staffColor, staffAlpha)
                     crownBarColorAttribute.setXYZW( crownBarStride + 5, staffColor, staffColor, staffColor, staffAlpha)

                     crownBarPositionAttribute.setXYZ( crownBarStride, -xCrown + xBoostCrown, -yCrown + yBoostCrown, depCrown)
                     crownBarPositionAttribute.setXYZ( crownBarStride + 1, xCrown + xBoostCrown, yCrown + yBoostCrown, depCrown)
                     crownBarPositionAttribute.setXYZ( crownBarStride + 2, (xrCrown + xCrown), (yrCrown + yCrown), depCrown)

                     crownBarPositionAttribute.setXYZ( crownBarStride + 3, -xCrown + xBoostCrown, -yCrown + yBoostCrown, depCrown)
                     crownBarPositionAttribute.setXYZ( crownBarStride + 4, (xrCrown + xCrown), (yrCrown + yCrown), depCrown)
                    crownBarPositionAttribute.setXYZ( crownBarStride + 5, (xrCrown - xCrown), (yrCrown - yCrown), depCrown)



                    crownBarStride+=6;
}

                    x *= -centerDisplacement / 2. / bigness;
                    y *= -centerDisplacement / 2. / bigness;
                    // if (g==bottomNote&&EldersLeg==24)   x/=2.;
                    //else
                    //x/=1.25;
                    //y/=1.25;
                    if (maxMinDiff != 0 && !twoOr1) {
                        lengt = (innerFrets[(g + EldersLeg / 2.) % EldersLeg] - minFret) / (maxFret - minFret);

                    }
                    else {
                        lengt = testar[(g + EldersLeg / 2.) % EldersLeg];
                        //if(twoOr1)
                        {
                            lengt /= 2. ** 15. / EldersLeg;
                            lengt = lengt ** .25;
                        }
                    }
                    if (maxMinDiff != 0 || twoOr1) {
                        xr = -(lengt - 1.) * -Math.sin(arm) * centerDisplacement;
                        yr = -(lengt - 1.) * -Math.cos(arm) * centerDisplacement;
                        if (growTopAndBottom) {
                            if (g == bottomNote && EldersLeg == 24) { x /= 1.5; y /= 1.5 }
                            else if (g == topNote && EldersLeg == 24) { x /= 1.25; y /= 1.25 }
                        }
                        starPositionAttribute.setXYZ(starStride, -x + xBoost, -y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 1, x + xBoost, y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 2, (xr + x), (yr + y), dep)

                        starPositionAttribute.setXYZ(starStride + 3, -x + xBoost, -y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 4, (xr + x), (yr + y), dep)
                        starPositionAttribute.setXYZ(starStride + 5, (xr - x), (yr - y), dep)


                        /*
                                starColorAttribute.setXYZW(starStride,vop.r,vop.g,vop.b,TransparencyStar)
                                starColorAttribute.setXYZW(starStride+1,vop.r,vop.g,vop.b,TransparencyStar)
                                starColorAttribute.setXYZW(starStride+2,pureColor.r,pureColor.g,pureColor.b,TransparencyStar2)
                                starColorAttribute.setXYZW(starStride+3,vop.r,vop.g,vop.b,TransparencyStar)
                                starColorAttribute.setXYZW(starStride+4,pureColor.r,pureColor.g,pureColor.b,TransparencyStar2)
                                starColorAttribute.setXYZW(starStride+5,pureColor.r,pureColor.g,pureColor.b,TransparencyStar2)
                                     */


                        starColorAttribute.setXYZW(starStride, pureColor.r, pureColor.g, pureColor.b, TransparencyStar)
                        starColorAttribute.setXYZW(starStride + 1, pureColor.r, pureColor.g, pureColor.b, TransparencyStar)
                        starColorAttribute.setXYZW(starStride + 2, pureColor.r, pureColor.g, pureColor.b, TransparencyStar2)
                        starColorAttribute.setXYZW(starStride + 3, pureColor.r, pureColor.g, pureColor.b, TransparencyStar)
                        starColorAttribute.setXYZW(starStride + 4, pureColor.r, pureColor.g, pureColor.b, TransparencyStar2)
                        starColorAttribute.setXYZW(starStride + 5, pureColor.r, pureColor.g, pureColor.b, TransparencyStar2)

                        starStride += 6;

                        let greyBoost = (1. + incrementation / 2.) * Math.log(3);
                        x *= greyBoost;
                        y *= greyBoost;

                        dep /= 1.01;
                        starPositionAttribute.setXYZ(starStride, -x + xBoost, -y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 1, x + xBoost, y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 2, (xr + x), (yr + y), dep)

                        starPositionAttribute.setXYZ(starStride + 3, -x + xBoost, -y + yBoost, dep)
                        starPositionAttribute.setXYZ(starStride + 4, (xr + x), (yr + y), dep)
                        starPositionAttribute.setXYZ(starStride + 5, (xr - x), (yr - y), dep)


                        let boostedGrey = 129 / 255.
                        starColorAttribute.setXYZW(starStride, boostedGrey, boostedGrey, boostedGrey, 1.)
                        starColorAttribute.setXYZW(starStride + 1, boostedGrey, boostedGrey, boostedGrey, 1.)
                        starColorAttribute.setXYZW(starStride + 2, boostedGrey, boostedGrey, boostedGrey, 1.)
                        starColorAttribute.setXYZW(starStride + 3, boostedGrey, boostedGrey, boostedGrey, 1.)
                        starColorAttribute.setXYZW(starStride + 4, boostedGrey, boostedGrey, boostedGrey, 1.)
                        starColorAttribute.setXYZW(starStride + 5, boostedGrey, boostedGrey, boostedGrey, 1.)

                        starStride += 6;



                    }
                }

            }
            else
            {

                for(let bg=0.;bg<EldersLeg*18;bg++)
                {
                    starColorAttribute.setXYZW(bg, 0, 0, 0, 0.)

                    starPositionAttribute.setXYZ(bg, 0, 0, 0, 0.)
                }
                                for(let bg=0.;bg<EldersLeg*6;bg++)
                {
                     crownBarColorAttribute.setXYZW( bg, 0, 0, 0, 0.)
                     crownBarPositionAttribute.setXYZ( bg, 0, 0, 0, 0.)
                }

                                    for(let bg=0.;bg<EldersLeg;bg++)
                {
                                crownHead[bg].geometry = new THREE.CircleGeometry(0.,0.,0.,3., 1);
                                crownHead[bg].position.set(0, 0, 1);
     crownHead[bg].needsUpdate=true;
                }


            }

                        crownBarPositionAttribute.needsUpdate = true; // required after the first render
            crownBarColorAttribute.needsUpdate = true; // required after the first render

            starPositionAttribute.needsUpdate = true; // required after the first render
            starColorAttribute.needsUpdate = true; // required after the first render

            if (window.octaveStars) {

                var fingerStride = 0;
                fiveAndSeven();
                let maxFinger = 0;
                let minFinger = 100000000;
                for (var t = 0; t < 12; t++) {
                    for (var g = 0; g < 10; g++) {
                        if (isFinite(twelve[t][g])) {
                            if (twelve[t][g] > maxFinger) maxFinger = twelve[t][g];
                            if (twelve[t][g] < minFinger) minFinger = twelve[t][g];
                        }

                    }
                }

                for (var ns = 0; ns < 12; ns++) {
                    let t = (ns + 11) % 12;//(t+10)%12;//(t+4)%12.
                    var vop = new THREE.Color();
                    let BlackOrWhite = 1;
                    const noteGrey = Math.abs(t - (6 - twist / 2.) + 12) % 12;
                    if (t == 7 || t == 5 || t == 2 || t == 0 || t == 10) {
                        BlackOrWhite = 0.;
                    }
                    if ((noteGrey < .5 || noteGrey > 11.5) && uniforms.Character.value != 2 && BlackOrWhite != 0.) {
                        // if(!uniforms.pixelSTAR.value)
                        if (blankBackground && !starClover) BlackOrWhite = 1.;
                        else BlackOrWhite = .5
                    }
                    else if (((uniforms.Character.value == 0 && (noteGrey < 6.5 && noteGrey > 5.5)) && BlackOrWhite != 1.) && uniforms.colorCombo.value != 20 && !blankBackground && starClover) {
                        // if(!uniforms.pixelSTAR.value)BlackOrWhite=.5;
                        //  else BlackOrWhite=0.;
                    }

                    else if (uniforms.colorCombo.value == 20) {
                        if (uniforms.musicAngelMan.value > 0 && (uniforms.Character.value == 4 || uniforms.Character.value == 3)
                            && ((uniforms.Character.value == 3 && (t < .5 || t > 11.5)) || (t < 2.5 && t > 1.5) || (t < 10.5 && t > 9.5) || (t < 7.5 && t > 6.5) || (t > 4.5 && t < 5.5))) BlackOrWhite = .5;
                        else if (uniforms.musicAngelMan.value == 0 && uniforms.Character.value == 3 && (t < .5 || t > 11.5)) BlackOrWhite = .5;
                        else if (uniforms.musicAngelMan.value == 0 && uniforms.Character.value == 4 && (t < 6.5 && t > 5.5));
                        else if (((t < 7.5 && t > 6.5) || (t > 4.5 && t < 5.5))) BlackOrWhite = .5;

                    }
                    vop.setRGB(BlackOrWhite, BlackOrWhite, BlackOrWhite);

                    for (var g = 0; g < 10; g++) {
                        const widt = pi / 120.;
                        const finger = (isFinite(twelve[ns][g])) ? twelve[ns][g] : 0;
                        let arm = ((g + 5) % 10 - .5) / 10. * pi * 2. * uniforms.witnessFlip.value;

                        var lengt = (isFinite(maxFinger) && maxFinger != 0) ? (finger) / maxFinger * (1. - pi / 12.) : 0;
                        lengt *= starWitnessSize;


                        for (var yy = 0; yy < 6; yy++)   starsANDwitnessesColorAttribute.setXYZ(fingerStride + yy, vop.r, vop.g, vop.b)

                        const rpio2 = arm + pi / 2.;
                        const fingerTwist = ((flip * (ns + 5.) + twist / 2. * flip + 12) % 12) / 12. * 2. * pi;
                        const x = widt * -Math.sin(rpio2 + fingerTwist);
                        const y = widt * -Math.cos(rpio2 + fingerTwist);
                        const xr = pi / 12. * lengt * -Math.sin(arm + fingerTwist);
                        const yr = pi / 12. * lengt * -Math.cos(arm + fingerTwist);
                        const offsetX = -Math.sin(fingerTwist) * (3. / 4.);//1.25
                        const offsetY = -Math.cos(fingerTwist) * (3. / 4.);//1.25
                        const depth = -1.;//this depth should mean that half the trail is above and half below

                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride, -x + offsetX, -y + offsetY, depth)
                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride + 1, x + offsetX, y + offsetY, depth)
                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride + 2, (xr + x) + offsetX, (yr + y) + offsetY, depth)
                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride + 3, -x + offsetX, -y + offsetY, depth)
                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride + 4, (xr + x) + offsetX, (yr + y) + offsetY, depth)
                        starsANDwitnessesPositionAttribute.setXYZ(fingerStride + 5, (xr - x) + offsetX, (yr - y) + offsetY, depth)

                        fingerStride += 6;
                    }

                }

            }
            else for (var t = 0; t < 12 * 10 * 3 * 2; t++) {
                starsANDwitnessesPositionAttribute.setXYZ(t, 0, 0, 0)
            }

            starsANDwitnessesPositionAttribute.needsUpdate = true; // required after the first render
            starsANDwitnessesColorAttribute.needsUpdate = true; // required after the first render







            let hpStride = 0;

            if (window.pzyghthe != 0) {
                scene.add(harmonicPzyghtheMesh)

                if (window.pzyghthe >= 3 && pitch - lastPitch != 0) upOrDown = Math.sign(pitch - lastPitch);

                for (var t = 0; t < xenOctaveFactor; t++) {
                    for (var g = 0; g < 12; g++) {
                        const circumscription = 8.
                        const widt = (2.-starWitnessSizeFULL)/(circumscription*2);
                        //const lengt =starshipSize/(t+(g+1.)/12)**.5/7.;
                        var vop;
    let wisdom;
                        if (window.pzyghthe == 1) wisdom = 1;
                        else if (window.pzyghthe == 2) wisdom = -1;
                        else if (window.pzyghthe == 3) wisdom = upOrDown;
                        else if (window.pzyghthe == 4) wisdom = -upOrDown;
                        if(wisdom == uniforms.brelued.value)
                        {
                        if(g%2==0)
                         vop = 0;
                        else if(g%2==1)
                         vop = 1;
                    }
                    else 
                    {

                        if(g%2==0)
                         vop = 1;
                        else if(g%2==1)
                         vop = 0;
                    }

                    let transpzygthe = 1.;
                        //   for(var yy=0;yy<6;yy++)   harmonicColorAttribute.setXYZW(hpStride+yy,vop.r,vop.g,vop.b,1.)
                        harmonicColorAttribute.setXYZW(hpStride + 0, vop, vop, vop, transpzygthe)
                        harmonicColorAttribute.setXYZW(hpStride + 1, vop, vop, vop, transpzygthe)
                        harmonicColorAttribute.setXYZW(hpStride + 2, vop, vop, vop, transpzygthe)
                        harmonicColorAttribute.setXYZW(hpStride + 3, vop, vop, vop, transpzygthe)
                        harmonicColorAttribute.setXYZW(hpStride + 4, vop, vop, vop, transpzygthe)
                        harmonicColorAttribute.setXYZW(hpStride + 5, vop, vop, vop, transpzygthe)
                    
                        let intervalCount = 4;
                        let radialHarmonicInterval = Math.PI*intervalCount*(1/(1.+g+t*12))*1.5/2**(7/12.)*wisdom

                            /*
                        let radialHarmonicInterval =
                            wisdom * 2. * Math.PI * 2 ** (xenOctaveFactor - (t + (g) / 12.)) / 2 ** xenOctaveFactor;
                            */
                        const lengt = radialHarmonicInterval /(Math.PI*16.);
                        radialHarmonicInterval += -((note+window.twist/2.)/12 +.5)*pi*2*window.flip;//angle
                        
                        const xr = widt * -Math.sin(-radialHarmonicInterval);
                        const yr = widt * -Math.cos(-radialHarmonicInterval);
                        const x = wisdom * lengt * -Math.cos(radialHarmonicInterval);
                        const y = wisdom * lengt * -Math.sin(radialHarmonicInterval);
                        const depth = -1;

                      //  let hollowCenterSize = 2.;
                      //  if (g == 0) hollowCenterSize = 1.75;

                        var hollowCenterSize = 2.;
                        hollowCenterSize *= starWitnessSizeFULL*(23/24.)*circumscription;
                       // if (g == 0)hollowCenterSize*

                        const outSetX = xr * hollowCenterSize;
                        const outSetY = yr * hollowCenterSize;

                        const nx = -x + outSetX
                        const ny = -y + outSetY
                        const xShift = x + outSetX;//breadth
                        const yShift = y + outSetY;
                        const xrShifted = (xr + xShift)
                        const yrShifted = (yr + yShift)

                        harmonicPositionAttribute.setXYZ(hpStride, nx, ny, depth)
                        harmonicPositionAttribute.setXYZ(hpStride + 1, xShift, yShift, depth)
                        harmonicPositionAttribute.setXYZ(hpStride + 2, xrShifted, yrShifted, depth)
                        harmonicPositionAttribute.setXYZ(hpStride + 3, nx, ny, depth)
                        harmonicPositionAttribute.setXYZ(hpStride + 4, xrShifted, yrShifted, depth)
                        harmonicPositionAttribute.setXYZ(hpStride + 5, (xr + nx), yr + ny, depth)

                        hpStride += 6;
                    }

                }
            }

            harmonicPositionAttribute.needsUpdate = true; // required after the first render
            harmonicColorAttribute.needsUpdate = true; // required after the first render








            //https://www.youtube.com/watch?v=4SH_-YhN15A&list=WL&index=10&t=2328s  wouldn't this be cool  with the equalizer starship, description of process at beginning of video (now implemented with feedback buffer

            //      starGeometry = new THREE.BufferGeometry();

            //    starGeometry.setAttribute( 'position', new THREE.Float32BufferAttribute( star, 3 ).onUpload( disposeArray ) );
            //  starGeometry.setAttribute( 'color', new THREE.Float32BufferAttribute( starColors, 4 ).onUpload( disposeArray ));
            // starGeometry.computeBoundingBox();

            // starMesh.geometry.dispose();
            //starMesh.geometry=starGeometry;






for(let runningwater = 0.; runningwater<jerseyMarathon; runningwater++)//if(runningwater==0||uniforms.starOnDot.value != 0)
{

    let rw = watershed[runningwater];
    
            var loopLimit = (rw.trailDepth <= trailLength) ? rw.trailDepth : trailLength;
            let r = (rw.f + loopLimit - 1) % loopLimit;
            let s = rw.f;

            //if(isFinite(cx[r-1])&&isFinite(cx[s])&&isFinite(cy[r-1])&&isFinite(cy[s]))
            const scalar = 1.;


            let red1 = BlackOrWhiteNOTE, green1 = BlackOrWhiteNOTE, blue1 = BlackOrWhiteNOTE,
                red2 = BlackOrWhiteNOTE, green2 = BlackOrWhiteNOTE, blue2 = BlackOrWhiteNOTE;
            let r1 = BlackOrWhiteNOTE, g1 = BlackOrWhiteNOTE, b1 = BlackOrWhiteNOTE,
                r2 = BlackOrWhiteNOTE, g2 = BlackOrWhiteNOTE, b2 = BlackOrWhiteNOTE;

            var widts = 0.;

            var widtr = 0;

            var widtXperpS = 0;
            var widtYperpS = 0;
            var widtXperpR = 0;
            var widtYperpR = 0;


            var xrFinalNegatived = 0;
            var xrFinalPositived = 0;
            var xsFinalNegatived = 0;
            var xsFinalPositived = 0;

            var yrFinalNegatived = 0;
            var yrFinalPositived = 0;
            var ysFinalNegatived = 0;
            var ysFinalPositived = 0;
            if (rw.trailDepth < 8) {
                red1 = rw.pitchCol[r].r;
                green1 = rw.pitchCol[r].g;
                blue1 = rw.pitchCol[r].b;

                /*
                red2 = rw.pitchCol[s].r;
                green2 = rw.pitchCol[s].g;
                blue2 = rw.pitchCol[s].b;
*/
                widts = rw.trailWidth[s];

                widtr = rw.trailWidth[r];
                widtXperpS = widts * rw.xPerp[s];
                widtYperpS = widts * rw.yPerp[s];
                widtXperpR = widtr * rw.xPerp[r];
                widtYperpR = widtr * rw.yPerp[r];


                xrFinalNegatived = (wrapMidX(rw.cx[r],runningwater) - widtXperpR);
                xrFinalPositived = (wrapMidX(rw.cx[r],runningwater) + widtXperpR);
                xsFinalNegatived = (wrapMidX(rw.cx[s],runningwater) - widtXperpS);
                xsFinalPositived = (wrapMidX(rw.cx[s],runningwater) + widtXperpS);

                yrFinalNegatived = (wrapMidY(rw.cy[r],runningwater) - widtYperpR);
                yrFinalPositived = (wrapMidY(rw.cy[r],runningwater) + widtYperpR);
                ysFinalNegatived = (wrapMidY(rw.cy[s],runningwater) - widtYperpS);
                ysFinalPositived = (wrapMidY(rw.cy[s],runningwater) + widtYperpS);

            }


            let timeElapsedSinceRecording = uniforms["time"].value - rw.trailTimeOfRecording[r];
            let transparencyOfTrail = 1., z = -1;
            let strideTrail = 0;

            while (rw.trailDepth > 3&&loopLimit >= 1 && r != rw.f) {
                if (!rw.trailSegmentExpired[r] && timeElapsedSinceRecording <= trailSecondsLong) {
                    timeElapsedSinceRecording = uniforms["time"].value - rw.trailTimeOfRecording[r];
                    let zlast = z;
                    let seg = timeElapsedSinceRecording / ((trailSecondsLong > 0) ? trailSecondsLong : 1);
                    if (window.flame)
                        seg *= seg;
                    z = (-.5 + seg * .5);
                    
                    let transparencyOfTrailLast = transparencyOfTrail;
                    transparencyOfTrail = (1. - seg*2);


                                                if( runningwater>=1&&runningwater<=riverTally)
                                                {   let miniscus = .875;

                                                                        z = (-miniscus + seg * (1.-miniscus));

                                                }


                    if (runningwater==0&&transparencyOfTrail >= 254.5 / 255.) transparencyOfTrail = 254.49 / 255.;
                    /* if (movementRate*timeElapsedSinceRecording>.5);//z=.01*(-1.+timeElapsedSinceRecording/trailSecondsLong);
                     else {
                         transparencyOfTrail=254./255.;
                         transparencyOfTrailLast=transparencyOfTrail;
                     }*/
 if(timeElapsedSinceRecording<1./3./window.movementRate)
                    {if(!window.flame)
                        {transparencyOfTrail=253./255.;
                             z =-1.;
                        }
                        else
                        {transparencyOfTrail=254./255.;
                             z =-1.;}
                                                if( runningwater>=1&&runningwater<=riverTally)
z=-1.;
                    }
                                        else transparencyOfTrail =transparencyOfTrail**((1-transparencyOfTrail**2)**.5)


                    let stylus = .5;

                    let timeElapsedEXPONENTIAL = Math.log(24. - timeElapsedSinceRecording * 12.) / LogTwoPowerOfTwelfth;
                    let timeElapsedScaled = timeElapsedSinceRecording;

                    if (timeElapsedEXPONENTIAL < Math.log(23.) / LogTwoPowerOfTwelfth) {
                        timeElapsedEXPONENTIAL *= 2.;
                        timeElapsedScaled *= 2.;
                    }
                    let timeMinusX = timeElapsedScaled - 1.;
                    if (timeMinusX < 0. && timeElapsedEXPONENTIAL % 1. < Math.sign(timeMinusX) * timeMinusX % 1. && window.stylusON) stylus = BlackOrWhiteNOTE * 254. / 255.;
/*
                    red2 = red1;
                    green2 = green1;
                    blue2 = blue1;
*/
                    red1 = rw.pitchCol[r].r;
                    green1 = rw.pitchCol[r].g;
                    blue1 = rw.pitchCol[r].b;

                    r2 = r1;
                    g2 = g1;
                    b2 = b1;
                    if (stylus != 0.5) {
                        r1 = stylus;
                        g1 = stylus;
                        b1 = stylus;
                        r2 = r1;
                        g2 = g1;
                        b2 = b1;
                        transparencyOfTrail = 1.
                        transparencyOfTrailLast = 1.
                        z = -1.;
                        // z=-1.
                        //zlast=-1.;
                    }
                    else {
                        r1 = red1;
                        g1 = green1;
                        b1 = blue1;
                        if ((r1 == 0 && g1 == 0 && b1 == 0) || (r1 == 1 && g1 == 1 && b1 == 1)) {//just to make sure that in the stylus the colored bands are clearly visible
                            r2 = r1;
                            g2 = g1;
                            b2 = b1;
                        }
                    }
                    rw.trailColorAttribute.setXYZW(strideTrail, r1, g1, b1, transparencyOfTrail)
                    rw.trailColorAttribute.setXYZW(strideTrail + 1, r2, g2, b2, transparencyOfTrailLast)
                    rw.trailColorAttribute.setXYZW(strideTrail + 2, r1, g1, b1, transparencyOfTrail)
                    rw.trailColorAttribute.setXYZW(strideTrail + 3, r1, g1, b1, transparencyOfTrail)
                    rw.trailColorAttribute.setXYZW(strideTrail + 4, r2, g2, b2, transparencyOfTrailLast)
                    rw.trailColorAttribute.setXYZW(strideTrail + 5, r2, g2, b2, transparencyOfTrailLast)

                    widts = widtr;
                    widtr = rw.trailWidth[r];
                    

                    widtXperpS = (widtXperpR);
                    widtYperpS = (widtYperpR);

                    
                    widtXperpR =widtr * rw.xPerp[r]
                    widtYperpR =widtr * rw.yPerp[r]
                
/*

                   if(trailCrossedTheBorder)
                    { 
                        widtXperpS= wrapMidY(rw.cx[r],runningwater)
                        widtYperpS= wrapMidY(rw.cx[s-1],runningwater)
                                        widtXperpR = wrapMidY(rw.cx[s-1],runningwater)
                                        widtYperpR=wrapMidY(rw.cy[s-1],runningwater)
                    }

                 */

                    let wCY = wrapMidY(rw.cy[r],runningwater);
                    let wCX = wrapMidX(rw.cx[r],runningwater)
                    xsFinalNegatived = (xrFinalNegatived);
                    xsFinalPositived = (xrFinalPositived);
                    xrFinalNegatived = ((wCX) - widtXperpR);
                    xrFinalPositived = ((wCX) + widtXperpR);

                    ysFinalNegatived = (yrFinalNegatived);
                    ysFinalPositived = (yrFinalPositived);
                    yrFinalNegatived = ((wCY) - widtYperpR);
                    yrFinalPositived = ((wCY) + widtYperpR);


                if(insideBounds(yrFinalNegatived,window.innerHeight)&&insideBounds(xrFinalNegatived,window.innerWidth)
                    &&insideBounds(ysFinalNegatived,window.innerHeight)&&insideBounds(xsFinalNegatived,window.innerWidth)
                    &&insideBounds(yrFinalPositived,window.innerHeight)&&insideBounds(xrFinalPositived,window.innerWidth)
                    &&insideBounds(ysFinalPositived,window.innerHeight)&&insideBounds(xsFinalPositived,window.innerWidth)
                &&!trailCrossedTheBorder)
{
                    rw.trailPositionAttribute.setXYZ(strideTrail, xrFinalNegatived, yrFinalNegatived, z)
                    rw.trailPositionAttribute.setXYZ(strideTrail + 1, xsFinalNegatived, ysFinalNegatived, zlast)  //1//side close
                    rw.trailPositionAttribute.setXYZ(strideTrail + 2, xrFinalPositived, yrFinalPositived, z) //3//side far
                    rw.trailPositionAttribute.setXYZ(strideTrail + 3, xrFinalPositived, yrFinalPositived, z)//3//side far//close triangle
                    rw.trailPositionAttribute.setXYZ(strideTrail + 4, xsFinalNegatived, ysFinalNegatived, zlast)//1//side close
                    rw.trailPositionAttribute.setXYZ(strideTrail + 5, xsFinalPositived, ysFinalPositived, zlast)//4//side close
}

                else {
                             //       strideTrail -= 6;

                    
                    for (var v = 0; v <6; v++) {
                        rw.trailPositionAttribute.setXYZ(strideTrail + v-12, 0, 0, 0);
                        rw.trailColorAttribute.setXYZW(strideTrail + v-12 , 0, 0, 0, 0.);
                    }
           /* strideTrail += 6;
                strideTrail += 6;

        
                 r--
                   r--
                                                      if (r < 0) r += rw.trailDepth;

                               s = r;
              loopLimit--;
              loopLimit--;
*/

                }

}
else {
for (var v = 0; v < 6; v++) {
rw.trailPositionAttribute.setXYZ(strideTrail + v, 0, 0, 0);
rw.trailColorAttribute.setXYZW(strideTrail + v, 0, 0, 0, 0.);
}


rw.trailSegmentExpired[r] = true;
}
                strideTrail += 6;

                s = r;
                r--;
              //  if(boolCrossed==0)
                    trailCrossedTheBorder=false
                              activatedOnce=false

              //  else boolCrossed--
                if(boolCrossed<0)boolCrossed=0
                if (r < 0) r += rw.trailDepth;
                loopLimit--;
                //  timeElapsedSinceRecording=     uniforms["time"].value-trailTimeOfRecording[r];

            }


            rw.trailPositionAttribute.needsUpdate = true; // required after the first render
            rw.trailColorAttribute.needsUpdate = true; // required after the first render

        }
        }//end EldersLeg>0
        else//clear starship
        {
            for (let u = 0.; u < bufferPortion * 2; u += 1) linePositionAttribute.setXYZ(u, 0, 0, 0);

            if(EldersLeg>0)for(let rmvr = 0.; rmvr<jerseyMarathon; rmvr++)for (let v = 0; v < 6 * watershed[rmvr].trailDepth; v++)
                {
 watershed[rmvr].trailPositionAttribute.setXYZ(v, 0, 0, 0);
watershed[rmvr].trailColorAttribute.setXYZ(v, 0, 0, 0,0);
           watershed[rmvr].trailPositionAttribute.needsUpdate = true;

                }
                            for (let r = 0.; r < starArms * 3; r++)starPositionAttribute.setXYZ(r, 0, 0, 0);
        
            if(EldersLeg>0)for (let r = 0.; r < EldersLeg * 3 * 2*3; r++)
                {crownBarPositionAttribute.setXYZ(r, 0, 0, 0);
                    crownBarColorAttribute.setXYZ(r, 0, 0, 0,0);
                }
            for (let g = 0; g < 12 * xenOctaveFactor * 6; g++) harmonicPositionAttribute.setXYZ(g, 0, 0, 0);
            for (let e = 0; e < xyStarParticleArray.length * 3 * 2; e++)starStreamPositionAttribute.setXYZ(e, 0, 0, 0);
            for (let e = 0; e < 120 * 6; e++)  starsANDwitnessesPositionAttribute.setXYZ(e, 0, 0, 0);
             if(EldersLeg>=0)   for (let r = 0.; r < EldersLeg * 3 * 2*3; r++)
                {crownBarPositionAttribute.setXYZ(r, 0, 0, 0);
                    crownBarColorAttribute.setXYZ(r, 0, 0, 0,0);
                }
            for (let e = 0; e < 12 * 6; e++)  stackPositionAttribute.setXYZ(e, 0, 0, 0);
            crownBarPositionAttribute.needsUpdate = true;

            stackPositionAttribute.needsUpdate = true;
            linePositionAttribute.needsUpdate = true;
            starPositionAttribute.needsUpdate = true;
           if(EldersLeg>=0) trailPositionAttribute.needsUpdate = true;
            harmonicPositionAttribute.needsUpdate = true;
            starStreamPositionAttribute.needsUpdate = true;
            starsANDwitnessesPositionAttribute.needsUpdate = true;
        }


        if (isFinite(d_x) && isFinite(d_y) && on) {
         //   circleX -= xAdjusted;//xadjusted should mean this moves with the same screen scale as the trail
          //  circleY -= yAdjusted;

circleX=wrapMidX(cirXstart,-1)


circleY=wrapMidY(cirYstart,-1)

        }
/*
        if (circleX > width) circleX = -width;
        else if (circleX < -width) circleX = width;
        if (circleY > height) circleY = -height;
        else if (circleY < -height) circleY = height;
        */
        circleMaterial.color = colorSound;
        if (uniforms.starOnDot.value == 0|| (uniforms.movieTime.value < 5 && uniforms.movieTime.value != -1)) circleMaterial.opacity = 0.;
        else if (uniforms.starOnDot.value > 0) circleMaterial.opacity = .7;
        else circleMaterial.opacity = .8;

        const sides = (isFinite(note)) ? Math.round((Math.abs((note + .5) % 1. - .5)) * 12.) % 12 + 2. : 0.;
        circle.geometry = new THREE.CircleGeometry(dotSize, sides, 0.);
        //circleGeometry.computeBoundingBox ();

        circle.position.set(circleX, circleY, -.99);
        uniforms.dotCoord.value = new THREE.Vector2(circleX, circleY);

        if (isFinite(note)) circle.rotateZ(Math.abs((note % 1) - 1.) * Math.PI * 2);

        let colorBlack = new THREE.Color();
        colorBlack.setStyle("black");


        let centerOfDotToEdge = [];
        centerOfDotToEdge.push(new THREE.Vector3(circleX - Math.sin(-note / 12. * Math.PI * 2+Math.PI) * dotSize * volume, circleY - Math.cos(-note / 12. * Math.PI * 2) * dotSize * volume, -1.));
        centerOfDotToEdge.push(new THREE.Vector3(circleX, circleY, -1));

        radialLine.geometry.setFromPoints(centerOfDotToEdge)
        polyRad = 4. / 3. / (metaLevel);

        let allCaught = true;
        for (var n = 0; n < polygons.length; n++) if (polygons[n].caught == false) allCaught = false;
        if (uniforms.gameOn.value && allCaught) {

            if (level >= metaLevel) { metaLevel += 1; level = 1; }
            level += 1;

            polygons = [];

            for (let n = 0; n < metaLevel - level; n++) {
                polygons.push({

                    centerX: Math.cos(-2. * Math.PI / ((metaLevel - level + .5)) * n),
                    centerY: Math.sin(-2. * Math.PI / ((metaLevel - level + .5)) * n),
                    dx: 0,
                    dy: 0,
                    caught: false,
                    exited: true,
                    caughtByDot: ""

                });


            }
        }
        else if (!uniforms.gameOn.value) { polygons = []; level = 1; metaLevel = 1; }

        const baseMag = (1. - (metaLevel - level) / (metaLevel));
        let compound = baseMag / 100. * window.movementRate / pixelShaderToStarshipRATIO;

        for (let n = 0; n < polygons.length; n++) {
            const xFromCent = polygons[n].centerX;
            const yFromCent = polygons[n].centerY;

            if (xFromCent > width) polygons[n].centerX = -width;
            else if (xFromCent < -width) polygons[n].centerX = width;
            if (yFromCent > height) polygons[n].centerY = -height;
            else if (yFromCent < -height) polygons[n].centerY = height;


            const angleTarget = Math.atan2(yFromCent, xFromCent);
            const speed = Math.sqrt(polygons[n].dx * polygons[n].dx + polygons[n].dy * polygons[n].dy)
            const speedLimit = 1.;

            var distanceFromCenter;

            var triggerDistanceAdjustment;

            var neutralizer = 1.;
            if (!on) neutralizer = 0.;
            polygons[n].centerX += (d_x * neutralizer - polygons[n].dx) * MR * interpolation;

            polygons[n].centerY += (d_y * neutralizer - polygons[n].dy) * MR * interpolation;

            if (uniforms.colorCombo.value == 20 && !(uniforms.musicAngelMan.value > 0 && (uniforms.Character.value == 3 || uniforms.Character.value == 4))) {
                distanceFromCenter = Math.pow((xFromCent * xFromCent + (yFromCent + .25) * (yFromCent + .25)), .5) / uniforms.shaderScale.value / 1.75 / (Math.min(uniforms.resolution.value.x, uniforms.resolution.value.y) / Math.max(uniforms.resolution.value.x, uniforms.resolution.value.y));
                triggerDistance = distanceFromCenter / (1. / uniforms.shaderScale.value / 1.75 / (Math.min(uniforms.resolution.value.x, uniforms.resolution.value.y) / Math.max(uniforms.resolution.value.x, uniforms.resolution.value.y)));


            }
            else {
                distanceFromCenter = Math.pow(xFromCent * xFromCent + yFromCent * yFromCent, .5);
                triggerDistance = distanceFromCenter;

            }


            // polygons[n].dx*=1.-baseMag;//resistance to speed accumulation
            // polygons[n].dy*=1.-baseMag;


            // if (distanceFromCenter<=1)
            if (Math.sqrt(polygons[n].dx * polygons[n].dx + polygons[n].dy * polygons[n].dy) < window.movementRate) {
                compound *= Math.abs(.5 * minimumDimension / maximumDimension - distanceFromCenter);


                polygons[n].dx += -Math.cos(angleTarget) * compound;
                polygons[n].dy += -Math.sin(angleTarget) * compound;

            }
            if (isFinite(interpolation) && interpolation > 0.) {
                var slowDown = .993 ** (1. / interpolation);
                polygons[n].dx *= slowDown;
                polygons[n].dy *= slowDown;
            }
            const ddX = circleX - polygons[n].centerX;
            const ddY = circleY - polygons[n].centerY;
            const distDot = Math.sqrt(ddX * ddX + ddY * ddY);
            if (uniforms.starOnDot.value != 2 && EldersLeg >= 0) {
                if (triggerDistance < polyRad + dotSize && polygons[n].exited) {
                    if (!polygons[n].caught) polygons[n].caught = true;
                    else polygons[n].caught = false;
                    polygons[n].caughtByDot = false;
                    polygons[n].exited = false;
                }
                else if (triggerDistance > polyRad + dotSize && polygons[n].caughtByDot == false) polygons[n].exited = true;
            }
            if (uniforms.starOnDot.value != 3)//disable dot from catching if false
            {
                if (distDot < polyRad + dotSize && polygons[n].exited) {
                    if (!polygons[n].caught) polygons[n].caught = true;
                    else polygons[n].caught = false;
                    polygons[n].caughtByDot = true;
                    polygons[n].exited = false;
                }
                else if (distDot > polyRad + dotSize && polygons[n].caughtByDot == true) polygons[n].exited = true;
            }
        }
        for (var n = 0; n < polygons.length; n++) {
            pG[n] = new THREE.CircleGeometry(polyRad, level + 1, 1);

            let c = new THREE.Color;
            if (polygons[n].caught) c.setStyle("white");
            else c.setStyle("black");
            pM[n] = new THREE.MeshBasicMaterial({ color: c });
            targets[n] = new THREE.Mesh(pG[n], pM[n]);
            targets[n].position.set(polygons[n].centerX, polygons[n].centerY, -.99);
            if (polygons[n].caught) 
                targets[n].rotateZ(timestamp / 1000. * Math.PI * 2.)
            else targets[n].rotateZ(-timestamp / 1000. * Math.PI * 2.)

            if (!blankBackground) shaderScene.add(targets[n]);
            else scene.add(targets[n]);


        }
        //if(cellularDivision)
        /*
                          uniforms.coords.value= new THREE.Vector2  ( uniforms.coords.value.y, uniforms.coords.value.x)
                                 
uniforms.coords.value= new THREE.Vector2( uniforms.coords.value.x+-Math.sign(uniforms.coords.value.x)*.5,uniforms.coords.value.y)//;.multiplyScalar(3./2.);
                          
                          uniforms.coords.value= new THREE.Vector2  ( uniforms.coords.value.y, uniforms.coords.value.x)
                                 
              */
        /*
 uniforms.coords.value= new THREE.Vector2  ( uniforms.coords.value.y, uniforms.coords.value.x)
        
        uniforms.coords.value.x-=.5;
        
uniforms.coords.value=                  new THREE.Vector2  ( uniforms.coords.value.x-Math.sign( uniforms.coords.value.x)*.5, uniforms.coords.value.y);
      
uniforms.coords.value=//abs(
new THREE.Vector2       ( uniforms.coords.value.x-Math.sign( uniforms.coords.value.x+.5)*.5, uniforms.coords.value.y);
        uniforms.coords.value.x+=.5;
uniforms.coords.value= new THREE.Vector2  ( uniforms.coords.value.y, uniforms.coords.value.x)
*/

        freezeTop();
        if (window.playMovie) {
            if (uniforms.movieTime.value < 1 || (uniforms.movieTime.value > 3 && uniforms.movieTime.value < +1. / movieSpeed)) {
                window.zoom = 1
                uniforms.zoom.value = 1;

            }
            else if (uniforms.movieTime.value < 5) {
                window.zoom = .5
                uniforms.zoom.value = .5;

            }
            if (uniforms.movieTime.value < 5 + 1. / movieSpeed) {
                uniforms.coords.value.x = 0;
                uniforms.coords.value.y = 0;
                uniforms.constellationCoord.value.x = 0
                uniforms.constellationCoord.value.y = 0
                coordX = 0;
                coordY = 0;
            }
            else if (window.needsToStart) {
                window.needsToStart = false;
                sourceAudioInput.start();
            }

        }
        if (uniforms.movieTime.value < 6 && uniforms.movieTime.value != -1) {
            /*const ctx = container.getContext("2d");
            
            ctx.font = "50px Arial";
            ctx.fillText("Hello World",10,80);*/
            if (uniforms.movieTime.value < 0. || uniforms.movieTime.value > 5) {
                document.getElementById("numberExplanation").innerHTML = "";
                document.getElementById("timeNumber").innerHTML = "";

            }

            else if (Math.floor(uniforms.movieTime.value) <= 4) {
                if (Math.floor(uniforms.movieTime.value) == 0)
                    document.getElementById("numberExplanation").innerHTML = "x=log3(x^3)=3"
                if (Math.floor(uniforms.movieTime.value) == 1)
                    document.getElementById("numberExplanation").innerHTML = "x*=2"
                if (Math.floor(uniforms.movieTime.value) == 2) {
                    document.getElementById("numberExplanation").innerHTML = "x=√(2/(x^2+1))=1"
                    clvrVariant4Type = 1
                    uniforms.clvrVariant4.value = 1. / leafPermanent;
                    uniforms.baseN.value = 2.7010022442
                }
                if (Math.floor(uniforms.movieTime.value) == 3)
                    document.getElementById("numberExplanation").innerHTML = "x=-1/(x^2-∞)=0"
                if (Math.floor(uniforms.movieTime.value) == 4)
                    document.getElementById("numberExplanation").innerHTML = "0=0+0=4*0=16*0=<br>0=0^2=1=0^2-1"
                if (Math.floor(uniforms.movieTime.value) <= 3)
                    document.getElementById("timeNumber").innerHTML = Math.abs(3 - Math.floor(uniforms.movieTime.value))

                else if (Math.floor(uniforms.movieTime.value) == 4) document.getElementById("timeNumber").innerHTML = "0=1"
                /*  else if (Math.floor(uniforms.movieTime.value)==5)document.getElementById("timeNumber").innerHTML="√2"
                  else if (Math.floor(uniforms.movieTime.value)==6)document.getElementById("timeNumber").innerHTML="3"
                  */
            }


        }
        if (window.audioBufferFromFile.duration * 3. / 4.
            - (uniforms.movieTime.value * window.movieSpeed - (5 + 1. / movieSpeed)) < 0 && window.trigger == "first") {

            let hotkey = 'J';
            callKey(new KeyboardEvent('keydown', { 'key': hotkey, 'keyCode': hotkey.charCodeAt(0) }));
            window.trigger = "second"
        }
        if (window.audioBufferFromFile.duration * 4. / 5. - (uniforms.movieTime.value * window.movieSpeed - (5 + 1. / movieSpeed)) < 0//&&window.trigger=="second"
        ) {

            let hotkey = 'n';

            callKey(new KeyboardEvent('keydown', { 'key': hotkey, 'ctrlKey': true, keyCode: hotkey.charCodeAt(0) }));
            window.trigger = "third"
        }
        if (window.audioBufferFromFile.duration
            - (uniforms.movieTime.value - (5 + 1. / movieSpeed)) * window.movieSpeed < 0 || uniforms.movieTime.value == -2) {
            //    document.getElementById("timeNumber").innerHTML="www.<br>zonex<br>.space"
            document.getElementById("numberExplanation").innerHTML = "www.zonex.space<br>Like, Subscribe, Share!"
            uniforms.movieTime.value = -2;

        }


















        if(TaS)uniforms.volume.value = 1.;

        uniforms.loudestFret1.value = new THREE.Vector2(loudestFret[0].x, loudestFret[0].y);
        uniforms.loudestFret2.value = new THREE.Vector2(loudestFret[1].x, loudestFret[1].y);
        uniforms.loudestFret3.value = new THREE.Vector2(loudestFret[2].x, loudestFret[2].y);
        uniforms.loudestFret4.value = new THREE.Vector2(loudestFret[3].x, loudestFret[3].y);
        if (loudestFret[0].volume == 0) loudestFret[0].volume = 1.;
        uniforms.volumeFret1.value = 1;
        uniforms.volumeFret2.value = loudestFret[1].volume / loudestFret[0].volume;
        uniforms.volumeFret3.value = loudestFret[2].volume / loudestFret[0].volume;
        uniforms.volumeFret4.value = loudestFret[3].volume / loudestFret[0].volume;


        if (window.starClover) {
            renderer.setRenderTarget(renderTarget)
            
            //renderer.antialias=false
            renderer.render(scene, camera);
           // renderer.antialias=true

            //begin the feedback of the starRivers of eden
            if (uniforms.eden.value >= 1.) {

                var firStaRivers = true;
                FEEDBACKuniforms.STAR.value = renderTarget.texture;
                FEEDBACKuniforms.FIBGE.value = fibgeRenderTarget.texture;
                FEEDBACKuniforms.eden.value = uniforms.eden.value;
                FEEDBACKuniformsFlip.eden.value = uniforms.eden.value;


                if (uniforms.eden.value == 4) {

                    FEEDBACKuniforms.loudestFret1.value = new THREE.Vector2(loudestFret[0].x, loudestFret[0].y);
                    FEEDBACKuniforms.loudestFret2.value = new THREE.Vector2(loudestFret[1].x, loudestFret[1].y);
                    FEEDBACKuniforms.loudestFret3.value = new THREE.Vector2(loudestFret[2].x, loudestFret[2].y);
                    FEEDBACKuniforms.loudestFret4.value = new THREE.Vector2(loudestFret[3].x, loudestFret[3].y);

                    FEEDBACKuniforms.volumeFret1.value = 1;
                    FEEDBACKuniforms.volumeFret2.value = loudestFret[1].volume / loudestFret[0].volume;
                    FEEDBACKuniforms.volumeFret3.value = loudestFret[2].volume / loudestFret[0].volume;
                    FEEDBACKuniforms.volumeFret4.value = loudestFret[3].volume / loudestFret[0].volume;

                    FEEDBACKuniformsFlip.loudestFret1.value = new THREE.Vector2(loudestFret[0].x, loudestFret[0].y);
                    FEEDBACKuniformsFlip.loudestFret2.value = new THREE.Vector2(loudestFret[1].x, loudestFret[1].y);
                    FEEDBACKuniformsFlip.loudestFret3.value = new THREE.Vector2(loudestFret[2].x, loudestFret[2].y);
                    FEEDBACKuniformsFlip.loudestFret4.value = new THREE.Vector2(loudestFret[3].x, loudestFret[3].y);

                    FEEDBACKuniformsFlip.volumeFret1.value = 1.;
                    FEEDBACKuniformsFlip.volumeFret2.value = loudestFret[1].volume / loudestFret[0].volume;
                    FEEDBACKuniformsFlip.volumeFret3.value = loudestFret[2].volume / loudestFret[0].volume;
                    FEEDBACKuniformsFlip.volumeFret4.value = loudestFret[3].volume / loudestFret[0].volume;
                }

                backBufferFlip = false;
                for (var i = 0; i < 7; i++) {
                    if (!backBufferFlip) {
                        renderer.setRenderTarget(FeedbackrenderTarget)

                        if (firStaRivers == true)
                            firStaRivers = false;
                        else {FEEDBACKuniforms.STAR.value = FeedbackrenderTargetFlipSide.texture;
                                        FEEDBACKuniforms.FIBGE.value = FeedbackrenderTargetFlipSide.texture;
                        }

                        renderer.render(feedbackScene, camera);

                    }
                    else {
                        renderer.setRenderTarget(FeedbackrenderTargetFlipSide)

                                        FEEDBACKuniforms.FIBGE.value = FeedbackrenderTargetFlipSide.texture;
                        FEEDBACKuniformsFlip.STAR.value = FeedbackrenderTarget.texture;
                        renderer.render(feedbackSceneFlip, camera);

                    }
                    backBufferFlip = !backBufferFlip;

                }

                if (!backBufferFlip) {
                    uniforms.EDEN.value = FeedbackrenderTarget.texture;//should be flip if i is odd
                }

                else {
                    uniforms.EDEN.value = FeedbackrenderTargetFlipSide.texture;//should be flip if i is odd
                }

            }
            else uniforms.EDEN.value = null;


        }

        scene.background = null;

        if (starClover) {

            uniforms.STAR.value = renderTarget.texture;
            if (omniDynamicEngaged || dynamicCoring) {
                renderer.setRenderTarget(cloverRenderTarget)
                renderer.render(shaderScene, camera);

                renderer.setRenderTarget(null)

                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.add(radialLine);
                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.add(circle);
                wipeUniforms.cloverSampler.value = cloverRenderTarget.texture;
                renderer.render(finalSceneRerenderedering, camera);

                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.remove(radialLine);
                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.remove(circle);
            }
            else {

                if (uniforms.MannyONtrail.value != 2) shaderScene.add(radialLine);
                if (uniforms.MannyONtrail.value != 2) shaderScene.add(circle);
                renderer.setRenderTarget(null)
                renderer.render(shaderScene, camera);

                if (uniforms.MannyONtrail.value != 2) shaderScene.remove(radialLine);
                if (uniforms.MannyONtrail.value != 2) shaderScene.remove(circle);
            }

        }
        else if (!window.blankBackground) {
            uniforms.STAR.value = null;

            const shaderMeshClone = mesh.clone();
            scene.add(shaderMeshClone);

            if (omniDynamicEngaged || dynamicCoring) {
                renderer.setRenderTarget(cloverRenderTarget)
                renderer.render(scene, camera);
                renderer.setRenderTarget(null)
                wipeUniforms.cloverSampler.value = cloverRenderTarget.texture;

                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.add(radialLine);
                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.add(circle);
                renderer.render(finalSceneRerenderedering, camera);
                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.remove(radialLine);
                if (uniforms.MannyONtrail.value != 2) finalSceneRerenderedering.remove(circle);
            }
            else {
                renderer.setRenderTarget(null)

                shaderScene.remove(line);
                scene.add(line);

                scene.add(radialLine);

                if (uniforms.MannyONtrail.value != 2) scene.add(circle);
                renderer.render(scene, camera);

                if (uniforms.MannyONtrail.value != 2) scene.remove(radialLine);
                if (uniforms.MannyONtrail.value != 2) scene.remove(circle);
            scene.remove(line);
               shaderScene.add(line);

            }
            scene.remove(shaderMeshClone);
        }
        else {

            shaderScene.remove(line);
            scene.add(line);

            scene.background = new THREE.Color(0x808080);
            if (uniforms.MannyONtrail.value != 2) scene.add(radialLine);
            if (uniforms.MannyONtrail.value != 2) scene.add(circle);

            renderer.render(scene, camera);

            if (uniforms.MannyONtrail.value != 2) scene.remove(radialLine);
            if (uniforms.MannyONtrail.value != 2) scene.remove(circle);

            shaderScene.add(line);
         scene.remove(line);

        }




        circle.geometry.dispose();
        radialLine.geometry.dispose();
        //if (RockInTheWater == 2 || RockInTheWater == 1|| RockInTheWater == 3) scene.remove(starStreamMesh);
        if (pzyghthe >= 1) scene.remove(harmonicPzyghtheMesh)
        if (uniforms.gameOn.value)
            for (var n = 0; n < targets.length; n++) {
                if (!blankBackground) shaderScene.remove(targets[n]);
                else scene.remove(targets[n]);
                pG[n].dispose();
                pM[n].dispose();
                targets[n].geometry.dispose();
            }

    }
    uniforms.FIBGE.value = null;

if(window.fibgetti) {
           // fibgetScene.background = new THREE.Color(0x808080);
        binTriBundle(-1)

    renderer.setRenderTarget(fibgeRenderTarget)
                     renderer.render(fibgetScene, camera);
                    uniforms.FIBGE.value = fibgeRenderTarget.texture;

    renderer.setRenderTarget(null)


       }


    loopsRun++;
    //   if(dupered&&zoom<zoomCap32)


    if (!iOS || (iOS && dupered)) boot();//generate clover in 64 bit, duper Core, there is a bug after maybe half a day on iOS in bigTree.js (maybe also on safari Mac)


    //  renderer.forceContextLoss ()
    //  renderer.forceContextRestore ( )
      meditation=SingPraise(meditation);      
}
document.addEventListener("visibilityChange", () => {
    if (document.hidden) {
        if (!window.touchOnlyMode) audioX.suspend();
        if (typeof wakeLock == "object") wakeLock.release();

                        console.log("waiting")
                        renderer.setAnimationLoop(null)
    }
    else {
        //requestWakeLock();
        if (INITIALIZED) resizeMessage()
        if (!window.touchOnlyMode) audioX.resume();
            stop=false
    b();
    }
}
)



let wakeLock;

async function requestWakeLock() {
    try {
        wakeLock = await navigator.wakeLock.request('screen');
    } catch (err) { }
    // Wake lock request failed
    //   wakeLock.addEventListener("release", () => {
    // if wake lock is released alter the UI accordingly
    //    });
    //   } catch (err) {
    //  }
}


//https://stackoverflow.com/questions/9038625/detect-if-device-is-ios
function iOSCHECK() {
    return [
        'iPad Simulator',
        'iPhone Simulator',
        'iPod Simulator',
        'iPad',
        'iPhone',
        'iPod'
    ].includes(navigator.platform)
        // iPad on iOS 13 detection
        || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
}
let iOS = iOSCHECK();
let animateLoopId;



function freezeTop() {
    if (uniforms.constellation.value || uniforms.squirgle.value == 1) {
        zoom = 1; uniforms.zoom.value = 1; uniforms.coords.value.x = 0; uniforms.coords.value.y = 0;
        uniforms.constellationCoord.value.x = 0; uniforms.constellationCoord.value.y = 0;
        coordX = 0; coordY = 0
    }
}
function constellationCoordFind() {//needs to be tuned for ngenesis
    var min = 100000.;
    //cloverConstellation[1]=new THREE.Vector2(0,.5)
    //cloverConstellation[2]=new THREE.Vector2(.5,0.)
    let nGenesisModulodY =
        uniforms.coords.value.y;
    if (uniforms.nGenesis.value > 0) {
        nGenesisModulodY =
        uniforms.coords.value.y - (Math.round(((uniforms.coords.value.y)) * (2 ** (uniforms.nGenesis.value - 1.)))) / (2 ** (uniforms.nGenesis.value - 1));

        if (Math.abs(uniforms.coords.value.y) - (2. - 2 ** (-uniforms.nGenesis.value)) > 0) {
            nGenesisModulodY += Math.sign(uniforms.coords.value.y) * (2 ** (-uniforms.nGenesis.value + 1));
        }
    }
    var bestFit = 0;
    for (var m = 0; m < cloverConstellation.length; m++) {
        let proximity = Math.sqrt((cloverConstellation[m].x + uniforms.coords.value.x) ** 2. + (cloverConstellation[m].y - nGenesisModulodY) ** 2.)
        if (proximity < min && isFinite(proximity)) { min = proximity; bestFit = m; }
    }

    uniforms.constellationCoord.value = cloverConstellation[bestFit].clone()//.multiplyScalar(2);
     uniforms.constellationCoord.value.x*=-1.;
 //console.log(uniforms.constellationCoord.value) 
  //  console.log( uniforms.coords.value)
    uniforms.constellationCoord.value = new THREE.Vector2(-uniforms.coords.value.x - uniforms.constellationCoord.value.x, -nGenesisModulodY - uniforms.constellationCoord.value.y);
    //     console.log(uniforms.constellationCoord.value)                                      
     uniforms.constellationCoord.value.x/=zoom;
     uniforms.constellationCoord.value.y/=zoom;

    /*
    if(uniforms.coords.value.y<-.5)
    {uniforms.constellationCoord.value.y=uniforms.coords.value.y+1.;
        console.log("constellationCoord set")
    }
     */
}











var trailCrossedTheBorder = false;
var boolCrossed = 0;
var activatedOnce = false;
var lastCrossingX = 0.;
var lastCrossingY = 0.;


let insideBounds = (v,sidelength)=>{
    if(maximumDimension==sidelength)
    {
          if(v>screenRatio||v<-screenRatio)return false;
                        else return true;
    }
    else{
        if(v>1.||v<-1.)return false;
                        else return true;}
    }


function ibiru(poz2,AbsolutePosition,side2check,RW){
        if(RW!=0)
{
                let newPoz = poz2-AbsolutePosition-2.
              let crossingGuard=newPoz

    if(maximumDimension==side2check)
    {

        yup = screenRatio*2;
        newPoz =  (yup-(yup-newPoz%yup)%yup)-screenRatio
   
  
  let switchingSIGN = Math.abs(yup-Math.abs(yup-newPoz-(crossingGuard+screenRatio*2)%yup))-screenRatio;
 // console.log(switchingSIGN)
            if(Math.sign(switchingSIGN)!=Math.sign(lastCrossingX)&&RW!=-1)
            {
                                      if(lastCrossingX==0||(Math.abs(switchingSIGN))>.125) 
trailCrossedTheBorder=true
                        {

  lastCrossingX = switchingSIGN;
                        }
        //console.log(switchingSIGN)

                    activatedOnce=true
                    boolCrossed++
            }

    }
    else
            {
            newPoz=  (2-(2-newPoz%2)%2)-1.

            let switchingSIGN = Math.abs(2-Math.abs(2-newPoz-(crossingGuard+2)%2))-1;
            if(Math.sign(switchingSIGN)!=Math.sign(lastCrossingY)&&RW!=-1)
            {
                        if(lastCrossingY==0||(Math.abs(switchingSIGN))>.125)
                        {
trailCrossedTheBorder=true;
                        }
                {
lastCrossingY = switchingSIGN;
                }

            activatedOnce=true
            boolCrossed++
            }
            }

return newPoz;
}
else return poz2;
}


    let wrapMidX = (poz,RW)=>{
        if(RW>=1)
        {
      return  ibiru(poz,watershed[RW].AbsolutePositionX,window.innerWidth,RW)
        }
        else if(RW==-1)      return  ibiru(poz,AbsolutePositionX,window.innerWidth,RW)

    else return poz
    }

let wrapMidY = (poz,RW)=>{   
            if(RW>=1)

          return ibiru(poz,watershed[RW].AbsolutePositionY,window.innerHeight,RW)
                  else if(RW==-1)      return  ibiru(poz,AbsolutePositionY,window.innerWidth,RW)

          else return poz
}















const frameBoosted = 1024
const wingsOfRighteousness =4.2508742365242187487777776975555422424429370377;//2508742365242187487777776975555422424429377373
//25087423652421874877777769755554224244290037377
//const wingsOfRighteousness =4.25087423652421874877777769755554224244290073737;////
//const wingsOfRighteousness =4.25087423652421874877777769;
//console.log(wingsOfRighteousness)
var frameRation = (wingsOfRighteousness +
    1024) * (-leafPermanent * grPermanent * (root2) - 2.) - leafPermanent - 1. + grPermanent - 1 + root2 - 1. + (-leafPermanent - 1) * (grPermanent - 1.) * (root2);//hears low ranges better when times >1
//            frameRation=1024;
// console.log(frameRation)        
var fractionOfFrame = frameBoosted;
//  fractionOfFrame=(frameRation);
//const yinData = new Float64Array(fractionOfFrame);


//  const wingsOfRighteousness=4.250874236524140987789605055037000007000707000039000005;



//   console.log(wingsOfRighteousness)
//begin MIT license, code from https://github.com/adamski/pitch_detector
/** Full YIN algorithm */
var startTime = performance.now();
window.newStartTime = startTime;

function takingToLong(a=51)
{ 
    if(performance.now()-newStartTime>a){
      if(a==51)  console.log("didn't complete tolerance finding")
        else  console.log("something Took TOolong")
        return true;

    }
    else return false;
}
function tone2note() {
    let frameRationFull;
window.newStartTime = performance.now();

    if (!window.irrationalFraction)  // caused freezing at f# with totalAMP**tolerance//bug not replicated when nudge truncated

    {
        if (!iOS) fractionOfFrame = frameBoosted;
        else fractionOfFrame = 1024;
        frameRationFull = fractionOfFrame;

    }
    else {
        fractionOfFrame = //Math.ceil
        (frameRation);
        frameRationFull = frameRation
    }
    const yinData = new Float64Array(Math.ceil(fractionOfFrame));

    // return Math.abs(inputData[0]-inputData[1])/audioX.sampleRate*4.
    let tolerance = 0;//(1024-26)/10000




    if (window.highORlow == 0 || window.highORlow == 1) {
        if (totalAMP > 0 && isFinite(totalAMP)
            && totalAMP <= .69// when I get loud it seems to freeze
        ) {

            let proportion = frameRationFull / bufferSize;
            let tAScaled = 0.;//totalAMPmodified*proportion;
            // totalAMP=.25
            let totalAMPmodified = totalAMP;
            let trunc = Math.log((totalAMPmodified)**((-1./(totalAMPmodified)-1-totalAMPmodified*totalAMPmodified-(totalAMPmodified**.5)-totalAMPmodified)))
               
            let truncstuck = trunc
            var loopdido = 0
           //  for(var h=0.;h<1.+totalAMP**.5+trunc;h+=(trunc*trunc)/trunc) 
             {       
//loopdido++

                trunc=((trunc)**.5*(Math.pow(leafPermanent,2.)*.5))**((((-leafPermanent)**.5)**(-trunc*trunc))**(((totalAMP)**(totalAMP**1.5))));
      //  trunc*=((-leafPermanent/2.)**((-leafPermanent)**(leafPermanent)**(totalAMP**(totalAMP*totalAMP))))
                

             }

                                      //      trunc=(trunc*trunc)/trunc

       //      for(var h=0.;h<1.+totalAMP*totalAMP-trunc;h+=(trunc*trunc)/trunc) 
             {                    //    if(takingToLong())break;

           //     trunc=trunc**(trunc**(totalAMP**(totalAMP**.5)));
       // trunc*=(((-leafPermanent)**2.*trunc**.5)**((-leafPermanent)**(leafPermanent)**(totalAMP**(totalAMP*totalAMP))))

                
             }
         //    console.log("l:  "+loopdido)

           /*  for(var h=0.;h<1.;h+=totalAMP) 
             {                        if(takingToLong())break;


             }
*/

                trunc=(trunc*trunc)/trunc
                

            trunc=(((trunc-trunc**.5)*trunc)/trunc)**(trunc+trunc*trunc)-(((trunc**2.-trunc)*trunc)/trunc)**(-1./trunc-(trunc**.5))
                            trunc=(trunc*trunc)/trunc
           // console.log(trunc)
           
            if (!isFinite(trunc)||trunc==0.)trunc = 1
            //totalAMPmodified=(totalAMPmodified/((-leafPermanent)/))///preTrunc)*preTrunc));

                                                           totalAMPmodified=(totalAMPmodified*trunc)/trunc
                                                           totalAMPmodified=(totalAMPmodified/trunc)*trunc

            totalAMPmodified = (((totalAMPmodified * (-(leafPermanent / trunc) * trunc))))
            
                                                           totalAMPmodified=(totalAMPmodified*totalAMPmodified)/totalAMPmodified
                                                           totalAMPmodified=(totalAMPmodified/totalAMPmodified)*totalAMPmodified

                                                           totalAMPmodified=(totalAMPmodified*trunc)/trunc
                                                           totalAMPmodified=(totalAMPmodified/trunc)*trunc




                                             totalAMPmodified=((totalAMPmodified*totalAMPmodified)*(totalAMPmodified/totalAMPmodified))*Math.sqrt(totalAMPmodified);





            if(totalAMPmodified>0&&isFinite(totalAMPmodified))totalAMPmodified=totalAMP

            var tamStuck = totalAMPmodified;//(totalAMPmodified/trunc)*trunc ;
  

        for(var taloop = 0.; taloop<3.5+(totalAMP/trunc)*trunc;taloop+=tamStuck+totalAMPmodified)   
            {
                
                                if(takingToLong())break;
                totalAMPmodified=(totalAMPmodified**
        (1+totalAMPmodified**
                        (1.-totalAMPmodified**
                            (
                                ((1.-totalAMPmodified**
                                    (1.+totalAMPmodified**totalAMPmodified)
                                    **(totalAMPmodified**totalAMPmodified)))
                                  
                                    **((1.+totalAMPmodified
                                        // **(1-totalAMPmodified**totalAMPmodified)//decimals?
                                      **(totalAMPmodified**totalAMPmodified))
                                )**totalAMPmodified**totalAMPmodified
                        
                            )**((totalAMPmodified**totalAMPmodified)**totalAMPmodified)
                        ) **((totalAMPmodified)**(totalAMPmodified**totalAMPmodified))  
                    )  **(totalAMPmodified**totalAMPmodified) **(totalAMPmodified**totalAMPmodified)
                )
                 if (!isFinite(totalAMPmodified)||totalAMPmodified<0.)break;

                                                totalAMPmodified=totalAMPmodified**(totalAMPmodified**totalAMPmodified)

                                                totalAMPmodified=(totalAMPmodified**totalAMPmodified)**totalAMPmodified
                                                totalAMPmodified=(totalAMPmodified/trunc)*trunc

                                                

            totalAMPmodified=totalAMPmodified**(totalAMPmodified**(totalAMPmodified**totalAMPmodified))
                                                            totalAMPmodified=(totalAMPmodified/trunc)*trunc

                        totalAMPmodified=totalAMPmodified**totalAMPmodified

                                                totalAMPmodified=(totalAMPmodified/trunc)*trunc



            totalAMPmodified=(totalAMPmodified**totalAMPmodified)**totalAMPmodified**totalAMPmodified**(totalAMPmodified**totalAMPmodified)**totalAMPmodified

                                                                             if (!isFinite(totalAMPmodified)||totalAMPmodified<0.)break;

                //**totalAMPmodified
            //preTrunc = Math.log(totalAMPmodified)*-leafPermanent/2
            //totalAMPmodified=totalAMPmodified**1.5;
            }
                      //  totalAMPmodified=totalAMPmodified*(totalAMPmodified/totalAMPmodified);

                                                totalAMPmodified/=((totalAMPmodified*totalAMPmodified)*(totalAMPmodified/totalAMPmodified))*Math.pow(totalAMPmodified,.5)

            
             //           totalAMPmodified=totalAMPmodified**totalAMPmodified

                        if (!isFinite(totalAMPmodified)||totalAMPmodified<0.||totalAMPmodified>1.)totalAMPmodified = totalAMP;

            //totalAMPmodified/=2.;


            /* for(n=2;n<4;n++)if(n!=0){
                 let plusOrMinusPowerSeries = (totalAMPmodified)**(1./n)*-Math.sign(n%2-.5);//x-x**2+x**3-x**4....//may have an algebraic solution
                 if(plusOrMinusPowerSeries!=0.)tAScaled+=plusOrMinusPowerSeries;
                 else break;
             }
             */

            for (n = 1; n < 111; n++)
            // for(n=1;n<111;n++)
            {
                                if(takingToLong())break;

                let plusOrMinusPowerSeries = (totalAMPmodified) ** n * Math.sign(n % 2 - .5);//x-x**2+x**3-x**4....//may have an algebraic solution
                if (plusOrMinusPowerSeries != 0.) tAScaled += plusOrMinusPowerSeries;
                else break;

            }
            //var taLocked = tAScaled;

            for(var bv=0.;bv<1;bv+=tAScaled)
            {
            if(takingToLong())break;
            tAScaled=tAScaled**tAScaled**tAScaled
           // tAScaled=Math.abs(-(tAScaled**.5)+tAScaled*tAScaled-(tAScaled-tAScaled**tAScaled))
            tAScaled=Math.abs(Math.sqrt(tAScaled)-tAScaled**2.+(Math.pow(tAScaled,tAScaled)-tAScaled))//decimal?
           // tAScaled=Math.abs(-(tAScaled**.5)+tAScaled*tAScaled-(tAScaled-tAScaled**tAScaled))
            //tAScaled=((tAScaled**.5)-tAScaled*tAScaled+(tAScaled-tAScaled**tAScaled))
            tAScaled=tAScaled**tAScaled**tAScaled
            }
    
            tAScaled = (tAScaled > 0 && isFinite(tAScaled)) ? tAScaled : .25;
            let tAScaledPermanent = tAScaled;
            let incrementToleranceFeedback = tAScaled;
            //           let oolp =    1./-leafPermanent;
            let loopy = 0;
            let totalAMPtrunc = (totalAMP/trunc)*trunc;
            let taTRUNC = (tAScaled/trunc)*trunc
            if (tAScaled > 0 && isFinite(tAScaled) && tAScaled < 1.)

                 // for (var reps = 0.; reps < totalAMP ** (7 - totalAMPmodified);//these may be totalAMP or totalAMPmodified
                //    reps += tAScaledPermanent ** (3. - totalAMP))//reps+=tAScaledPermanent**(3.-tAScaledPermanent))
                for (var reps = 0.; reps < taTRUNC ** (7. + totalAMPtrunc );//these may be totalAMP or totalAMPmodified
                    reps += taTRUNC ** (3. - totalAMPtrunc))//reps+=tAScaledPermanent**(3.-tAScaledPermanent))
                //   for(var reps=0; reps<2.;reps+=1)
                //                 for(reps=0;reps<5.;reps+=1.+1./(1.-totalAMPmodified))

                {
                                            if(takingToLong())break;

                    tAScaled = ((tAScaled ** (1 - tAScaled) + tAScaled ** (1 + tAScaledPermanent)) / (2 - tAScaledPermanent))
                    let taEX1 = ((1 - tAScaled) * (1 + tAScaledPermanent));
                    tAScaled = tAScaled ** (Math.sign(taEX1) * (Math.abs(taEX1)) ** (

                        .75
                        //oolp
                        - (tAScaled) ** (.5 + tAScaled)))
                                         if (!isFinite(tAScaled)||tAScaled<0.)
                                                break;
                                            


                    //          b++
                    //    loopy++
                }


                let answ=(.125+Math.pow(tAScaled,2.))*.25
                tAScaled = answ*answ
                tAScaled=(Math.pow(tAScaled,(1-tAScaled*tAScaled)))**.5//helps hear quieter song


                                        //                   totalAMPmodified=(totalAMPmodified*totalAMPmodified)/totalAMPmodified

                                                   //        totalAMPmodified=(totalAMPmodified*trunc)/trunc

                                                   var taf = tAScaled
for(var t=0; t <1.; t+=taf**.5)
    {
        if(takingToLong())break;
        tAScaled=1./(tAScaled*tAScaled-taf)
    }







var mcdf=(((1-leaf)/trunc)*trunc)/gr
//  console.log(tAScaled + "tAScaledStart")

tolerance = Math.sqrt(2)//Number.MIN_VALUE;//(1024-26)/10000
tolerance=(tolerance*trunc)/trunc   
tolerance=(tolerance/trunc)*trunc 
tolerance=(tolerance/tolerance)*tolerance
tolerance=(tolerance*tolerance)/tolerance   


var toleranceTOL = tolerance;


  // for(var l=0.; l<3.; l+=1.)
{
    tolerance=tolerance*(((((1-1/-leaf)/trunc)*trunc)*tolerance)*tolerance);
   // tolerance=(((1.-1./-leaf)/trunc)*trunc)

       tolerance=Math.log(tolerance)/Math.log(uniforms.baseN.value)
       if(isFinite(tolerance)){
  if(tAScaled<toleranceTOL/1.5)
  {
      //   while(tolerance<toleranceTOL/1.5)

            tolerance*=mcdf;
                     toleranceTOL=tolerance

    }
        else (tolerance>toleranceTOL*1.5)
        {
   //  while (tolerance>toleranceTOL*1.5)

          tolerance/=mcdf;
          toleranceTOL=tolerance


        }
    }   

tolerance=(tolerance*tolerance)/tolerance   
tolerance=(tolerance/tolerance)*tolerance
tolerance=(tolerance/trunc)*trunc 
tolerance=(tolerance*trunc)/trunc   

}

        
  for(var l=0.; l<26.; l+=1.)//totalAMPmodified)
    {

    tAScaled*=(Math.log(3)*logStabilizationConstant)*freshPI
    tAScaled-=(wingsOfRighteousness-4.25)/10
    

        tAScaled-=(grPermanent-leafPermanent+root2-4.25)
            tAScaled +=24./Number.MAX_VALUE;
    tAScaled*=(Math.log(3)*logStabilizationConstant)*freshPI
                tAScaled*=1.-(((1./(leafPermanent))/trunc)*trunc)
      
//tAScaled=(tAScaled*tAScaled)/tAScaled
     //  toleranceTOL=tolerance

      // tolerance/=2.;
        
}


 //   console.log(tAScaled + "tAScaledStart")
//console.log(tolerance+ " WHAT!")

tAScaled/=(((((((((root2/root2)*root2)/grPermanent)/trunc)*leafPermanent))*grPermanent)*trunc)/leafPermanent);
   // tAScaled=Math.abs(tAScaled)
//tAScaled-=Math.log(3)/100

//tAScaled-=(wingsOfRighteousness-4.25)

           tAScaled = (tAScaled != 0 &&//(tAScaled)>.0005&& Math.abs(tAScaled)<1.&&
             isFinite(tAScaled)) ? tAScaled : 1;
if(tAScaled == 1)console.log("Manny Harmonizer Bypassed");

           //   console.log(loopy) 
            // let b = 0.;

            // console.log(b)
          // console.log(tAScaled)
            //       let grTimesLeaf =   grPermanent*-leafPermanent
            // let feedbackVal = grTimesLeaf;
            // console.log(tAScaled)
            //       tAScaled=tAScaled**.5;
            let plusOrMinusPowerSeries = tAScaled;
            let plusOrMinusPowerSeriesBUFFER = plusOrMinusPowerSeries;
            let plusOrMinusPowerSeriesNorm = plusOrMinusPowerSeries
            let loopsThresh = 1

            //        if(totalAMPmodified<.5-.01)
            var gris = (((((((((grPermanent/grPermanent)*grPermanent)/root2)/trunc)/leafPermanent))*root2)*trunc)*leafPermanent);
            gris = ((((((((((gris/gris)*gris)*trunc))/trunc))/trunc)*trunc)*gris)/gris)
            if(isFinite(tAScaled)&&tAScaled>0.)
            for (n = 0; n < 444; n += 1.)


            //  for(n=0;n<444;n+=2.-totalAMPmodified//1./(1.+1./totalAMPmodified)
            //  )//still runs as n gets very large, maybe 2 to odd?even?//14 works well, 4 doesn;t

            {
            if(takingToLong())break;

                let sig = Math.sign(loopsThresh % 2 - .5);
                //console.log(plusOrMinusPowerSeries)
                var innerPolynomial = (1.5 + totalAMPmodified//totalAMP**x
                    + plusOrMinusPowerSeries) ** loopsThresh
                    + (tAScaled * plusOrMinusPowerSeries - 1.)//+tAScaled*plusOrMinusPowerSeries)
                    * sig
                //     innerPolynomial=innerPolynomial**innerPolynomial//this is new

                var innerPolynomialExp = Math.sign(innerPolynomial) * (Math.abs(innerPolynomial)) ** innerPolynomial
                //        for(var tt = 0.; tt<100.;tt++)innerPolynomialExp=   Math.sign(innerPolynomialExp)*(Math.abs(innerPolynomialExp))      **innerPolynomialExp

                //      innerPolynomial=innerPolynomial**innerPolynomial
                plusOrMinusPowerSeries =
                    (tAScaled ** (2 **
                        (-Math.sign(innerPolynomialExp) *
                            ((1. / (Math.abs(
                                loopsThresh + .5 +
                                innerPolynomialExp)
                                ** innerPolynomialExp))//this is new
                            )))) * sig;

plusOrMinusPowerSeries=(plusOrMinusPowerSeries*trunc)/trunc
plusOrMinusPowerSeries=(plusOrMinusPowerSeries/trunc)*trunc

    plusOrMinusPowerSeries=(plusOrMinusPowerSeries*plusOrMinusPowerSeries)/plusOrMinusPowerSeries;
    plusOrMinusPowerSeries=(plusOrMinusPowerSeries/plusOrMinusPowerSeries)*plusOrMinusPowerSeries;

    plusOrMinusPowerSeries/=(((gris/plusOrMinusPowerSeries)*plusOrMinusPowerSeries)*plusOrMinusPowerSeries)/plusOrMinusPowerSeries;

    plusOrMinusPowerSeries=(plusOrMinusPowerSeries/plusOrMinusPowerSeries)*plusOrMinusPowerSeries;
    plusOrMinusPowerSeries=(plusOrMinusPowerSeries*plusOrMinusPowerSeries)/plusOrMinusPowerSeries;
plusOrMinusPowerSeries=(plusOrMinusPowerSeries/trunc)*trunc
plusOrMinusPowerSeries=(plusOrMinusPowerSeries*trunc)/trunc


                //plusOrMinusPowerSeries = (tAScaled**(2**(-1.49/(loopsThresh+2))))*sig
                if (plusOrMinusPowerSeries != 1.) {//tolerance+=plusOrMinusPowerSeries;
                    //plusOrMinusPowerSeries=         Math.sign(plusOrMinusPowerSeries)*(Math.abs(plusOrMinusPowerSeries)**2.);
                    if (loopsThresh % 2 == 0) {
                        tolerance += plusOrMinusPowerSeriesBUFFER;

                        plusOrMinusPowerSeriesBUFFER = plusOrMinusPowerSeries


                    }
                    else {
                        plusOrMinusPowerSeriesNorm = plusOrMinusPowerSeries;

                        tolerance += plusOrMinusPowerSeries;

                    }
                    //       console.log(n)

                }
                else {
                    console.log(n);
                    break;
                }
                if(!isFinite(tolerance))break;

                //            plusOrMinusPowerSeries=         Math.sign(plusOrMinusPowerSeries)*(Math.abs(plusOrMinusPowerSeries)**(4./3.));
                loopsThresh++

            }
            //  tolerance+=plusOrMinusPowerSeriesBUFFER

            //  tolerance=(tolerance/trunc)*trunc
         var metas = 0.

         
          tolerance = (tolerance * trunc) / trunc
          tolerance = (tolerance / trunc) * trunc
          
            tolerance = (tolerance + plusOrMinusPowerSeriesBUFFER) ** (.75 + (totalAMPmodified + tAScaledPermanent + tolerance - plusOrMinusPowerSeriesNorm));

            tolerance = (tolerance * trunc) / trunc
          tolerance = (tolerance / trunc) * trunc
            var tolStuck = (tolerance);
if(isFinite(tolStuck)&&isFinite(taTRUNC)&&isFinite(tolStuck)&&tolStuck>0)
for(var metaloops = 0.;metaloops<2+totalAMPmodified+totalAMPtrunc+taTRUNC+tolStuck;metaloops+=(tolStuck/trunc)*trunc)if(metas<20)
{
if(takingToLong())break;

    metas++
    
          tolerance = (tolerance * trunc) / trunc

            tolerance /= (-leafPermanent / trunc) * trunc;//makes over and under stable and greatly enhances accuracy
            //      tolerance=(tolerance-plusOrMinusPowerSeries)**(.5+(totalAMPmodified+ tAScaledPermanent+tolerance+plusOrMinusPowerSeriesBUFFER));
                            //       

          tolerance = (tolerance / trunc) * trunc



            tolerance *= 2.;

                            tolerance=(tolerance/tolerance)*tolerance
                                                        tolerance=(tolerance*tolerance)/tolerance

                            tolerance=(tolerance/trunc)*trunc
                            tolerance=(tolerance*trunc)/trunc

            //                        tolerance=(tolerance/trunc)*trunc

        
            var toleranceFixed = tolerance;
            var ll = 0.
            
            if (isFinite(tAScaledPermanent) && tAScaledPermanent > 0 && tAScaledPermanent < 1)
                for (var vvv = 0.; vvv < 1.5; vvv += tAScaledPermanent) {
                if(takingToLong())break;

                    tolerance = (toleranceFixed) ** ((1 + tolerance))
 if (!isFinite(tolerance)||tolerance<0.)
    {
        tolerance=totalAMPmodified;
        break;
    }
                    //   tolerance=(toleranceFixed)**((1-tolerance))
                    // ll++
                }
            tolerance = (tolerance / trunc) * trunc//may be helpful, may not be
            toleranceFixed = tolerance;
            if (isFinite(tAScaledPermanent) && tAScaledPermanent > 0 && tAScaledPermanent < 1)
                for (var vvv = 0.; vvv < 1.5; vvv += tAScaledPermanent) {
                if(takingToLong())break;

                    tolerance = (toleranceFixed) ** ((1 - tolerance))
 if (!isFinite(tolerance)||tolerance<0.)
    {
        tolerance=totalAMP;
        break;
    }
                    // ll++
                }
                
                

            /*    tolerance=((tolerance)/trunc)*trunc

                        tolerance/=2;//2 or 1.5? 3?

               tolerance=((tolerance)/trunc)*trunc*/
            //  toleranceFixed=tolerance;
            //                                              tolerance=(tolerance/trunc)*trunc//may be helpful, may not be

            if (isFinite(tAScaledPermanent) && tAScaledPermanent > 0 && tAScaledPermanent < 1)

                for (var bb = 0; bb < 1.5; bb += tAScaledPermanent)//not thoroughly vetted
                {
                if(takingToLong())break;

                    tolerance = tolerance ** (Math.abs((.5 - (Math.abs(totalAMPmodified) ** .5 - (Math.abs(tolerance) ** .5)) ** 2.)))//not totalAMPmodified!? abs to prevent some crashing, unverified fix
 if (!isFinite(tolerance)||tolerance<0.)
    {
        tolerance=totalAMPmodified;
        break;
    }
                }
            tolerance = ((tolerance) / trunc) * trunc

            tolerance *= .5;//2 or 1.5? 3?

            tolerance = ((tolerance) / trunc) * trunc

                
                
            tolerance = (tolerance) ** ((((((-leafPermanent + 1) * (grPermanent + 1)) / trunc) * trunc) * ((totalAMPmodified ** .5 + totalAMPtrunc ** .5) / 2) ** 2 + (((totalAMPmodified ** 2 + totalAMPtrunc ** 2) / 2)) ** .5)) // this greatly improves trueness

            tolerance = ((tolerance) / trunc) * trunc
            //         tolerance=((tolerance)/trunc)*trunc
            //

            let plusOrMinus = 1;
            let term = 1;
            let sum = ((totalAMPmodified + tolerance + tAScaledPermanent))//(tolerance+totalAMPmodified+tAScaledPermanent)

            /*
                                          let phrase = 0;//((tolerance+totalAMPmodified))**2-((tolerance+totalAMPmodified))**4+((tolerance+totalAMPmodified))**8;
                                          for(var b = 1;b<10000;b++)
                                            {
                                                 term = (sum)**(b)*plusOrMinus;
                                                //term=((term)/trunc)*trunc
            
                                                phrase+=term
            
                                                plusOrMinus*=-1
                                                if(term==0)break
                                            }
                                                */
            {

                let loops = 0;
                let phrase = 0;//((tolerance+totalAMPmodified+tAScaledPermanent))**2+((tolerance+totalAMPmodified+tAScaledPermanent))**4;
                let power = 0.

                for (var b = 0; b < 1.; b += totalAMPmodified)
                // for(var b = 0;b<2.;b++)

                {
                if(takingToLong())break;

                    term = (sum) ** (2 ** power) * plusOrMinus;
                    //  term=((term)/trunc)*trunc
                    phrase += term
                    // phrase=((phrase)/trunc)*trunc
                    loops = power

                    power++;
                    // plusOrMinus*=-1
                    if (term == 0) {

                        break
                    }
                }
                // console.log(loops)

                // phrase=((phrase)/trunc)*trunc
                phrase /= 2
                //   tolerance=((tolerance)/trunc)*trunc
                phrase = phrase ** phrase
                //  phrase=phrase*(2)

                // phrase=((phrase)/trunc)*trunc


                tolerance = (tolerance) ** ((Math.E) ** ((phrase)))
                tolerance = ((tolerance) / trunc) * trunc

                //console.log(adjConstant)
                let powerAMP = totalAMP + 1.;
                tolerance *= ((totalAMP) ** (powerAMP / 3.) + (totalAMP) ** (powerAMP / 2.) + totalAMP ** powerAMP);

                     // tolerance=((tolerance)/trunc)*trunc//this truncator may need to be removed

                // let nudgeAdjust = totalAMP;

                // for (var na = 0; na<3; na+=1)nudgeAdjust=totalAMP**nudgeAdjust
                //odd conditionals

                if (!iOS) tolerance += (totalAMP) ** (totalAMP / ((-leaf + (gr) + root2 + 1) ** (.75) * 2 + 1)) * totalAMP + (totalAMP) ** ((totalAMP) * ((root2) * 3 * 4))//iOS may only have a problem with one of these terms//-totalAMPmodified/fractionOfFrame/2//tolerance+=(totalAMP)**(totalAMP/4)*totalAMP+totalAMP**((totalAMP)*(6*2*(root2)))

                //            let toleranceNudge =(((-leafPermanent+grPermanent+root2-4.25))*totalAMP)/fractionOfFrame// maybe frameRation, maybe fractionOfFrame(1024)//this line is uncertain, particularly coefficients///tolerance +=((-leafPermanent+grPermanent+root2)-(totalAMP/2.+totalAMPmodified))/fractionOfFrame
                //  toleranceNudge*=(2.)/(grPermanent-leafPermanent+1);
                let toleranceNudge = 2. / frameRationFull * (((-leafPermanent + grPermanent + root2 - wingsOfRighteousness))) * totalAMP / (grPermanent - leafPermanent + 1.)//decimals?// maybe frameRation, maybe fractionOfFrame(1024)//this line is uncertain, particularly coefficients///tolerance +=((-leafPermanent+grPermanent+root2)-(totalAMP/2.+totalAMPmodified))/fractionOfFrame
                // console.log(toleranceNudge/toleranceNudge2)
                //console.log(toleranceNudge)
                //toleranceNudge=(toleranceNudge/trunc)*trunc
                //toleranceNudge+=(totalAMP)**(.5)**(totalAMP)**(1./totalAMP)**(totalAMP);
                //last line working on nyquist filtering, added
                nyquistFilter = false;//turn off to debug nyquists
                tolerance += toleranceNudge;
                tolerance +=11./Number.MAX_VALUE;
                //tolerance += wingsOfRighteousness/Number.MAX_VALUE;
                // tolerance=(tolerance/trunc)*trunc

                tolerance = tolerance ** ((root2 / trunc) * trunc) ** (tolerance);

                //   tolerance=(tolerance/trunc)*trunc

                // tolerance=(tolerance/trunc)*trunc
                tolerance *= ((((grPermanent) / trunc) * trunc) / (((-leafPermanent / trunc) * trunc) * (root2 / trunc) * trunc) / trunc) * trunc;
                tolerance = (tolerance / trunc) * trunc//just this one works nicely

                var tolFixed = (tolerance) ** (3.5  + totalAMP- tolerance);

                if (isFinite(tolFixed) && tolFixed > 0 &&tolerance<1 && tolFixed < 1) for (var m = 0; m < tolFixed; m += totalAMP) {
                if(takingToLong())break;

                    tolerance = tolerance ** ( .5 +totalAMP+ tolerance );
                     if (!isFinite(tolerance)||tolerance<0.)
                            {
                                tolerance=totalAMPmodified;
                                break;
                            }
                }


                // tolerance=(tolerance/trunc)*trunc

                tolerance *=
                    ((((-leafPermanent / trunc) * trunc) * ((grPermanent / trunc) * trunc))) ** (totalAMP) * (((1 + totalAMP) / trunc) * trunc);//not completely exhaustively checked, but works well for singing words
                tolerance = (tolerance / trunc) * trunc
                //  if(window.highORlow!=1.)
                if (tolerance != 0. && totalAMP != 0.) {
                if(takingToLong())break;

                    var powerUP = ((1 + totalAMP) ** totalAMP - tolerance) ** ((1. - tolerance) ** tolerance + totalAMP);

                    var adjuster = (totalAMP) ** tolerance;///trunc)*trunc;//not exhaustively optimized, but intuitive and effective
                    var c = 0;
                    //   var tolTot = tolerance/totalAMP*7;//coefficients effective but not exhaustive
                    //   var totTol =totalAMP/tolerance*3;//coefficient effective but not exhaustive
                    if (isFinite(tolerance) && tolerance < 1 && tolerance > 0.)

                        for (var d = 0; d < 7. - totalAMP; d += tolerance)
                        // for(var d = 0; d<tolTot; d+=totTol)
                        {
if(takingToLong())break;

                            adjuster = (adjuster**adjuster) ** powerUP

                            c++
                            if (c > 100000) 
                                {break;
                                    console.log("broke")
                                }
                        }
                                  //                          tolerance *= (adjuster**adjuster)

                             //    adjuster *= (adjuster**(adjuster**adjuster)**adjuster)**3**powerUP
                                                                //                                          tolerance=(tolerance/trunc)*trunc

                                    tolerance *= (adjuster**adjuster)
                                                                                                                      tolerance=(tolerance/trunc)*trunc
          
                                    
                                               //  tolerance=(tolerance/trunc)*trunc

                // powerUP = ((1. + totalAMP) ** totalAMP - tolerance) ** ((1 - tolerance) ** tolerance + totalAMP);

                         //   let adjusterFixed = adjuster;
                             //  tolerance *= adjuster

                            //tolerance *= adjuster**3

                       //     tolFixed=tolerance

 c = 0;

                                                  //    adjuster = (adjuster ** (totalAMP ** (tolerance * adjuster))) ** powerUP
                              //   tolerance=(tolerance/trunc)*trunc
                            //     tolerance=(tolerance/trunc)*trunc

                                                          tolerance=(tolerance/trunc)*trunc

if(isFinite(tolerance)&&tolerance>0.)
                         for (var d = 0; d < 7+totalAMP; d += tolerance) if (isFinite(tolerance) && tolerance < 1 && tolerance > 0.)

                         {
                         if(takingToLong())break;


                                                          tolerance=(tolerance/trunc)*trunc

                              adjuster = (adjuster ** (totalAMP ** (tolerance * adjuster))) ** powerUP
                              
                              let adjustment = (((adjuster**(adjuster**adjuster)**adjuster)))**3.**powerUP

                                 tolerance *=(adjustment**adjustment)
                                 if (!isFinite(tolerance)||tolerance<0.)
                            {
                                tolerance=totalAMPmodified;
                                break;
                            }
                                                       //   tolerance=(tolerance/trunc)*trunc

                                                                       c++
                                                                       if(c>1000){
                                                                        console.log("b2")
                                                                        break;
                                                                       }
                                                                 if(!isFinite(tolerance))break;


                    }
                    else break;

                         if(!isFinite(tolerance))break;

                                                    tolerance=(tolerance/trunc)*trunc

           // tolerance*=totalAMP

                    //            tolerance=(tolerance/trunc)*trunc


                }
                if (!isFinite(tolerance) || tolerance >= 1 || tolerance <= 0) tolerance = totalAMP;


                    /*
                       if (isFinite(tolerance) && tolerance < 1 && tolerance > 0.)

                        for (var d = 0; d < 7 - totalAMP; d += tolerance)
                        // for(var d = 0; d<tolTot; d+=totTol)
                        {

                            adjuster = (adjuster**adjuster) ** powerUP

                            c++
                            if (c > 100000) 
                                {break;
                                    console.log("broke")
                                }
                        }

                                 adjuster *= (adjuster**(adjuster**adjuster)**adjuster)**powerUP

                                 tolerance *= (adjuster)
                                               //  tolerance=(tolerance/trunc)*trunc


                            let adjusterFixed = adjuster;
                             //  tolerance *= adjuster

                            //tolerance *= adjuster**3

                            tolFixed=tolerance

 c = 0;

                                                  //    adjuster = (adjuster ** (totalAMP ** (tolerance * adjuster))) ** powerUP


                         for (var d = 0; d < 7+adjusterFixed; d += tolerance) if (isFinite(tolerance) && tolerance < 1 && tolerance > 0.)

                         {

                              adjuster = (adjuster ** (totalAMP ** (tolerance * adjuster))) ** powerUP
                                 tolerance *=(((adjuster**(adjuster**adjuster)**adjuster)))**3

                                                                       c++
                                                                       if(c>1000){
                                                                        console.log("b2")
                                                                        break;
                                                                       }
                                        

                    }



                    */
                    
                                            
                  //  console.log(c)
                    //tolerance*=(adjuster/trunc)*trunc
                   //  tolerance=(tolerance/trunc)*trunc

                    // tolerance*=root2;
                    //(                      tolerance=(tolerance/trunc)*trunc

                    //tolerance*=((totalAMP**totalAMP)**((1.-tolerance)**tolerance+totalAMP)**((1.+totalAMP)**totalAMP-tolerance))///trunc)*trunc;//not exhaustively optimized, but intuitive and effective
                    //tolerance=(tolerance/trunc)*trunc
                }

                                              //                                   tolerance=(tolerance/trunc)*trunc

                //console.log(7.5*Number.MIN_VALUE)
                //alsotolerance**(powerAMP**2*6) ; //*totalAMP**(powerAMP/3).;///4./fractionOfFrame may actually be a fixed 256 bytes
                //             tolerance=((tolerance)/trunc)*trunc

                //                 tolerance=((tolerance)/trunc)*trunc

                //    console.log(tolerance)
                //                                                  tolerance=((tolerance)/trunc)*trunc

                //   console.log(ll)
                       //     tolerance=(tolerance/trunc)*trunc

            }
        // console.log(metas)







//tolerance*=1.221
//tolerance/=2.
//console.log(tolerance)
//tolerance=tolerance*tolerance+Math.sqrt(tolerance)
tolerance=tolerance*tolerance+Math.sqrt(tolerance)
tolerance/=(root2*grPermanent*-leafPermanent)//order of multiplication matters!

tolerance=(tolerance**tolerance)
tolerance=(tolerance**tolerance)**tolerance
tolerance=((tolerance**tolerance)**tolerance)**tolerance
tolerance=(((tolerance**tolerance)**tolerance)**tolerance)**tolerance
tolerance=((((tolerance**tolerance)**tolerance)**tolerance)**tolerance)**tolerance
tolerance=(((((tolerance**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance
tolerance=((((((tolerance**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance
tolerance=(((((((tolerance**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance
tolerance=((((((((tolerance**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance)**tolerance
tolerance-=.25
tolerance*=.25;
tolerance = Math.pow(tolerance,.5)
tolerance=Math.sqrt(tolerance)+tolerance**2.
tolerance=(tolerance)**(-tolerance)-1.
tolerance=(-.16+.25)+tolerance

//tolerance=(tolerance*.5)*2.
    tolerance=Math.log(tolerance**tolerance)/Math.log(tolerance)


tolerance*=(tolerance*((1./(tolerance*tolerance))*tolerance))
tolerance=((tolerance*tolerance)*(1./tolerance))
tolerance=((tolerance/tolerance)*(tolerance))

 
        tolerance/=((tolerance**(1)*tolerance**-2))
    tolerance=((tolerance**(-1)*tolerance**2))
        oneOf=(Math.pow(Math.sqrt(tolerance),2.));
    tolerance=(tolerance**2*(tolerance**(-1)))
        tolerance/=(tolerance**-2*(tolerance**(1)))

tolerance=((tolerance)*(tolerance/tolerance))
tolerance=(1./(tolerance))*(tolerance*tolerance)
tolerance*=((tolerance*(1./(tolerance*tolerance)))*tolerance)

               //     tolerance=Math.log(tolerance**tolerance)/Math.log(tolerance)
tolerance=(Math.sqrt(tolerance)*Math.pow(tolerance,.5))

tolerance*=(((((gris**(-1)*(gris))*(gris*gris))*((1./gris/gris)*gris**2))))

//tolerance=(tolerance**2.)**.5

            tolerance=(tolerance/2.)/.5
        tolerance=(tolerance*tolerance)/tolerance
            tolerance=(tolerance*.5)/.5
        tolerance=(tolerance/trunc)*trunc
            tolerance=(tolerance/.5)/2.
        tolerance=(tolerance/tolerance)*tolerance
            tolerance=(tolerance*2.)/2.
        tolerance=(tolerance*trunc)/trunc

            tolerance=(tolerance*2.)*.5
        tolerance=(tolerance*trunc)/trunc
            tolerance=(tolerance/.5)*.5
        tolerance=(tolerance/tolerance)*tolerance
            tolerance=(tolerance*.5)*2.
        tolerance=(tolerance*tolerance)/tolerance
            tolerance=(tolerance/2.)*2.
        tolerance=(tolerance/trunc)*trunc

tolerance=(Math.sqrt(tolerance)*Math.pow(tolerance,.5))
tolerance*=(((((gris**(-1)*(gris))*(gris*gris))*((1./gris/gris)*gris**2))))
 
    tolerance=Math.log(tolerance**tolerance)/Math.log(tolerance)


tolerance=Math.abs(Math.sqrt(tolerance)-Math.pow(tolerance,2.))

tolerance=(1.-tolerance**.5)**(1.+tolerance**2)**((tolerance)**2.)**((tolerance**.5))

tolerance=(tolerance**.5*tolerance**(tolerance*(tolerance**tolerance*tolerance)))

tolerance=Math.abs(Math.pow(tolerance,2.)-Math.sqrt(tolerance))

tolerance=(Math.pow(tolerance,.5)+tolerance*tolerance)*.5;


if (!isFinite(tolerance) || tolerance >= 1 || tolerance <= 0) tolerance = totalAMP;


for(let yu = 0.; yu<21; yu+=1)
    {
                                 if(takingToLong())break;

        

tolerance=(tolerance**1.)

tolerance=(1./tolerance)**-1

            tolerance=tolerance**(-tolerance/Number.MAX_VALUE)*tolerance
                tolerance=tolerance*tolerance**(tolerance/Number.MAX_VALUE)
                
            tolerance=(1./tolerance)**-1
            tolerance=(tolerance**(-1.))**(-1.)
            tolerance=((1./tolerance)**(-1.))

                tolerance=tolerance*tolerance**(-tolerance/Number.MAX_VALUE)
            tolerance=tolerance**(tolerance/Number.MAX_VALUE)*tolerance

            tolerance=(1./tolerance**(-1.))

            tolerance=(1./tolerance)**-1




tolerance=((tolerance**1.))

tolerance=(tolerance**1.)**1.
tolerance=(tolerance**1.)**1.






    }
   // tolerance=tolerance**1
      tolerance/=1.;


tolerance=Math.pow(tolerance,1.)
tolerance=tolerance**1.




//.09182507
tolerance=(.125-(+Math.pow(Number.MIN_VALUE*(1/3.),2.)*(2/3.))**.5/.5+(tolerance));

123*5**4
tolerance=(1.-Math.sqrt(tolerance)/2.)**2+(+Math.pow(Number.MIN_VALUE*(1/3.),2.)*(2/3.))**.5/.5

let toll = tolerance
tolerance =tolerance-( ((toll*toll)/2.)**(Math.sqrt(toll)/.5)-(Math.pow(toll,.5)*2.)**(Math.pow(toll,2.)*.5))
tolerance-=(-(Number.MIN_VALUE*2.)*.5+(1.443441000+2.*(.5/Number.MAX_VALUE)))
tolerance=-tolerance
tolerance=tolerance-1./Number.MAX_VALUE;

                tolerance  =(-Number.MIN_VALUE+((tolerance)+1./Number.MAX_VALUE))   
     tolerance  =(Number.MIN_VALUE+((tolerance)-1./Number.MAX_VALUE))
tolerance  = (1./Number.MAX_VALUE+((tolerance)-Number.MIN_VALUE))
    tolerance  = (-1./Number.MAX_VALUE+((tolerance)+Number.MIN_VALUE))

tolerance=Number.MIN_VALUE+tolerance










let ampBoost = (Math.pow(Math.abs(totalAMP),2.)+Math.sqrt(Math.abs(totalAMPmodified)))/2.
//tolerance+=ampBoost**ampBoost/4.
tolerance+=((((.5*(ampBoost/.5))**((2.*ampBoost)/2.)/2.)*.5)*.5)/2.

if (window.highORlow==0){


tolerance=
(Math.sqrt(Math.pow((tolerance*((((Math.pow(Math.abs(tolerance),2.)*tolerance)*Math.abs(tolerance)**2.)))
),.5)**(1./3.))
*Math.sign(tolerance)/2.)*.5//if tolerance is 2. then this is root 2
tolerance*=(2./(Math.pow(root2,-1)**(-1)))/.5//root2*4
    tolerance=tolerance/leafPermanent;
tolerance*=wingsOfRighteousness
//tolerance=-(root2/((1.-grPermanent)+tolerance*tolerance)+.5*leafPermanent/2.)//mandelbrot
tolerance=-(root2/((1.-grPermanent)+tolerance*tolerance)+(.5*(leafPermanent/2.))*Math.sign(tolerance))//mandelbrot
//tolerance=-tolerance+leafPermanent
//tolerance-=.5/(((2./Math.sign(-tolerance))/.5)/2.)












tolerance-=-2./(((.5/Math.sign(-tolerance))/2.)/.5)-.5/(((2./Math.sign(tolerance))/.5)/2.)
tolerance+=.5/(((2./Math.sign(-tolerance))/.5)/2.)-2./(((.5/Math.sign(-tolerance))/2.)/.5)

tolerance+=.5/(((2./Math.sign(tolerance))/.5)/2.)-2./(((.5/Math.sign(tolerance))/2.)/.5)


tolerance-=2./(((.5/Math.sign(tolerance))/2.)/.5)-.5/(((2./Math.sign(tolerance))/.5)/2.)
tolerance-=.5/(((2./Math.sign(tolerance))/.5)/2.)-2./(((.5/Math.sign(tolerance))/2.)/.5)


tolerance+=2./(((.5/Math.sign(tolerance))/2.)/.5)-.5/(((2./Math.sign(tolerance))/.5)/2.)

tolerance+=2./(((.5/Math.sign(-tolerance))/2.)/.5)-.5/(((2./Math.sign(-tolerance))/.5)/2.)
tolerance-=-.5/(((2./Math.sign(-tolerance))/.5)/2.)-2./(((.5/Math.sign(tolerance))/2.)/.5)

let abTol = Math.abs(tolerance);
let toleranceA = 1.;(//Math.pow
    ((abTol/abTol)**(-1./abTol+1.)))
let toleranceB =(//Math.pow
    ((abTol/abTol)**(-1.+abTol)))
    let toleranceAttached = Math.abs(abTol**.5-abTol**2);
    let tolrooted =abTol**.5;   
    let tolsquared =abTol**2.;
let expression1 = ((abTol*abTol)/abTol)
let expression2 =(abTol*(abTol/abTol))

let one1 = expression1 / expression2
//one1=1.;
let one2 =expression2/ expression1

let tolsign = Math.sign(tolerance)
tolerance = Math.abs(tolerance)


tolerance = tolerance**one1

for (let vv = 0.; vv<toleranceAttached;vv++)
{
if(takingToLong())break;

for (let ss = 0.; ss<tolrooted;ss++)tolerance=tolerance*toleranceA

for (let ss = 0.; ss<tolsquared;ss++)tolerance/=toleranceB

}
tolerance = tolerance**one2


                    tolerance = Math.sign(tolsign)*(tolerance)
                tolerance -= (1+tolsign)*2.
                            
                tolerance=(tolsign)*2**(((.25*tolerance)/3.)-1.5)

              //  tolerance = (-tolerance)

/*
                if(Math.abs(tolerance)>2**17)
                    { console.log("tolerance too big or small")
                       tolerance=1.
                    }
                    else if (Math.abs(tolerance)<.5**17)
                                               tolerance=0.
    */




   tolerance=Math.sign(tolerance)/(tolerance*tolerance)
   tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-((tolerance)**(-1.)));

   tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),(tolerance**(-1)));
tolerance=-1./tolerance;

tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),(tolerance));


tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-(tolerance));
          //   console.log(tolerance)

tolerance=(Math.sqrt(Math.abs(tolerance)))


//tolerance=(-l3+((-tolerance+2.)))
tolerance=(-tolerance+(-l3+2.))








let logloops = 6*2;


    tolerance=(2.*tolerance)/.5//if 12 is true, 24 is truth(ful?)!

if((tolerance)>.49)
    {
        tolerance=.51
        console.log(tolerance+">,49 too big")
    }
else if((tolerance)<-.49)
    {
        console.log(tolerance + "<-.49 too negative")

        tolerance=-.51
    }


let ts=Math.sign(tolerance)

for(var p=0.; p<logloops; p++)
{

    tolerance=Math.log(Math.abs(tolerance))/Math.log(2)
   // if(p!=logloops-1)    
        tolerance=.5*(tolerance/2.)//if 12 is true, 24 is truth(ful?)!


}
tolerance=(-2./3.+tolerance);
if(ts<0)tolerance/=-1.;

//tolerance*=(tolerance/ts)*Math.sqrt(Math.abs(tolerance))
//tolerance/=ts;


console.log(tolerance)

if((tolerance)>3.)
    {
        tolerance=3.
        console.log("too big")
    }
else if((tolerance)<-3.)
    {
        tolerance=-3.
        console.log("too small")
    }
    else if(!(isFinite(tolerance)))tolerance=.5;

//tolerance*=1./3.





/*




tolerance=-1./Math.sqrt(Math.abs(tolerance))

tolerance=-Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-(tolerance));

tolerance=-Math.sign(tolerance)*Math.pow(Math.abs(tolerance),(tolerance));

   tolerance=-Math.sign(tolerance)*Math.pow(Math.abs(tolerance),(tolerance**(-1)));

   tolerance=-Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-((tolerance)**(-1.)));


   tolerance=Math.sign(tolerance)/(tolerance*tolerance)



*/











                     //   tolerance=-1/tolerance//i
/*
                        tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-(Math.abs(tolerance)**(-1.)));
                                                    tolerance=Math.sign(tolerance)*Math.pow(Math.abs(tolerance),-Math.abs(tolerance));
*/

               // tolerance=Math.sign*Math.log(Math.abs(tolerance))
                    //tolerance-=Math.sign(tolerance)-1;
               
               
               
               
            //      console.log(tolerance)

    }        //end highORlow 3















           // tolerance=(tolerance/trunc)*trunc
           // tolerance*=totalAMP
            // tolerance=(tolerance/trunc)*trunc


            if (!isFinite(tolerance) || tolerance >= 1 || tolerance <= 0) tolerance = ((-leafPermanent + grPermanent + root2 - wingsOfRighteousness)) * (2.) / (grPermanent - leafPermanent + 1)

        }
        else {
            tolerance = ((-leafPermanent + grPermanent + root2 - wingsOfRighteousness)) * (2.) / (grPermanent - leafPermanent + 1)
        }
    }

    //.02134356(7)  solid guess//.0214284 easier reaching notes//n*2,n,n*2*2,n*2*2/2,n*2*2*2,n*2*2*2/2
    else if (window.highORlow == 2) tolerance = ((-leafPermanent + grPermanent + root2 - wingsOfRighteousness)) * (2.) / (grPermanent - leafPermanent + 1);//.49;
    else if (window.highORlow == 3)
        tolerance = 0.;

    //   console.log(tolerance);
    /*
     for(n=0;n<111;n++)if(n!=0){
     let plusOrMinusPowerSeries = totalAMPmodified**n*Math.sign(n%2-.5);//x-x**2+x**3-x**4....
     if(plusOrMinusPowerSeries!=0.)tolerance+=plusOrMinusPowerSeries;
     else break;
     };
     */
    // console.log(tolerance)

























    
    let period;
    let delta = 0, runningSum = 0;
    yinData[0] = 1.;
    //if (tolerance>.01)
                     startTime = performance.now();

    for (let tau = 0; tau < fractionOfFrame; tau++) {


                                if(takingToLong(100))
                                    
                                    {   "Yin Method didn't finish"
                                        break;
                                    }
        yinData[tau] = 0;
        for (let j = 0; j < fractionOfFrame; j++) {
            delta = -inputData[j + tau]+inputData[j];//inputData[j]-inputData[j + tau];//originally the code was inputData[j]-inputData[j + tau]
            if (isFinite(delta)) yinData[tau] += Math.pow(Math.abs(delta),2);//+= (delta * delta);//originally the code was delta * delta
        }
        runningSum = runningSum+yinData[tau];
        if (runningSum != 0) {
            yinData[tau] = tau*(yinData[tau]/runningSum);//was yinData[tau] *= tau / runningSum;
      //      yinData[tau] /= runningSum/tau;//was yinData[tau] *= tau / runningSum;

        }
        else {
            yinData[tau] = 1.;
        }
        period = - 3. + tau ;     //was   period = tau - 3;



        if (tau > 4 && (yinData[period] < tolerance) &&
            (yinData[period] < yinData[period + 1])) {
            return quadraticPeakPosition(yinData, period);
        }
    }
    return quadraticPeakPosition(yinData, minElement(yinData));































/*


    let period;
    let delta = 0.0, runningSum = 0.0;
    yinData[0] = 1.0;
    //if (tolerance>.01)
                     startTime = performance.now();

    for (let tau = 1; tau < fractionOfFrame; tau++) {


                                if(takingToLong(100))
                                    
                                    {   "Yin Method didn't finish"
                                        break;
                                    }
        yinData[tau] = 0.0;
        for (let j = 0; j < fractionOfFrame; j++) {
            delta = -(-inputData[j + tau]+inputData[j]);//inputData[j]-inputData[j + tau];//originally the code was inputData[j]-inputData[j + tau]
            if (isFinite(delta)) yinData[tau] += Math.pow(Math.abs(delta),2);//+= (delta * delta);//originally the code was delta * delta
        }
        runningSum += yinData[tau];
        if (runningSum != 0) {
            yinData[tau] *= tau / runningSum;
        }
        else {
            yinData[tau] = 1.0;
        }
        period = tau - 3;


        if (tau > 4 && (yinData[period] < tolerance) &&
            (yinData[period] < yinData[period + 1])) {
            return quadraticPeakPosition(yinData, period);
        }
    }
    return quadraticPeakPosition(yinData, minElement(yinData));
}

*/





























}




function minElement(d) {

    let pos = 0;
    let tmp = d[0];
    for (let j = 0; j < fractionOfFrame; j++) {
        pos = (tmp < d[j]) ? pos : j;
        tmp = (tmp < d[j]) ? tmp : d[j];
    }

    return pos;
}


function quadraticPeakPosition(d, pos) {

    let s0, s1, s2;
    let x0, x2;
    if (pos == 0 || pos == fractionOfFrame - 1) return pos;
    x0 = (pos < 1) ? pos : pos - 1;
    x2 = (pos + 1 < fractionOfFrame) ? pos + 1 : pos;
    if (x0 == pos) return (d[pos] <= d[x2]) ? pos : x2;
    if (x2 == pos) return (d[pos] <= d[x0]) ? pos : x0;
    s0 = d[x0];
    s1 = d[pos];
    s2 = d[x2];
    return ((-(-s2+s0)) / (root2*((-(s2+s0)+2. * s1)*root2))+pos);
  //  return -((-(-s2+s0)) / (root2*(- (-(s2+s0)+2. * s1)*root2))-pos);

    //originally the code was://     return pos + .5 * (s0 - s2) / (s0 - 2. * s1 + s2);

}
//end MIT license



let scl = 1;//.125

var fibgeWidthKeep = 3**.5/6*1.5 ;

var equilateralHeightKeep =fibgeWidthKeep*3**.5;
var fibgeCenterKeep =equilateralHeightKeep/2. ;

var totalRotation = 0.;
    let lastFibgeRows = Array(numberOfMetaTriangles).fill(0);
    let lastExtendedTRIANGLEcOUNT= Array(numberOfMetaTriangles).fill(0);
function binaryTriangle(findgex,toRotate, xFibge, yFibge,zORD, drawUpsideDown, rotateDirection,binString) {

    xFibge *= scl
    yFibge *= scl
        var dep = zORD;


    var fibgeTransparency = 1.;
    var fibgeStride = 0.;

    let equilateralHeight = equilateralHeightKeep
    let fibgeWidth = fibgeWidthKeep
    let fibgeCenter = fibgeCenterKeep
    var bw = 1. * drawUpsideDown;
    let fibgeRows = 0.;
    let inRow = 1.;
    let fibgeTabulator = 0;
    let place = 1.
    let complete = false
   // if (isFinite(uniforms.time.value))
        
     //binString = "1,0,0,0,0"
    // binString = "1"
    var extendedTRIANGLEcOUNT =  binString.length;//bigString.length
    if(fibgeBase!=2n&&window.blendFibge){
        extendedTRIANGLEcOUNT/=3.;


    }
   // console.log(extendedTRIANGLEcOUNT)
    while (fibgeTabulator < (extendedTRIANGLEcOUNT)//fibgeTriangles[findgex]
    ) {
        complete = false
        if (place == inRow) {
            fibgeRows++
            inRow += 2;
            place = 1
            complete = true
        }
        else place++
        fibgeTabulator++
    }
    if (!complete) 
        {
            extendedTRIANGLEcOUNT+=(inRow-place+1)
            fibgeRows++
        }
    else{
    }

        //if (loopsRun == 0) console.log(fibgeRows)

    let fibgeScale = scl / (fibgeRows);
    let fidgeShiftX = -0;
    /*if (0 == 1 && loopsRun == 0) {
        console.log(fibgeCenterKeep)
        console.log(equilateralHeightKeep)
    }
*/
window.doRotation = 1==1

//console.log(fibgeWidth+"actual ; 3**.5  "+3**.5/3)
    let fidgeShiftYPerm =0
     if(drawUpsideDown==1
        //||fibgeRows==1
        )
        fidgeShiftYPerm=(-fibgeCenter)/fibgeRows+fibgeCenter*(2.+2./3.);//fibgeCenter/1.5;//fibgeCenter/2.;;//-fibgeCenter/2.+fibgeWidth/3**.5*2;//  (fibgeWidth)/ 3**.5 /2.
 else  fidgeShiftYPerm=fibgeCenter/fibgeRows+fibgeCenter*2./3.;
    fibgeWidth *= fibgeScale
 ///   console.log(fibgeWidth)
    fibgeCenter *= fibgeScale

    // if(rotateDirection==-1)
    fidgeShiftY = fidgeShiftYPerm;
    //else fidgeShiftY=fibgeCenter*drawUpsideDown+(fibgeWidth+fibgeCenter)*fibgeRows*3**.5/6*2.

    //    if(loopsRun==0)console.log("  fibdgeWidth "+fibgeWidth)


    //   fidgeShiftY*=2.;
    //  let fidgeShiftY =-fibgeCenter*fibgeScale+1./3**.5*fibgeWidth/fibgeCenter*2.; 3**.5/6/scl;

    fidgeShiftX += xFibge;
    fidgeShiftY += yFibge;

    if (drawUpsideDown == -1) {

        //                fidgeShiftY *=-1;
        fibgeWidth *= -1;
        fibgeCenter *= -1;
        // f/idgeShiftX*=-1;
        //fidgeShiftY*=-1;

    }
    var upsideDown = 1;
    var newLine = true;
    var inLine = 1;
    var placeInLine = 1.
    var currentRow = 1;
    let spunFibge = []
    let INcolor = new THREE.Color();
    let INcolor1 = new THREE.Color();
    let INcolor2 = new THREE.Color();
    let INcolor3 = new THREE.Color();

    let correction = 2./Number(fibgeBase)

    let loopydo=0;
    
    for (var fs = 0; fs < (extendedTRIANGLEcOUNT)//fibgeTriangles[findgex]
        ; fs++) 
        {
        loopydo=fs
    if(fibgeBase==2n) 
        {
        if (binString[fs] == "1")
            INcolor.setRGB(0,0,0)
        else     INcolor.setRGB(1,1,1)

        fibgeColorAttribute[findgex].setXYZW(fibgeStride, INcolor.r, INcolor.g, INcolor.b, fibgeTransparency)
        fibgeColorAttribute[findgex].setXYZW(fibgeStride+1, INcolor.r, INcolor.g, INcolor.b, fibgeTransparency)
        fibgeColorAttribute[findgex].setXYZW(fibgeStride+2, INcolor.r, INcolor.g, INcolor.b, fibgeTransparency)
        }
        else
        {
let blackWhite=(fs+1)%2;
 if(binString.length>fs)
    {
        INcolor.setHSL(4./3.-1./(Number(fibgeBase))+1./Number(fibgeBase)*1.*Number(binString[fs]),1.,.5)
    }
    else INcolor.setRGB(blackWhite,blackWhite,blackWhite)
    
 INcolor1=  INcolor
if(window.blendFibge)
{
 if(binString.length>fs+1)
     
         INcolor2.setHSL(4./3.-1./(Number(fibgeBase))+1./Number(fibgeBase)*1.*Number(binString[fs+1]), 1 ,.5);
          if(binString.length>fs+2)

         INcolor3.setHSL(4./3.-1./(Number(fibgeBase))+1./Number(fibgeBase)*1.*Number(binString[fs+2]), 1 ,.5);
               
    }
    else{

 INcolor2=INcolor
 INcolor3=INcolor


    }
        fibgeColorAttribute[findgex].setXYZW(fibgeStride, INcolor1.r, INcolor1.g, INcolor1.b, fibgeTransparency)
        fibgeColorAttribute[findgex].setXYZW(fibgeStride+1, INcolor2.r, INcolor2.g, INcolor2.b, fibgeTransparency)
        fibgeColorAttribute[findgex].setXYZW(fibgeStride+2, INcolor3.r, INcolor3.g, INcolor3.b, fibgeTransparency)
        }        


       

        fibgePositionAttribute[findgex].setXYZ(fibgeStride, fidgeShiftX, fibgeCenter * upsideDown + fidgeShiftY, dep)
        fibgePositionAttribute[findgex].setXYZ(fibgeStride + 1, -fibgeWidth * upsideDown + fidgeShiftX, -fibgeCenter * upsideDown + fidgeShiftY, dep)
        fibgePositionAttribute[findgex].setXYZ(fibgeStride + 2, fibgeWidth * upsideDown + fidgeShiftX, -fibgeCenter * upsideDown + fidgeShiftY, dep)
        fibgeStride += 3;

        placeInLine += 1;

        if (inLine == placeInLine) {
            newLine = true
            fidgeShiftX -= fibgeWidth * currentRow * 2.;
            currentRow++
        }
        if (newLine) {
            fidgeShiftX -= fibgeWidth;
            fidgeShiftY -= fibgeCenter * 2.;
            newLine = false;
            inLine += 2
            placeInLine = 0
        }
        else {
            bw *= -1;
            upsideDown *= -1.;
            fidgeShiftX += fibgeWidth;
        }
    }
    if(lastExtendedTRIANGLEcOUNT[findgex]>binString.length)
    {

            for(var cleaner = binString.length; cleaner<fibgeTriangles[findgex];cleaner++)

                {
                    let blackWhite = .75;
                    if(fibgeBase!=2n)
                        blackWhite=(cleaner+1)%2
        fibgePositionAttribute[findgex].setXYZ(fibgeStride,0,0,0)
        fibgePositionAttribute[findgex].setXYZ(fibgeStride + 1, 0,0,0)
        fibgePositionAttribute[findgex].setXYZ(fibgeStride + 2, 0,0,0)

        fibgeColorAttribute[findgex].setXYZW(fibgeStride, blackWhite,blackWhite,blackWhite,1.)
                          


        fibgeColorAttribute[findgex].setXYZW(fibgeStride+1,blackWhite,blackWhite,blackWhite,1.)
                           

        fibgeColorAttribute[findgex].setXYZW(fibgeStride+2,blackWhite,blackWhite,blackWhite,1.)
       fibgeStride+=3
                
            }    
            }
            lastExtendedTRIANGLEcOUNT[findgex]=extendedTRIANGLEcOUNT






    
   if(toRotate!=0) 
   {
           var rotatedX =fibgeWidthKeep*Math.sign(toRotate)
           var rotatedY =-(3**.5)/6*fibgeWidthKeep*2
    fibgeGeometry[findgex].translate(-rotatedX, -rotatedY, 0)
    fibgeGeometry[findgex].rotateZ(toRotate*Math.PI)
    fibgeGeometry[findgex].translate(rotatedX, rotatedY, 0)
   }










       if (doRotation&&isFinite(uniforms.time.value)) fibgeMesh[findgex].geometry.rotateZ(
       //Math.PI/6.*rotateDirection );
      totalRotation%(Math.PI*2)*rotateDirection )
    


    fibgeGeometry[findgex].needsUpdate = true;
    fibgePositionAttribute[findgex].needsUpdate = true; // required after the first render
    fibgeColorAttribute[findgex].needsUpdate = true; // required after the first render


fibgeFixedGeometry[findgex].dispose()
fibgeFixedGeometry[findgex] =fibgeGeometry[findgex].clone()


}
var stringArray = Array(3).fill("")
var theWORDtoGOD = ""
var lastANGLEmodulo = 0
var rotateDirectionArray = [1,-1,1,1,1]
var deltaSpun = 0;
var shiftFibgeARRAY= Array(numberOfMetaTriangles).fill(0);
function binTriBundle(rotateDirection) {
    /*
    while(theWORDtoGOD.length<=2950&&loopsRun==0)
    {

fibonacciEngine()
stringArray[ABC]=binaryConverter(fibArray[ABC])
theWORDtoGOD = BigDIV(fibArray[ABC],fibArray[(ABC+2)%3])

    }
*/
var delta = interpolation/60;//Math.abs(note-lastNote)/12*3;
//if(delta>.25)delta=0.;

    totalRotation+=delta
    //totalRotation=.1
    //console.log(totalRotation)
    if (totalRotation>lastANGLEmodulo)
    {
   
fibonacciEngine()
stringArray[ABC]=binaryConverter(fibArray[ABC])
if(stringArray[(ABC+1)%3]=="")stringArray[(ABC+1)%3]=binaryConverter(fibArray[(ABC+1)%3])
if(stringArray[(ABC+2)%3]=="")stringArray[(ABC+2)%3]=binaryConverter(fibArray[(ABC+2)%3])

theWORDtoGOD = BigDIV(fibArray[ABC],fibArray[(ABC+2)%3])
//console.log(theWORDtoGOD.length)
//console.log(Number(fibArray[ABC])+" "+Number(fibArray[(ABC+2)%3]))
 
clearFib(false,window.fibjVal1,window.fibjVal2,window.fibjVal3);
         //deltaSpun=totalRotation;
         lastANGLEmodulo+=Math.PI/3;

//console.log(stringArray[ABC])
 //   console.log("here")
    
    let depth1 = -1;
    let depth2 = -.999
    let fsX = 0.;
    let fsY = 0.;
    //let currentRow = 1.;
//console.log(stringArray[0])
    binaryTriangle(0,0, fsX, fsY,depth2, 1, rotateDirectionArray[0],stringArray[0])

    {//move down line
        //   newLine=true
        //fsX-=fibgeWidthKeep*currentRow*2.;
        //  currentRow++
    }
    {//newLine
       //   fsX-=fibgeWidthKeep*2;
  fsY = -fibgeCenterKeep*2 ;
        // newLine=false;
        //inLine+=2
        // placeInLine=0
    }
   binaryTriangle(1,0, fsX, fsY,depth1, -1, rotateDirectionArray[1],theWORDtoGOD)


    {//newLine
        fsX = -fibgeWidthKeep;
        fsY = -fibgeCenterKeep*2 ;
        // newLine=false;
        //inLine+=2
        // placeInLine=0
    }
    binaryTriangle(2, -4./3.,fsX, fsY,depth2,  1,rotateDirectionArray[2],stringArray[2])


    {//newLine
        fsX = fibgeWidthKeep;
       fsY = -fibgeCenterKeep*2 ;
        // newLine=false;
        //inLine+=2
        // placeInLine=0
    }
 binaryTriangle(3, 4./3.,fsX, fsY,depth2, 1, rotateDirectionArray[3],stringArray[1])
    }//else 
    {
  for(var br=0; br<numberOfMetaTriangles;br++)
  {fibgeMesh[br].geometry.dispose();
     if (isFinite(uniforms.time.value)&&doRotation) fibgeMesh[br].geometry=fibgeFixedGeometry[br].clone().rotateZ(//Math.PI/3.);//
       (totalRotation-deltaSpun)%(Math.PI*2)*rotateDirectionArray[br])
    


    fibgeGeometry[br].needsUpdate = true;
    fibgePositionAttribute[br].needsUpdate = true; // required after the first render
    fibgeColorAttribute[br].needsUpdate = true; // required after the first render
      }

    
         //   deltaSpun=totalRotation

}

}

function binaryConverter(numberToTurnIntoBinary) {
    var bigString = ""

    var whole = 0n;
    var half = numberToTurnIntoBinary;

    while (whole != half) {

        whole = half;
        half = whole / fibgeBase;

        var isONE = whole - half * fibgeBase;
       // console.log(isONE)
       for(var baseF = 0n; baseF<fibgeBase; baseF++)
       {
        
          if(baseF==isONE)  bigString += String(baseF)
    }
bigString+=","
}
    bigString = bigString.slice(0, bigString.length - 2)
         bigString = bigString.split(",")

    return bigString
}

let ABC = 1;
fibArray = Array(3)
fibArray[0]=window.fibjVal1
fibArray[1]=window.fibjVal2
fibArray[2]=window.fibjVal3
let everyOther = 1n;
function fibonacciEngine(){

    if(window.blendFibge)
    spins+=9n;
else spins+=3n
      //else spins++
//while(fib1<100000000000000000000000000n)
{
  //  loopsFIB++

    let fibBuffer = fibArray[ABC]
    fibArray[(ABC+1)%3]+=fibArray[ABC]
    fibArray[(ABC+2)%3]=fibBuffer
}
/*
console.log(fibArray[ABC])
console.log(fibArray[(ABC+1)%3])
console.log(fibArray[(ABC+2)%3])
*/
ABC=(ABC+1)%3

}
var spins = 0n
function BigDIV (num1,num2)
{

    var stringDivided=""
    var enough = 0n
    let localSpins = spins/BigInt(Math.floor(Math.log(Number(fibgeBase))/Math.log(2.)));
    while(enough<=localSpins&&num1!=0n)
    {
        enough++
        var numBuffer = num1;
    numBuffer/=num2
    num1-=num2*numBuffer
    num1*=fibgeBase;
    
    stringDivided+=numBuffer.toString();
    stringDivided+=","
    }
    stringDivided=stringDivided.slice(0,stringDivided.length-1)

    return stringDivided.split(",");
}


function clearFib(autoBypass,starterValue1,starterValue2,starterValue3)
{

var safetyThird=safeNumberOfFibgeTriangles/1.
if(fibgeBase!=2n&&window.blendFibge)
    {
        safetyThird*=3;

    }

     if(theWORDtoGOD.length>=safetyThird||stringArray[ABC].length>=safetyThird||autoBypass)
        {
            console.log("Resetting Fibgetti Spinner")

                            ABC = 1;

            fibArray[0]=starterValue1
            fibArray[1]=starterValue2
            fibArray[2]=starterValue3
            theWORDtoGOD="1"
stringArray[0]=binaryConverter(fibArray[0])
stringArray[1]=binaryConverter(fibArray[1])
stringArray[2]=binaryConverter(fibArray[2])
    for(var clnr = 0; clnr<numberOfMetaTriangles;clnr++)
    {
                   let fibgeStride = 0.;

            for(var cleaner = 0; cleaner<fibgeTriangles[clnr];cleaner++)

                {

                    
        fibgePositionAttribute[clnr].setXYZ(fibgeStride,0,0,0)
        fibgePositionAttribute[clnr].setXYZ(fibgeStride + 1, 0,0,0)
        fibgePositionAttribute[clnr].setXYZ(fibgeStride + 2, 0,0,0)
       fibgeStride+=3
                }
            }
                spins=0n
                totalRotation=0
                lastANGLEmodulo=0
fibonacciEngine()
stringArray[ABC]=binaryConverter(fibArray[ABC])
theWORDtoGOD = BigDIV(fibArray[ABC],fibArray[(ABC+2)%3])
        }
}