/* ===== OmegaDev content file =====
   Project screenshots: assets/projects/ folder එකට දාලා, shots:[...] list එකේ file names add කරන්න (කීයක් වුණත් හරි).
   පළවෙනි screenshot එක project card එකේ cover එක විදිහට සහ folder එකෙන් උඩට පොප් වෙනවා.
   GitHub එකේ මේ file එක edit කරලා projects / certificates add කරන්න.
   shot  = assets/projects/ ඇතුළේ screenshot file name (folder pop-up + project card දෙකටම use වෙනවා)
   img   = assets/certificates/ ඇතුළේ certificate photo file name
   Photo නැත්නම් emoji / placeholder එකක් පෙන්නනවා. */
window.SITE = {
  projects: [
    { tag:"01 · DEVELOPER PLATFORM", icon:"🗄️", shot:"devvault.png", title:"DevVault", shots:["devvault-1.jpg","devvault-2.jpg"], desc:"A developer productivity platform with project management, tasks, notes, snippets, GitHub integration and AI workspace features.", tags:["Tasks","Notes","Snippets","AI workspace"], link:"https://github.com/ioshandev/DevVault", label:"View on GitHub" },
    { tag:"02 · AI WEBSITE STUDIO", icon:"⚒️", shot:"pixelforge.png", title:"PixelForge", shots:["pixelforge-1.jpg","pixelforge-2.jpg"], desc:"An AI Website Studio focused on generating, editing, previewing and exporting websites.", tags:["Generate","Edit","Preview","Export"], link:"https://github.com/ioshandev/PixelForge", label:"View on GitHub" },
    { tag:"03 · TELEGRAM BOT", icon:"📥", shot:"savemate.png", title:"SaveMate", shots:["savemate-1.jpg","savemate-2.jpg"], desc:"A Telegram media downloader bot project with a Python-based backend.", tags:["Python","Telegram Bot"], link:"https://github.com/ioshandev/SaveMate", label:"View on GitHub" },
    { tag:"04 · LIVE BOT", icon:"🤖", shot:"coach-supu-bot.png", title:"Coach Supu Bot", shots:["coach-supu-bot-1.jpg","coach-supu-bot-2.jpg"], desc:"A Telegram study tracker that keeps you on schedule inside chat.", tags:["Telegram","Study tracker"], link:"https://t.me/Coach_Supu_bot", label:"Open bot" },
    { tag:"05 · LIVE APP", icon:"🎓", shot:"al-coach-2027.png", title:"A/L 2027 Coach", shots:["al-coach-2027-1.jpg","al-coach-2027-2.jpg"], desc:"Study app with exam countdown, habits, focus timer and marks analytics.", tags:["Countdown","Habits","Analytics"], link:"https://ioshandev.github.io/al-coach-v3/", label:"Open app" },
    { tag:"06 · LIVE DASHBOARD", icon:"📊", shot:"al-dashboard-2026.png", title:"A/L 2026 Dashboard", shots:["al-dashboard-2026-1.jpg","al-dashboard-2026-2.jpg"], desc:"A personal dashboard to track class marks and daily discipline.", tags:["Marks","Discipline"], link:"https://ioshandev.github.io/al-coach-v2/", label:"Open dashboard" }
  ],
  certs: [
    { title:"O/L Results", sub:"9 A passes · 2023", img:"ol-results.jpg" },
    { title:"Grade 5 Scholarship", sub:"177 marks · 2017", img:"scholarship.jpg" },
    { title:"A/L Physical Science", sub:"Badulla Central College · 2026", img:"al-certificate.jpg" }
  ]
};
