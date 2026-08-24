export const botResponses = {
  en: {
    greeting: "Hello! I am ARAN Assistant. I monitor your 12 factory machines, live vibration, thermal telemetry, and worker safety zones. How can I assist you with maintenance or diagnostic troubleshooting today?",
    unknown: "I understand your query regarding plant equipment. For precision diagnostics on this machine, please check our live sensor analytics, or request a certified maintenance technician to execute a LOTO procedure.",
    safetyWarning: "STRICT SAFETY PROTOCOL: Never attempt mechanical repairs on rotating shafts, hydraulic rams under pressure, or electrical lines exceeding 50V without a Lockout-Tagout (LOTO) key and an authorized technician.",
    questions: {
      "what is wrong with motor-04": "Regarding Motor Unit 02 (Main Conveyor Drive): Stator windings and bearings are in healthy condition (61.2°C, 2.85 mm/s vibration). However, minor dust accumulation on the rear fan cowl shroud is causing a slight thermal rise. This is a low-risk issue that can be safely cleared with compressed air during shift handover.",
      "what is wrong with cnc-01": "CNC Milling Center 01 has a High Risk bearing warning. Sensor telemetry indicates spindle bearing vibration at 4.85 mm/s RMS (threshold 4.5) and housing temperature at 68.4°C. The AI estimates 3.5 days of safe runtime remaining. Recommended action: Inspect spindle lubrication and schedule replacement with NSK 7014C ceramic hybrid bearings.",
      "what is wrong with pump-03": "CRITICAL ALERT for Slurry Pump 03: Severe impeller cavitation, 7.42 mm/s vibration, and high acoustic noise (96.5 dB). Mechanical seal face leakage detected. Immediate shutdown and switchover to Standby Pump 03-B is required. Certified engineer must replace Burgmann Cartex-DN50 seal.",
      "can i fix this myself": "It depends on the machine and task complexity. Simple cleaning (like Motor-02 fan cowl) and manual greasing (Conveyor-10 tail pulley) CAN be handled by operators if the machine is powered off. However, Spindle Bearing replacement (CNC-01) or Toxic Slurry Seal repairs (PMP-03) MUST strictly be performed by a Certified Maintenance Engineer with Lockout-Tagout (LOTO).",
      "what parts are required": "Based on current work orders: CNC-01 requires NSK 7014C Ceramic Hybrid Bearings and Kluber NBU 15 grease. PMP-03 requires Burgmann Cartex-DN50 mechanical seal and SKF 7312 bearing set. FAN-08 requires Gates B-section V-belts and balancing weights.",
      "what does vibration warning mean": "Vibration RMS measures the dynamic velocity oscillation of rotating parts. When bearings wear or unbalance occurs, metal-to-metal impacts generate high frequency peaks (FFT harmonics). A spike above 4.5 mm/s ISO limit indicates impending fatigue failure before catastrophic seizure occurs."
    }
  },
  
  ta: {
    greeting: "வணக்கம்! நான் அரண் (ARAN) உதவியாளர். உங்கள் தொழிற்சாலையின் 12 இயந்திரங்கள், அதிர்வு மற்றும் வெப்ப சென்சார்கள், மற்றும் தொழிலாளர் பாதுகாப்பை நான் தொடர்ந்து கண்காணிக்கிறேன். பராமரிப்பு அல்லது இயந்திர கோளாறுகள் குறித்து நான் எவ்வாறு உதவ முடியும்?",
    unknown: "உங்கள் கேள்வியை புரிந்துகொண்டேன். இயந்திரத்தின் துல்லியமான தகவல்களுக்கு நேரலை சென்சார் வரைபடத்தைப் பார்க்கவும் அல்லது தகுதியான பராமரிப்பு பொறியாளரை அணுகவும்.",
    safetyWarning: "முக்கிய பாதுகாப்பு விதி: சுழலும் பாகங்கள் அல்லது உயர் மின்னழுத்த இயந்திரங்களில் தகுந்த மின்சார நிறுத்தப் பாதுகாப்பு (LOTO) இல்லாமல் ஒருபோதும் கை வைக்க வேண்டாம்.",
    questions: {
      "what is wrong with motor-04": "மோட்டார் யூனிட் 02 பற்றிய தகவல்: மோட்டார் நல்ல நிலையில் இயங்குகிறது (61.2°C, 2.85 mm/s அதிர்வு). பின்புற விசிறி உறையில் லேசான தூசி படிந்துள்ளது. இதை ஷிப்ட் இடைவேளையின் போது காற்றழுத்தக் குழாய் மூலம் பாதுகாப்பாக சுத்தம் செய்துவிடலாம்.",
      "what is wrong with cnc-01": "CNC Milling Machine 01 இல் பேரிங் தேய்மானம் எச்சரிக்கை உள்ளது. ஸ்பிண்டில் அதிர்வு 4.85 mm/s மற்றும் வெப்பநிலை 68.4°C ஆக உயர்ந்துள்ளது. AI கணிப்பின்படி இன்னும் 3.5 நாட்கள் மட்டுமே பாதுகாப்பாக இயங்கும். லூப்ரிகேஷனை பரிசோதித்து NSK 7014C பேரிங்கை மாற்ற பரிந்துரைக்கப்படுகிறது.",
      "what is wrong with pump-03": "ஸ்லரி பம்ப் 03 (PMP-03) இல் அவசர அபாய எச்சரிக்கை உள்ளது! அதிர்வு 7.42 mm/s ஆக உயர்ந்து மெக்கானிக்கல் சீல் கசிவு ஏற்பட்டுள்ளது. உடனடியாக பம்பை நிறுத்தி மாற்று பம்ப் 03-B க்கு மாற்றவும். சான்றளிக்கப்பட்ட பொறியாளர் சீலை மாற்ற வேண்டும்.",
      "can i fix this myself": "இயந்திரத்தின் பழுதைப் பொறுத்தது. விசிறி தூசியை சுத்தம் செய்வது அல்லது கன்வேயர் பேரிங்கிற்கு கிரீஸ் போடுவது போன்ற எளிய பணிகளை இயந்திரத்தை நிறுத்திவிட்டு ஆபரேட்டரே செய்யலாம். ஆனால் CNC ஸ்பிண்டில் அல்லது கெமிக்கல் பம்ப் சீல் மாற்றும் பணிகளை சான்றளிக்கப்பட்ட பொறியாளர் மட்டுமே செய்ய வேண்டும்.",
      "what parts are required": "தற்போதைய பழுதுகளுக்கு தேவையான உதிரிபாகங்கள்: CNC-01 க்கு NSK 7014C செராமிக் பேரிங் மற்றும் Kluber NBU 15 கிரீஸ் தேவை. PMP-03 க்கு Burgmann Cartex DN50 மெக்கானிக்கல் சீல் மற்றும் SKF 7312 பேரிங் தேவை.",
      "what does vibration warning mean": "அதிர்வு (Vibration RMS) என்பது இயந்திர சுழற்சியில் ஏற்படும் நடுக்கத்தை அளவிடுகிறது. பேரிங் தேயும் போது அல்லது சமநிலை இழக்கும் போது அதிர்வு அதிகரிக்கிறது. 4.5 mm/s ஐ தாண்டினால் இயந்திரம் பழுதடையப்போகிறது என்று அர்த்தம்."
    }
  },

  hi: {
    greeting: "नमस्ते! मैं ARAN सहायक हूँ। मैं आपकी फ़ैक्टरी की 12 मशीनों, लाइव कंपन, तापमान टेलीमेट्री और श्रमिक सुरक्षा ज़ोन की निगरानी करता हूँ। आज मैं रखरखाव या समस्या निवारण में आपकी क्या सहायता कर सकता हूँ?",
    unknown: "मैंने आपके प्रश्न को समझ लिया है। मशीन की सटीक जानकारी के लिए लाइव सेंसर एनालिटिक्स देखें या किसी योग्य रखरखाव तकनीशियन से संपर्क करें।",
    safetyWarning: "सख्त सुरक्षा नियम: लॉकआउट-टैगआउट (LOTO) और उचित सुरक्षा गियर के बिना कभी भी 50V से अधिक की विद्युत लाइनों या घूमती मशीनरी पर काम न करें।",
    questions: {
      "what is wrong with motor-04": "मोटर यूनिट 02 (कन्वेयर ड्राइव): मोटर सामान्य और स्वस्थ है (61.2°C, 2.85 mm/s कंपन)। हालांकि, कूलिंग फैन काउल पर थोड़ी धूल जमा हो गई है। इसे शिफ्ट ब्रेक के दौरान कंप्रेस्ड एयर से आसानी से साफ किया जा सकता है।",
      "what is wrong with cnc-01": "सीएनसी मिलिंग सेंटर 01 में स्पिंडल बेयरिंग घिसाव की चेतावनी है। कंपन 4.85 mm/s और तापमान 68.4°C तक पहुँच गया है। एआई का अनुमान है कि यह लगभग 3.5 दिन सुरक्षित चल सकता है। बेयरिंग स्नेहन की जाँच करें और NSK 7014C बेयरिंग बदलें।",
      "what is wrong with pump-03": "पंप 03 (PMP-03) के लिए गंभीर आपातकालीन अलर्ट! कंपन 7.42 mm/s और मैकेनिकल सील टूटने का खतरा है। तुरंत पंप बंद करें और स्टैंडबाय पंप 03-B चालू करें। केवल प्रमाणित इंजीनियर ही मरम्मत करें।",
      "can i fix this myself": "यह कार्य की जटिलता पर निर्भर करता है। पंखे की धूल साफ करना या कन्वेयर बेयरिंग में ग्रीस डालना ऑपरेटर मशीन बंद करके खुद कर सकता है। लेकिन सीएनसी स्पिंडल या केमिकल पंप की मरम्मत केवल प्रमाणित मेंटेनेंस इंजीनियर ही कर सकते हैं।",
      "what parts are required": "वर्तमान वर्क आर्डर के लिए आवश्यक स्पेयर पार्ट्स: CNC-01 के लिए NSK 7014C बेयरिंग और Kluber ग्रीस; PMP-03 के लिए Burgmann Cartex सील और SKF 7312 बेयरिंग सेट।",
      "what does vibration warning mean": "कंपन (Vibration RMS) मशीन के घूमने वाले हिस्सों के दोलन को मापता है। बेयरिंग घिसने पर कंपन बढ़ता है। 4.5 mm/s से अधिक कंपन मशीन के जल्द खराब होने का संकेत देता है।"
    }
  },

  te: {
    greeting: "నమస్కారం! నేను AI సెంటినెల్ అసిస్టెంట్. మీ ఫ్యాక్టరీలోని 12 యంత్రాలు, వైబ్రేషన్ మరియు థర్మల్ సెన్సార్లను నేను పర్యవేక్షిస్తాను. నేను మీకు ఎలా సహాయపడగలను?",
    unknown: "మీ ప్రశ్నకు సంబంధించిన సమాచారం కోసం లైవ్ సెన్సార్ డ్యాష్‌బోర్డ్ చూడండి లేదా సర్టిఫైడ్ ఇంజనీర్‌ను సంప్రదించండి.",
    safetyWarning: "భద్రతా హెచ్చరిక: తిరిగే యంత్రాలు లేదా విద్యుత్ లైన్లను ముట్టుకునే ముందు పవర్ ఆఫ్ చేసి LOTO నిబంధనలను పాటించండి.",
    questions: {
      "what is wrong with motor-04": "మోటార్ 02 మంచి స్థితిలో పనిచేస్తోంది. ఫ్యాన్ పై కొద్దిగా దుమ్ము చేరింది, దీన్ని సులభంగా శుభ్రం చేయవచ్చు.",
      "what is wrong with cnc-01": "CNC-01 లో బేరింగ్ వైబ్రేషన్ 4.85 mm/s కు పెరిగింది. మరో 3.5 రోజులు మాత్రమే సురక్షితంగా నడుస్తుంది. బేరింగ్ మార్చడం అవసరం.",
      "what is wrong with pump-03": "పంప్ 03 అత్యంత ప్రమాదకర స్థితిలో ఉంది. మెకానికల్ సీల్ లీకేజ్ ప్రమాదం ఉంది. వెంటనే పంప్ ఆపివేయండి.",
      "can i fix this myself": "చిన్న క్లీనింగ్ పనులను ఆపరేటర్ చేయవచ్చు, కానీ బేరింగ్ లేదా పంప్ సీల్ రిపేర్లను ఇంజనీర్ మాత్రమే చేయాలి.",
      "what parts are required": "CNC-01 కోసం NSK 7014C బేరింగ్లు, PMP-03 కోసం Burgmann మెకానికల్ సీల్ మరియు SKF బేరింగ్ అవసరం.",
      "what does vibration warning mean": "వైబ్రేషన్ పెరగడం అంటే యంత్రం భాగాలు అరిగిపోయాయని లేదా బ్యాలెన్స్ తప్పిందని అర్థం."
    }
  },

  kn: {
    greeting: "ನಮಸ್ಕಾರ! ನಾನು AI ಸೆಂಟಿನೆಲ್ ಸಹಾಯಕ. ನಿಮ್ಮ ಕಾರ್ಖಾನೆಯ 12 ಯಂತ್ರಗಳು ಮತ್ತು ಕಾರ್ಮಿಕರ ಸುರಕ್ಷತೆಯನ್ನು ನಾನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತೇನೆ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    unknown: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ನಿಖರ ಮಾಹಿತಿಗಾಗಿ ದಯವಿಟ್ಟು ಲೈವ್ ಸೆನ್ಸಾರ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಅಧಿಕೃತ ಇಂಜಿನಿಯರ್ ಸಂಪರ್ಕಿಸಿ.",
    safetyWarning: "ಸುರಕ್ಷತಾ ನಿಯಮ: ವಿದ್ಯುತ್ ಅಥವಾ ಚಲಿಸುವ ಯಂತ್ರಗಳ ದುರಸ್ತಿ ಮಾಡುವ ಮುನ್ನ ಪವರ್ ಆಫ್ ಮಾಡಿ LOTO ಕಡ್ಡಾಯವಾಗಿ ಪಾಲಿಸಿ.",
    questions: {
      "what is wrong with motor-04": "ಮೋಟಾರ್ 02 ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿದೆ. ಫ್ಯಾನ್ ಮೇಲೆ ಸ್ವಲ್ಪ ಧೂಳು ಕುಳಿತಿದೆ, ಇದನ್ನು ಸುಲಭವಾಗಿ ಸ್ವಚ್ಛಗೊಳಿಸಬಹುದು.",
      "what is wrong with cnc-01": "CNC-01 ನಲ್ಲಿ ಬೇರಿಂಗ್ ಕಂಪನ 4.85 mm/s ಗೆ ಏರಿದೆ. ಇನ್ನು 3.5 ದಿನಗಳಲ್ಲಿ ಬೇರಿಂಗ್ ಬದಲಾಯಿಸುವುದು ಸೂಕ್ತ.",
      "what is wrong with pump-03": "ಸ್ಲರಿ ಪಂಪ್ 03 ತೀವ್ರ ಅಪಾಯದಲ್ಲಿದೆ. ಸೀಲ್ ಸೋರಿಕೆಯಾಗುವ ಸಾಧ್ಯತೆಯಿದೆ. ತಕ್ಷಣ ಯಂತ್ರ ನಿಲ್ಲಿಸಿ.",
      "can i fix this myself": "ಸರಳ ಶುಚಿಗೊಳಿಸುವಿಕೆ ಆಪರೇಟರ್ ಮಾಡಬಹುದು, ಆದರೆ ಬೇರಿಂಗ್ ಅಥವಾ ಪಂಪ್ ದುರಸ್ತಿ ಇಂಜಿನಿಯರ್ ಮಾತ್ರ ಮಾಡಬೇಕು.",
      "what parts are required": "CNC-01 ಗೆ NSK ಬೇರಿಂಗ್ ಮತ್ತು PMP-03 ಗೆ Burgmann ಸೀಲ್ ಅಗತ್ಯವಿದೆ.",
      "what does vibration warning mean": "ಕಂಪನ ಹೆಚ್ಚಾಗುವುದು ಯಂತ್ರದ ಭಾಗಗಳು ಸವೆದು ಹೋಗಿವೆ ಎಂಬುದನ್ನು ಸೂಚಿಸುತ್ತದೆ."
    }
  },

  ml: {
    greeting: "നമസ്കാരം! ഞാൻ AI സെന്റിനൽ അസിസ്റ്റന്റ് ആണ്. ഫാക്ടറിയിലെ 12 യന്ത്രങ്ങളുടെ ആരോഗ്യവും തൊഴിലാളി സുരക്ഷയും ഞാൻ നിരീക്ഷിക്കുന്നു. ഞാൻ എങ്ങനെ സഹായിക്കണം?",
    unknown: "യന്ത്രങ്ങളുടെ വിശദമായ വിവരങ്ങൾക്കായി തത്സമയ സെൻസർ വിവരങ്ങൾ പരിശോധിക്കുക.",
    safetyWarning: "സുരക്ഷാ നിർദ്ദേശം: കറങ്ങുന്ന ഭാഗങ്ങളോ ഇലക്ട്രിക്കൽ ലൈനുകളോ കൈകാര്യം ചെയ്യുമ്പോൾ LOTO സുരക്ഷ ഉറപ്പാക്കുക.",
    questions: {
      "what is wrong with motor-04": "മോട്ടോർ 02 സുരക്ഷിതമായി പ്രവർത്തിക്കുന്നു. ഫാനിലെ പൊടി ക്ലീൻ ചെയ്താൽ മതിയാകും.",
      "what is wrong with cnc-01": "CNC-01 ലെ ബെയറിംഗ് വൈബ്രേഷൻ 4.85 mm/s ആയി ഉയർന്നു. 3.5 ദിവസത്തിനകം ബെയറിംഗ് മാറ്റണം.",
      "what is wrong with pump-03": "പമ്പ് 03 അതീവ ഗുരുതരാവസ്ഥയിലാണ്! ഉടൻ പ്രവർത്തനം നിർത്തിവെക്കുക.",
      "can i fix this myself": "ലളിതമായ ക്ലീനിംഗ് ജോലികൾ ഓപ്പറേറ്റർക്ക് ചെയ്യാം, എന്നാൽ ബെയറിംഗ് മാറ്റാൻ എഞ്ചിനീയർ തന്നെ വേണം.",
      "what parts are required": "CNC-01 ന് NSK ബെയറിംഗും PMP-03 ന് Burgmann സീലും ആവശ്യമാണ്.",
      "what does vibration warning mean": "വൈബ്രേഷൻ കൂടുന്നത് ബെയറിംഗിന്റെ തേയ്മാനത്തെ സൂചിപ്പിക്കുന്നു."
    }
  },

  mr: {
    greeting: "नमस्कार! मी AI सेंटिनेल सहाय्यक आहे. मी तुमच्या कारखान्यातील 12 मशिन्स आणि कामगार सुरक्षेचे निरीक्षण करतो. मी तुम्हाला कशी मदत करू शकतो?",
    unknown: "कृपया अचूक विश्लेषणासाठी लाइव्ह सेन्सर डेटा तपासा किंवा तंत्रज्ञांशी संपर्क साधा.",
    safetyWarning: "सुरक्षा चेतावणी: फिरणाऱ्या मशिन्सवर काम करताना LOTO नियमांचे पालन करा आणि वीज बंद करा.",
    questions: {
      "what is wrong with motor-04": "मोटार 02 व्यवस्थित काम करत आहे. पंख्यावरील धूळ साफ करणे आवश्यक आहे.",
      "what is wrong with cnc-01": "CNC-01 मधील बेअरिंग कंपन 4.85 mm/s झाले आहे. पुढील 3.5 दिवसांत बेअरिंग बदलणे गरजेचे आहे.",
      "what is wrong with pump-03": "पंप 03 मध्ये गंभीर समस्या आहे. मेकॅनिकल सील गळतीचा धोका आहे, कृपया त्वरित पंप बंद करा.",
      "can i fix this myself": "साधी साफसफाई ऑपरेटर करू शकतात, परंतु बेअरिंग किंवा पंप दुरुस्तीसाठी इंजिनीअर आवश्यक आहेत.",
      "what parts are required": "CNC-01 साठी NSK 7014C बेअरिंग आणि PMP-03 साठी Burgmann सील आवश्यक आहे.",
      "what does vibration warning mean": "कंपन वाढणे म्हणजे फिरणारे भाग झिजत आहेत किंवा त्यांचा तोल गेला आहे."
    }
  },

  bn: {
    greeting: "নমস্কার! আমি AI সেন্টিনেল সহকারী। আপনার কারখানার ১২টি মেশিন এবং কর্মী সুরক্ষার তথ্যে আমি সাহায্য করতে প্রস্তুত।",
    unknown: "সঠিক তথ্যের জন্য লাইভ সেন্সর ড্যাশবোর্ড দেখুন বা অভিজ্ঞ ইঞ্জিনিয়ারের সাথে যোগাযোগ করুন।",
    safetyWarning: "কঠোর নিরাপত্তা নিয়ম: বিদ্যুৎ সংযোগ বিচ্ছিন্ন (LOTO) না করে ঘূর্ণায়মান যন্ত্রপাতিতে হাত দেবেন না।",
    questions: {
      "what is wrong with motor-04": "মোটর ০২ ভালো অবস্থায় আছে। ফ্যানের ধুলো পরিষ্কার করলেই চলবে।",
      "what is wrong with cnc-01": "CNC-01 এর বিয়ারিং কম্পন বৃদ্ধি পেয়েছে (4.85 mm/s)। ৩.৫ দিনের মধ্যে বিয়ারিং পরিবর্তন করা দরকার।",
      "what is wrong with pump-03": "পাম্প ০৩ অত্যন্ত ঝুঁকিপূর্ণ অবস্থায় আছে। দ্রুত পাম্পটি বন্ধ করুন।",
      "can i fix this myself": "সাধারণ পরিষ্কারের কাজ অপারেটর করতে পারে, তবে বিয়ারিং পরিবর্তনের জন্য ইঞ্জিনিয়ারের প্রয়োজন।",
      "what parts are required": "CNC-01 এর জন্য NSK বিয়ারিং এবং PMP-03 এর জন্য Burgmann সিল প্রয়োজন।",
      "what does vibration warning mean": "কম্পন বেড়ে যাওয়া মানে বিয়ারিং ক্ষয়প্রাপ্ত হয়েছে।"
    }
  },

  gu: {
    greeting: "નમસ્તે! હું AI સેન્ટિનેલ સહાયક છું. ફેક્ટરીના 12 મશીનો અને કામદારોની સુરક્ષા અંગે હું આપને મદદ કરી શકું છું.",
    unknown: "મશીનની વિગતો માટે લાઇવ સેન્સર એનાલિટિક્સ તપાસો અથવા એન્જિનિયરનો સંપર્ક કરો.",
    safetyWarning: "સુરક્ષા ચેતવણી: વીજળી બંધ કર્યા વગર (LOTO) મશીનોના ફરતા ભાગોનું સમારકામ ક્યારેય ન કરો.",
    questions: {
      "what is wrong with motor-04": "મોટર 02 સારી સ્થિતિમાં છે. માત્ર ફેન પર જામેલી ધૂળ સાફ કરવાની જરૂર છે.",
      "what is wrong with cnc-01": "CNC-01 માં બેરિંગ વાઇબ્રેશન 4.85 mm/s સુધી પહોંચી ગયું છે. 3.5 દિવસમાં બેરિંગ બદલવું જરૂરી છે.",
      "what is wrong with pump-03": "પંપ 03 માટે કટોકટી ચેતવણી! મિકેનિકલ સીલ તૂટવાનું જોખમ છે, તરત જ પંપ બંધ કરો.",
      "can i fix this myself": "સરળ સફાઈ ઓપરેટર કરી શકે છે, પરંતુ બેરિંગ અથવા સીલનું કામ એન્જિનિયરે જ કરવું જોઈએ.",
      "what parts are required": "CNC-01 માટે NSK બેરિંગ અને PMP-03 માટે Burgmann સીલ જરૂરી છે.",
      "what does vibration warning mean": "વાઇબ્રેશન વધવાનો અર્થ એ છે કે બેરિંગ ઘસાઈ ગયું છે."
    }
  },

  pa: {
    greeting: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ AI ਸੈਂਟੀਨਲ ਸਹਾਇਕ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੀ ਫੈਕਟਰੀ ਦੀਆਂ 12 ਮਸ਼ੀਨਾਂ ਅਤੇ ਵਰਕਰ ਸੁਰੱਖਿਆ ਦੀ ਨਿਗਰਾਨੀ ਕਰਦਾ ਹਾਂ।",
    unknown: "ਕਿਰਪਾ ਕਰਕੇ ਲਾਈਵ ਸੈਂਸਰ ਡਾਟਾ ਚੈੱਕ ਕਰੋ ਜਾਂ ਯੋਗ ਇੰਜੀਨੀਅਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।",
    safetyWarning: "ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ: ਪਾਵਰ ਬੰਦ (LOTO) ਕੀਤੇ ਬਿਨਾਂ ਘੁੰਮਣ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ 'ਤੇ ਕੰਮ ਨਾ ਕਰੋ।",
    questions: {
      "what is wrong with motor-04": "ਮੋਟਰ 02 ਠੀਕ ਕੰਮ ਕਰ ਰਹੀ ਹੈ। ਪੱਖੇ ਦੀ ਧੂੜ ਸਾਫ਼ ਕਰਨ ਦੀ ਲੋੜ ਹੈ।",
      "what is wrong with cnc-01": "CNC-01 ਵਿੱਚ ਬੇਅਰਿੰਗ ਕੰਬਣੀ 4.85 mm/s ਹੋ ਗਈ ਹੈ। ਅਗਲੇ 3.5 ਦਿਨਾਂ ਵਿੱਚ ਬੇਅਰਿੰਗ ਬਦਲਣਾ ਪਵੇਗਾ।",
      "what is wrong with pump-03": "ਪੰਪ 03 ਗੰਭੀਰ ਖ਼ਤਰੇ ਵਿੱਚ ਹੈ। ਮਕੈਨੀਕਲ ਸੀਲ ਲੀਕ ਹੋਣ ਦਾ ਖ਼ਤਰਾ ਹੈ, ਤੁਰੰਤ ਪੰਪ ਬੰਦ ਕਰੋ।",
      "can i fix this myself": "ਸਧਾਰਨ ਸਫ਼ਾਈ ਆਪਰੇਟਰ ਕਰ ਸਕਦਾ ਹੈ, ਪਰ ਬੇਅਰਿੰਗ ਬਦਲਣ ਦਾ ਕੰਮ ਇੰਜੀਨੀਅਰ ਹੀ ਕਰੇਗਾ।",
      "what parts are required": "CNC-01 ਲਈ NSK ਬੇਅਰਿੰਗ ਅਤੇ PMP-03 ਲਈ Burgmann ਸੀਲ ਚਾਹੀਦੀ ਹੈ।",
      "what does vibration warning mean": "ਕੰਬਣੀ ਵਧਣਾ ਬੇਅਰਿੰਗ ਦੇ ਘਿਸਣ ਦਾ ਸੰਕੇਤ ਹੈ।"
    }
  },

  or: {
    greeting: "ନମସ୍କାର! ମୁଁ AI ସେଣ୍ଟିନେଲ୍ ସହାୟକ। ଆପଣଙ୍କ କାରଖାନାର 12ଟି ମେସିନ୍ ଏବଂ ଶ୍ରମିକ ସୁରକ୍ଷା ପାଇଁ ମୁଁ ସାହାଯ୍ୟ କରିପାରିବି।",
    unknown: "ସଠିକ୍ ତଥ୍ୟ ପାଇଁ ଲାଇଭ୍ ସେନ୍ସର ଡ୍ୟାସବୋର୍ଡ ଦେଖନ୍ତୁ।",
    safetyWarning: "ସୁରକ୍ଷା ନିୟମ: ବିଦ୍ୟୁତ୍ ବନ୍ଦ (LOTO) ନକରି କାର୍ଯ୍ୟ କରନ୍ତୁ ନାହିଁ।",
    questions: {
      "what is wrong with motor-04": "ମୋଟର 02 ଭଲ ଅବସ୍ଥାରେ ଅଛି। କେବଳ ଧୂଳି ସଫା କରିବାକୁ ପଡିବ।",
      "what is wrong with cnc-01": "CNC-01 ର ବିୟରିଂ କମ୍ପନ ବୃଦ୍ଧି ପାଇଛି। 3.5 ଦିନ ମଧ୍ୟରେ ଏହାକୁ ବଦଳାଇବା ଆବଶ୍ୟକ।",
      "what is wrong with pump-03": "ପମ୍ପ 03 ଅତ୍ୟନ୍ତ ଗମ୍ଭୀର ସ୍ଥିତିରେ ଅଛି, ତୁରନ୍ତ ଏହାକୁ ବନ୍ଦ କରନ୍ତୁ।",
      "can i fix this myself": "ସଫା କରିବା କାର୍ଯ୍ୟ ଅପରେଟର କରିପାରିବେ, କିନ୍ତୁ ବିୟରିଂ ମରାମତି ଇଞ୍ଜିନିୟର ହିଁ କରିବେ।",
      "what parts are required": "CNC-01 ପାଇଁ NSK ବିୟରିଂ ଏବଂ PMP-03 ପାଇଁ Burgmann ସିଲ୍ ଦରକାର।",
      "what does vibration warning mean": "କମ୍ପନ ବଢିବା ମାନେ ବିୟରିଂ ଖରାପ ହେଉଛି।"
    }
  },

  as: {
    greeting: "নমস্কাৰ! মই AI চেন্টিনেল সহায়ক। কাৰখানাৰ ১২টা মেচিন আৰু শ্ৰমিক সুৰক্ষাৰ বাবে মই আপোনাক সহায় কৰিব পাৰোঁ।",
    unknown: "সঠিক তথ্যৰ বাবে লাইভ চেন্সৰ ডেশ্ববৰ্ড চাওক।",
    safetyWarning: "সুৰক্ষা নিয়ম: বিদ্যুৎ সংযোগ বিচ্ছিন্ন নকৰাকৈ ঘূৰি থকা মেচিনত হাত নিদিব।",
    questions: {
      "what is wrong with motor-04": "মটৰ ০২ ভাল অৱস্থাত আছে। ফেনৰ ধূলি চাফা কৰিলেই হ'ল।",
      "what is wrong with cnc-01": "CNC-01 ৰ বিয়েৰিং কম্পন বাঢ়িছে। ৩.৫ দিনৰ ভিতৰত বিয়েৰিং সলনি কৰিব লাগিব।",
      "what is wrong with pump-03": "পাম্প ০৩ অতি বিপদজনক অৱস্থাত আছে। মেচিনটো ততালিকে বন্ধ কৰক।",
      "can i fix this myself": "সাধাৰণ চাফাই অপাৰেটৰে কৰিব পাৰে, কিন্তু বিয়েৰিং মেৰামতি ইঞ্জিনিয়াৰে কৰিব লাগিব।",
      "what parts are required": "CNC-01 ৰ বাবে NSK বিয়েৰিং আৰু PMP-03 ৰ বাবে Burgmann চীলৰ প্ৰয়োজন।",
      "what does vibration warning mean": "কম্পন বৃদ্ধি হোৱা মানে বিয়েৰিঙৰ ক্ষয় হৈছে।"
    }
  },

  ur: {
    greeting: "السلام علیکم! میں AI سینٹینل اسسٹنٹ ہوں۔ میں آپ کی فیکٹری کی 12 مشینوں اور ورکرز کی حفاظت کی نگرانی کرتا ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟",
    unknown: "براہ کرم مشین کی تفصیلات کے لیے لائیو سینسر ڈیش بورڈ دیکھیں یا ٹیکنیشن سے رابطہ کریں۔",
    safetyWarning: "سخت حفاظتی انتباہ: پاور بند (LOTO) کیے بغیر گھومتی ہوئی مشینری پر کبھی کام نہ کریں۔",
    questions: {
      "what is wrong with motor-04": "موٹر 02 محفوظ حالت میں ہے۔ پنکھے کی دھول صاف کرنے کی ضرورت ہے۔",
      "what is wrong with cnc-01": "CNC-01 کے بیئرنگ کی وائبریشن 4.85 mm/s تک پہنچ چکی ہے۔ اسے 3.5 دن میں تبدیل کرنا ضروری ہے۔",
      "what is wrong with pump-03": "پمپ 03 انتہائی خطرے میں ہے! سیل لیک ہونے کا خطرہ ہے، فوری طور پر پمپ بند کریں۔",
      "can i fix this myself": "آسان صفائی آپریٹر خود کر سکتا ہے، لیکن بیئرنگ تبدیل کرنے کے لیے سرٹیفائیڈ انجینئر ضروری ہے۔",
      "what parts are required": "CNC-01 کے لیے NSK بیئرنگ اور PMP-03 کے لیے Burgmann سیل درکار ہے۔",
      "what does vibration warning mean": "وائبریشن میں اضافہ بیئرنگ کی خرابی کو ظاہر کرتا ہے۔"
    }
  }
};

export function getBotResponse(userQuery, lang = 'en', contextData = {}) {
  const query = (userQuery || '').toLowerCase().trim();
  const langData = botResponses[lang] || botResponses.en;
  const fallbackLang = botResponses.en;

  const {
    activeMachine = null,
    machines = [],
    safetyEvents = [],
    maintenanceTickets = [],
    stats = {},
    conversationHistory = [],
    sessionContext = {}
  } = contextData;

  // Helper: Find machine by query text or previous context
  const resolveMachine = () => {
    // 1. Direct machine ID or common names in query
    if (machines && machines.length > 0) {
      // Direct ID match (e.g., CNC-01, PMP-03, MTR-02, PRS-05, ROB-06, LTH-07, FAN-08, EXT-09, CNV-10, INJ-11, GEN-12)
      for (const m of machines) {
        const idLower = m.id.toLowerCase();
        if (query.includes(idLower)) return m;
      }

      // "Machine 03", "Machine 3", "Machine 01", "Machine 1", etc.
      const machNumMatch = query.match(/(?:machine|unit|equipment|m\/c)\s*#?\s*0?(\d{1,2})/i);
      if (machNumMatch) {
        const num = parseInt(machNumMatch[1], 10);
        if (num >= 1 && num <= machines.length) {
          return machines[num - 1];
        }
      }

      // Keyword match on machine name or type
      if (query.includes("cnc") || query.includes("milling")) {
        return machines.find(m => m.id === "CNC-01") || machines[0];
      }
      if (query.includes("slurry") || query.includes("pump") || query.includes("pmp")) {
        return machines.find(m => m.id === "PMP-03") || machines[2];
      }
      if (query.includes("motor") || query.includes("conveyor motor") || query.includes("induction")) {
        return machines.find(m => m.id === "MTR-02") || machines[1];
      }
      if (query.includes("press") || query.includes("stamping") || query.includes("hydraulic")) {
        return machines.find(m => m.id === "PRS-05") || machines[4];
      }
      if (query.includes("robot") || query.includes("robotic arm") || query.includes("welding")) {
        return machines.find(m => m.id === "ROB-06") || machines[5];
      }
      if (query.includes("lathe") || query.includes("turning")) {
        return machines.find(m => m.id === "LTH-07") || machines[6];
      }
      if (query.includes("fan") || query.includes("cooling tower") || query.includes("exhaust")) {
        return machines.find(m => m.id === "FAN-08") || machines[7];
      }
      if (query.includes("extruder") || query.includes("plastic")) {
        return machines.find(m => m.id === "EXT-09") || machines[8];
      }
      if (query.includes("conveyor belt") || query.includes("assembly line")) {
        return machines.find(m => m.id === "CNV-10") || machines[9];
      }
      if (query.includes("injection") || query.includes("molding")) {
        return machines.find(m => m.id === "INJ-11") || machines[10];
      }
      if (query.includes("generator") || query.includes("diesel") || query.includes("standby")) {
        return machines.find(m => m.id === "GEN-12") || machines[11];
      }
    }

    // 2. Anaphoric references: "this machine", "it", "that", "the machine" -> use session context or activeMachine
    if (
      query.includes("this machine") ||
      query.includes("it") ||
      query.includes("this") ||
      query.includes("that") ||
      query.includes("the machine") ||
      query.includes("current machine")
    ) {
      if (sessionContext.lastMachineId && machines.length > 0) {
        const found = machines.find(m => m.id === sessionContext.lastMachineId);
        if (found) return found;
      }
      if (activeMachine) return activeMachine;
    }

    // 3. Fallback to activeMachine if present
    return activeMachine || null;
  };

  const targetMachine = resolveMachine();

  // Helper: Find Camera Bay
  const resolveCamera = () => {
    if (query.includes("cam-01") || query.includes("cam 01") || query.includes("cam 1") || query.includes("camera 1") || query.includes("bay a")) {
      return { id: "CAM-01", name: "Bay A - CNC Precision Section", zone: "zoneA" };
    }
    if (query.includes("cam-02") || query.includes("cam 02") || query.includes("cam 2") || query.includes("camera 2") || query.includes("bay b")) {
      return { id: "CAM-02", name: "Bay B - Material Handling", zone: "zoneB" };
    }
    if (query.includes("cam-03") || query.includes("cam 03") || query.includes("cam 3") || query.includes("camera 3") || query.includes("bay c")) {
      return { id: "CAM-03", name: "Bay C - Chemical & Slurry Bay", zone: "zoneC" };
    }
    if (query.includes("cam-04") || query.includes("cam 04") || query.includes("cam 4") || query.includes("camera 4") || query.includes("bay d")) {
      return { id: "CAM-04", name: "Bay D - Press & Stamping", zone: "zoneD" };
    }
    return null;
  };

  const targetCamera = resolveCamera();

  // Update session context reference if machine found
  if (targetMachine) {
    sessionContext.lastMachineId = targetMachine.id;
    sessionContext.lastMachineName = targetMachine.name;
  }

  // ==========================================
  // INTENT CLASSIFICATION & RESPONSE GENERATION
  // ==========================================

  // 1. GREETINGS
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|vanakkam|namaste|salaam)\b/i.test(query)) {
    if (lang === 'ta') {
      return `வணக்கம்! நான் அரண் (ARAN) AI உதவியாளர். உங்கள் தொழிற்சாலையின் 12 இயந்திரங்கள், அதிர்வு மற்றும் வெப்ப சென்சார்கள், மற்றும் தொழிலாளர் பாதுகாப்பை நான் தொடர்ந்து கண்காணிக்கிறேன். பராமரிப்பு அல்லது இயந்திர கோளாறுகள் குறித்து நான் எவ்வாறு உதவ முடியும்?`;
    }
    if (lang === 'hi') {
      return `नमस्ते! मैं ARAN AI सहायक हूँ। मैं आपकी फ़ैक्टरी की 12 मशीनों, लाइव कंपन, तापमान टेलीमेट्री और श्रमिक सुरक्षा ज़ोन की निगरानी करता हूँ। आज मैं आपकी क्या सहायता कर सकता हूँ?`;
    }
    return `Hello! I am the ARAN Industrial AI Assistant. I monitor your plant's 12 machines, live vibration/thermal telemetry, CCTV safety zones, and maintenance pipelines. How can I assist you with machine diagnostics or worker safety today?`;
  }

  // 2. GRATITUDE / POLITE CLOSING
  if (/^(thank\s*you|thanks|thx|nandri|dhanyavad|super|great|awesome|ok\s*got\s*it|understood)\b/i.test(query)) {
    if (lang === 'ta') {
      return `மிக்க மகிழ்ச்சி! இயந்திரங்களின் பாதுகாப்பு மற்றும் தொடர் கண்காணிப்பில் நான் எப்போதும் உங்களுக்கு உதவ தயாராக உள்ளேன். வேறு ஏதேனும் சந்தேகம் உள்ளதா?`;
    }
    if (lang === 'hi') {
      return `आपका स्वागत है! ARAN प्लांट सुरक्षा और मशीन स्वास्थ्य की निगरानी के लिए हमेशा सक्रिय है। यदि आपके पास कोई अन्य प्रश्न है, तो बेझिझक पूछें।`;
    }
    return `You're welcome! ARAN Industrial Sentry is continuously monitoring your plant equipment and worker safety. Let me know if you need further telemetry analysis or maintenance guidance.`;
  }

  // 3. CAM / CCTV SPECIFIC INQUIRIES
  if (targetCamera || query.includes("cctv") || query.includes("camera") || query.includes("cam-")) {
    if (targetCamera && targetCamera.id === "CAM-03") {
      const evt = safetyEvents.find(e => e.cameraFeed && e.cameraFeed.includes("CAM-03")) || safetyEvents[1];
      if (lang === 'ta') {
        return `📹 CAM-03 (Bay C - Chemical & Slurry Bay) எச்சரிக்கை விவரம்: ${evt ? `தொழிலாளி ${evt.workerName} (${evt.workerId}) அனுமதிக்கப்படாத அபாயகரமான கெமிக்கல் ஸ்லரி பகுதிக்குள் நுழைந்துள்ளார்.` : 'கெமிக்கல் ஸ்லரி பம்ப் 03 (PMP-03) பகுதியில் கடுமையான ஆபத்து எச்சரிக்கை உள்ளது.'} பம்ப் PMP-03 இல் 7.42 mm/s அதிர்வு மற்றும் மெக்கானிக்கல் சீல் கசிவு ஆபத்து உள்ளதால் தொழிலாளர்கள் மஞ்சள் பாதுகாப்பு கோட்டிற்கு வெளியே இருக்க வேண்டும்.`;
      }
      if (lang === 'hi') {
        return `📹 CAM-03 (Bay C - Chemical & Slurry Bay) रिपोर्ट: ${evt ? `श्रमिक ${evt.workerName} (${evt.workerId}) प्रतिबंधित केमिकल स्लेरी ज़ोन में प्रवेश कर गया है।` : 'PMP-03 के पास गंभीर खतरा दर्ज किया गया है।'} मशीन PMP-03 में 7.42 mm/s कंपन और सील रिसाव का उच्च जोखिम है। आपातकालीन चेतावनी सक्रिय है।`;
      }
      return `📹 CAM-03 (Bay C - Chemical & Slurry Bay) Incident Report:\n• Status: CRITICAL RISK DETECTED\n• Event: Worker ${evt ? `${evt.workerName} (${evt.workerId})` : 'W-106'} entered the restricted perimeter near Slurry Pump 03 (PMP-03).\n• Risk Hazard: High acoustic noise (96.5 dB), 7.42 mm/s vibration, and imminent acidic mechanical seal rupture.\n• Action Required: Worker must immediately step outside the yellow barrier line. Maintenance isolation in progress.`;
    }

    if (targetCamera && targetCamera.id === "CAM-01") {
      const evt = safetyEvents.find(e => e.cameraFeed && e.cameraFeed.includes("CAM-01")) || safetyEvents[0];
      return `📹 CAM-01 (Bay A - CNC Precision Section) Report:\n• Status: ELEVATED RISK WARNING\n• Event: ${evt ? `Operator ${evt.workerName} (${evt.workerId}) detected without hard hat safety helmet (AI Confidence 98.4%).` : 'PPE violation detected.'}\n• Action Required: Floor supervisor notified to enforce hard hat compliance before worker approaches operating 5-axis spindle.`;
    }

    if (targetCamera && targetCamera.id === "CAM-02") {
      return `📹 CAM-02 (Bay B - Material Handling & Conveyor Line) Report:\n• Status: NORMAL / ALL CLEAR\n• Live Tracking: Forklift-02 active at regulated 5.4 km/h speed in pedestrian transit lane.\n• PPE Compliance: 100% compliant across Bay B operators.`;
    }

    if (targetCamera && targetCamera.id === "CAM-04") {
      return `📹 CAM-04 (Bay D - Hydraulic Press & Forming Floor) Report:\n• Status: NORMAL / SAFE\n• Live Tracking: Press Operator W-105 active with full PPE and verified dual-channel light curtain safety interlocks.`;
    }
  }

  // 4. WORKER SAFETY / PPE VIOLATIONS OVERVIEW
  if (
    query.includes("worker safety") ||
    query.includes("safety alert") ||
    query.includes("safety issue") ||
    query.includes("ppe") ||
    query.includes("violation") ||
    query.includes("hazard") ||
    query.includes("danger")
  ) {
    const activeEvts = safetyEvents.filter(e => e.status === "Active");
    if (lang === 'ta') {
      return `🚨 தொழிலாளர் பாதுகாப்பு எச்சரிக்கைகள் (Active: ${activeEvts.length}):\n1. CAM-01 (Bay A): தொழிலாளி Suresh Kumar (W-104) தலைக்கவசம் (Helmet) அணியவில்லை.\n2. CAM-03 (Bay C): தொழிலாளி Murugan Dhanapal (W-106) அனுமதிக்கப்படாத ஆபத்தான கெமிக்கல் ஸ்லரி பகுதிக்குள் நுழைந்துள்ளார்.\nஅனைத்து மேற்பார்வையாளர்களும் பாதுகாப்பு விதிகளை உடனடியாக அமல்படுத்த வேண்டும்.`;
    }
    if (lang === 'hi') {
      return `🚨 सक्रिय श्रमिक सुरक्षा अलर्ट (${activeEvts.length} अलर्ट):\n1. CAM-01 (Bay A): सुरेश कुमार (W-104) बिना सुरक्षा हेलमेट के मशीन के पास काम कर रहे हैं।\n2. CAM-03 (Bay C): मुरुगन धनपाल (W-106) प्रतिबंधित केमिकल स्लेरी क्षेत्र में प्रवेश कर चुके हैं।\nकृपया तुरंत सुरक्षा नियमों का पालन सुनिश्चित करें।`;
    }
    return `🚨 Active Worker Safety Sentry Alarms (${activeEvts.length} active):\n1. [ELEVATED] CAM-01 (Bay A): Suresh Kumar (W-104) — No Safety Helmet detected near CNC Spindle (98.4% AI confidence).\n2. [CRITICAL] CAM-03 (Bay C): Murugan Dhanapal (W-106) — Intrusion into restricted hazardous chemical perimeter near Slurry Pump 03 (PMP-03).\n• Current Plant PPE Compliance Rate: ${stats.ppeComplianceRate || 94.2}%`;
  }

  // 5. WHICH MACHINES NEED MAINTENANCE?
  if (
    query.includes("which machine") ||
    query.includes("which machines") ||
    query.includes("need maintenance") ||
    query.includes("needs maintenance") ||
    query.includes("pending maintenance") ||
    query.includes("what needs fix") ||
    query.includes("critical machine") ||
    query.includes("warning machine") ||
    (query.includes("maintenance") && (query.includes("list") || query.includes("all") || query.includes("status")))
  ) {
    const criticalList = machines.filter(m => m.status === "Critical");
    const warningList = machines.filter(m => m.status === "Warning");
    
    if (lang === 'ta') {
      return `🛠️ பராமரிப்பு தேவைப்படும் இயந்திரங்கள்:\n• அவசர பராமரிப்பு (Critical): PMP-03 (${criticalList[0]?.name || 'ஸ்லரி பம்ப் 03'}) - அதிர்வு 7.42 mm/s, மெக்கானிக்கல் சீல் மாற்று பணி.\n• எச்சரிக்கை நிலையில் உள்ளவை (Warning): CNC-01 (ஸ்பிண்டில் பேரிங்), PRS-05 (ஹைட்ராலிக் ஆயில் கூலர்), FAN-08 (விசிறி சமநிலை), CNV-10 (கன்வேயர் லூப்ரிகேஷன்).\nமொத்தம் ${criticalList.length + warningList.length} இயந்திரங்களுக்கு பராமரிப்பு பணி தேவை.`;
    }
    if (lang === 'hi') {
      return `🛠️ रखरखाव की आवश्यकता वाली मशीनें:\n• गंभीर (Critical): PMP-03 (स्लेरी पंप 03) - कंपन 7.42 mm/s, मैकेनिकल सील बदलना अनिवार्य।\n• चेतावनी (Warning): CNC-01 (स्पिंडल बेयरिंग), PRS-05 (हाइड्रोलिक ओवरहीटिंग), FAN-08 (पंखा असंतुलन), CNV-10 (कन्वेयर ग्रीसिंग)।\nकुल ${criticalList.length + warningList.length} मशीनों पर कार्य आदेश सक्रिय हैं।`;
    }
    return `🛠️ Maintenance Work Order Overview:\n• [CRITICAL PRIORITY]: PMP-03 (${criticalList[0]?.name || 'Centrifugal Slurry Pump 03'}) — Safe runtime ~18 hrs. Requires immediate emergency mechanical seal replacement (Burgmann Cartex-DN50) & SKF 7312 bearings.\n• [HIGH/MEDIUM PRIORITY]:\n  1. CNC-01 (5-Axis CNC Milling 01) — Spindle bearing wear (4.85 mm/s vib). Safe runtime ~3.5 days. Replace NSK 7014C hybrid ceramic bearings.\n  2. FAN-08 (Cooling Tower Fan 08) — Dynamic unbalance (4.45 mm/s vib). Clean FRP blades & retension V-belts.\n  3. PRS-05 (Hydraulic Press 05) — Hydraulic oil temperature 64.8°C. Flush heat exchanger & replace filter.\n  4. CNV-10 (Assembly Conveyor 10) — Tail pulley dry friction. Operator manual greasing required.`;
  }

  // 6. OVERALL PLANT MACHINE STATUS SUMMARY
  if (
    query.includes("all machine") ||
    query.includes("machine status") ||
    query.includes("factory status") ||
    query.includes("plant status") ||
    query.includes("plant health") ||
    query.includes("current machine status") ||
    query === "status"
  ) {
    if (!targetMachine || (!query.includes("machine 0") && !query.includes("cnc") && !query.includes("pump") && !query.includes("motor"))) {
      const total = machines.length || 12;
      const healthy = machines.filter(m => m.status === "Running").length || 7;
      const warning = machines.filter(m => m.status === "Warning").length || 4;
      const critical = machines.filter(m => m.status === "Critical").length || 1;
      const avgHealth = stats.plantHealthScore || 78;

      if (lang === 'ta') {
        return `📊 தொழிற்சாலை இயந்திரங்களின் நிலை (Plant Health: ${avgHealth}%):\n• மொத்தம்: ${total} இயந்திரங்கள்\n• நலமாக இயங்குபவை (Healthy): ${healthy} இயந்திரங்கள்\n• எச்சரிக்கை (Warning): ${warning} இயந்திரங்கள் (CNC-01, PRS-05, FAN-08, CNV-10)\n• அவசர பழுது (Critical): ${critical} இயந்திரம் (PMP-03)\nகுறிப்பிட்ட இயந்திரத்தைப் பற்றி அறிய "Machine 03 நிலை" அல்லது "CNC-01 பழுது" எனக் கேட்கவும்.`;
      }
      if (lang === 'hi') {
        return `📊 फ़ैक्टरी मशीन स्थिति (प्लांट स्वास्थ्य: ${avgHealth}%):\n• कुल मशीनें: ${total}\n• सामान्य और स्वस्थ: ${healthy}\n• चेतावनी स्थिति: ${warning} (CNC-01, PRS-05, FAN-08, CNV-10)\n• गंभीर स्थिति: ${critical} (PMP-03)\nकिसी विशिष्ट मशीन की जानकारी के लिए उसका नाम या नंबर पूछें।`;
      }
      return `📊 ARAN Factory Machine Sentry Overview (Plant Health Index: ${avgHealth}%):\n• Total Monitored Machines: ${total} Connected IoT Nodes\n• Healthy / Operating Nominal: ${healthy} machines (CMP-04, ROB-06, LTH-07, EXT-09, INJ-11, GEN-12, MTR-02)\n• Warning / Anomaly Detected: ${warning} machines (CNC-01, PRS-05, FAN-08, CNV-10)\n• Critical / Immediate LOTO: ${critical} machine (PMP-03 Slurry Pump)\n\nAsk about any specific machine (e.g., "What is Machine 03 status?" or "Why is CNC-01 showing a warning?").`;
    }
  }

  // 7. SPECIFIC MACHINE INQUIRIES (Status, Why Warning/Critical, What Should I Do Now)
  if (targetMachine) {
    const m = targetMachine;
    const sensors = m.sensors || {};
    const temp = sensors.temperature?.value || "N/A";
    const tempUnit = sensors.temperature?.unit || "°C";
    const vib = sensors.vibration?.value || "N/A";
    const vibUnit = sensors.vibration?.unit || "mm/s RMS";
    const issues = m.detectedIssues || [];
    const aiInsight = m.aiInsight || {};

    // 7A. "Why is it warning / critical?" / "Why is Machine XX failing?"
    if (
      query.includes("why") ||
      query.includes("reason") ||
      query.includes("cause") ||
      query.includes("problem") ||
      query.includes("issue") ||
      query.includes("warning") ||
      query.includes("critical")
    ) {
      if (m.id === "PMP-03") {
        if (lang === 'ta') {
          return `ஸ்லரி பம்ப் 03 (PMP-03) அவசர ஆபத்தில் இருப்பதற்கான காரணங்கள்:\n1. அதிர்வு 7.42 mm/s RMS (அபாய வரம்பு: 5.0 mm/s) ஆக உயர்ந்துள்ளது.\n2. வெப்பநிலை 78.9°C மற்றும் ஒலி அளவு 96.5 dB (கடுமையான இம்பெல்லர் கேவிடேஷன்).\n3. மெக்கானிக்கல் சீலில் அமில கசிவு கண்டறியப்பட்டுள்ளது. அடுத்த 18 மணி நேரத்திற்குள் பம்ப் முழுமையாக பழுதடையும் அபாயம் உள்ளது.`;
        }
        return `⚠️ Root Cause Diagnostic for ${m.name} (${m.id}):\n• Status: ${m.status.toUpperCase()} (Health Score: ${m.healthScore}%)\n• Critical Factors:\n  1. Vibration Spike: ${vib} ${vibUnit} (Threshold: 5.0 mm/s — ISO 10816 Zone D Damage Imminent).\n  2. Thermal Runaway: Thrust bearing temperature at ${temp} ${tempUnit} (Baseline: 45°C).\n  3. Acoustic Cavitation: Severe 96.5 dB acoustic harmonics from suction starvation.\n  4. Mechanical Seal Face Leakage: Imminent toxic acidic fluid ejection hazard.\n• AI Prediction: ${aiInsight.prediction || "Seizure within 18-24 hours."}`;
      }

      if (m.id === "CNC-01") {
        return `⚠️ Diagnostic Reason for ${m.name} (${m.id}):\n• Status: ${m.status} (Health Score: ${m.healthScore}%)\n• Bearing Degradation: Main Spindle Bearing vibration at ${vib} ${vibUnit} (Threshold: 4.5 mm/s) and housing temperature at ${temp} ${tempUnit}.\n• Root Cause: Outer raceway micro-pitting & spalling isolated via 142 Hz FFT acoustic spectrum.\n• Current Draw: Spindle motor drawing 28.6A (+19% above nominal) due to mechanical bearing friction.\n• AI Prediction: Spindle seizure probability 87% within ${m.remainingSafeTime || '3.5 days'}.`;
      }

      if (m.id === "FAN-08") {
        return `⚠️ Diagnostic Reason for ${m.name} (${m.id}):\n• Status: ${m.status} (Health Score: ${m.healthScore}%)\n• 1X Unbalance Vibration: ${vib} ${vibUnit} caused by 42g uneven mineral scale buildup on FRP blade 3.\n• Drive Slippage: V-belt tension slack by 12% causing motor thermal rise to ${temp} ${tempUnit}.`;
      }

      if (m.id === "PRS-05") {
        return `⚠️ Diagnostic Reason for ${m.name} (${m.id}):\n• Status: ${m.status} (Health Score: ${m.healthScore}%)\n• Hydraulic Overheating: Oil temperature at ${temp} ${tempUnit} (Threshold: 68°C) reducing fluid viscosity.\n• Valve Chatter: Proportional relief valve oscillation causing ram tonnage fluctuation.`;
      }

      if (m.id === "CNV-10") {
        return `⚠️ Diagnostic Reason for ${m.name} (${m.id}):\n• Status: ${m.status} (Health Score: ${m.healthScore}%)\n• Tail Pulley Dry Friction: Non-drive side pillow block bearing temperature at ${temp} ${tempUnit} and vibration ${vib} ${vibUnit} due to purged grease deficit.`;
      }

      // Default machine reason
      return `Diagnostic Report for ${m.name} (${m.id}):\n• Status: ${m.status} (Health: ${m.healthScore}%)\n• Telemetry: Temperature ${temp} ${tempUnit}, Vibration ${vib} ${vibUnit}\n• AI Prediction: ${aiInsight.prediction || 'Operating nominal'}\n• Root Causes: ${(aiInsight.reasons || []).join('; ') || (issues[0]?.reason || 'Subsystem parameters within monitored tolerances.')}`;
    }

    // 7B. "What should I do now?" / "How do I fix it?" / "How do I prevent this failure?"
    if (
      query.includes("what should i do") ||
      query.includes("how to fix") ||
      query.includes("how can i fix") ||
      query.includes("how do i fix") ||
      query.includes("what do i do") ||
      query.includes("prevent") ||
      query.includes("action") ||
      query.includes("recommendation") ||
      query.includes("solution") ||
      query.includes("procedure")
    ) {
      if (m.id === "PMP-03") {
        if (lang === 'ta') {
          return `🔧 PMP-03 பழுது நீக்கும் அவசர பாதுகாப்பு நெறிமுறை:\n1. உடனடியாக பம்பை நிறுத்தி (LOTO), மாற்று பம்ப் 03-B க்கு ஓட்டத்தை மாற்றவும்.\n2. இரட்டை அடைப்பு வால்வுகளை பூட்டவும்.\n3. தகுதியான லெவல் 3 மெக்கானிக்கல் பொறியாளர் Burgmann Cartex-DN50 மெக்கானிக்கல் சீல் மற்றும் SKF 7312 பேரிங்கை மாற்ற வேண்டும்.\n4. எச்சரிக்கை: ஆசிட் தெளிக்கும் ஆபத்து உள்ளதால் ஆபரேட்டர்கள் சுயமாக திறக்கக்கூடாது!`;
        }
        return `🔧 Immediate Action & Prevention Protocol for ${m.name} (${m.id}):\n1. EMERGENCY SHUTDOWN: Safely engage Lockout-Tagout (LOTO) key and divert fluid flow to Standby Pump 03-B.\n2. ISOLATION: Close and tag suction/discharge isolation valves to isolate acidic slurry.\n3. OVERHAUL: Certified Level 3 Maintenance Engineer must replace the Burgmann Cartex-DN50 mechanical seal cartridge and SKF 7312 BECBM thrust bearing set.\n4. ESTIMATED DOWNTIME: 5–8 Hours.\n5. SAFETY NOTICE: High chemical spray hazard. Operators are strictly prohibited from opening the casing.`;
      }

      if (m.id === "CNC-01") {
        return `🔧 Recommended Maintenance Procedure for ${m.name} (${m.id}):\n1. SHORT-TERM: Reduce spindle cutting feed rate by 15% to mitigate thermal drift until shift completion.\n2. SCHEDULED OVERHAUL: Lockout-Tagout spindle drive, demount tool holder, and replace with NSK 7014C Ceramic Hybrid Spindle Bearings.\n3. LUBRICATION: Apply 50g Kluber Isoflex NBU 15 high-speed grease and verify spindle runout within 0.003 mm.\n4. ESTIMATED REPAIR TIME: 4.5 Hours (Assigned to Karthik Pandian, Lead Engineer).`;
      }

      if (m.id === "FAN-08") {
        return `🔧 Remediation Protocol for ${m.name} (${m.id}):\n1. Lock out motor power switch.\n2. Pressure-wash FRP aerofoil blades to remove 42g mineral scaling.\n3. Perform laser pulley alignment and retension V-belts to factory torque.\n4. Rebalance impeller dynamically to restore vibration below 1.6 mm/s.`;
      }

      if (m.id === "PRS-05") {
        return `🔧 Recommended Action for ${m.name} (${m.id}):\n1. Inspect hydraulic oil chiller radiator fins and remove dust obstructions.\n2. Replace return line 10-micron filter element.\n3. Top up ISO VG 46 anti-wear fluid and recalibrate proportional relief valve setpoint.`;
      }

      if (m.id === "CNV-10") {
        return `🔧 Operator Action for ${m.name} (${m.id}):\n1. Stop conveyor belt during scheduled shift break.\n2. Purge old grease and pump 40g NLGI Grade 2 lithium complex grease into tail pulley pillow blocks.\n3. Can be safely completed by line operator in 30 minutes without full engineering overhaul.`;
      }

      // Default prevention
      return `Recommended Protocol for ${m.name} (${m.id}):\n• AI Prevention Protocol: ${aiInsight.preventionProtocol || 'Perform routine inspection during shift handover.'}\n• Action: ${issues[0]?.recommendedAction || 'Maintain standard ISO inspection schedule.'}\n• Estimated Fix Time: ${m.estimatedRepairDuration || '1-2 Hours'}`;
    }

    // 7C. "What parts are required?"
    if (query.includes("part") || query.includes("spare") || query.includes("component") || query.includes("replace")) {
      if (m.id === "PMP-03") {
        return `📦 Required Spare Parts for ${m.id} (${m.name}):\n1. Mechanical Seal Cartridge (Burgmann Cartex-DN50)\n2. SKF 7312 BECBM Angular Contact Bearing Set (x2)\n3. EPDM Casing O-Ring Kit #94\n4. Food-grade Synthetic Gear Oil 5L`;
      }
      if (m.id === "CNC-01") {
        return `📦 Required Spare Parts for ${m.id} (${m.name}):\n1. Ceramic Hybrid Spindle Bearings (NSK 7014C P4 matched pair)\n2. Kluber Isoflex NBU 15 High-Speed Grease (50g tube)\n3. Spindle Belleville Spring Washers (Pack of 12)`;
      }
      if (m.id === "FAN-08") {
        return `📦 Required Spare Parts for ${m.id} (${m.name}):\n1. Gates B-Section Industrial V-Belts (Set of 3)\n2. Dynamic Balancing Clip Weights (10g - 50g)\n3. Pillow block grease seals`;
      }
      return `Spare parts inquiry for ${m.name} (${m.id}): Components currently inspected include ${(m.components || []).map(c => c.name).join(', ')}. Standard consumable items available in plant tool crib.`;
    }

    // 7D. General Machine Status / Telemetry Response for Target Machine
    if (lang === 'ta') {
      return `இயந்திரம் ${m.name} (${m.id}):\n• நிலை: ${m.status}\n• நல மதிப்பீடு (Health Score): ${m.healthScore}%\n• வெப்பநிலை: ${temp} ${tempUnit}\n• அதிர்வு: ${vib} ${vibUnit}\n• இருப்பிடம்: ${m.location}\n• AI கணிப்பு: ${aiInsight.prediction || 'சீரான இயக்கம்'}`;
    }
    if (lang === 'hi') {
      return `मशीन ${m.name} (${m.id}):\n• स्थिति: ${m.status}\n• स्वास्थ्य स्कोर: ${m.healthScore}%\n• तापमान: ${temp} ${tempUnit}\n• कंपन: ${vib} ${vibUnit}\n• स्थान: ${m.location}\n• AI पूर्वानुमान: ${aiInsight.prediction || 'सामान्य परिचालन'}`;
    }
    return `📊 Machine Intelligence Report — ${m.name} (${m.id}):\n• Status: ${m.status.toUpperCase()} (Health Score: ${m.healthScore}% | Risk: ${m.riskLevel})\n• Telemetry: Temperature ${temp} ${tempUnit} | Vibration ${vib} ${vibUnit} | Current ${sensors.current?.value || 0} ${sensors.current?.unit || 'A'}\n• Location: ${m.location} (Operation: ${m.currentOperation})\n• Assigned Operator: ${m.assignedOperator || 'Duty Operator'}\n• Safe Runtime Remaining: ${m.remainingSafeTime || 'Nominal'}\n• AI Diagnostic: ${aiInsight.prediction || 'Operating within standard tolerances.'}`;
  }

  // 8. GENERAL KNOWLEDGE / VIBRATION / LOTO / FIX MYSELF
  if (query.includes("fix myself") || query.includes("myself") || query.includes("operator")) {
    return langData.questions["can i fix this myself"] || fallbackLang.questions["can i fix this myself"];
  }
  if (query.includes("vibration") || query.includes("rms") || query.includes("fft")) {
    return langData.questions["what does vibration warning mean"] || fallbackLang.questions["what does vibration warning mean"];
  }
  if (query.includes("loto") || query.includes("lockout") || query.includes("safety rule")) {
    return langData.safetyWarning || fallbackLang.safetyWarning;
  }
  if (query.includes("digital twin") || query.includes("3d") || query.includes("cad")) {
    return `The ARAN Digital Twin provides real-time 3D telemetry visualization for all 12 plant machines. You can inspect exploded component views, X-ray internal bearings, rotate 360°, and view live sensor heatmaps mapped directly onto machine coordinate frames.`;
  }

  // 9. GENERAL CONTEXTUAL FALLBACK
  if (lang === 'ta') {
    return `உங்கள் கேள்வியை புரிந்துகொண்டேன். தொழிற்சாலை இயந்திரங்களின் நிலை ("Machine 03 நிலை"), பராமரிப்பு தேவை ("எந்த இயந்திரங்களுக்கு பராமரிப்பு தேவை?"), அல்லது தொழிலாளர் பாதுகாப்பு ("CAM-03 எச்சரிக்கை") குறித்து நீங்கள் என்னிடம் கேட்கலாம்.`;
  }
  if (lang === 'hi') {
    return `मैंने आपके प्रश्न को समझ लिया है। आप मुझसे किसी भी मशीन की स्थिति ("मशीन 03 की स्थिति"), रखरखाव योजना ("किन मशीनों में मेंटेनेंस चाहिए?"), या सीसीटीवी सुरक्षा ("CAM-03 अलर्ट") के बारे में पूछ सकते हैं।`;
  }
  return `I understand your query regarding ARAN plant operations. You can ask me about:\n• Machine Telemetry & Diagnostics (e.g. "What is Machine 03 status?" or "Why is CNC-01 showing a warning?")\n• Maintenance Work Orders (e.g. "Which machines need maintenance?" or "What parts are required?")\n• Worker Safety & CCTV (e.g. "Is there any worker safety alert?" or "What happened in CAM-03?")\n• Action Steps (e.g. "What should I do now?" or "How can I fix it?")`;
}

