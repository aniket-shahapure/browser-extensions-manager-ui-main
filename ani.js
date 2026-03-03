console.log("aniket");

arr = [
  {
    title: "DevLens",
    para: "Quickly inspect page layouts and visualize element boundaries.",
    isSwitch: true,
    id: "list_0",
    img: "./assets/images/logo-devlens.svg",
    imgBgColor: "whate",
  },
  {
    title: "StyleSpy",
    para: "Instantly analyze and copy CSS from any webpage element.",
    isSwitch: true,
    id: "list_1",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-style-spy.svg",
    imgBgColor: "whate",
  },
  {
    title: "SpeedBoost",
    para: "Optimizes browser resource usage to accelerate page loading.",
    isSwitch: true,
    id: "list_2",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-speed-boost.svg",
    imgBgColor: "whate",
  },
  {
    title: "jsonwizard",
    para: "Formats, validates, and prettifies JSON responses in-browser.",
    isSwitch: true,
    id: "list_3",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-json-wizard.svg",
    imgBgColor: "whate",
  },
  {
    title: "TabMaster Pro",
    para: "Organizes browser tabs into groups and sessions.",
    isSwitch: true,
    id: "list_4",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-tab-master-pro.svg",
    imgBgColor: "whate",
  },
  {
    title: "ViewportBuddy",
    para: "Simulates various screen resolutions directly within the browser.",
    isSwitch: true,
    id: "list_5",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-viewport-buddy.svg",
    imgBgColor: "whate",
  },
  {
    title: "markup Notes",
    para: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isSwitch: true,
    id: "list_6",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-markup-notes.svg",
    imgBgColor: "whate",
  },
  {
    title: "GridGuide",
    para: "Overlay customizable grids and alignment guides on any webpage.",
    isSwitch: true,
    id: "list_7",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-grid-guides.svg",
    imgBgColor: "whate",
  },
  {
    title: "Palette Picker",
    para: "Instantly extracts color palettes from any webpage.",
    isSwitch: true,
    id: "list_8",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-palette-picker.svg",
    imgBgColor: "whate",
  },
  {
    title: "LinkChecker",
    para: "Scans and highlights broken links on any page.",
    isSwitch: false,
    id: "list_9",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-link-checker.svg",
    imgBgColor: "whate",
  },
  {
    title: "DOM Snapshot",
    para: "Capture and export DOM structures quickly.",
    isSwitch: true,
    id: "list_10",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-dom-snapshot.svg",
    imgBgColor: "whate",
  },
  {
    title: "ConsolePlus",
    para: "Enhanced developer console with advanced filtering and logging.",
    isSwitch: true,
    id: "list_11",
    img: "/browser-extensions-manager-ui-main/assets/images/logo-console-plus.svg",
    imgBgColor: "whate",
  },
];

function selectId(){
  document.getElementById("body").style.backgroundColor="hsl(227, 75%, 14%)";
  document.getElementById("heading-co").style.backgroundColor="hsl(226, 11%, 37%)";
  document.getElementById("sun").style.backgroundColor="hsl(0, 0%, 78%)";
  document.getElementById("sub-moon").style.display="none";
  document.getElementById("sun").style.display="flex";
  document.getElementById("ex-sub").style.color="white";
  document.getElementById("active").style.backgroundColor="hsl(226, 11%, 37%)";
  document.getElementById("all").style.backgroundColor="hsl(226, 11%, 37%)";
  document.getElementById("inactive").style.backgroundColor="hsl(226, 11%, 37%)";
  document.getElementById("active").style.color="white";
  document.getElementById("all").style.color="white";
  document.getElementById("inactive").style.color="white";
  arr.forEach((card)=>{
    let ca=card.id;
    
    console.log(ca);
    // document.getElementById(ca).style.backgroundColor="hsl(226, 11%, 37%)";
    // document.querySelectorAll(".devlens-heding").style.color="white";

    
  });
  

}

function toggle(type) {
  const cards = document.querySelectorAll(".devlens");

  // console.log(cards);

  arr.forEach((item) => {
    const status = item.isSwitch;
    console.log(status, item.id);

    // console.log(status,type);
    const card = document.getElementById(item.id);
    // console.log(card);
    if (type === "all") {
      card.style.display = "block";
    } else if (status && type == "on") {
      card.style.display = "block";
    } else if (!status && type == "off") {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// }
// toggle();
// setTimeout(() => {
//   toggle("active");
// }, 5000);

function makeBody(arr) {
  let body = "";
  for (let i = 0; i < arr.length; i++) {
    body += `
       <div class="devlens" style="background-color:${arr[i].imgBgColor}" id="${arr[i].id}">
            <div class="devlens-sub">
               <img src="${arr[i].img}" 
                
               />
              <div class="devlens-heding">
                <h3 id="h" class="hr">${arr[i].title}</h3>
                <p>
                  ${arr[i].para}
                </p>
              </div>
             </div>
             <div class="buttom">
              <button>Remove</button>
              <label class="switch">
              <input type="checkbox" ${arr[i].isSwitch ? "checked" : ""} onclick="toggleCheckbox(${i})">
              <span class="slider round"></span>
            </div>

        </div>
          
      
      
      `;
  }

  // console.log(root);
  root.innerHTML = body;
}

makeBody(arr);

function toggleCheckbox(i) {
  arr[i].isSwitch = !arr[i].isSwitch;
}
