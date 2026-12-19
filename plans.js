/* GYM BRO — training plans (splits). Exercise items reference ids in exercises.js. */
(function(global){
'use strict';
const PLANS=[
{id:'arnold-split',ar:'نظام آرنولد',en:'Arnold Split',levelAr:'متوسط – متقدم',levelEn:'Intermediate – Advanced',freqAr:'6 أيام أسبوعيًا',freqEn:'6 days per week',
 descAr:'نظام شهير مقسّم إلى 3 جلسات: صدر وظهر، كتف وذراع، رجل. تكرر الجلسات الثلاث مرتين في الأسبوع. الجلسات طويلة وتحتاج وقتًا وإحماء جيدًا.',
 descEn:'A famous 3-session split: chest and back, shoulders and arms, legs. Repeat the three sessions twice a week. Sessions are long and need time and a good warm-up.',
 days:[
 {ar:'اليوم 1: صدر وظهر',en:'Day 1: Chest and Back',items:[['bench-press','4','8–10'],['incline-db-press','4','8–10'],['db-fly','3','12–15'],['pull-up','4','6–10'],['barbell-bent-over-row','4','8–10'],['seated-row','3','10–12'],['db-pullover','3','12–15']]},
 {ar:'اليوم 2: كتف وذراع',en:'Day 2: Shoulders and Arms',items:[['barbell-overhead-press','4','8–10'],['lateral-raise','4','12–15'],['db-rear-delt-fly','3','12–15'],['barbell-curl','4','8–10'],['preacher-curl','3','10–12'],['skull-crusher','4','8–10'],['triceps-pushdown','3','12–15']]},
 {ar:'اليوم 3: رجل',en:'Day 3: Legs',items:[['back-squat','4','8–10'],['front-squat','3','8–10'],['romanian-deadlift','4','8–10'],['leg-extension','3','12–15'],['lying-leg-curl','3','12–15'],['standing-calf-raise','4','15–20'],['plank','3','30–45 ثانية']]},
 {ar:'اليوم 4: صدر وظهر (تكرار)',en:'Day 4: Chest and Back (repeat)',items:[['smith-bench-press','4','8–10'],['incline-bench-press','3','8–10'],['cable-fly','3','12–15'],['wide-grip-lat-pulldown','4','8–10'],['t-bar-row','3','8–10'],['chest-supported-row','3','10–12']]},
 {ar:'اليوم 5: كتف وذراع (تكرار)',en:'Day 5: Shoulders and Arms (repeat)',items:[['db-shoulder-press','4','8–10'],['cable-lateral-raise','3','12–15'],['reverse-pec-deck','3','12–15'],['hammer-curl','4','10–12'],['cable-curl','3','10–12'],['overhead-db-triceps','4','10–12'],['triceps-dip-machine','3','10–12']]},
 {ar:'اليوم 6: رجل (تكرار)',en:'Day 6: Legs (repeat)',items:[['leg-press','4','10–12'],['hack-squat','3','8–10'],['bulgarian-split-squat','3','8–10'],['barbell-hip-thrust','3','8–10'],['seated-leg-curl','3','12–15'],['seated-calf-raise','4','15–20']]}
]},
{id:'ppl',ar:'نظام دفع / سحب / رجل (PPL)',en:'Push / Pull / Legs (PPL)',levelAr:'متوسط',levelEn:'Intermediate',freqAr:'6 أيام أسبوعيًا',freqEn:'6 days per week',
 descAr:'دفع (صدر وكتف وترايسبس)، سحب (ظهر وبايسبس)، رجل. نسختان A وB لتكرار المفصل مرتين أسبوعيًا بتنويع التمارين.',
 descEn:'Push (chest, shoulders, triceps), pull (back, biceps), legs. Two versions A and B to train each pattern twice a week with exercise variety.',
 days:[
 {ar:'دفع A: صدر وكتف وترايسبس',en:'Push A: Chest, Shoulders, Triceps',items:[['bench-press','4','6–8'],['db-shoulder-press','3','8–10'],['incline-db-press','3','8–10'],['lateral-raise','3','12–15'],['triceps-pushdown','3','10–12'],['overhead-db-triceps','3','10–12']]},
 {ar:'سحب A: ظهر وبايسبس',en:'Pull A: Back and Biceps',items:[['deadlift','3','5'],['pull-up','4','6–10'],['seated-row','3','8–10'],['cable-face-pull','3','12–15'],['barbell-curl','3','10–12']]},
 {ar:'رجل A: فخذ وسمانة',en:'Legs A: Quads, Hamstrings, Calves',items:[['back-squat','4','6–8'],['romanian-deadlift','3','8–10'],['leg-press','3','10–12'],['lying-leg-curl','3','12–15'],['standing-calf-raise','4','12–15']]},
 {ar:'دفع B',en:'Push B',items:[['smith-bench-press','4','8–10'],['barbell-overhead-press','3','6–8'],['cable-fly','3','12–15'],['cable-lateral-raise','3','12–15'],['close-grip-bench','3','8–10'],['triceps-dip-machine','3','10–12']]},
 {ar:'سحب B',en:'Pull B',items:[['lat-pulldown','4','8–10'],['barbell-bent-over-row','4','8–10'],['cable-single-arm-row','3','10–12'],['straight-arm-pulldown','3','12–15'],['hammer-curl','3','10–12'],['db-shrug','3','12–15']]},
 {ar:'رجل B',en:'Legs B',items:[['hack-squat','4','8–10'],['bulgarian-split-squat','3','8–10'],['barbell-hip-thrust','3','8–10'],['leg-extension','3','12–15'],['seated-leg-curl','3','12–15'],['seated-calf-raise','4','15–20']]}
]},
{id:'upper-lower',ar:'علوي / سفلي',en:'Upper / Lower',levelAr:'متوسط',levelEn:'Intermediate',freqAr:'4 أيام أسبوعيًا',freqEn:'4 days per week',
 descAr:'يومان للجزء العلوي ويومان للسفلي. توازن جيد بين التكرار والراحة، ومناسب من يريد بناء العضلات مع 4 أيام تدريب فقط.',
 descEn:'Two upper-body days and two lower-body days. A good balance of frequency and rest, suitable for building muscle with only 4 training days.',
 days:[
 {ar:'علوي A',en:'Upper A',items:[['bench-press','4','6–8'],['barbell-bent-over-row','4','8–10'],['db-shoulder-press','3','8–10'],['lat-pulldown','3','10–12'],['biceps-curl','3','10–12'],['triceps-pushdown','3','10–12']]},
 {ar:'سفلي A',en:'Lower A',items:[['back-squat','4','6–8'],['romanian-deadlift','3','8–10'],['leg-press','3','10–12'],['lying-leg-curl','3','12–15'],['standing-calf-raise','4','15–20']]},
 {ar:'علوي B',en:'Upper B',items:[['incline-db-press','4','8–10'],['seated-row','4','8–10'],['lateral-raise','4','12–15'],['reverse-pec-deck','3','12–15'],['hammer-curl','3','10–12'],['skull-crusher','3','10–12']]},
 {ar:'سفلي B',en:'Lower B',items:[['front-squat','3','8–10'],['barbell-hip-thrust','4','8–10'],['hack-squat','3','10–12'],['seated-leg-curl','3','12–15'],['seated-calf-raise','4','15–20'],['plank','3','45 ثانية']]}
]},
{id:'full-body',ar:'جسم كامل للمبتدئين',en:'Beginner Full Body',levelAr:'مبتدئ',levelEn:'Beginner',freqAr:'3 أيام أسبوعيًا',freqEn:'3 days per week',
 descAr:'ثلاث جلسات جسم كامل في الأيام غير المتتالية. الأفضل للبداية: تعلّم الحركات الأساسية بأوزان خفيفة وزد تدريجيًا.',
 descEn:'Three full-body sessions on non-consecutive days. Best for starting: learn the basic movements with light weights and progress gradually.',
 days:[
 {ar:'اليوم A',en:'Day A',items:[['goblet-squat','3','10–12'],['chest-press','3','10–12'],['lat-pulldown','3','10–12'],['db-shoulder-press','2','10–12'],['plank','3','20–30 ثانية']]},
 {ar:'اليوم B',en:'Day B',items:[['leg-press','3','10–12'],['db-bench-press','3','10–12'],['seated-row','3','10–12'],['lateral-raise','2','12–15'],['glute-bridge','3','12–15']]},
 {ar:'اليوم C',en:'Day C',items:[['bodyweight-squat','3','12–15'],['incline-pushup','3','8–12'],['db-one-arm-row','3','10–12 لكل ذراع'],['machine-lateral-raise','2','12–15'],['dead-bug','3','10 لكل جانب']]}
]},
{id:'bro-split',ar:'نظام الجيم الكلاسيكي (برو سبليت)',en:'Classic Bro Split',levelAr:'متوسط',levelEn:'Intermediate',freqAr:'5 أيام أسبوعيًا',freqEn:'5 days per week',
 descAr:'عضلة واحدة رئيسية كل يوم: صدر، ظهر، كتف، ذراع، رجل. حجم تدريب كبير لكل عضلة في جلستها.',
 descEn:'One main muscle group per day: chest, back, shoulders, arms, legs. High training volume for each muscle in its own session.',
 days:[
 {ar:'اليوم 1: صدر',en:'Day 1: Chest',items:[['bench-press','4','8–10'],['incline-db-press','4','8–10'],['cable-fly','3','12–15'],['pec-deck','3','12–15'],['pushup','3','10–15']]},
 {ar:'اليوم 2: ظهر',en:'Day 2: Back',items:[['pull-up','4','6–10'],['barbell-bent-over-row','4','8–10'],['seated-row','3','10–12'],['lat-pulldown','3','10–12'],['straight-arm-pulldown','3','12–15']]},
 {ar:'اليوم 3: كتف',en:'Day 3: Shoulders',items:[['barbell-overhead-press','4','6–10'],['lateral-raise','4','12–15'],['db-front-raise','3','12–15'],['db-rear-delt-fly','3','12–15'],['cable-face-pull','3','12–15']]},
 {ar:'اليوم 4: ذراع',en:'Day 4: Arms',items:[['barbell-curl','4','8–12'],['hammer-curl','3','10–12'],['preacher-curl','3','10–12'],['skull-crusher','4','8–12'],['triceps-pushdown','3','12–15'],['overhead-db-triceps','3','10–12']]},
 {ar:'اليوم 5: رجل',en:'Day 5: Legs',items:[['back-squat','4','8–10'],['romanian-deadlift','4','8–10'],['leg-press','3','10–12'],['leg-extension','3','12–15'],['lying-leg-curl','3','12–15'],['standing-calf-raise','4','15–20']]}
]},
{id:'phul',ar:'نظام قوة + تضخيم (PHUL)',en:'Power Hypertrophy Upper Lower (PHUL)',levelAr:'متوسط – متقدم',levelEn:'Intermediate – Advanced',freqAr:'4 أيام أسبوعيًا',freqEn:'4 days per week',
 descAr:'يومان للقوة بأوزان أثقل وتكرارات قليلة، ويومان للتضخيم بتكرارات أكثر. مناسب بعد إتقان التكنيك.',
 descEn:'Two strength days with heavier weights and low reps, and two hypertrophy days with more reps. Suitable after learning the technique.',
 days:[
 {ar:'علوي قوة',en:'Upper Power',items:[['bench-press','4','5'],['barbell-bent-over-row','4','5'],['barbell-overhead-press','3','6–8'],['pull-up','3','6–8'],['barbell-curl','3','8'],['close-grip-bench','3','8']]},
 {ar:'سفلي قوة',en:'Lower Power',items:[['back-squat','4','5'],['deadlift','3','5'],['leg-press','3','8–10'],['standing-calf-raise','4','10–12']]},
 {ar:'علوي تضخيم',en:'Upper Hypertrophy',items:[['incline-db-press','4','8–12'],['seated-row','4','8–12'],['cable-lateral-raise','3','12–15'],['lat-pulldown','3','10–12'],['hammer-curl','3','10–12'],['overhead-cable-triceps','3','10–12']]},
 {ar:'سفلي تضخيم',en:'Lower Hypertrophy',items:[['front-squat','3','8–10'],['barbell-hip-thrust','3','10–12'],['leg-extension','3','12–15'],['seated-leg-curl','4','12–15'],['seated-calf-raise','4','15–20']]}
]},
{id:'glutes-legs',ar:'تركيز الأرداف والساقين',en:'Glutes and Legs Focus',levelAr:'مبتدئ – متوسط',levelEn:'Beginner – Intermediate',freqAr:'3 أيام أسبوعيًا',freqEn:'3 days per week',
 descAr:'ثلاث جلسات: جلوت، رجل، جلوت وجذع. توازن بين تمارين الأرداف القوية وتمارين الفخذ الأمامي والخلفي.',
 descEn:'Three sessions: glutes, legs, glutes and core. Balanced between strong glute exercises and front and back thigh work.',
 days:[
 {ar:'اليوم 1: أرداف',en:'Day 1: Glutes',items:[['barbell-hip-thrust','4','8–10'],['back-squat','4','8–10'],['bulgarian-split-squat','3','10 لكل رجل'],['cable-glute-kickback','3','12–15 لكل رجل'],['hip-abduction-machine','3','12–15']]},
 {ar:'اليوم 2: رجل',en:'Day 2: Legs',items:[['romanian-deadlift','4','8–10'],['leg-press','4','10–12'],['leg-extension','3','12–15'],['lying-leg-curl','4','12–15'],['standing-calf-raise','4','15–20']]},
 {ar:'اليوم 3: أرداف وجذع',en:'Day 3: Glutes and Core',items:[['db-hip-thrust','3','12–15'],['db-step-up','3','10 لكل رجل'],['glute-bridge','3','15'],['hip-adduction-machine','3','12–15'],['plank','3','45 ثانية']]}
]}
];
global.GYM_BRO_PLANS=PLANS;
})(window);
