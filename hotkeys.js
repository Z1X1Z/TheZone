//let leafPermanent = -1.3247179572447460259609088544780973407344040569017333645340150503028278512455475940546993479817872803299109209947422074251089026390458977955943147570967234717541668390388674187517369315842535499082466223545337273504589879909568150627745509802486213012169894157524574548625075626524610368938904839932269952074975962828868556908150704513696109853352577281586033441141927828273765296032993584674231028483241695239006108543338219;
//let grPermanent = 1.61803398874989484820458683436563811772030917980576286213544862270526046281890244970720720418939113748475408807538689175212663386222353693179318006076672635443338908659593958290563832266131992829026788067520876689250171169620703222104321626954862629631361443814975870122034080588795445474924618569536486444924104432077134494704956584678850987433944221254487706647

//below works well
//let leafPermanent = -1.324717957244746025960908854478097340734404056901733364534015050302827851245547594054699347981787280329910920994742207425;
//let grPermanent =1.6180339887498948482045868343656381177203091798057628621354486227052604628189024497072072041893911374847540880753868917521266338622235369317931800607667263544333890;

let leafSHADER = -1.3247179572447460259609088544780973407344;
let grSHADER = 1.6180339887498948482045868343656381177203091798057628621;
const l3 = 1.0986122886681096913952452369225257046474905578227494517346943336374942932186089668736157548137320887879700290659578657423680042259305198210528018707672774106031627691833813671793736988443609599037425
const root2=1.4142135623730950488016887242096980785696718753769480731766797379907324784621070388503875343276415727350138462309122970249248360558507372126441214970999358314132226659275055927557999505012342118880001100220044415813248000000012662188124421509878284//may differ in final digit(s)
//let root2=1.41421356237309504880168872420969807856967187537694807317667973799073247846210703885038753432764157273501384623091229702492483605585073721264412149709993583141322266592750559275579995050115278206057147010955997160597027453459686201472851741864088919860955232
//const freshPI = 3.141592653589793238462643383279602848419716939918352396374718264010462817473693253819817473070374718;   //the ;//varies from pi after 99, every digit on either side adds or subtracts to equal the middle number.  There are two(2) of each
const freshPI = 3.1415926535897932384626433832796028484197169399183523963747182640104628174736932538198174737404737073741662808219;   //the ;//varies from pi after 99, every digit on either side adds or subtracts to equal the middle number.  There are two(2) of each




var pi = Math.PI;


 const  logStabilizationConstant = 1./Math.log(3)+(1.-1./Math.log(3))/2.;
 //const logStabilizationConstant = 1./Math.log(3.)+(1.-1./Math.log(3.))/2.;//.9551195 is based on 1./log(3.)==0.910239 So (1.-.910239)/2+.910239=.9551195 May be incorrect but is close to right.

const leafPermanent = -1.32471795724474602596090885447809734073440;
const grPermanent=1.6180339887498948482045868343656381177203091798057628621;

let leaf = leafSHADER;
let gr = grSHADER

let leaf2 = - 1.3472963553338606977034332535386295920007513543681387744724827562641316442780294708430332263148;
let leaf3 = -1.3372357014306894089011621;
//x≈0.3181315052047641353126543 - 1.3372357014306894089011621 i
//https://www.wolframalpha.com/input?i=x%3Dlog%28x%29
let grgr2 = 2.62019731923500857743852103593773857662573285670168;
//https://www.wolframalpha.com/input?i=a%3D%28%281-%28%281-%28%281-a%29%5E2-1%29%29%5E2-1%29%29%5E2-1%29
//base form of feedback equation is x = (1-x)^2-1
window.pixelShaderSize = 7;
const pixelShaderToStarshipRATIO = pixelShaderSize/4.;//don't change from 7./4. or some factor of 7 seems right;
const starshipSize = Math.E**leaf/Math.sqrt(2.);//divided by Math.sqrt(2.) to set trail to equilateral,other coefficients are scale (size)
const  INcreaseBoost = 1./3.;//1./3.;
const netspeedChanger =1.;

var zoomFrames = 60//(60*Math.log(3.)**3)//as in 60 seconds
*(INcreaseBoost*netspeedChanger+1);//frames to double zoom

var movementRateORIGINAL = l3;//with wingsofrighteousness2=".25087423652421874869" is 1 but increased to 1.5 with 25087423652421874877777769755559
var smushFactor = 1.;
let ZR = Math.E**(Math.log(.5)/zoomFrames);
                  let mf = (Math.max(window.innerHeight,window.innerWidth)/Math.min(window.innerHeight,window.innerWidth));//advantage of translation over zoom (right?)
let MR = mf/zoomFrames;
const secondsToEdge=window.pixelShaderSize/4./pixelShaderToStarshipRATIO;





var inheritanceFromEastToWest="Dan,Asher,Naphtali,Manasseh,Ephraim,Reuben,Judah,"+//starts at F (E?) flat goes counter clockwise Ezekial 48:1
"Benjamin,Simeon,Issachar,Zebulun,Gad,"

var tribes = "Reuben,Judah,Levi,"+//N
"Joseph,Benjamin,Dan,"+//E
"Simeon,Issachar,Zebulun,"+//S
"Gad,Asher,Naphtali,"//W

var apostles = 
"Matthew,Thomas,Alphaeson,"+//N
"Zimelote,Jude,Majustti&Paul,"+//E 
"Peter,Andrew,James,"+//S
"John, Philip,Bartholomew,"//W
//Luke 6:14-16



window.wordPile=""
window.GateNames=""

window.letterPosition= Array(wordPile.length).fill([0,0]);
window.numberOfLetters = wordPile.length
function openBOOK(wpl=144){
    if(wpl<144)wpl=144
    GateNames=Array(wpl)
    for (var iii=0.; iii<wpl;//wordPile.length;
    iii++)
    {
        GateNames[iii]=document.createElement("div")
document.getElementById("container").append(GateNames[iii])
GateNames[iii].innerHTML=wordPile[iii]
GateNames[iii].setAttribute("style","display: none;position: fixed;font-size:"+String(Math.min(window.innerHeight,window.innerWidth)/10)+"px;")
    }
}








async function loadAudioFile() {
                                    arrayBufferAudioIn = await window.fileInput.arrayBuffer();
                                    audioBufferFromFile = await audioX.decodeAudioData(arrayBufferAudioIn);

                                    return "loaded"
                                }
async function finishLoadingAudioFile(){const bb=await  loadAudioFile ();
              sourceAudioInput = audioX.createBufferSource();
                        sourceAudioInput.buffer=audioBufferFromFile;
                              sourceAudioInput.connect(analyser)
                                     sourceAudioInput.connect(audioX.destination);
                                       window.needsToStart=true;

                                                
                                                  return audioBufferFromFile.duration
                           }

                                function setSevStart()
                                {
                                    var zb = zoom;
                                    if(zb>1.)zb=1.;
                                    zb*=.75;
                                    if(window.superseal)
                                    {
                                   if(fromCenter/zb>2.&& (zb<.5||fromCenter>1.5)
                                   )
                                   {
                                     uniforms.SEVEYEStart.value=((Math.log(uniforms.baseN.value*(1.+zb**4./3.)**zb**zb
                                     +zb
                                    )-1.)/2.+1.
                                    )/2.+//((Math.log(3.)-1.)/2.+1.)/2.+Math.log(uniforms.baseN.value))/2.
                                     (fromCenter*(1.+zb**4./3.)**zb**zb
                                    +zb*2.
                                )**(1./3.)//-zb**fromCenter;
                                     uniforms.SEVEYEStart.value*=(1.-zb**(4./3.))**zb**zb ;
                                     if(zoom<1.) uniforms.SEVEYEStart.value-=(zb**(4./3.))**((((1.+zb**(4./3.))**(1.-zb**(4./3.)))**zb**zb));
                                    // uniforms.SEVEYEStart.value-=zoom**fromCenter;
                                     }
                               else uniforms.SEVEYEStart.value= 1.5;
                                    }
                               else uniforms.SEVEYEStart.value= 1.75;
                               //    if(!isFinite(uniforms.SEVEYEStart.value)||uniforms.SEVEYEStart.value<0.)
                               // uniforms.SEVEYEStart.value=1.75;
                                     //   console.log(uniforms.SEVEYEStart.value)
                                  //  else uniforms.SEVEYEStart.value=1.;
                                }
              

           let  zoomINITiaLizer =.75//.05;//    1/2**65.;//1.;//
                         let xINITiaLizer=0;//0.0001;   //1./3.;
                           let yINITiaLizer=0.;//-.225;   //1./3./2.;

                           const coreFlopConstant = 2;
                           const swapConstant = 1;
                              const JubileeCoreFlop = 0;
                           const JubileeSwap = 1;

                           const piE =



                           "2.701002244218596767553929329640246633289476331894964651863773469240418051679200"+
                            "11809790797271393042239937861933082143530056622297664050624612123026115657700739181619224900"+
                            "35382988016614302670204404399791159886995876926967144315568559275780322601648935728244125"+
                            "6437617141933805797999725772594568421290592464438653138985826696902468607792726091799574968"+
                            "6602084950145606267035253977795137072735308881985436325069821895083134136814713717707097149167"+
                            "4520403265378103460169750049940522378759223566745027167938881345972594010697877906027816721652"+
                            "9674370044314084272585608670721572842760869583983089574271980414308353399478918528477842209"+
                            "636516049766110134759920718179971183895596457812840533680294810397765585948244925223867282425645"+
                            "244272729391649201140452404203330577171154536195942322512114738820640954821096469043023212009558600"+
                            "447326424539323952116844326600671760589489348575360889478462167388055948387353284212182022426819146880"+
                            "415184166943624018540015609616591741174714603765918937289579386466337043194283699829431531967872862790290"+
                            "311071864533835912668262063915350253290567327244395045082202440351200392292958656765166928259161567893211416986205715263888"+
                            "4672914605702526719142122334503174830287328364986263127729255061473982328671828718418212563671464017346390067169550541110"+
                            "3452107347371355152799769974249739268457774001298095234143450324518458605076735141326091847231608487484088"+
                            "48131254972655449534088376612361221166576309446714565716062999"+
                            "694508642740978140225293857251747947616172332340505259510482929746568318720191287806204977407744540358218526165916703452128297979641431797260780719883706560335632639406995986450172964155900"+
                            "804857101227380226242257129189469595007446931648615898582134162634538963230739825192184795339831603946490511261354151124713476503388626539683392348824994027048811670511305876162140547826998"+
                            "32898923012347857026447491672006496756571990974778003178918656584406632155093051647351024721496897500250261151198991"+
                            "2751689219849142679663103590775616510889115928294183696236325231475434981154629558945712133667959984863363114241051651280987160008"
                           
                           window.uniformsInitial = {
                            
blitz:{value:false},
iso_engine:{value:false},
 SEVEYEpow:{value:(grPermanent)*2.-leafPermanent},//gr*3. and gr*2-leaf work well with start of 1.75

 SEVEYEStart:{value:1.75  },

coreDilation:{value:0.},
fftSize:{value:2048.},sampleRate:{value:44100.}, nyq:{value:44100./1024.},
    
fretCount:{value:12.},
movieTime:{value:-1.},
zoomOutRatchetThreshold:{value:1.},
eyeSingle:{value:true},
constellation:{value:false},
radialWarp:{value:1.},
pixelSTAR:{value:1},
icicle:{value:true},
linearEQ:{value:true},
pongOn:{value:true},
heartStar:{value:0},
superStable:{value:false},
distributor:{value:true},
sevenSquared:{value:false},
micIn:{value:null},
    audioBuffer:{value:null},
    omniDynamic:{value:null},
videoTexture:{value:null},
videoTexture2:{value:null},
coreTextureSampler:{value:null},
constellationDynamic:{value:Array(50)},
squirgleDynamic:{value:Array(12)},
STAR:{value:null},
EDEN:{value:null},
FIBGE:{value:null},
fibge1:{value:false},
fibge2:{value:false},
fibge3:{value:false},
fibge4:{value:false},
fibge5:{value:false},
split1:{value:false},
split2:{value:false},
uberDuper:{value:null},
twelveNotesTex:{value:null},
radialFrequenciesSummed:{value:null},
radialIncrements:{value:null},
    major:{value:3},
        eden:{value: 0},
        spokesVisualizeColors: {value: 1    },
        note:{value: 48.},
        upOrDown:{value: 1.},
        handOfGod:{value: false},
        brelued:{value: 1.},
        balloonsON:{value: 1.},
        balloonsONexponential:{value: 0.},
        sparklesON:{value: false},
        SPHEREofTheLORD:{value: false},
cellularDivision: {value: 0 },//one is . two is mostly top center core level with norm,
triogenesis:{value:false},
squareGenesis:{value:false},
nGenesis:{value:0},
starInShader:{value:false},

        clvrVariant1:{value: false},
        clvrVariant2:{value: false},
        clvrVariant3:{value: false},
        clvrVariant4:{value: 1./leaf},
        clvrVariant5:{value: false},
        clvrVariant6:{value: false},
        clvrVariant7:{value: false},
clvrVariant8:{value: false},
clvrVariant9:{value: false},
clvrVariant0:{value: false},
explodo:{value: 2    },
BORE:{value: false    },

twelveGates:{value: false    },
twelveGatesMeta:{value: .66    },
Spoker:{value: true    },
        spokelover:{value: true    },
largeEyeColor:{value:0.},
holyeyes:{value:3},
    
    
dilate:{value:true},
coreShift:{value:0.},
Redux:{value:false},
pongIntercept:{value:-1000},

    
        continuumClover:{value: 1    },
        Inherited:{value: true    },
        cloverSlide:{value: false    },
        cloverSlide2:{value: 3    },
        Pointers:{value:true},
        time: {value:1. },
        rate: {value: 1.},
        zoomie: {value:  zoomINITiaLizer},

        zoom: {value:  zoomINITiaLizer},
colorCombo: {value: -1 },
colorCombo2: {value: -1 },
        free: {value: false },
        MetaCored: {value: true },
        externalCores: {value: 0. },
        centralCores: {value: 0. },
        outerCoresOff: {value: false},
        upCoreCycler: {value: 0. },

        morph: {value: .0 },

        fourCreats: {value: 1 },
        Character: {value: 0 },
        articles: {value: false },
        helm: {value: false },
        wheel: {value: false },
        Refractelate: {value: false },
        petals: {value:  .0 },

                spinner: {value: false},

        carousel: {value: .0 },
        metaCarousel: {value: 0. },
        spirated: {value: 0. },
        hearTOL: {value: false},
        colorInverter: {value:false},
        metronome: {value: .99 },
        time2dance: {value: 0.0 },
        volume: {value: 1. },
        totalAmp: {value: 1.0 },


        resolution: {value:[window.innerWidth,window.innerHeight]},//these are later resolved to the THREE.vec2() uniforms
        pitchHandsFingers: {value:null},
        firstHandsFingers: {value:null},
        secondHandsFingers: {value:null},
        thirdHandsFingers: {value:null},
        fourthHandsFingers: {value:null},
        
coords: {value: [xINITiaLizer,yINITiaLizer]},//to prevent dividing by zero may be set to small value
constellationCoord: {value: [xINITiaLizer,yINITiaLizer]},//to prevent dividing by zero may be set to small value
        coordSHIFT: {value: [0.,0.]},
        d: {value:[.0,.0]},
dotCoord:{value:[0.,0.]},
pongBallCoords:{value:[0.,0]},

duperZoom: {value:1.},

        dynamicDance: {value: 0},
        remediatedColors: {value: false },

        Clovoid:{value:false},
        dotted:{value:false},
    baseN:{value: 2.7010022442},//e=2.718281828},2.84657807422=pi*e/3//2.7010022442185967675539293296402466332894763318949646518637734692=(pi*e)^2/3^3

        onehundredfortyfourthousand:{value:false},
        shaderScale:{value:window.pixelShaderSize},
        starSpin:{value:0.},
        chirality:{value:1},
        MannyONtrail:{value:0},
        NightAndDay:{value:false},
        starOnDot:{value:3},
        gameOn:{value:true},
        scoreLoaded:{value:false},
        musicAngelMan:{value:2},
        refactorCores:{value:1.},

        fieldPowerBoost:{value:false},
        fieldPowerBoostMeta:{value:false},
        flipStar:{value:1.},
        witnessFlip:{value:1.},
        twistStar:{value:0.},
        multiplicatorNexus:{value:false},//has problems may be discontinued
        squareClover:{value:false},
        mandelCloverFactor:{value:.25},//1.+1./leaf
exponentialPetals:{value:0.},
cloverOffset:{value:0.},
spinTowardsMe:{value:false},
chop:{value:false},
whirlpool:{value:0},
armsSpinning:{value:1},
maxSamp:{value:0.},
minSamp:{value:0.},
lownote:{value:0.},
concertKeyTuning:{value:440.},
gates:{value:true},
leaf:{value:leaf},
gr:{value:gr},
pixelWitnesses:{value:true},
cloverArms:{value:false},
dynamicOvercore:{value:false},
unroll:{value:0},
squirgle:{value:0},
cards:{value:false},
    inseyedOut:{value:1},
    elderHorns:{value:0},
    
cloverso:{value:false},
OrthoEvery:{value:0.},
feedTheLamb:{value:true},
noteFrozen:{value:48},

    loudestFret1:{value:[0,0]},
  loudestFret2:{value:[0,0]},
  loudestFret3:{value:[0,0]},
  loudestFret4:{value:[0,0]},
      
  volumeFret1:{value:0.},
  volumeFret2:{value:0.},
  volumeFret3:{value:0.},
  volumeFret4:{value:0.},
    armStar:{value:true},
      smush:{value:1./3.},//reset in windowResize()
      ringSpring:{value:false},
      squeezeN:{value:1.},

    glyph:{value:0.},
    jubileyes:{value:1.},
    negative:{value:0},
seventhEYE:{value:3},
budge:{value:.5},
polyNomialStretch:{value:true   },
Black:{value:false   },
swap:{value:  swapConstant },
swapDEFAULT:{value:  swapConstant },
swapJUBILEE:{value:  JubileeSwap },
seventhOUTside:{value:  true },

oppositionalCoreFlop:{value:coreFlopConstant},
oppositionalCoreFlopDEFAULT:{value:coreFlopConstant},
oppositionalCoreFlopJUBILEE:{value:JubileeCoreFlop},


upCoreCycler:{value:0},
askyou:{value:0},

gigaLeap:{value:true},
BlackTraction:{value:false}
}
window.uniforms={}

let runningHash = true;
window.settingsSet = false



                 window.computeFPS=false;


const starSHIPVOLUMEdefaultLowVolume = 1./4096;//used in starshipmod

const wingsOfRighteousness2 =(-Number(".2508742365242187487777776975555422424429370377"//+".25087423652421"+"874869"
    )+(grPermanent-leafPermanent-1.41421356237309504880168872420969807856967187537694807317667973799073247846210703885038753432764157273501384623091229702492483605585073721264412149709993583141322266592750559275579995050123421188800011002200444158132480000000126621881244215009878888284))*2.;
function resetAll(){
    window.eloquence=100
    if(!("instrument1" in window))
    window.instrument1="sawtooth"
    if(!("instrument2" in window))
    window.instrument2="triangle"
    window.reframe=1.


                               window.riverTally= 0;


    window.coRiver1=false
    window.coRiver2=false
    window.coRiver3=false
    window.coRiver4=false

    window.pebbles=true;
window.staff=true;

                 window.rezUpgradeBypass = false
                 window.reZSet = false;

for(var nameOfUniform in uniformsInitial)
    {
        window.uniforms[nameOfUniform]={}
        Object.assign(window.uniforms[nameOfUniform],window.uniformsInitial[nameOfUniform])
    }

    
    window.jerseyMarathon =1;
    window.baseJersey =jerseyMarathon;
    window.touchAndSing = false;
window.superseal=true;
window.fibgetti = false;
window.fibgeBase = 2n
window.blendFibge = false;
window.fibjVal1 = 1n;
window.fibjVal2 = 1n;
window.fibjVal3 = 0n;

smushFactor=1.;
/*
                                             if (   window.iOS )window.rez=window.devicePixelRatio/wingsOfRighteousness2;
                                               else if(window.android)window.rez=window.devicePixelRatio/wingsOfRighteousness2;
                                               else   window.rez=window.devicePixelRatio/wingsOfRighteousness2;
                                                   */
                                                  window.rez= window.devicePixelRatio/Number(piE)

        window.nudge=13;
        window.frenzy=false;
        window.buildUp=1;

    window.unitTest=false;
window.spinnerTwist = 0.;
window.noteWhenDirectionSet = 0.;
window.zoomBoost = 1.;
    if(window.touchOnlyMode)window.uniforms.pongOn.value=false;
    window.coordX=xINITiaLizer; window.coordY=yINITiaLizer;
    
    
    if(!location.hash.includes(".b")&&!location.hash.includes(".c")&&!location.hash.includes(".B")) window.BibleON=1;
    else window.BibleON=0;
    if(settingsSet)
    {
        if(location.hash.includes(".b")||location.hash.includes(".c")||location.hash.includes(".B")) window.BibleON=1;
        else window.BibleON=0;
        
        if(window.useCDN||location.hash.includes(".b")||location.hash.includes(".c")||location.hash.includes(".B"))
            callKey(new KeyboardEvent('keydown', {'key': "b", 'altKey':true, 'keyCode':key.charCodeAt(0)}));
    }
       window.playMovie=false;
       window.movieStartTime=-1;
                  
    window.DAW=false;
    if(!("DAWSonicTouchArray" in window))    window.DAWSonicTouchArray=[];
        window.osmdSound = false;
        window.soundPermanentlyMuted=false;
    window.playQuietestSound = false;
    window.guitarMODE=false;
    window.irrationalFraction = false;
    window.extremeFrets=true;
    window.orderedStack=true;
    window.clvrVariant4Type=1.;
    window.leafMode=0;
    window.grMode=0;
    window.xTouch=0;
    window.yTouch=0;
    window.memoryDX = 0.;
    window.memoryDY = 0.;
    window.xTouchMicroBuffer=0./10000.;
    window.yTouchMicroBuffer=-1./10000.;
    window.radialOctaveBoost = false;
    window.twist = 0.;
    window.skew = 0.;
    window.flip = 1.;
    window.cycleCores = false;
    window.sheetTranslucent=false;
            window.FPS=60;
            window.zoom=zoomINITiaLizer;
            window.lastZoom=zoomINITiaLizer;
            window.fromCenter = 0;
            window.preFromCenter=0;
            window.ISdilated=false;
            window.RockInTheWater=0;
            window.octaveStars=true;
            window.BulletMine=0;
            window.starClover=true;
            window.blankBackground=false;
            window.twist = 0.;
            window.flip = 1.;
            window.highORlow=0.;
            window.FeedbackSound = false;
            window.spirographMODE = 1;
            window.pzyghthe=3   ;
            window.dynamicCoring=false;
            window.omniDynamicEngaged=false;

    window.ballVectorX = 1.;
    window.ballVectorY= 1.;
    
            window.fftSize = 2048;
            window.starArms = fftSize/2.
    
  window.video = null;
  window.videoCanvas = null;
    window.video2 = null;
    window.videoCanvas2 = null;
    window.streaming=false;
    window.streaming2=false;
    window.Oreo=0;
    window.stylusON=false;
            window.shouldShowStar = true;
            window.flame = false;
            window.muteTouchTouchVolume = true;
            window.muteVoiceTouchVolume = false;
            window.grabStar = false;



            window.movementRate=movementRateORIGINAL;
            window.zoomRate=1.;
            window.radialWarp=1.;
            window.trailSecondsLong = secondsToEdge/movementRate*7.;
            window.trailLength = Math.ceil(zoomFrames*trailSecondsLong);
            window.starShipDepthInSet = (trailSecondsLong-pixelShaderToStarshipRATIO/2.)/trailSecondsLong;
            window.starCount = Math.ceil(starArms*60*secondsToEdge);

           // if(!window.touchOnlyMode||location.hash.includes("t"))
                                         window.touchMode=false;
            window.volumeSpeed = false;//this could be true for creativity, but for beginners and consistency it may be false.
             window.totalAMP=1;
             
            window.ampThresh=1;
            window.center = false;
            window.zoomOutRatchetThreshold= starSHIPVOLUMEdefaultLowVolume;//

            if(document.getElementById("ConcertKey").value>0
            )window.ConcertKey = document.getElementById("ConcertKey").value;
            else window.ConcertKey=440;

            if(document.getElementById('TouchVolume').value>0)    
                 window.touchVolume=document.getElementById('TouchVolume').value
            else window.touchVolume = .5;
            window.textON=false;
            window.dupered = false;
            window.haptic = false;
            window.haptic2 = false;
            window.zoomAtl41=false;//watch for the 1 and the l

                                         window.onO = false;
    window.EldersLeg = 24;

    
                                       window.fileInput="no file";  
                                         window.songDuration=-1;
                                       window.sourceAudioInput="none";
                                       window.needsToStart=false;
                                       window.movieSpeed=3.;
                                       window.trigger="first";
                                       window.audioBufferFromFile = "no buffer";
                                       window.arrayBufferAudioIn = "not loaded";



                       window.coreData = new Float32Array(40).fill(1./-leaf);
                       window.omniData = new Float32Array(40).fill(0.);
                       window.twelveNotesData = new Float32Array(12).fill(-1.);

                                         window.constellationSize=50;

                                         window.constellationData = new Float32Array(constellationSize*2).fill(.0);
                                         window.cloverConstellation=Array(constellationSize)
                                        window.squirgleSize=12;
                                         window.squirgleData = new Float32Array(window.squirgleSize).fill(1.);

                                         if(window.INITIALIZED)
                                         for(var b = 0; b<cloverConstellation.length; b++)cloverConstellation[b]=new THREE.Vector2(0.,0.);

                                         
    if(window.INITIALIZED){
                setVectors();
        setFFTdependantSizes();
                setDAWdependantSize();
        setDynamicSampler2ds();
        setMicInputToStarPIXEL();
        setTrailSize()
        renderer.setPixelRatio( rez)
                onWindowResize();
    }
    if(!window.notbooted)
    {
                for(var o=0;o<maxTouchSoundCount;o++){
                    stopSounds(SonicTouchArray[o])
                    stopGuitar(SonicTouchGuitarArray[o])
                    }
                for(var o=0;o<DAWSonicTouchArray.length;o++){
                    stopSounds(DAWSonicTouchArray[o])

                  //  DAWnodeIndexForTouchBestFitIndex[o]="not set"
                   }
                
                for(var o=0;o<window.osmdOscillators;o++)           
                     if(typeof singAlong[o] =="object")

                {singAlong[o].gan.gain.setValueAtTime(0., audioX.currentTime);
                    singAlong2[o].gan.gain.setValueAtTime(0., audioX.currentTime);
                }
                            if( quietestSound !=null)

                quietestSound.gan.gain.setValueAtTime(0., audioX.currentTime);
                                            if( quietestSound2 !=null)

                quietestSound2.gan.gain.setValueAtTime(0., audioX.currentTime);
                                for(var o=0;o<feedbackPitchsound.length;o++)           
                feedbackPitchsound[o].gan.gain.setValueAtTime( 0., audioX.currentTime)


    }
                                         window.DAWSonicTouchArray=[];

                                         
                                         window.screenPressCoordX=Array(maxTouchSoundCount).fill(0);
                                         window.screenPressCoordY=Array(maxTouchSoundCount).fill(0);

                                         
                                         runningHash = true;
                                         window.number = "no number";
                                         window.stringofnumber = "no number";
                                     //  if(window.settingsSet) 
                                window.wordPile=""
                                window.GateNames=""

                                         readHash()
                                    swapSettingsForJubileyes()

                                    if(iOS&&
                                        "brother" in window)
                                        uniforms.armStar.value=!uniforms.armStar.value
                                         let n = document.getElementsByName('t');
                                          for(var p = 0; p<n.length;p++)n[p].checked  = false;
                                         
                                         window.settingsSet = true

window.letterPosition= Array(wordPile.length).fill([0,0]);
window.numberOfLetters = wordPile.length
                                         if(wordPile.length==0)openBOOK()
}
resetAll();


let osmdStaffsVisible = 0;
window.number = "no number";
window.stringofnumber = "no string"

                                         
                               var          hashHasRun = false;
function readHash(){
        let hashindex = 0;
        while (hashindex<location.hash.length)
        {
            number=""
            let lasthash = hashindex;
            let ALT = location.hash[hashindex-1]==".";
            let CTRL = location.hash[hashindex-1]==",";
            if(ALT||CTRL){
                
                 ALT = location.hash[hashindex-1]=="."||location.hash[hashindex-2]==".";
                 CTRL = location.hash[hashindex-1]==","||location.hash[hashindex-2]==",";
            }
            let bibleReaderCode =(location.hash[hashindex-2]=="c"&&location.hash[hashindex-3]==".")
                                ||(location.hash[hashindex-2]=="B"&&location.hash[hashindex-3]==".")
                                ||(location.hash[hashindex-1]=="b"&&location.hash[hashindex-2]==".")
            if(location.hash[hashindex+1]=="(")
            {            hashindex++;hashindex++;
                
                while(location.hash[hashindex]!=")"&&hashindex!=location.hash.length)
                {
                    number += location.hash[hashindex]
                    hashindex++;
                }
                

                   
                
            }
            
            if (number === "")
                number = "no number"
           if(!bibleReaderCode) callKey(new KeyboardEvent('keydown',
                                      {
                'key': location.hash[lasthash],"keyCode":location.hash.charCodeAt(lasthash),
                "ctrlKey":CTRL,"altKey":ALT
            }                              ));
            
            hashindex++;
            
            
        }
        runningHash=false;
                hashHasRun = true;
}
//readHash();
function hk() {
  var x = document.createElement("INPUT");
  x.setAttribute("type", "text");
  x.setAttribute("id", "hotkeys");
  x.setAttribute("placeholder", "Hotkeys!");
  x.setAttribute("oninput", "getKey()");

  document.getElementById("hotkeyHolder").appendChild(x);

}
let hotkeyInputWindowActive = false;
if(mobile)
    hk();




let androidGetKey="";
let androidGetKeyLast="";

function getKey(){
    androidGetKeyLast = androidGetKey;
    androidGetKey = document.getElementById("hotkeys").value;
    let keyCaught;
 let scan=0;
  while(scan<androidGetKey.length){
        if(androidGetKey[scan]!=androidGetKeyLast[scan])
        {keyCaught=androidGetKey[scan];
            break;
        }
      scan++;

        }
                console.log(scan)
                let alt = false;
                let ctrl = false;
                if (androidGetKey[scan-1]==",") ctrl=true;
               else if (androidGetKey[scan-1]==".")alt=true;
                   if(ctrl||alt)
                   {if (androidGetKey[scan-2]==",") ctrl=true;
                       else if (androidGetKey[scan-2]==".")alt=true
                           }
console.log("c "+ctrl+" a "+alt)
                    if(keyCaught!=","&&keyCaught!=".")
                    {
                        callKey(new KeyboardEvent('keydown', {'key': keyCaught,'ctrlKey':ctrl, 'altKey':alt, "keyCode":keyCaught.charCodeAt(0)}));
                    }
}



if(!mobile)//)//if not mobile
window.addEventListener('keydown', function(event) {callKey(event); return true;}, false);

    window.lastKey = "";
window.key = " ";
                                         function callKey(event){
        window.lastKey = window.key;
                                key = event.key;

                      if(key == "X" && event.altKey&&!event.ctrlKey)
                   {
                    var indexOfNumber = 0;    
                    var xyzcswitch = 0;
                    var x = ''
                    var y = ''
                    var z = ''
                    var c = ''
                    while(indexOfNumber<number.length)
                    {
                        if(number[indexOfNumber]==')')break;
                        if(number[indexOfNumber]==','&&xyzcswitch<=3)
                            {
                                xyzcswitch++;
                                indexOfNumber++;
                            }
                        if(xyzcswitch==0) x+=String(number[indexOfNumber])
                        if(xyzcswitch==1) y+=String(number[indexOfNumber])
                        if(xyzcswitch==2) z+=String(number[indexOfNumber])
                        if(xyzcswitch==3) c+=String(number[indexOfNumber])
                            indexOfNumber++
                    }
                   
if(x!='')
{
x=Number(x);
uniforms.coords.value.x=x
uniforms.constellationCoord.value.x=x
window.coordX=x

if(y!='')
{
    y=Number(y);

uniforms.coords.value.y=y
uniforms.constellationCoord.value.y=y
window.coordY=y
}
}
 
if(z!='')
{
z=Number(z);
uniforms.zoom.value=z
window.zoom=z
window.lastZoom =z;
setSevStart()
}
if(c!='')
{
    c=Number(c)
uniforms["upCoreCycler"].value=c;
}
                                    window.fromCenter = (coordX*coordX+coordY*coordY)**.5;
                                window.preFromCenter=window.fromCenter;
//to prevent dividing by zero may be set to small value
                    return 1;
                   }
                   let stringString=""
                                       if(number!="no number") {
                                        stringString = String(number)
                                        stringofnumber = String(number).split(",")
                                        if(stringofnumber.length>1)
                                        {
                            if(stringofnumber[1].includes("1")) window.fibge1=true;
                            if(stringofnumber[1].includes("2")) window.fibge2=true;
                            if(stringofnumber[1].includes("3")) window.fibge3=true;
                            if(stringofnumber[1].includes("4")) window.fibge4=true;
                            if(stringofnumber[1].includes("5")) window.fibge5=true;
                                        }
                                        if(stringofnumber.length>2)
                                        {
                                            if(stringofnumber[2]>=1) 
                                            window.fibjVal1=BigInt(Math.floor(stringofnumber[2]))
                                            }
                                        if(stringofnumber.length>3)
                                        {
                                            if(stringofnumber[3]>=1)  window.fibjVal2=BigInt(Math.floor(stringofnumber[3]))
                                            }
                                        if(stringofnumber.length>4)
                                        {
                                           if(stringofnumber[4]>=0)  window.fibjVal3=BigInt(Math.floor(stringofnumber[4]))
                                           }
                                        if(stringofnumber.length>4)
                                        if(stringofnumber[2]==0&&stringofnumber[3]==0&&stringofnumber[4]==0)
                                        {
                                              window.fibjVal1=BigInt(Math.floor(Math.random()*12)+1)
                                              window.fibjVal2=BigInt(Math.floor(Math.random()*12)+1)
                                              window.fibjVal3=BigInt(Math.floor(Math.random()*12)+1)
                                              
                                        }
                                        
                                       number = Number(stringofnumber[0])

                }

                                          //  event.preventDefault(); event.stopImmediatePropagation();
        
                /*   if(lastKey==","&&!runningHash)//key here is the last key
                 event=new KeyboardEvent('keydown',
                 {"key":event.key,"keyCode":event.keyCode,"ctrlKey":true}
                 );
                 else if(lastKey=="."&&!runningHash)event=new KeyboardEvent('keydown',
                 {"key":event.key,"keyCode":event.keyCode,"altKey":true}//creating a new keypress because it's readonly
                 );
                 */
                //number=Number(number);
                if(key=="/"&&!event.shiftKey){  event.preventDefault(); event.stopImmediatePropagation();}
                
                var x=null;
                if(!event.shiftKey)x = parseInt(String.fromCharCode( event.keyCode));
                
                
                //meta keys like ctrlKey must be processed first and should have symbol preferably
                        if((key == "Z") && event.altKey&&event.ctrlKey)
                    {window.playMovie=!window.playMovie;
                        
                     if(window.playMovie) {  window.movieStartTime= window.TIMESTAMP;
                        uniforms.movieTime.value= window.TIMESTAMP/1000.;

       clvrVariant4Type=0
                                      uniforms.clvrVariant4.value=0;
                                      uniforms.baseN.value=3;


                                      
                                                      source.disconnect(analyser);


                        window.fileInput =  document.getElementById('audioFile');
                        window.fileInput =  window.fileInput.files[window.fileInput.files.length-1];
                          let finalization =  finishLoadingAudioFile();
                               

                     }
                     else {
                        uniforms.movieTime.value=-1.;
                                                               window.needsToStart=false;

                                                                          sourceAudioInput.stop();

                           window.sourceAudioInput.disconnect(analyser);
source.connect(analyser);
                     }
                    }
                                         else  if((key == "H") && event.altKey&&event.ctrlKey)uniforms.handOfGod.value=!uniforms.handOfGod.value;
          
                     else  if((key == "C") && event.altKey&&event.ctrlKey)
                        {
                            uniforms.spinner.value=!uniforms.spinner.value;
                            if(!uniforms.spinner.value)window.twist=0.;
                        }
                     else  if((key == "R") && event.altKey&&event.ctrlKey)
                                        {if(number!="no number")
                    uniforms.coreShift.value=-number;
                else if( uniforms.coreShift.value!=0.)uniforms.coreShift.value=1.;
                    else  uniforms.coreShift.value=0.;
                }
                /*

                     else  if((key == "V") && event.altKey&&event.ctrlKey)
                                        {if(number!="no number")
                    window.nudge=number;
                    else window.nudge=Date.now()%24+(Date.now()%2)/2
                    console.log(nudge)

                }
*/

                else if((key == "A") && event.altKey&&event.ctrlKey)
                        uniforms.cellularDivision.value=(uniforms.cellularDivision.value+1.)%3;
                

                                          else  if((key == "M") && event.altKey&&event.ctrlKey)

    uniforms.major.value=(uniforms.major.value+1)%4;

                                          else  if((key == "S") && event.altKey&&event.ctrlKey)
                                          
                {if(number!="no number")
                   smushFactor=number;
                else if( smushFactor!=0.)smushFactor=1.;
                    else  smushFactor=0.;
                    uniforms.smush.value = minimumDimension/maximumDimension*smushFactor;

                }

                                          else  if((key == "B") && event.altKey&&event.ctrlKey)
                                          
                {if(number!="no number")
                    uniforms.budge.value=number;
                else if( uniforms.budge.value!=.5)uniforms.budge.value=.5;
                    else  uniforms.budge.value=1./3.;
                    
                }

                else if(key == "F"&& event.altKey&&event.ctrlKey)window.irrationalFraction=!window.irrationalFraction;
                    
                                          else  if((key == "U") && event.altKey&&event.ctrlKey)uniforms.ringSpring.value=!uniforms.ringSpring.value;
                                          else  if((key == "T") && event.altKey&&event.ctrlKey)uniforms.Black.value=!uniforms.Black.value;
                                          else  if((key == "N") && event.altKey&&event.ctrlKey)
                                            {
                                                 if(number!="no number")
        {
            if(number<0)
            {
                 uniforms.swap.value = Date.now()%4.
            }
          else  uniforms.swap.value =Math.floor(number)%4;
        }
                                     else           uniforms.swap.value=(uniforms.swap.value+1)%4;
                                            }

                                          else  if((key == "W") && event.altKey&&event.ctrlKey)uniforms.armStar.value=!uniforms.armStar.value;
                                          else  if(key == "J" && event.altKey&&event.ctrlKey)uniforms.sevenSquared.value=!uniforms.sevenSquared.value;
   else  if(key == "D" && event.altKey&&event.ctrlKey)uniforms.distributor.value = !uniforms.distributor.value;//hotkey seems to already be in use for bible chapter
                                          else  if(key == "G" && event.altKey&&event.ctrlKey)uniforms.gigaLeap.value=!uniforms.gigaLeap.value;
   else  if(key == "Y" && event.altKey&&event.ctrlKey)
                                            {

                                                 if(window.INITIALIZED)
        
            if(EldersLeg>0)for(let rmvr = 0.; rmvr<jerseyMarathon; rmvr++)for (let v = 0; v < 6 * watershed[rmvr].trailDepth; v++)
                {
 watershed[rmvr].trailPositionAttribute.setXYZ(v, 0, 0, 0);
watershed[rmvr].trailColorAttribute.setXYZ(v, 0, 0, 0,0);
         watershed[rmvr].trailPositionAttribute.needsUpdate = true;

                }
            

                           if(stringofnumber[0].includes("1")) window.coRiver1 = !window.coRiver1
                           if(stringofnumber[0].includes("3")) window.coRiver2 = !window.coRiver2
                           if(stringofnumber[0].includes("2")) window.coRiver3 = !window.coRiver3
                           if(stringofnumber[0].includes("4")) window.coRiver4 = !window.coRiver4


                             riverTally= 0;
                           
                           if (window.coRiver1)riverTally++;              

                           if (window.coRiver2){riverTally++;            }

                           if (window.coRiver3){riverTally++;            }

                           if (window.coRiver4){riverTally++;          }
                       
                             if(!window.INITIALIZED)
                             {
                           if (window.coRiver1){           
                              document.getElementById("criver1").checked=window.coRiver1;}

                           if (window.coRiver2){r       
                                document.getElementById("criver2").checked=window.coRiver2;}

                           if (window.coRiver3){       
                                document.getElementById("criver3").checked=window.coRiver3;}

                           if (window.coRiver4){     
                                  document.getElementById("criver4").checked=window.coRiver4;}
                           }
                    jerseyMarathon=baseJersey+riverTally
                    console.log(jerseyMarathon)
                      if(window.INITIALIZED)
        {

    setTrailSize()
        }
                         }

                                            

                                          else  if(key == "Q" && event.altKey&&event.ctrlKey)
                                          
                {
                    if(number!="no number")
                    uniforms.squeezeN.value=number;
                else if( uniforms.squeezeN.value!=1.)uniforms.squeezeN.value=1.;
                    else  uniforms.squeezeN.value=2.;
                }  
                else  if(key == "I" && event.altKey&&event.ctrlKey)
                                          
                {
                    if(number!="no number")
                    zoomBoost=number;
                else if( zoomBoost!=1.)zoomBoost=1.;
                    else  zoomBoost=1.5;
                }
                                                      else  if(key == "P" && event.altKey&&event.ctrlKey)uniforms.polyNomialStretch.value=!uniforms.polyNomialStretch.value;
                                          else  if(key == "O" && event.altKey&&event.ctrlKey)uniforms.seventhEYE.value=(uniforms.seventhEYE.value+1.)%4;
                                          else  if(key == "L" && event.altKey&&event.ctrlKey)
                                            {uniforms.Redux.value=!uniforms.Redux.value;
                                                if(uniforms.Redux.value)uniforms.squeezeN.value=2.;
                                                else uniforms.squeezeN.value=1.;

                                            }
                                          else  if(key == "K" && event.altKey&&event.ctrlKey);//enable mic processing in loadMicrophone.js

   
                                        else if((key == "c") && event.altKey&&event.ctrlKey);//load bible
                                        else if((key == "B") && event.altKey&&event.ctrlKey);//load bible
                                        else if((key == "b") && event.altKey&&event.ctrlKey);//load bible

                else if((key == "g"||key=="©") && event.altKey&&event.ctrlKey)
                    window.guitarMODE=!window.guitarMODE;
                else if((key == "r"||key=="®") && event.altKey&&event.ctrlKey)
                    window.stylusON=!window.stylusON;
                else if((key == "n"||key=="˜") && event.altKey&&event.ctrlKey)
                    uniforms.cards.value=!uniforms.cards.value;
                else if((key == "y"||key=="¥") && event.altKey&&event.ctrlKey)
                    uniforms.unroll.value=(1+uniforms.unroll.value)%2;

               else if((key == "l"||key=="¬") && event.altKey&&event.ctrlKey)
                {
                    uniforms.squirgle.value=(uniforms.squirgle.value+=1)%3;
                    if(uniforms.squirgle.value==0)squirgleData.fill(1.)
                        
                        }
                else if((key == "p"||key=="π") && event.altKey&&event.ctrlKey)
                    uniforms.squareGenesis.value=!uniforms.squareGenesis.value;
                
                
                
                
                else if((key == "o"||key=="ø") && event.altKey&&event.ctrlKey)
                { uniforms.oppositionalCoreFlop.value=(uniforms.oppositionalCoreFlop.value+1)%3;
            }
                
                else if((key == "h"||key=="˙") && event.altKey&&event.ctrlKey)
                        uniforms.dynamicOvercore.value=!uniforms.dynamicOvercore.value;
                
                
                else if((key == "t"||key=="†") && event.altKey&&event.ctrlKey)
                {
                    
                    if(number!="no number")
                        uniforms.nGenesis.value=number;
                    else if(uniforms.nGenesis.value==0) uniforms.nGenesis.value=1;
                    else if(uniforms.nGenesis.value==1) uniforms.nGenesis.value=0;
                }
                    else if((key == "p"||key=="π") && event.altKey&&event.ctrlKey){
                        if          ( uniforms[ "colorCombo2" ].value >1)          uniforms[ "colorCombo2" ].value = -1;
                        else uniforms[ "colorCombo2" ].value = -(Math.abs(uniforms[ "colorCombo2" ].value-1))%17;
                    }
                    
                else if((key == "k"||key=="˚") && event.altKey&&event.ctrlKey)
                uniforms.eyeSingle.value=!uniforms.eyeSingle.value;
                else if((key == "m"||key=="µ") && event.altKey&&event.ctrlKey)
                uniforms.cloverArms.value=!uniforms.cloverArms.value;
                
            else if((key == "s"||key=="ß") && event.altKey&&event.ctrlKey)
            {
                window.orderedStack=!window.orderedStack;
                if (INITIALIZED)
                {
                    if(window.orderedStack)shaderScene.add(stackMesh)
                                                           else             shaderScene.remove(stackMesh)

                        }
            }
                else if((key == "e"||key=="´") && event.altKey&&event.ctrlKey)
                    window.extremeFrets=!window.extremeFrets;
                else if((key == "w"||key=="∑") && event.altKey&&event.ctrlKey)
                    uniforms.pixelWitnesses.value=!uniforms.pixelWitnesses.value;
                    
                else if((key == "i"||key=="ˆ") && event.altKey&&event.ctrlKey)
                uniforms.icicle.value=!uniforms.icicle.value
                    
                    else if((key == "u"||key=="¨") && event.altKey&&event.ctrlKey)
                uniforms.linearEQ.value=!uniforms.linearEQ.value
                        else if((key == "q"||key=="œ") && event.altKey&&event.ctrlKey)
                        {
                            uniforms.gates.value=!uniforms.gates.value
                            
                        }
                        else if((key == "v"||key=="√") && event.altKey&&event.ctrlKey)
                        {
                            window.playQuietestSound=!window.playQuietestSound;
                                        if(! window.playQuietestSound)
                                        {quietestSound.gan.gain.setValueAtTime(0, audioX.currentTime)
                                        quietestSound2.gan.gain.setValueAtTime(0, audioX.currentTime)
                                            }
                        }
                        else if((key == "f"||key == "ƒ") && event.altKey&&event.ctrlKey)
uniforms.feedTheLamb.value=!uniforms.feedTheLamb.value;
                else if((key == "z"||key == "Ω") && event.altKey&&event.ctrlKey)
                {
                    leafMode=(leafMode+1)%3.
                    if(leafMode==0)
                    {
                        leaf =leafSHADER
                    
                        uniforms.leaf.value=leaf;
                    }
                    else if (leafMode==1)
                    {
                        leaf =leaf2;// -leaf2/leaf*4./3.
                        
                        uniforms.leaf.value=leaf;
                    }
                    else if (leafMode==2)
                    {
                        leaf =leaf3;// -leaf2/leaf*4./3.
                        
                        uniforms.leaf.value=leaf;
                    }                }

                else if((key == "x"||key==
                                         "≈")&& event.altKey&&event.ctrlKey)
                {
                    grMode=(grMode+1)%2.
                    if(grMode==0)
                    {
                     
                        gr = grShader
                        uniforms.gr.value=gr;
                    }
                    else if(grMode==1)
                    {
                    gr = Math.sqrt(grgr2);
                        
                        uniforms.gr.value=gr;
                    }
                }
    
   // else if (event.altKey);
                     else if(key == "F" && event.altKey)
                     {
                    if(number!="no number")
                        if(Math.abs(window.touchVolume)<=1.)window.touchVolume=-number;

                     }

                     else if(key == "N" && event.altKey)
                     {
                    if(number!="no number")
                        uniforms.baseN.value=number;

                    }

                     else if(key == "Z" && event.altKey)
                     {
                        
                        if(isFinite(number))
                        {
                                                    window.eloquence = number;

                            if(number==1)
                        window.wordPile=apostles
                    else if (number==2)
                            window.wordPile=tribes
                    window.GateNames=Array(wordPile.length)
                             openBOOK()

                }
                   else{   window.eloquence = -1;

                        window.wordPile=String(stringString)
                        console.log(wordPile)
                        window.eloquence = -1;
                             window.GateNames=Array(wordPile.length)
                             openBOOK(window.wordPile.length)
                   }
                    }

                     else if(key == "E" && event.altKey)
                     {
                        uniforms.blitz.value=!uniforms.blitz.value;
if(!   uniforms.blitz.value)window.reframe=1.;
else window.reframe =1./Math.sqrt(2.);//root2;


                    }
                  else if(key == "S" && event.altKey)window.superseal = !window.superseal;
                  else if(key == "P" && event.altKey)
                    {window.staff = !window.staff;
                        if(window.INITIALIZED)
                        {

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

                        }
                        uniforms.fretCount.value=window.EldersLeg/2.
                    }
                                    else if(key == "J" && event.altKey)
                                        {
                                            window.touchAndSing=!window.touchAndSing
                                            

                                        }
                                         else if(key == "U" && event.altKey)uniforms.split1.value=!uniforms.split1.value;
                                         else if(key == "Y" && event.altKey)uniforms.split2.value=!uniforms.split2.value;
                  else if(key == "G" && event.altKey){
                    if(!window.INITIALIZED)
                    {
                        document.getElementById("spinner1").checked=false;
                        document.getElementById("spinner2").checked=false;
                        document.getElementById("spinner3").checked=false;
                        document.getElementById("spinner4").checked=false;
                        document.getElementById("spinner5").checked=false;
                    }
                    if(number!="no number")
                        {
                            window.fibgeBase=BigInt(Math.ceil((number)))
                                                        if( window.fibgeBase!=2n&&(number)-Math.floor((number))!=0)window.blendFibge = false
                                                        else window.blendFibge = true
                                                  // console.log(window.fibge1)
                        }
                        
                        if(window.fibgeBase<2n)
                            {
                                window.fibgeBase=2n
                                window.blendFibge = false
                            }
                            let changingQuadrants = false;
                            if(window.fibge1) {
                                uniforms.fibge1.value=!uniforms.fibge1.value;
                                window.fibge1=false;
                                changingQuadrants = true;
                                if(!window.INITIALIZED) document.getElementById("spinner1").checked=true;
                            }
                            if(window.fibge2)
                                { uniforms.fibge2.value=!uniforms.fibge2.value;
                                    window.fibge2=false;
                                    changingQuadrants = true;
                                    if(!window.INITIALIZED) document.getElementById("spinner2").checked=true;


                                }
                            if(window.fibge3) 
                                {
                                    uniforms.fibge3.value=!uniforms.fibge3.value;
                                    window.fibge3=false;
                                     changingQuadrants = true;
                                     if(!window.INITIALIZED) document.getElementById("spinner3").checked=true;


                                }
                            if(window.fibge4) 
                                {
                                    uniforms.fibge4.value=!uniforms.fibge4.value;
                                    window.fibge4=false;
                                      changingQuadrants = true;
                                      if(!window.INITIALIZED) document.getElementById("spinner4").checked=true;


                                }
                            if(window.fibge5) 
                            {
                                uniforms.fibge5.value=!uniforms.fibge5.value;
                                window.fibge5=false;
                                changingQuadrants = true;
                                if(!window.INITIALIZED) document.getElementById("spinner5").checked=true;
                            }
                           if(uniforms.fibge5.value||uniforms.fibge4.value||uniforms.fibge3.value||uniforms.fibge2.value||uniforms.fibge1.value) window.fibgetti = true;
                           else window.fibgetti = false;
                    if(!window.INITIALIZED&&!(uniforms.fibge4.value||uniforms.fibge3.value||uniforms.fibge2.value||uniforms.fibge1.value))
                        {
                        uniforms.fibge4.value=true;
                        if(!window.INITIALIZED) document.getElementById("spinner4").checked=true;
                        }
                    if(!changingQuadrants&&window.INITIALIZED)
                        {
                        clearFib(true,window.fibjVal1,window.fibjVal2,window.fibjVal3)
                        }
                        

                  }


                  else if(key == "N" && event.ctrlKey)
                    {
                       /* uniforms.jubileyes.value=(uniforms.jubileyes.value+1)%3;
*/

                {if(number!="no number")
                    uniforms.jubileyes.value=number;
                else if( uniforms.jubileyes.value!=.0)uniforms.jubileyes.value=.0;
                    else  uniforms.jubileyes.value=1.;
                       swapSettingsForJubileyes()
                        }       

                    }
                                      else if(key == "V" && event.ctrlKey)uniforms.negative.value=(uniforms.negative.value+1)%4;

                                      else if(key == "W" && event.ctrlKey)uniforms.seventhOUTside.value=!uniforms.seventhOUTside.value;

                  else if(key == "X" && event.ctrlKey)
                    uniforms.explodo.value=(uniforms.explodo.value+1)%3;
                  else if(key == "Q" && event.ctrlKey)
                    uniforms.BORE.value=!uniforms.BORE.value;
                  else if(key == "F" && event.ctrlKey)
                    window.frenzy=!window.frenzy;
                  else if(key == "B" && event.ctrlKey)
                    uniforms.BlackTraction.value=!uniforms.BlackTraction.value;
                  else if(key == "J" && event.ctrlKey)
                    uniforms.inseyedOut.value=(1+uniforms.inseyedOut.value)%3;
                else   if(key == "G" && event.ctrlKey)                uniforms.cloverso.value=!uniforms.cloverso.value;
                else   if(key == "Y" && event.ctrlKey)                uniforms.glyph.value=(uniforms.glyph.value+1)%3;
                else   if(key == "S" && event.ctrlKey)                uniforms.starInShader.value=!uniforms.starInShader.value;
                
                else   if(key == "L" && event.ctrlKey)                uniforms.elderHorns.value=(uniforms.elderHorns.value+1)%3;
                
                else if(key == "U" && event.ctrlKey)
                    uniforms[ "Character" ].value = (uniforms[ "Character" ].value-1.+13)%13;
                
                else   if(key == "O" && event.ctrlKey)   //             uniforms.OrthoEvery.value=                !uniforms.OrthoEvery.value;
                    
                {if(number!="no number")
                    uniforms.OrthoEvery.value=number;
                else if( uniforms.OrthoEvery.value==1.)uniforms.OrthoEvery.value=0.
                    else  uniforms.OrthoEvery.value=1.;
                        
                        }       
                                                      else if(key == "E"&&event.ctrlKey)

                        uniforms.iso_engine.value=!uniforms.iso_engine.value;
                              else if(key == "Z"&&event.ctrlKey)
                {
                    uniforms.constellation.value=!uniforms.constellation.value;
                    
                }
                                  else if(key == "V" && event.altKey)
                                    {window.cycleCores=!window.cycleCores
                                      if(!window.cycleCores)  uniforms.upCoreCycler.value=0;
                                      else (number!="no number")
                                      {
                                        if(number>0)uniforms.upCoreCycler.value=number;
                                        else uniforms.upCoreCycler.value=Math.floor(Math.random()*144441)
                                      }
                                    }
                
                                  else if(key == "R" && event.altKey)
                                    {
                                      if (number!="no number")
                                      {window.ConcertKey=number;
                                      }
                                      else window.ConcertKey=888.444444/(Math.log(3)) 
                                    }
                                  else if(key == "M" && event.altKey)
                                    {
                                        uniforms.askyou.value=(uniforms.askyou.value+1)%2;
                                    }

    else if(key == "o" && event.ctrlKey)
    {
        omniDynamicEngaged = !omniDynamicEngaged;
        if(!omniDynamicEngaged)omniData.fill(uniforms[ "petals" ].value);
    }
                
             else   if(key == "u" && event.ctrlKey)
                    uniforms.pongOn.value = !uniforms.pongOn.value;
    else if(key == "c" && event.ctrlKey){dynamicCoring=!dynamicCoring; if(!dynamicCoring)coreData.fill(document.getElementById('coringConstant').value);}
               else if(key == "h" && event.ctrlKey)uniforms.spinTowardsMe.value=!uniforms.spinTowardsMe.value
                   else if(key == "e" && event.ctrlKey)uniforms.chop.value=!uniforms.chop.value;
    else if(key == "q" && event.ctrlKey)uniforms.squareClover.value=!uniforms.squareClover.value;
    else if(key == "x" && event.ctrlKey)uniforms.fieldPowerBoost.value=!uniforms.fieldPowerBoost.value;
    else if(key == "z" && event.ctrlKey)uniforms.fieldPowerBoostMeta.value=!uniforms.fieldPowerBoostMeta.value;
    else if(key == "b" && event.ctrlKey){
        uniforms.balloonsONexponential.value = 0.;
        if(uniforms.balloonsON.value==0.)uniforms.balloonsON.value=1.
            else if(uniforms.balloonsON.value==1.)uniforms.balloonsON.value=-1.
                else  if(uniforms.balloonsON.value==-1.)uniforms.balloonsON.value=0.
                    }
    else if(key == "n" && event.ctrlKey){
        uniforms.balloonsON.value=0.;
        if(uniforms.balloonsONexponential.value==0.)uniforms.balloonsONexponential.value=1.
            else if(uniforms.balloonsONexponential.value==1.)uniforms.balloonsONexponential.value=-1.
                else  if(uniforms.balloonsONexponential.value==-1.)uniforms.balloonsONexponential.value=0.;
                    }
    else if(key == "s" && event.ctrlKey)uniforms.sparklesON.value=!uniforms.sparklesON.value;
    else if(key == "f" && event.ctrlKey)uniforms.SPHEREofTheLORD.value=!uniforms.SPHEREofTheLORD.value;
    else if(key == "k" && event.ctrlKey)
    {
        window.timeRESET= window.TIMESTAMP;
        if(window.ChristoDecrypto==0.)
        {
            window.ChristoDecrypto = leaf;
            if(uniforms.metaCarousel.value==0)uniforms.metaCarousel.value=0;
        }
        else
        {
            window.ChristoDecrypto = 0 ;
            uniforms.metaCarousel.value=0.;
        }
    }
    else if(key == "v" && event.ctrlKey){
     window.FeedbackSound =  !window.FeedbackSound;
            
     if(!window.FeedbackSound)
     {
          for(var o=0;o<feedbackPitchsound.length;o++)           
                feedbackPitchsound[o].gan.gain.setValueAtTime( 0., audioX.currentTime)
        }
}
    else if(key == "d" && event.ctrlKey)uniforms.starOnDot.value=(uniforms.starOnDot.value-1+4)%4;
    else if (key=="p" && event.ctrlKey)spirographMODE = (spirographMODE+1)%3;//color mode 3 seems obsolete
    else if (key=="m" && event.ctrlKey) window.pebbles=!window.pebbles;

    else if (event.ctrlKey&&key=="a")uniforms[ "colorCombo" ].value = 11;
    else if (event.ctrlKey&&key=="j")window.Oreo=(window.Oreo+1)%3;
    else if (event.ctrlKey&&key=="t")window.shouldShowStar=!window.shouldShowStar;
    else if (event.ctrlKey&&key=="r")window.flame=!window.flame;
    else if (event.ctrlKey&&key=="l")         uniforms.holyeyes.value=(uniforms.holyeyes.value+1)%4;

    else if (event.ctrlKey&&key=="g") {
        if( uniforms.exponentialPetals.value==0.) uniforms.exponentialPetals.value=1.;
        else if( uniforms.exponentialPetals.value==1.) uniforms.exponentialPetals.value=-1.;
        else if( uniforms.exponentialPetals.value==-1.) uniforms.exponentialPetals.value=0.;
        
    }
    else if (event.altKey&&(key=="i"||key=="ˆ"))//dead
    {
       if( uniforms.whirlpool.value==0) uniforms.whirlpool.value=1;
        else if ( uniforms.whirlpool.value==1) uniforms.whirlpool.value=-1;
        else if  (uniforms.whirlpool.value==-1) uniforms.whirlpool.value=0;
    }

    else if (event.altKey&&(key=="˜"||key=="ñ"||key=="n"))//dead
        uniforms.twelveGates.value=!uniforms.twelveGates.value;
    else if (event.altKey&&(key=="∆"||key=="j"))
    {
        uniforms.Pointers.value=!uniforms.Pointers.value;
    }

    else if (event.altKey&&(key=="µ"||key=="m"))
    {if(number!="no number")
        uniforms.twelveGatesMeta.value=number;
    else if( uniforms.twelveGatesMeta.value==2.)uniforms.twelveGatesMeta.value=0
        else  uniforms.twelveGatesMeta.value=2;
        
    }

    else if (event.altKey&&(key=="L"))
    {
        


                                                 if(window.INITIALIZED)
        
            if(EldersLeg>0)for(let rmvr = 0.; rmvr<jerseyMarathon; rmvr++)for (let v = 0; v < 6 * watershed[rmvr].trailDepth; v++)
                {
 watershed[rmvr].trailPositionAttribute.setXYZ(v, 0, 0, 0);
watershed[rmvr].trailColorAttribute.setXYZ(v, 0, 0, 0,0);
         watershed[rmvr].trailPositionAttribute.needsUpdate = true;

                }

                
        if(number!="no number"&&number<fftSize/2)//numberOfBins

                {
                    baseJersey = number;
                    jerseyMarathon=number+riverTally+1
                }
    else jerseyMarathon=1;
        if(window.INITIALIZED)
        {
    setTrailSize()
        }
    }


    else if (event.altKey&&(key=="∑"||key=="w"))window.DAW=!window.DAW;
    else if (event.altKey&&(key=="´"||key=="e"))(window.highORlow=window.highORlow+1)%4;

    else if (event.altKey&&(key=="¥"||key=="y"))
    {
        if(uniforms.largeEyeColor.value==0.)uniforms.largeEyeColor.value = -1.;
        else if(uniforms.largeEyeColor.value==-1.)uniforms.largeEyeColor.value = 1.;
        else if(uniforms.largeEyeColor.value==1.)uniforms.largeEyeColor.value = 3.;
        else if(uniforms.largeEyeColor.value==3.)uniforms.largeEyeColor.value = 4.;
        else if(uniforms.largeEyeColor.value==4.)uniforms.largeEyeColor.value = 0.;


    
    }
    else if (event.altKey&&(key=="˙"||key=="h")) uniforms.heartStar.value=(uniforms.heartStar.value+1)%4;
    else if (event.altKey&&(key=="œ"||key=="q")){
            if          ( uniforms[ "colorCombo" ].value >1)          uniforms[ "colorCombo" ].value = -1;
            else uniforms[ "colorCombo" ].value = -(Math.abs(uniforms[ "colorCombo" ].value+1-17.))%17;
        }

    else if (event.altKey&&(key=="≈"||key=="x")){ if(!runningHash||!window.online) uniforms.brelued.value*=-1;}
    else if (event.altKey&&(key=="Ω"||key=="z"))uniforms.witnessFlip.value*=-1.;
    else if (event.altKey&&(key=="π"||key=="p"))uniforms.pixelSTAR.value=(uniforms.pixelSTAR.value+1)%4;
    else if (event.altKey&&(key=="©"||key=="g"))window.grabStar=!window.grabStar;
    else if (event.altKey&&(key=="ß"||key=="s")){
        if(!soundPermanentlyMuted)
        {
        if(window.touchMode||window.touchOnlyMode)window.muteTouchTouchVolume = !window.muteTouchTouchVolume;
        else window.muteVoiceTouchVolume = !window.muteVoiceTouchVolume;
        }
    }
    else if (event.altKey&&(key=="∫"||key=="b")){
                 if(!muteToggle&&!runningHash)
                       window.BibleON = (window.BibleON+1)%2;

        let content = document.getElementsByClassName("dropdown-content");
        //iframe redirect from https://stackoverflow.com/questions/28159920/how-to-redirect-page-inside-iframe-to-another-one-but-we-must-stay-in-iframe
        if(runningHash
           
           );//dynamic href for iFrame doesn't seem to work on mobile
               else   if (number == 9)
        
            window.frames["TheBible"].location = "https://openbible.com/audio/";
        
        else if (number == 8)
        
            window.frames["TheBible"].location = "https://openbible.com/audio/gilbert_music/";
        
                else if(number ==7) window.frames["TheBible"].location ="https://openbible.com/audio/gilbert_music_books/";
                else if(number == 6)   window.frames["TheBible"].location =
                    "https://openbible.com/audio/hays/";
                else if(number == 5)  window.frames["TheBible"].location =  "https://openbible.com/audio/souer/";
                else if(number == 4)  window.frames["TheBible"].location =  "https://openbible.com/audio/gilbert/";
            else if(number == 3)  window.frames["TheBible"].location = "https://openbible.com/audio/hays_books/";
            else if(number == 2)  window.frames["TheBible"].location =  "https://openbible.com/audio/souer_books/";
        else if(number == 1)  window.frames["TheBible"].location =  "https://openbible.com/audio/gilbert_books/";
         else if(number== 0)  window.frames["TheBible"].location =  "https://www.biblehub.com/audio/";
         else if (!window.readerSet){
             window.frames["TheBible"].location =  "https://www.biblehub.com/audio/";
             window.readerSet=true;
         }
             //   else if(location.hash.includes(".b"))document.getElementById("reader").value = 0.;
       // else if (window.frames["TheBible"].location=="about:blank")window.frames["TheBible"].location="https://www.biblehub.com/audio/"
                    if(window.BibleON==0)
                    {
                        document.getElementById("Bible").height="100%";
                        document.getElementById("Bible").width="100%";
                        document.getElementById("nav").style.width="50%";
                        document.getElementById("menuDivider").style.width="50%";

                        for(var b = 0; b<content.length; b++)content[b].style.width="50%";
                    }
                    else {
                        document.getElementById("Bible").height= "0%";
                        document.getElementById("Bible").width="0%";
                        document.getElementById("nav").style.width="100%";
                        for(var b = 0; b<content.length; b++)content[b].style.width="100%";
                        document.getElementById("menuDivider").style.width="100%";

                        
                    }
                
                 if(window.INITIALIZED) onWindowResize();
                            
    }//bible iframe loaded in manny.html
    else if (event.altKey&&(key=="¬"||key=="l"))
    {
        if(!streaming)
        {
        //https://developer.mozilla.org/en-US/docs/Web/API/Media_Capture_and_Streams_API/Taking_still_photos//
            window.video = document.getElementById('video');
            window.videoCanvas = document.getElementById('videoCanvas');
            navigator.mediaDevices
            .getUserMedia({ video: {
            facingMode: "user"
            }
                //https://stackoverflow.com/questions/64553141/html-usermedia-facingmode-environmentdoesnt-work-on-android-phone
                
            })
            .then((stream) => {
                
                window.video.srcObject = stream;
                window.video.play();
            })
            .catch((err) => {
                console.error(`An error occurred: ${err}`);
            });
            
            video.oncanplay=
                                   (ev) => {
                                       if (!streaming) {
                                           video.setAttribute("width", window.innerWidth);
                                           video.setAttribute("height", window.innerHeight);
                                           
                                           videoCanvas.setAttribute("width", window.innerWidth);
                                           videoCanvas.setAttribute("height", window.innerHeight);
                                           streaming = true;
                                       }
                                   }
            
            
        }
        else streaming=false;
        }
    else if (event.altKey&&(key=="√"||key=="v"))
    {
        //https://developer.mozilla.org/en-US/docs/Web/API/Media_Capture_and_Streams_API/Taking_still_photos//
        window.video2 = document.getElementById('video2');
        window.videoCanvas2 = document.getElementById('videoCanvas2');
        if(!streaming2){
        navigator.mediaDevices
        .getUserMedia({ video: {
        facingMode: "environment"
        }
        })
        .then((stream) => {
            window.video2.srcObject = stream;
            window.video2.play();
        })
        .catch((err) => {
            console.error(`An error occurred: ${err}`);
        });
        video2.oncanplay=
        (ev) => {
            if (!streaming) {
                video2.setAttribute("width", window.innerWidth);
                video2.setAttribute("height", window.innerHeight);
                
                videoCanvas2.setAttribute("width", window.innerWidth);
                videoCanvas2.setAttribute("height", window.innerHeight);
                streaming2 = true;
            }
        }
    }
        else streaming2=false;


    }
    else if(number=="no number"&&Number(x)==x&&event.altKey&&!event.shiftKey)
    {
        if(x == 0)uniforms.clvrVariant0.value=!uniforms.clvrVariant0.value;
        if(x == 1)uniforms.clvrVariant1.value=!uniforms.clvrVariant1.value;
        else if(x == 2)uniforms.clvrVariant2.value=!uniforms.clvrVariant2.value;
        else if(x == 3)uniforms.clvrVariant3.value=!uniforms.clvrVariant3.value;
        else if(x == 4)
        {   clvrVariant4Type = (clvrVariant4Type+1)%3
            if (clvrVariant4Type==0)uniforms.clvrVariant4.value=0;
            else if (clvrVariant4Type==2) uniforms.clvrVariant4.value =-0.748693232289164237654969328//1./leaf2;//
                else if (clvrVariant4Type==1)uniforms.clvrVariant4.value=1./leafPermanent
     
        }
        else if(x == 5)uniforms.clvrVariant5.value=!uniforms.clvrVariant5.value;
        else if(x == 6)uniforms.clvrVariant6.value=!uniforms.clvrVariant6.value;
        else if(x == 7)uniforms.clvrVariant7.value=!uniforms.clvrVariant7.value;
        else if(x == 8)uniforms.clvrVariant8.value=!uniforms.clvrVariant8.value;
        else if(x == 9)uniforms.clvrVariant9.value=!uniforms.clvrVariant9.value;
    }
    else if((key=="†"||key=="t")&&event.altKey&&!event.shiftKey)// is alt+a
    {
        window.pzyghthe = (window.pzyghthe+1.)%5;
       // if(pzyghthe==0) scene.remove(harmonicPzyghtheMesh);
        //else if (pzyghthe==1) scene.add(harmonicPzyghtheMesh)
            
            
            }
    
    else if((key=="å"||key=="a")&&event.altKey&&!event.shiftKey)// is alt+a
        uniforms.musicAngelMan.value=(uniforms.musicAngelMan.value+1)%3;
       
    else if((key=="®"||key=="r")&&event.altKey&&!event.shiftKey)//® is alt+r
    {
        if(uniforms.refactorCores.value==2)uniforms.refactorCores.value=1;
        else if(uniforms.refactorCores.value==1)uniforms.refactorCores.value=0;
        else uniforms.refactorCores.value=2;

    }
                
                else if (event.altKey&&(key=="∂"||key=="d"))//∂ is alt+d
                    uniforms.armsSpinning.value=           (uniforms.armsSpinning.value+1)%5//more modes were found unstably

                else if (event.altKey&&(key=="ø"||key=="o")) {
                    uniforms.dilate.value=!uniforms.dilate.value;

                   // window.ISdilated=!window.ISdilated;//this is for dilator in wadloader which this superceded
                  //  console.log(ISdilated)
                }


                
                
                else if((key=="˚"||key=="k")&&event.altKey&&!event.shiftKey) window.radialOctaveBoost=!window.radialOctaveBoost;
                else if((key=="…"||key==";")&&event.altKey&&!event.shiftKey) uniforms.superStable.value=!uniforms.superStable.value;
       
                
    else if (event.altKey&&key=="f")
        {
            console.log("speakers disabled!");//speakers turned off in manny.html
            soundPermanentlyMuted=true;
            muteTouchTouchVolume=true;
            muteVoiceTouchVolume=true;



          
        }
                
    else if(event.ctrlKey||event.altKey);//swallow remaining possibilities, muting keypress
    /*if(key == "k" && event.ctrlKey)
     {
     osmdStaffsVisible=(osmdStaffsVisible+1)%3;
     if("osmd" in window&&osmd!=null&&osmd.sheet.Instruments.length>=2)
     {
     if(osmdStaffsVisible==0)
     {
     osmd.sheet.Instruments[0].Visible = true;
     osmd.sheet.Instruments[1].Visible = false;
     }
     else if(osmdStaffsVisible==1)
     {
     osmd.sheet.Instruments[0].Visible = false;
     osmd.sheet.Instruments[1].Visible = true;
     }
     else if(osmdStaffsVisible==2)
     {
     
     osmd.sheet.Instruments[0].Visible = true;
     osmd.sheet.Instruments[1].Visible = true;
     }
     
     osmd.render();
     }
     } the bass staff doesn't include the lyrics so it's not included
     */
    else  if (key=="a"){if(number!="no number"){
let lastEldersLeg = EldersLeg;
        if(number>=1.)
        EldersLeg=Math.round(number)*1.;
        else if(number!=0.) EldersLeg=-1;
        else EldersLeg=0.;
        let minimumFFTfactor = Math.ceil(Math.log(EldersLeg*12*2)/Math.log(2.));
        if(minimumFFTfactor<=15){
            if(minimumFFTfactor>11)//currently a buffersize of 2**11==2048 is required for spirograph
                fftSize=2**minimumFFTfactor;
            else
                fftSize = 2**11
                }


        if(window.INITIALIZED)
{//not sure why staff is not resetting properly
                 for (let r = 0.; r < lastEldersLeg * 3 * 2*3; r++)
                {crownBarPositionAttribute.setXYZ(r, 0, 0, 0);
                    crownBarColorAttribute.setXYZ(r, 0, 0, 0,0);
                }

        for (var n = 0; n < lastEldersLeg; n++) {

                       /* crownHead[n].material.dispose();
                        crownHead[n].geometry.dispose();
                    crownHeadGeometry[n].dispose();
                    crownHeadMaterial[n].dispose();*/
         crownHead[n].position.set(2,2,1);;         
     crownHead[n].needsUpdate=true;
        }
        

// crownHead = Array(EldersLeg).fill(0);
//// crownHeadGeometry =Array(EldersLeg).fill(0);
// crownHeadMaterial =Array(EldersLeg).fill(0);
    }   
        if(!runningHash)
            setFFTdependantSizes();
        
    }}
    
    else if (key=="\\"){zoomRate=movementRateORIGINAL; if(number!="no number")
        zoomRate=number*1.;
    }

    else if (key=="/"){if(number!="no number"&&number>0){trailSecondsLong=number*1.;
        if(window.INITIALIZED) setTrailSize()}}
    
    else if (x==0)
    {window.movementRate=movementRateORIGINAL; uniforms[ "rate" ].value=movementRateORIGINAL;
        if(number!="no number"){window.movementRate=number*1.; uniforms[ "rate" ].value=number*1.;};
    }
    
    else if (document.activeElement.className=="num");//don't take number hotkey's while menu number selector engaged
    
    else if (x>0&&x<=9&& document.activeElement.className!="num"&&!event.shiftKey&&!event.altKey)
    {rez = window.devicePixelRatio/x;
        if(window.INITIALIZED) renderer.setPixelRatio( rez);
        reZSet=true;
    }
    
    /*else if (x==0&& document.activeElement.className!="num"&&!event.shiftKey&&!event.altKey)
     {rez = window.devicePixelRatio/10.; renderer.setPixelRatio( rez);}
     */
    else if (key=="+"){
        reZSet=true;
        if(number=="no number")
            {
                rez /=1.1; 
                if(window.INITIALIZED) renderer.setPixelRatio( rez);
            }
        else
            {
                window.rez=window.devicePixelRatio/number;
                 if(window.INITIALIZED) renderer.setPixelRatio( rez);
            }
    }
    else if (key=="_")
    {
        reZSet = true;
        if(number=="no number")
            {


                rez *=1.1; 
                if(window.INITIALIZED) renderer.setPixelRatio( rez);
            }
            else
            {
                                        window.rezUpgradeBypass=true;

                window.rez=window.devicePixelRatio/number;
                 if(window.INITIALIZED) renderer.setPixelRatio( rez);
            }
        }
    
    else if (key=="À"||key=="`")
    {rez=window.devicePixelRatio*2.;
        if(window.INITIALIZED)   renderer.setPixelRatio( rez);}
    else if (key=="m"){
        
        uniforms[ "wheel" ].value = !uniforms[ "wheel" ].value;
        if( !uniforms[ "wheel" ].value)  uniforms["upCoreCycler"].value=0;
        if(number!="no number")uniforms.mandelCloverFactor.value=number;
    }
                
    else if (key=="M") uniforms[ "NightAndDay" ].value = !uniforms[ "NightAndDay" ].value;
    else if (key=="!")uniforms[ "Refractelate" ].value=!uniforms[ "Refractelate" ].value;
    else if (key=="@")uniforms[ "Clovoid" ].value=!uniforms[ "Clovoid" ].value;
    // else if (key=="#"){uniforms[ "base3" ].value=!uniforms[ "base3" ].value;console.log(uniforms[ "base3" ].value)}
    
    else if (key=="&")uniforms[ "continuumClover" ].value=(uniforms[ "continuumClover" ].value+1)%3;
    
    
    else if (key=="q") {
        if          ( uniforms[ "colorCombo" ].value >1)          uniforms[ "colorCombo" ].value = -1;
        else uniforms[ "colorCombo" ].value = -(Math.abs(uniforms[ "colorCombo" ].value-1))%17;
    }
    
    else if (key=="Q") {
        
        if(number!="no number")
        {
            if(number<=0)
            {
                let randomnessInterval = Math.abs(number);
                if(number==0.)randomnessInterval=144000.
                 window.twist = (Date.now()%randomnessInterval)/(randomnessInterval/12)*2
            }
          else  window.twist =number;
}
else
        {
        window.twist = window.skew;
        if( uniforms.starSpin.value==0) uniforms.starSpin.value=1;
        else if( uniforms.starSpin.value==1) uniforms.starSpin.value=-1;
        else if( uniforms.starSpin.value==-1) uniforms.starSpin.value=0;
        }
    }
    else if (key==";") uniforms[ "colorInverter" ].value = !uniforms[ "colorInverter" ].value;
    else if (key=="t"){
        window.touchMode = !window.touchMode;
        if (window.touchMode)window.shouldShowStar =false;
        else window.shouldShowStar = true;
               

    }
    else if (key=="T") uniforms.Spoker.value=!uniforms.Spoker.value;
    else if (key=="f") uniforms[ "fourCreats" ].value *= -1;
    else if (key=="F") uniforms[ "spokelover" ].value=!uniforms[ "spokelover" ].value ;
    
    else if (key=="\"") uniforms[ "colorCombo" ].value = 13;
    else if (key=="d") uniforms[ "colorCombo" ].value = 14;
    else if (key=="x")  uniforms[ "colorCombo" ].value = 15;
    
    else if (key=="*") uniforms[ "colorCombo" ].value = 20;
    
    else if (key=="X"){
        uniforms[ "dynamicDance" ].value = !uniforms[ "dynamicDance" ].value;
        window.date = Date.now();
        window.startTimeSecondMantissaMagnified = ((date/1000.-Math.round(date)/1000.)-.5)*144000;//for orienting the dance to time
    }
  //  else if (key=="b") window.cycleCores = !window.cycleCores;
    else if (key=="B") {
        if(BulletMine == 0) BulletMine = 1;
        else if(BulletMine==1) BulletMine = -.5;
        else if(BulletMine==-1) BulletMine = 0;
    }
    else if (key=="g") uniforms[ "colorCombo" ].value = 17;
    else if (key=="G") uniforms[ "articles" ].value = !uniforms[ "articles" ].value;
    
    else if (key=="r"){uniforms[ "colorCombo" ].value = 18;}
    else if (key=="$")uniforms[ "colorCombo" ].value = 19;
    
    else if (key=="s"){
         if(uniforms[ "morph" ].value == 0.)
                uniforms[ "morph" ].value = 1.;
         else uniforms[ "morph" ].value = 0.;
        if(uniforms.morph.value==1)setTimeout(()=>{uniforms.swap.value = 2.,250});
        else uniforms.swap.value = swapConstant;
    }
    else if (key=="n") uniforms[ "MetaCored" ].value = !uniforms[ "MetaCored" ].value;
    else if (key=="N") uniforms[ "outerCoresOff" ].value = !uniforms[ "outerCoresOff" ].value ;
    
    else if (key=="l"){zoomAtl41=!zoomAtl41; uniforms[ "free" ].value = !uniforms[ "free" ].value ;}
    else if (key=="L")
        {
            if(fromCenter>uniforms.SEVEYEStart.value) window.zoom=fromCenter/2.
        else window.zoom=1.; 
        }
    else if (key=="C")window.zoom=.00005;
    
    else if (key=="c")center=!center;
    else if (key=="v"){textON=!textON;}
    else if (key=="V"){     //   if (!onO)onO=true;
        
        RockInTheWater-=1;RockInTheWater=(RockInTheWater+4)%4;
if(window.INITIALIZED){
for(let jkl = 0.; jkl<starCount*2; jkl++)
{
                            starStreamPositionAttribute.setXYZ(jkl *3 , 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 1, 0, 0, 0, 0)

                            starStreamPositionAttribute.setXYZ(jkl *3 +1, 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 1, 0, 0, 0, 0)

                            starStreamPositionAttribute.setXYZ(jkl *3 +2, 0, 0, 0)
                            starStreamColorAttribute.setXYZW(jkl *3 + 2, 0, 0, 0, 0)

    }
                

                    starStreamPositionAttribute.needsUpdate = true;
                    starStreamColorAttribute.needsUpdate = true;
            }
        }
    
    
    else if (key=="z")uniforms[ "helm" ].value = !uniforms[ "helm" ].value;
    else if (key=="Z")uniforms[ "spokesVisualizeColors" ].value = (uniforms[ "spokesVisualizeColors" ].value+1.)%5;
    
    else if (key=="j"){
        if(uniforms[ "carousel" ].value==0)uniforms[ "carousel" ].value=-1.;
        else if(uniforms[ "carousel" ].value==-1.)uniforms[ "carousel" ].value=1.;
        else if(uniforms[ "carousel" ].value==1.)uniforms[ "carousel" ].value=0;
    }
    else if (key=="J")uniforms[ "onehundredfortyfourthousand" ].value=!uniforms[ "onehundredfortyfourthousand" ].value;
    
    else if (key=="k"){
        if(uniforms[ "metaCarousel" ].value==0)uniforms[ "metaCarousel" ].value=-1.;
        else if(uniforms[ "metaCarousel" ].value==-1.)uniforms[ "metaCarousel" ].value=1.;
        else if(uniforms[ "metaCarousel" ].value==1.)uniforms[ "metaCarousel" ].value=0;
    }
    else if (key=="K")uniforms.Inherited.value=!uniforms.Inherited.value;
    
    else if (key=="y") //uniforms[ "petals" ].value = 3.7082039325-6;//
       {
                if(number!="no number")uniforms[ "petals" ].value=-number;

                    else

 uniforms[ "petals" ].value -= 1.;

        window.squirgleData = new Float32Array((uniforms.petals.value+6)*2).fill(1.);

}
    else if (key=="Y"){
        window.blankBackground = !window.blankBackground;
        if(window.blankBackground)
            uniforms[ "colorCombo" ].value = 100;
        else
            uniforms[ "colorCombo" ].value = -1;
        
    }
    else if (key=="u") {
                        if(number!="no number")uniforms[ "petals" ].value=number;
else    
        uniforms[ "petals" ].value += 1.;
        
        window.squirgleData = new Float32Array((uniforms.petals.value+6)*2).fill(1.);
    }
    else if (key=="U") uniforms[ "Character" ].value = (uniforms[ "Character" ].value+1.)%13;

    else if (key=="?"){
        if(uniforms[ "spirated" ].value==0)uniforms[ "spirated" ].value=1;
        else if(uniforms[ "spirated" ].value==1)uniforms[ "spirated" ].value=-1;
        else if(uniforms[ "spirated" ].value==-1)uniforms[ "spirated" ].value=0;
    }
    
    else if (key=="|") {

        if(number!="no number")
        {
            if(number<=0)
            {
                let randomnessInterval = Math.abs(number);
                if(number==0.)randomnessInterval=144000.
                         uniforms.cloverOffset.value
 = (Date.now()%randomnessInterval)/(randomnessInterval/12)/4.
            }
          else          uniforms.cloverOffset.value
 =-number/4;
}
else{
        if(uniforms.chirality.value==3)uniforms.chirality.value=1;
        else if(uniforms.chirality.value==1)uniforms.chirality.value=-1;
        else if(uniforms.chirality.value==-1)uniforms.chirality.value=3;
}
    }
    else if (key=="{"){
        if(uniforms.eden.value!=4)uniforms.eden.value=(uniforms.eden.value+1)%3;
        else uniforms.eden.value=1;}
    else if (key=="}"){if(uniforms.eden.value==4)uniforms.eden.value=0;else uniforms.eden.value=4;}
    else if (key=="]"){zoomRate*=l3;}
    else if (key=="["){zoomRate/=l3;}
    else if (//event.keyCode==190||
             event.key==">") uniforms[ "metronome" ].value *= 1.1; //keycode for <
    else if ((//event.keyCode==188||
              event.key=="<")&&uniforms[ "metronome" ].value>1.) uniforms[ "metronome" ].value /= 1.1; //keycode for >
    
    else if (key=="i") zoomOutRatchetThreshold/= l3;
    else if (key=="o") zoomOutRatchetThreshold*= l3;
    else if (key=="O") window.starClover=!window.starClover;
    
    else if (key=="p"){
        //framesLong=FPS;
        computeFPS=true;
    }
    else if (key=="P"){octaveStars=!octaveStars;
        /*
        if(!octaveStars)
        {
            scene.remove(starsANDwitnessesMesh)
        }
        else
        {
            scene.add(starsANDwitnessesMesh)
        }
         */
    }
    else if (key=="h"){
        fullscreen=!fullscreen
        if(fullscreen)openFullscreen();
        else closeFullscreen();
    }
    else if (key=="H")uniforms.cloverSlide2.value=(uniforms.cloverSlide2.value+1)%4;
    //else if (key=="H")uniforms.cloverSlide.value=!uniforms.cloverSlide.value;
    else if (key==" ") 
        {
            settingsSet = false;
             runningHash = true;

        if(window.INITIALIZED)
{//not sure why staff is not resetting properly
                 for (let r = 0.; r < EldersLeg * 3 * 2*3; r++)
                {crownBarPositionAttribute.setXYZ(r, 0, 0, 0);
                    crownBarColorAttribute.setXYZ(r, 0, 0, 0,0);
                }

        for (var n = 0; n < EldersLeg; n++) {

                        crownHead[n].material.dispose();
                        crownHead[n].geometry.dispose();
                    crownHeadGeometry[n].dispose();
                    crownHeadMaterial[n].dispose();
         crownHead[n].position.set(2,2,1);;         
     crownHead[n].needsUpdate=true;
        }
        

 crownHead = Array(EldersLeg).fill(0);
 crownHeadGeometry =Array(EldersLeg).fill(0);
 crownHeadMaterial =Array(EldersLeg).fill(0);
    }   
            resetAll();
        }
    else if (key=="~")
    {
        onO=!onO;
    }
    else if (key=="w")window.volumeSpeed=!window.volumeSpeed;
    
    else if (key=="W")
    {
                if(number!="no number")window.twist =(Date.now()%12)*2
    +number;
else{
        //window.twist-=window.skew;
        if(window.twist-Math.floor(window.twist)>0.)window.twist=window.skew;
        window.twist+=2; window.twist = window.twist%24;
        //window.twist+=window.skew;
}
        if("osmd" in window&&osmd!=null)
        {
            osmd.Sheet.Transpose = twist/2.;
            osmd.updateGraphic();
            osmd.render();
        }
    }
    
    else if (key=="S"){

                 if(number!="no number")window.twist =(Date.now()%12)*2
    +number;
else
    {
        if(window.twist-Math.floor(window.twist)>0.)window.twist=window.skew;
            
        window.twist-=2; window.twist = (window.twist+24)%24;
    }
        if("osmd" in window&&osmd!=null)
        {
            osmd.Sheet.Transpose = twist/2.;
            osmd.updateGraphic();
            osmd.render();
        }
    }

    else if (key=="A"){
        let flipsign = -1.;
        if(number!="no number")flipsign=(Date.now()%2-.5)*2

        uniforms.witnessFlip.value=flipsign;

        window.flip = flipsign;uniforms.flipStar.value=flipsign;
    }
    else if (key=="D"){

        let flipsign = 1.;
        if(number!="no number")flipsign=(Date.now()%2-.5)*2

        uniforms.witnessFlip.value=flipsign;

        window.flip = flipsign;uniforms.flipStar.value=flipsign;
    }

      else if (key=="R")   uniforms[ "remediatedColors" ].value=!uniforms[ "remediatedColors" ].value  ;


      else if (key=="="){window.movementRate *=l3;  uniforms.rate.value*=l3;}

      else if (key=="-"){window.movementRate /=l3; uniforms.rate.value/=l3;}

          else if (key=="e")uniforms.gameOn.value=!uniforms.gameOn.value;
          else if (key=="E")uniforms.MannyONtrail.value=uniforms.MannyONtrail.value=(1+uniforms.MannyONtrail.value)%3;

      if(uniforms.free.value) window.zoomCageSize=100000000000000000.;
      else window.zoomCageSize=1.5;
      
        number="no number";
    }


            //https://www.w3schools.com/howto/howto_js_fullscreen.asp
            var fullscreen=false;
            function openFullscreen() {
                
              if (document.documentElement.requestFullscreen) {
                  document.documentElement.requestFullscreen();
              } else if (document.documentElement.webkitRequestFullscreen) { /* Safari */
                  document.documentElement.webkitRequestFullscreen();
              } else if (document.body.msRequestFullscreen) { /* IE11 */
                  document.documentElement.msRequestFullscreen();
              }
            }

            function closeFullscreen() {
              if (document.exitFullscreen) {
                document.exitFullscreen();
              } else if (document.webkitExitFullscreen) { /* Safari */
                document.webkitExitFullscreen();
              } else if (document.msExitFullscreen) { /* IE11 */
                document.msExitFullscreen();
              }
            }

            function swapSettingsForJubileyes(){
                 
                        if(0.!=uniforms.jubileyes.value)
                        {
uniforms.oppositionalCoreFlop.value=JubileeCoreFlop;
uniforms.swap.value=JubileeSwap;
                        }
                        else
                        {
uniforms.oppositionalCoreFlop.value= coreFlopConstant;    
uniforms.swap.value=swapConstant;
                        }
            }
