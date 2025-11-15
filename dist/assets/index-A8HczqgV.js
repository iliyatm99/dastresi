(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))e(t);new MutationObserver(t=>{for(const l of t)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&e(a)}).observe(document,{childList:!0,subtree:!0});function p(t){const l={};return t.integrity&&(l.integrity=t.integrity),t.referrerPolicy&&(l.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?l.credentials="include":t.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function e(t){if(t.ep)return;t.ep=!0;const l=p(t);fetch(t.href,l)}})();async function f(){let o=[];try{let p=await(await fetch("https://iliyatm99.github.io/json/db.json")).json();console.log(p),o=p["head-text"].map(e=>e.id===1?` <div
                class="head-text desktop:w-[25%] desktop:h-full desktop:text-[12px] desktop:flex desktop:items-center desktop:justify-center"
              >
                <h3
                  class="desktop:font-shabnam desktop:text-[14px] desktop:text-[#A3A3A3] desktop:font-medium desktop:hover:text-black desktop:transition-all desktop:duration-300 desktop:ease-linear desktop:cursor-pointer"
                >
                  ${e.name}
                </h3>
              </div>`:` <div
                class="head-text desktop:w-[20%] desktop:h-full desktop:text-[12px] desktop:flex desktop:items-center desktop:justify-center"
              >
                <h3
                  class="desktop:font-shabnam desktop:text-[14px] desktop:text-[#A3A3A3] desktop:font-medium desktop:hover:text-black desktop:transition-all desktop:duration-300 desktop:ease-linear desktop:cursor-pointer"
                >
                  ${e.name}
                </h3>
              </div>`),document.querySelector(".head-texts").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function h(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).desktopmenu.map(e=>{if(e.id===1)return`<li
                class="desktop:relative desktop:group  desktop:h-full"
              >
                <a
                  href="#"
                  class="desktop:w-[50%] desktop:h-full desktop:flex desktop:items-center desktop:justify-center desktop:text-[14px] text-[#FE5F55] border-b-4 border-[#FE5F55] desktop:font-shabnam"
                >
                  ${e.name}
                </a>
              </li>`;if(e.id===2)return`<li class="desktop:relative group  desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:font-shabnam desktop:text-[13.5px] desktop:h-full desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="desktop:w-5 desktop:h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="absolute desktop:top-full desktop:right-0 desktop:hidden desktop:pt-[16px]  desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                 ${e.dropdown.map(t=>t.id===21||t.id===22||t.id===24||t.id===28||t.id===29||t.id===210||t.id===211?`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
          >${t.name}</a
        >
      </li> `:`<li class="relative group/item desktop:w-full desktop:flex">
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:justify-between desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500 group"
        >
          ${t.name}
          <svg
            fill="#000000"
            width="20px"
            height="20px"
            viewBox="0 0 1024 1024"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                d="M604.7 759.2l61.8-61.8L481.1 512l185.4-185.4-61.8-61.8L357.5 512z"
              ></path>
            </g>
          </svg>
        </a>

        <!-- زیرمنوی سطح دوم -->
        <ul
          class="desktop:absolute desktop:w-full desktop:h-auto desktop:top-0 desktop:right-full desktop:hidden desktop:group-hover/item:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:rounded z-60"
        >
         ${t.dropdowndown.map(l=>`<li>
            <a
              href="#"
              class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500 desktop:pr-[8px]"
            >
              ${l.name}
            </a>
          </li>`).join(" ")}
        </ul>
      </li>
                      `).join(" ")}
                </ul>
              </li>`;if(e.id===3)return`<li class="desktop:relative group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:text-[13.5px] desktop:font-shabnam desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="w-5 h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="desktop:absolute desktop:top-full desktop:right-0 desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                ${e.dropdown.map(t=>`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
        >
         ${t.name}</a
        >
      </li>`).join(" ")}
                 
                </ul>
              </li>`;if(e.id===4)return`<li class="desktop:relative group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:text-[13.5px] desktop:font-shabnam desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="w-5 h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="desktop:absolute desktop:top-full desktop:right-0 desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                ${e.dropdown.map(t=>`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
        >
         ${t.name}</a
        >
      </li>`).join(" ")}
                 
                </ul>
              </li>`;if(e.id===5)return`<li class="desktop:relative group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:text-[13.5px] desktop:font-shabnam desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="w-5 h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="desktop:absolute desktop:top-full desktop:right-0 desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                ${e.dropdown.map(t=>`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
        >
         ${t.name}</a
        >
      </li>`).join(" ")}
                 
                </ul>
              </li>`;if(e.id===6)return`<li class="desktop:relative group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:text-[13.5px] desktop:font-shabnam desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="w-5 h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="desktop:absolute desktop:top-full desktop:right-0 desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                ${e.dropdown.map(t=>`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] pr-[16px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
        >
         ${t.name}</a
        >
      </li>`).join(" ")}
                 
                </ul>
              </li>`;if(e.id===7)return`<li class="desktop:relative group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:font-shabnam desktop:text-[13.5px] desktop:h-full desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="desktop:w-5 desktop:h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="absolute desktop:top-full desktop:left-[20%] desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:w-[350px] desktop:z-50"
                >
                 ${e.dropdown.map(t=>t.id===71||t.id===73||t.id===74||t.id===75||t.id===76||t.id===77||t.id===78?`<li>
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white pr-[16px] desktop:h-[40px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
          >${t.name}</a
        >
      </li> `:`<li class="relative group/item desktop:w-full desktop:flex">
        <a
          href="#"
          class="desktop:flex desktop:items-center desktop:justify-between desktop:w-full pr-[16px] desktop:bg-white desktop:h-[40px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500 group"
        >
          ${t.name}
          <svg
            fill="#000000"
            width="20px"
            height="20px"
            viewBox="0 0 1024 1024"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              <path
                d="M604.7 759.2l61.8-61.8L481.1 512l185.4-185.4-61.8-61.8L357.5 512z"
              ></path>
            </g>
          </svg>
        </a>

        <!-- زیرمنوی سطح دوم -->
        <ul
          class="desktop:absolute desktop:w-full desktop:h-auto desktop:top-0 desktop:right-full desktop:hidden desktop:group-hover/item:flex desktop:flex-col desktop:bg-white desktop:shadow-lg desktop:rounded z-60"
        >
         ${t.dropdowndown.map(l=>`<li>
            <a
              href="#"
              class="desktop:flex desktop:items-center desktop:w-full desktop:bg-white desktop:h-[40px] desktop:text-[14px] desktop:text-gray-500 desktop:font-shabnam desktop:hover:bg-gray-200 desktop:hover:text-blue-500 desktop:pr-[8px]"
            >
              ${l.name}
            </a>
          </li>`).join(" ")}
        </ul>
      </li>
                      `).join(" ")}
                </ul>
              </li>`;if(e.id===8)return`<li class="group desktop:w-fit desktop:h-full">
                <a
                  href="#"
                  class="desktop:w-full desktop:text-[13.5px] desktop:h-full desktop:font-shabnam desktop:flex desktop:items-center desktop:justify-between desktop:text-gray-500 desktop:hover:border-b-4 desktop:border-[#FE5F55] desktop:hover:text-[#FE5F55] group"
                >
                  <h3>${e.name}</h3>
                  <svg
                    class="w-5 h-5 stroke-current"
                    width="30px"
                    height="30px"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      id="chevron-bottom"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                      <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                    </g>
                  </svg>
                </a>

                <!-- زیرمنوی سطح اول -->
                <ul
                  class="desktop:absolute desktop:top-full desktop:right-0 desktop:border desktop:border-gray-100 desktop:shadow-2xl desktop:hidden desktop:pt-[16px] desktop:group-hover:flex desktop:flex-col desktop:bg-white desktop:w-full desktop:z-50"
                >
                  <div
                    class="top-brands desktop:flex desktop:flex-row desktop:w-full desktop:items-center desktop:justify-between"
                  >
                    <div
                      class="desktop:flex desktop:flex-col desktop:w-[25%] desktop:items-center desktop:justify-center desktop:border-l-2 desktop:border-gray-200 desktop:border-b-2 desktop:p-[4px]"
                    >
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >هایلو</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Haylou</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >دای هارد</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Die Hard</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >اسکال کندی</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >SkullCandy</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >اپل</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Apple</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >کملیون</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Camelion</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >کلومن پلاس</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Koluman Plus</span
                        >
                      </div>
                    </div>
                    <div
                      class="desktop:flex desktop:flex-col desktop:w-[25%] desktop:items-center desktop:justify-center desktop:border-l-2 desktop:border-gray-200 desktop:border-b-2 desktop:p-[4px]"
                    >
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >یسیدو</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >yesido</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >نزتک</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Naztech</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >پرووان</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >ProOne</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >ال دی نیو</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Ldnio</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >دوراسل</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Duracell</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >سومو</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Somo</span
                        >
                      </div>
                    </div>
                    <div
                      class="desktop:flex desktop:flex-col desktop:w-[25%] desktop:items-center desktop:justify-center desktop:border-l-2 desktop:border-gray-200 desktop:border-b-2 desktop:p-[4px]"
                    >
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >بیسوس</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Baseus</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >بویا</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Boya</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >مک دودو</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Mcdodo</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >پاورولوژی</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Powerology</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >راوپاور</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Ravpower</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >آکی</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Aukey</span
                        >
                      </div>
                    </div>
                    <div
                      class="desktop:flex desktop:flex-col desktop:w-[25%] desktop:items-center desktop:justify-center desktop:border-l-2 desktop:border-gray-200 desktop:border-b-2 desktop:p-[4px]"
                    >
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >انکر</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Anker</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >آینوبن
                        </span>
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >inoben</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam">
                          مومکس</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Momax</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >وسترن دیجیتال</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Western Digital</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >شیائومی</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Xiaomi</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >پاناسونیک</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Panasonic
                        </span>
                      </div>
                    </div>
                    <div
                      class="desktop:flex desktop:flex-col desktop:w-[25%] desktop:items-center desktop:justify-center desktop:border-l-2 desktop:border-gray-200 desktop:border-b-2 desktop:p-[4px]"
                    >
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >نیکین</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Neekin</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >پایونیر</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >pioneer</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >جی پی</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >GP</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >ای فورتک</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >A4tech</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >وان مور</span
                        >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >1more</span
                        >
                      </div>
                      <div
                        class="desktop:w-full desktop:h-[40px] desktop:flex desktop:flex-row desktop:justify-between desktop:items-center desktop:hover:bg-gray-200 desktop:hover:text-blue-500"
                      >
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >مکسل
                        </span>
                        <span class="desktop:text-[13px] desktop:font-shabnam"
                          >Maxell</span
                        >
                      </div>
                    </div>
                  </div>
                  <div
                    class="bottom-brands desktop:w-full desktop:h-[60px] desktop:flex desktop:items-center desktop:pr-[10px]"
                  >
                    <a
                      href="#"
                      class="desktop:h-full desktop:w-fit desktop:flex desktop:items-center desktop:gap-[5px] desktop:text-[#FE5F55] desktop:hover:text-blue-500"
                    >
                      <h3 class="desktop:font-shabnam desktop:text-[14px]">
                        مشاهده دیگر برندها
                      </h3>
                      <svg
                        class="w-5 h-5 stroke-current"
                        width="30px"
                        height="30px"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g
                          id="chevron-bottom"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="16" y1="20.5" x2="7" y2="11.5"></line>
                          <line x1="25" y1="11.5" x2="16" y2="20.5"></line>
                        </g>
                      </svg>
                    </a>
                  </div>
                </ul>
              </li>`}),document.querySelector(".father-ul").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function k(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json())["mobilemenu-colaps"].map(e=>{if(e.id===2)return` <div class="collapse collapse-arrow w-full">
                  <input type="checkbox" id="parent-collapse" />
                  <label
                    for="parent-collapse"
                    class="collapse-title text-[16px] font-shabnam cursor-pointer"
                  >
                    ${e.name}
                  </label>
                  <div
                    class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
                  >
                   ${e.dropdown.map(t=>{if(t.id===2121)return`<div
                      class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
                    >
                      <h3
                        class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
                      >
                        ${t.name}
                      </h3>
                      <svg
                        viewBox="-4.5 0 20 20"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        fill="#000000"
                        class="w-[15px] h-[15px]"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <title>arrow_left [#335]</title>
                          <desc>Created with Sketch.</desc>
                          <defs></defs>
                          <g
                            id="Page-1"
                            stroke="none"
                            stroke-width="1"
                            fill="none"
                            fill-rule="evenodd"
                          >
                            <g
                              id="Dribbble-Light-Preview"
                              transform="translate(-345.000000, -6679.000000)"
                              fill="#A3A3A3"
                            >
                              <g
                                id="icons"
                                transform="translate(56.000000, 160.000000)"
                              >
                                <path
                                  d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                                  id="arrow_left-[#335]"
                                ></path>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>`;if(t.id===21||t.id===22||t.id===24||t.id===28||t.id===29||t.id===210||t.id===211)return`<div
                      class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
                    >
                      <h3
                        class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
                      >
                       ${t.name}
                      </h3>
                    </div>`;if(t.id===23)return`<div class="w-full max-w-md mx-auto cursor-pointer">
        <div class="relative">
          <input type="checkbox" id="accordion-1" class="peer hidden" />
          <label
            for="accordion-1"
            class="w-full h-[53px] flex gap-x-[5px] items-center cursor-pointer select-none py-0 px-0"
          >
            <h3
              class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
            >
             ${t.name}
            </h3>
            <svg
              class="ml-auto w-4 h-4 text-[rgba(0, 0, 0, .87)] transition-transform duration-300 peer-checked:rotate-[-135deg]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <div
            class="overflow-hidden max-h-0 peer-checked:max-h-40 border-r-2 border-red-500 bg-gray-100 pr-[10px] flex flex-col justify-center items-start"
          >
           ${t.dropdowndown.map(l=>l.id===212121?` <div class="w-full h-[60px] flex flex-row items-center gap-x-[5px]">
              <h3
                class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
              >
                ${l.name}
              </h3>
              <svg
                viewBox="-4.5 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                fill="#000000"
                class="w-[15px] h-[15px]"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>arrow_left [#335]</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                  >
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-345.000000, -6679.000000)"
                      fill="#A3A3A3"
                    >
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        <path
                          d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                          id="arrow_left-[#335]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>`:`<span
              class="w-fit h-[40px] text-[14px] font-shabnam text-[rgba(0, 0, 0, .87)]"
            >
            ${l.name}
            </span>`).join(" ")}
          </div>
        </div>
                            </div>`;if(t.id===25)return`<div class="w-full max-w-md mx-auto cursor-pointer">
        <div class="relative">
          <input type="checkbox" id="accordion-2" class="peer hidden" />
          <label
            for="accordion-2"
            class="w-full h-[53px] flex gap-x-[5px] items-center cursor-pointer select-none py-0 px-0"
          >
            <h3
              class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
            >
             ${t.name}
            </h3>
            <svg
              class="ml-auto w-4 h-4 text-[rgba(0, 0, 0, .87)] transition-transform duration-300 peer-checked:rotate-[-135deg]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <div
            class="overflow-hidden max-h-0 peer-checked:max-h-600 border-r-2 border-red-500 bg-gray-100 pr-[10px] flex flex-col justify-center items-start"
          >
           ${t.dropdowndown.map(l=>l.id===252525?` <div class="w-full h-[60px] flex flex-row items-center gap-x-[5px]">
              <h3
                class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
              >
                ${l.name}
              </h3>
              <svg
                viewBox="-4.5 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                fill="#000000"
                class="w-[15px] h-[15px]"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>arrow_left [#335]</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                  >
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-345.000000, -6679.000000)"
                      fill="#A3A3A3"
                    >
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        <path
                          d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                          id="arrow_left-[#335]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>`:`<span
              class="w-fit h-[40px] text-[14px] font-shabnam text-[rgba(0, 0, 0, .87)]"
            >
            ${l.name}
            </span>`).join(" ")}
          </div>
        </div>
                            </div>`;if(t.id===26)return`<div class="w-full max-w-md mx-auto cursor-pointer">
        <div class="relative">
          <input type="checkbox" id="accordion-3" class="peer hidden" />
          <label
            for="accordion-3"
            class="w-full h-[53px] flex gap-x-[5px] items-center cursor-pointer select-none py-0 px-0"
          >
            <h3
              class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
            >
             ${t.name}
            </h3>
            <svg
              class="ml-auto w-4 h-4 text-[rgba(0, 0, 0, .87)] transition-transform duration-300 peer-checked:rotate-[-135deg]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <div
            class="overflow-hidden max-h-0 peer-checked:max-h-600 border-r-2 border-red-500 bg-gray-100 pr-[10px] flex flex-col justify-center items-start"
          >
           ${t.dropdowndown.map(l=>l.id===262626?` <div class="w-full h-[60px] flex flex-row items-center gap-x-[5px]">
              <h3
                class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
              >
                ${l.name}
              </h3>
              <svg
                viewBox="-4.5 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                fill="#000000"
                class="w-[15px] h-[15px]"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>arrow_left [#335]</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                  >
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-345.000000, -6679.000000)"
                      fill="#A3A3A3"
                    >
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        <path
                          d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                          id="arrow_left-[#335]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>`:`<span
              class="w-fit h-[40px] text-[14px] font-shabnam text-[rgba(0, 0, 0, .87)]"
            >
            ${l.name}
            </span>`).join(" ")}
          </div>
        </div>
                            </div>`;if(t.id===27)return`<div class="w-full max-w-md mx-auto cursor-pointer">
        <div class="relative">
          <input type="checkbox" id="accordion-4" class="peer hidden" />
          <label
            for="accordion-4"
            class="w-full h-[53px] flex gap-x-[5px] items-center cursor-pointer select-none py-0 px-0"
          >
            <h3
              class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
            >
             ${t.name}
            </h3>
            <svg
              class="ml-auto w-4 h-4 text-[rgba(0, 0, 0, .87)] transition-transform duration-300 peer-checked:rotate-[-135deg]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <div
            class="overflow-hidden max-h-0 peer-checked:max-h-600 border-r-2 border-red-500 bg-gray-100 pr-[10px] flex flex-col justify-center items-start"
          >
           ${t.dropdowndown.map(l=>l.id===272727?` <div class="w-full h-[60px] flex flex-row items-center gap-x-[5px]">
              <h3
                class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
              >
                ${l.name}
              </h3>
              <svg
                viewBox="-4.5 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                fill="#000000"
                class="w-[15px] h-[15px]"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>arrow_left [#335]</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                  >
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-345.000000, -6679.000000)"
                      fill="#A3A3A3"
                    >
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        <path
                          d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                          id="arrow_left-[#335]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>`:`<span
              class="w-fit h-[40px] text-[14px] font-shabnam text-[rgba(0, 0, 0, .87)]"
            >
            ${l.name}
            </span>`).join(" ")}
          </div>
        </div>
                            </div>`}).join(" ")}
                </div>`;if(e.id===3)return`<div class="collapse collapse-arrow w-full">
    <input type="checkbox" id="parent-collapse" />
    <label
      for="parent-collapse"
      class="collapse-title text-[16px] font-shabnam cursor-pointer"
    >
      ${e.name}
    </label>
    <div
      class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
    >
     ${e.dropdown.map(t=>t.id===3131?`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
        >
          ${t.name}
        </h3>
        <svg
          viewBox="-4.5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          fill="#000000"
          class="w-[15px] h-[15px]"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>arrow_left [#335]</title>
            <desc>Created with Sketch.</desc>
            <defs></defs>
            <g
              id="Page-1"
              stroke="none"
              stroke-width="1"
              fill="none"
              fill-rule="evenodd"
            >
              <g
                id="Dribbble-Light-Preview"
                transform="translate(-345.000000, -6679.000000)"
                fill="#A3A3A3"
              >
                <g id="icons" transform="translate(56.000000, 160.000000)">
                  <path
                    d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                    id="arrow_left-[#335]"
                  ></path>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>`:`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
         ${t.name}
        </h3>
      </div>`).join(" ")} 
    </div>
  </div>`;if(e.id===4)return`<div class="collapse collapse-arrow w-full">
    <input type="checkbox" id="parent-collapse" />
    <label
      for="parent-collapse"
      class="collapse-title text-[16px] font-shabnam cursor-pointer"
    >
      ${e.name}
    </label>
    <div
      class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
    >
     ${e.dropdown.map(t=>t.id===4141?`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
        >
          ${t.name}
        </h3>
        <svg
          viewBox="-4.5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          fill="#000000"
          class="w-[15px] h-[15px]"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>arrow_left [#335]</title>
            <desc>Created with Sketch.</desc>
            <defs></defs>
            <g
              id="Page-1"
              stroke="none"
              stroke-width="1"
              fill="none"
              fill-rule="evenodd"
            >
              <g
                id="Dribbble-Light-Preview"
                transform="translate(-345.000000, -6679.000000)"
                fill="#A3A3A3"
              >
                <g id="icons" transform="translate(56.000000, 160.000000)">
                  <path
                    d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                    id="arrow_left-[#335]"
                  ></path>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>`:`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
         ${t.name}
        </h3>
      </div>`).join(" ")} 
    </div>
  </div>`;if(e.id===5)return`<div class="collapse collapse-arrow w-full">
    <input type="checkbox" id="parent-collapse" />
    <label
      for="parent-collapse"
      class="collapse-title text-[16px] font-shabnam cursor-pointer"
    >
      ${e.name}
    </label>
    <div
      class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
    >
     ${e.dropdown.map(t=>t.id===5151?`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
        >
          ${t.name}
        </h3>
        <svg
          viewBox="-4.5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          fill="#000000"
          class="w-[15px] h-[15px]"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>arrow_left [#335]</title>
            <desc>Created with Sketch.</desc>
            <defs></defs>
            <g
              id="Page-1"
              stroke="none"
              stroke-width="1"
              fill="none"
              fill-rule="evenodd"
            >
              <g
                id="Dribbble-Light-Preview"
                transform="translate(-345.000000, -6679.000000)"
                fill="#A3A3A3"
              >
                <g id="icons" transform="translate(56.000000, 160.000000)">
                  <path
                    d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                    id="arrow_left-[#335]"
                  ></path>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>`:`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
         ${t.name}
        </h3>
      </div>`).join(" ")} 
    </div>
  </div>`;if(e.id===6)return`<div class="collapse collapse-arrow w-full">
    <input type="checkbox" id="parent-collapse" />
    <label
      for="parent-collapse"
      class="collapse-title text-[16px] font-shabnam cursor-pointer"
    >
      ${e.name}
    </label>
    <div
      class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
    >
     ${e.dropdown.map(t=>t.id===6161?`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
        >
          ${t.name}
        </h3>
        <svg
          viewBox="-4.5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          fill="#000000"
          class="w-[15px] h-[15px]"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>arrow_left [#335]</title>
            <desc>Created with Sketch.</desc>
            <defs></defs>
            <g
              id="Page-1"
              stroke="none"
              stroke-width="1"
              fill="none"
              fill-rule="evenodd"
            >
              <g
                id="Dribbble-Light-Preview"
                transform="translate(-345.000000, -6679.000000)"
                fill="#A3A3A3"
              >
                <g id="icons" transform="translate(56.000000, 160.000000)">
                  <path
                    d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                    id="arrow_left-[#335]"
                  ></path>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>`:`<div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
         ${t.name}
        </h3>
      </div>`).join(" ")} 
    </div>
  </div>`;if(e.id===7)return`<div class="collapse collapse-arrow w-full">
                  <input type="checkbox" id="parent-collapse" />
                  <label
                    for="parent-collapse"
                    class="collapse-title text-[16px] font-shabnam cursor-pointer"
                  >
                    ${e.name}
                  </label>
                  <div
                    class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
                  >
                   ${e.dropdown.map(t=>{if(t.id===7171)return`<div
                      class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
                    >
                      <h3
                        class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
                      >
                        ${t.name}
                      </h3>
                      <svg
                        viewBox="-4.5 0 20 20"
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        fill="#000000"
                        class="w-[15px] h-[15px]"
                      >
                        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                        <g
                          id="SVGRepo_tracerCarrier"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                          <title>arrow_left [#335]</title>
                          <desc>Created with Sketch.</desc>
                          <defs></defs>
                          <g
                            id="Page-1"
                            stroke="none"
                            stroke-width="1"
                            fill="none"
                            fill-rule="evenodd"
                          >
                            <g
                              id="Dribbble-Light-Preview"
                              transform="translate(-345.000000, -6679.000000)"
                              fill="#A3A3A3"
                            >
                              <g
                                id="icons"
                                transform="translate(56.000000, 160.000000)"
                              >
                                <path
                                  d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                                  id="arrow_left-[#335]"
                                ></path>
                              </g>
                            </g>
                          </g>
                        </g>
                      </svg>
                    </div>`;if(t.id===71||t.id===73||t.id===74||t.id===75||t.id===76||t.id===77||t.id===78)return`<div
                      class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
                    >
                      <h3
                        class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
                      >
                       ${t.name}
                      </h3>
                    </div>`;if(t.id===72)return`<div class="w-full max-w-md mx-auto cursor-pointer">
        <div class="relative">
          <input type="checkbox" id="accordion-5" class="peer hidden" />
          <label
            for="accordion-5"
            class="w-full h-[53px] flex gap-x-[5px] items-center cursor-pointer select-none py-0 px-0"
          >
            <h3
              class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
            >
             ${t.name}
            </h3>
            <svg
              class="ml-auto w-4 h-4 text-[rgba(0, 0, 0, .87)] transition-transform duration-300 peer-checked:rotate-[-135deg]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </label>
          <div
            class="overflow-hidden max-h-0 peer-checked:max-h-40 border-r-2 border-red-500 bg-gray-100 pr-[10px] flex flex-col justify-center items-start"
          >
           ${t.dropdowndown.map(l=>l.id===727272?` <div class="w-full h-[60px] flex flex-row items-center gap-x-[5px]">
              <h3
                class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
              >
                ${l.name}
              </h3>
              <svg
                viewBox="-4.5 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                fill="#000000"
                class="w-[15px] h-[15px]"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>arrow_left [#335]</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                  >
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-345.000000, -6679.000000)"
                      fill="#A3A3A3"
                    >
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        <path
                          d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                          id="arrow_left-[#335]"
                        ></path>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>`:`<span
              class="w-fit h-[40px] text-[14px] font-shabnam text-[rgba(0, 0, 0, .87)]"
            >
            ${l.name}
            </span>`).join(" ")}
          </div>
        </div>
                            </div>`}).join(" ")}
                </div>`;if(e.id===8)return`<div class="collapse collapse-arrow w-full">
    <input type="checkbox" id="parent-collapse" />
    <label
      for="parent-collapse"
      class="collapse-title text-[16px] font-shabnam cursor-pointer"
    >
      ${e.name}
    </label>
    <div
      class="collapse-content flex justify-center items-start flex-col bg-gray-100 pt-[10px]"
    >
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[#A3A3A3] text-[16px] font-shabnam flex items-center"
        >
          همه موارد این دسته
        </h3>
        <svg
          viewBox="-4.5 0 20 20"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          fill="#000000"
          class="w-[15px] h-[15px]"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <title>arrow_left [#335]</title>
            <desc>Created with Sketch.</desc>
            <defs></defs>
            <g
              id="Page-1"
              stroke="none"
              stroke-width="1"
              fill="none"
              fill-rule="evenodd"
            >
              <g
                id="Dribbble-Light-Preview"
                transform="translate(-345.000000, -6679.000000)"
                fill="#A3A3A3"
              >
                <g id="icons" transform="translate(56.000000, 160.000000)">
                  <path
                    d="M299.633777,6519.29231 L299.633777,6519.29231 C299.228878,6518.90256 298.573377,6518.90256 298.169513,6519.29231 L289.606572,6527.55587 C288.797809,6528.33636 288.797809,6529.60253 289.606572,6530.38301 L298.231646,6538.70754 C298.632403,6539.09329 299.27962,6539.09828 299.685554,6538.71753 L299.685554,6538.71753 C300.100809,6538.32879 300.104951,6537.68821 299.696945,6537.29347 L291.802968,6529.67648 C291.398069,6529.28574 291.398069,6528.65315 291.802968,6528.26241 L299.633777,6520.70538 C300.038676,6520.31563 300.038676,6519.68305 299.633777,6519.29231"
                    id="arrow_left-[#335]"
                  ></path>
                </g>
              </g>
            </g>
          </g>
        </svg>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          هایلو | Haylou
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          دای هارد | Die Hard
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          اسکال کندی | SkullCandy
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          اپل | Apple
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          کملیون | Camelion
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          کلومن پلاس | Koluman Plus
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          یسیدو | yesido
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          نزتک | Naztech
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          پرووان | ProOne
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          ال دی نیو | Ldnio
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          دوراسل | Duracell
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          سومو | Somo
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          بیسوس | Baseus
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          بویا | Boya
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          مک دودو | Mcdodo
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          پاورولوژی | Powerology
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          راوپاور | Ravpower
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          آکی | Aukey
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          انکر | Anker
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          آینوبن | inoben
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          مومکس | Momax
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          وسترن دیجیتال | Western Digital
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          شیائومی | Xiaomi
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          پاناسونیک | Panasonic
        </h3>
      </div>
      <div
        class="w-full h-[53px] flex flex-row items-center gap-[5px] cursor-pointer"
      >
        <h3
          class="h-full text-[rgba(0, 0, 0, .87)] text-[16px] font-shabnam flex items-center"
        >
          نیکین | Neekin
        </h3>
      </div>
    </div>
  </div>`}),document.querySelector(".main-collapse").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function u(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json())["mobilemenu-text"].map(e=>`<a
                  href="#"
                  class="mobile:w-[25%] mobile:h-full mobile:flex mobile:items-center mobile:justify-center"
                >
                  <span
                    class="mobile:text-[#A3A3A3] mobile:text-[14px] mobile:font-shabnam mobile:block"
                  >
                    ${e.name}
                  </span>
                </a>`),document.querySelector(".main-text").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function m(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider.map(e=>`
          <div class="swiper-slide"><img src="${e.img}" alt="${e.alt}"></div>
      `),document.querySelector(".mySwiper .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function b(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).card.map(e=>{if(e.id===1)return`<div
                class="card-child-bottom-right-item desktop:w-[39%] desktop:h-full desktop:bg-white desktop:hover:shadow-2xl desktop:rounded-2xl mobile:w-full mobile-md:h-[160px] mobile-sm:h-[200px] mobile:h-[230px] mobile:bg-white mobile:hover:shadow-2xl mobile:rounded-2xl"
              >
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:flex desktop:flex-col desktop:justify-center desktop:p-[16px] mobile:w-full mobile:h-full mobile:flex mobile:flex-row mobile:items-center mobile:justify-between mobile:gap-2"
                >
                  <div
                    class="image desktop:w-full desktop:h-[290px] mobile:w-[160px] mobile:h-[160px]"
                  >
                    <img
                      src="${e.img}"
                      alt="test"
                      class="w-full h-full rounded-2xl"
                    />
                  </div>
                  <div
                    class="father-texts desktop:flex desktop:p-0 desktop:pb-[16px] desktop:flex-col desktop:h-auto desktop:w-full mobile:flex mobile:flex-col mobile:justify-center mobile:w-[100%] mobile:h-full mobile:gap-4 mobile:p-[12px]"
                  >
                    <div
                      class="texts desktop:w-full desktop:h-[275px] desktop:flex desktop:items-start desktop:pt-[16px] mobile:w-full mobile:flex mobile:items-start mobile:pt-[16px]"
                    >
                      <h3
                        class="desktop:font-shabnam desktop:text-black desktop:font-light desktop:text-[16px] mobile:font-shabnam mobile:text-black mobile:font-light mobile:text-[15px]"
                      >
                       ${e.text}
                      </h3>
                    </div>
                    <div
                      class="price desktop:w-full desktop:h-[65px] desktop:flex desktop:flex-col desktop:gap-3 mobile:w-full mobile:h-[65px] mobile:flex mobile:flex-col mobile:gap-3"
                    >
                      <div
                        class="price-top desktop:flex desktop:w-full desktop:h-[24px] desktop:justify-between desktop:items-center mobile:flex mobile:w-full mobile:h-[24px] mobile:justify-between mobile:items-center"
                      >
                        <div class="price-top-right">
                          <span
                            class="desktop:text-gray-400 desktop:line-through desktop:text-[15px] desktop:font-bold desktop:font-shabnam mobile:text-gray-400 mobile:line-through mobile:text-[15px] mobile:font-bold mobile:font-shabnam"
                          >
                            ${e.number}
                          </span>
                        </div>
                        <div class="price-top-left">
                          <span
                            class="desktop:text-[14px] text-[#FE5F55] mobile:text-[14px] font-shabnam font-bold"
                          >
                            ${e.count}
                          </span>
                        </div>
                      </div>
                      <div
                        class="price-bottom desktop:w-full desktop:h-[30px] desktop:flex desktop:items-center desktop:justify-end desktop:gap-x-[4px] mobile:w-full mobile:h-[30px] mobile:flex mobile:items-center mobile:justify-end mobile:gap-x-[4px]"
                      >
                        <span
                          class="text-blue-600 desktop:text-[20px] font-bold font-shabnam mobile:text-[20px]"
                        >
                        ${e.price}
                        </span>
                        <span
                          class="text-gray-600 desktop:text-[14px] font-light font-shabnam mobile:text-[14px]"
                        >
                         ${e.toman}
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>`;if(e.id===2)return`<div
                class="card-child-bottom-right-item desktop:w-[59%] desktop:h-full desktop:bg-white desktop:hover:shadow-2xl desktop:rounded-2xl mobile:w-full mobile-md:h-[160px] mobile-sm:h-[200px] mobile:h-[230px] mobile:bg-white mobile:hover:shadow-2xl mobile:rounded-2xl"
              >
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:flex desktop:flex-col desktop:justify-center desktop:p-[16px] mobile:w-full mobile:h-full mobile:flex mobile:flex-row mobile:items-center mobile:justify-between mobile:gap-2"
                >
                  <div
                    class="image desktop:w-full desktop:h-[415px] mobile:w-[160px] mobile:h-[160px]"
                  >
                    <img
                      src="${e.img}"
                      alt="test"
                      class="w-full h-full rounded-2xl"
                    />
                  </div>
                  <div
                    class="father-texts desktop:flex desktop:p-0 desktop:pb-[16px] desktop:flex-col desktop:h-auto desktop:w-full mobile:flex mobile:flex-col mobile:justify-center mobile:w-[100%] mobile:h-full mobile:gap-4 mobile:p-[12px]"
                  >
                    <div
                      class="texts desktop:w-full desktop:h-[151px] desktop:flex desktop:items-start desktop:pt-[16px] mobile:w-full mobile:flex mobile:items-start mobile:pt-[16px]"
                    >
                      <h3
                        class="desktop:font-shabnam desktop:text-black desktop:font-light desktop:text-[16px] mobile:font-shabnam mobile:text-black mobile:font-light mobile:text-[15px]"
                      >
                      ${e.text}
                      </h3>
                    </div>
                    <div
                      class="price desktop:w-full desktop:h-[65px] desktop:flex desktop:flex-col desktop:gap-3 mobile:w-full mobile:h-[65px] mobile:flex mobile:flex-col mobile:gap-3"
                    >
                      <div
                        class="price-top desktop:flex desktop:w-full desktop:h-[24px] desktop:justify-between desktop:items-center mobile:flex mobile:w-full mobile:h-[24px] mobile:justify-between mobile:items-center"
                      >
                        <div class="price-top-right">
                          <span
                            class="desktop:text-gray-400 desktop:line-through desktop:text-[15px] desktop:font-bold desktop:font-shabnam mobile:text-gray-400 mobile:line-through mobile:text-[15px] mobile:font-bold mobile:font-shabnam"
                          >
                           ${e.number}
                          </span>
                        </div>
                        <div class="price-top-left">
                          <span
                            class="desktop:text-[14px] text-[#FE5F55] mobile:text-[14px] font-shabnam font-bold"
                          >
                            ${e.count}
                          </span>
                        </div>
                      </div>
                      <div
                        class="price-bottom desktop:w-full desktop:h-[30px] desktop:flex desktop:items-center desktop:justify-end desktop:gap-x-[4px] mobile:w-full mobile:h-[30px] mobile:flex mobile:items-center mobile:justify-end mobile:gap-x-[4px]"
                      >
                        <span
                          class="text-blue-600 desktop:text-[20px] font-bold font-shabnam mobile:text-[20px]"
                        >
                          ${e.price}
                        </span>
                        <span
                          class="text-gray-600 desktop:text-[14px] font-light font-shabnam mobile:text-[14px]"
                        >
                        ${e.toman}
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>`}),document.querySelector(".card-child-bottom-right").innerHTML=o.join(" ")}catch(s){console.log(s.maseege)}}async function w(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).card2.map(e=>`
      <div
                class="card-child-bottom-left-item desktop:w-full desktop:h-[220px] desktop:bg-white desktop:rounded-xl desktop:hover:shadow-2xl mobile:w-full mobile-md:h-[160px] mobile-sm:h-[200px] mobile:h-[230px] mobile:bg-white mobile:rounded-xl mobile:hover:shadow-2xl"
              >
                <a
                  href="#"
                  class="desktop:w-full desktop:h-full desktop:flex desktop:flex-row desktop:px-[12px] desktop:pt-[8px] desktop:pb-[12px] mobile:w-full mobile:h-full mobile:flex mobile:flex-row"
                >
                  <div
                    class="item-right desktop:w-[50%] desktop:h-full desktop:flex desktop:items-center desktop:justify-center mobile:w-[160px] mobile:h-[160px] mobile:flex mobile:items-center mobile:justify-center"
                  >
                    <img
                      src="${e.img}"
                      alt="test"
                      class="desktop:w-[80%] desktop:h-[80%] rounded-2xl mobile:w-full mobile:h-full"
                    />
                  </div>
                  <div
                    class="item-left desktop:w-[50%] desktop:h-full desktop:p-0 desktop:gap-0 desktop:flex desktop:flex-col mobile:flex mobile:flex-col mobile:justify-center mobile:w-[100%] mobile:h-full mobile:gap-4 mobile:p-[12px]"
                  >
                    <div
                      class="item-left-top desktop:w-full desktop:p-0 mobile:w-full mobile:flex mobile:items-start mobile:pt-[16px]"
                    >
                      <span
                        class="desktop:w-full desktop:flex desktop:items-center desktop:justify-center desktop:h-[100px] desktop:font-shabnam text-[14px] font-medium mobile:font-shabnam mobile:text-black mobile:font-light mobile:text-[15px]"
                      >
                        ${e.text}
                      </span>
                    </div>
                    <div
                      class="item-left-bottom desktop:w-full desktop:h-[101px] desktop:flex desktop:flex-col desktop:gap-4 mobile:h-[65px] mobile:flex mobile:flex-col mobile:gap-3"
                    >
                      <div
                        class="item-left-bottom-top desktop:w-full desktop:h-[63px] desktop:flex desktop:items-center desktop:justify-between mobile:flex mobile:w-full mobile:h-[24px] mobile:justify-between mobile:items-center"
                      >
                        <span
                          class="desktop:w-[60%] desktop:h-full desktop:text-gray-400 desktop:desktop:line-through desktop:desktop:text-[15px] desktop:font-bold desktop:font-shabnam mobile:text-gray-400 mobile:line-through mobile:text-[15px] mobile:font-bold mobile:font-shabnam"
                        >
                        ${e.number}
                        </span>
                        <span
                          class="desktop:w-[40%] desktop:h-full desktop:text-[#FE5F55] desktop:text-sm desktop:font-bold desktop:font-shabnam desktop:text-[14px] mobile:text-[#FE5F55] mobile:text-[14px] mobile:font-shabnam mobile:font-bold"
                        >
                          ${e.count}
                        </span>
                      </div>
                      <div
                        class="item-left-bottom-bottom desktop:w-full desktop:h-[35px] desktop:flex desktop:items-center desktop:justify-end desktop:gap-x-[4px] mobile:w-full mobile:h-[30px] mobile:flex mobile:items-center mobile:justify-end mobile:gap-x-[4px]"
                      >
                        <span
                          class="text-blue-600 desktop:text-[20px] font-bold font-shabnam mobile:text-[20px]"
                        >
                         ${e.price}
                        </span>
                        <span
                          class="text-gray-600 desktop:text-[14px] font-light font-shabnam mobile:text-[14px]"
                        >
                          ${e.toman}
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
        `),document.querySelector(".card-child-bottom-left ").innerHTML=o.join(" ")}catch(s){console.log(s.maseege)}}async function g(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider2.map(e=>`
     <div class="swiper-slide"><img src="${e.img}" alt="${e.alt}"></div>     
          `),document.querySelector(".mySwiper2 .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function v(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).Slider2mobile.map(e=>`
          <a href="#" class="flex flex-col justify-center items-center w-full"
              ><img
                src="${e.img}"
                alt="${e.alt}"
            /></a>
          `),document.querySelector(".mobile-main-bottom").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function y(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider3.map(e=>{if([1,8,11].includes(e.id))return` <div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] flex flex-col items-end mobile-sm:pl-6 mobile:pl-3 pb-4"
                    >
                      <span
                        class="text-[#A3A3A3] text-sm line-through font-shabnam"
                      >
                        ${e.discount}
                      </span>
                      <div class="flex flex-row items-center gap-x-1">
                        <span
                          class="text-[#0a5abd] font-shabnam font-bold text-xl"
                        >
                         ${e.price}
                        </span>
                        <span
                          class="text-[#8C8C8C] font-shabnam font-bold text-xs"
                          >تومان</span
                        >
                      </div>
                    </div>
                  </a>
                </div>  `;if([2,4,7,10].includes(e.id))return` <div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] bg-pink-100 flex items-center rounded-b-2xl justify-center"
                    >
                      <h3
                        class="font-shabnam text-[#9b2c2c] text-sm text-center"
                      >
                       ${e.available}
                      </h3>
                    </div>
                  </a>
                </div>`;if([3,5,6,9].includes(e.id))return`<div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] flex flex-col items-end mobile-sm:pl-6 mobile:pl-3 justify-center"
                    >
                      <div class="flex flex-row items-center gap-x-1">
                        <span
                          class="text-[#0a5abd] font-shabnam font-bold text-xl"
                        >
                          ${e.price}
                        </span>
                        <span
                          class="text-[#8C8C8C] font-shabnam font-bold text-xs"
                          >تومان</span
                        >
                      </div>
                    </div>
                  </a>
                </div>`}),document.querySelector(".mySwiper3 .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function j(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).why.map(e=>`
<div
              class="why-main-bottom-child flex flex-col flex-1 h-full justify-center items-center p-4"
            >
              <img
                src="${e.img}"
                alt=""
                class="w-16 mb-2"
              />
              <h2
                class="text-center font-bold text-[#757575] mb-2 font-shabnam text-[16px]"
              >
                ${e.titele}
              </h2>
              <p
                class="text-center text-[14px] text-black font-medium font-shabnam"
              >
                ${e.p}
              </p>
            </div>
          `),document.querySelector(".why-main-bottom").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function C(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider4.map(e=>{if([1,3,4,7,8,9].includes(e.id))return` <div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] flex flex-col items-end mobile-sm:pl-6 mobile:pl-3 pb-4"
                    >
                      <span
                        class="text-[#A3A3A3] text-sm line-through font-shabnam"
                      >
                        ${e.discount}
                      </span>
                      <div class="flex flex-row items-center gap-x-1">
                        <span
                          class="text-[#0a5abd] font-shabnam font-bold text-xl"
                        >
                         ${e.price}
                        </span>
                        <span
                          class="text-[#8C8C8C] font-shabnam font-bold text-xs"
                          >تومان</span
                        >
                      </div>
                    </div>
                  </a>
                </div>  `;if([11,10,2].includes(e.id))return` <div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] bg-pink-100 flex items-center rounded-b-2xl justify-center"
                    >
                      <h3
                        class="font-shabnam text-[#9b2c2c] text-sm text-center"
                      >
                       ${e.available}
                      </h3>
                    </div>
                  </a>
                </div>`;if([5,6,9].includes(e.id))return`<div class="swiper-slide">
                  <a
                    href="#"
                    class="w-full h-full bg-white rounded-2xl flex flex-col justify-between items-center group"
                  >
                    <img
                      src="${e.img}"
                      alt=""
                      class="w-full h-[272px]"
                    />
                    <div
                      class="texts w-full h-[70px] flex flex-col items-center gap-y-[8px] px-[8px]"
                    >
                      <span
                        class="font-shabnam text-xs text-[#A3A3A3] desktop:inline md:inline mobile:hidden"
                        >${e.Category}</span
                      >
                      <h3
                        class="font-shabnam font-medium text-sm overflow-hidden group-hover:text-[#528BD1]"
                      >
                       ${e.titele}
                      </h3>
                    </div>
                    <div
                      class="price w-full h-[61px] flex flex-col items-end mobile-sm:pl-6 mobile:pl-3 justify-center"
                    >
                      <div class="flex flex-row items-center gap-x-1">
                        <span
                          class="text-[#0a5abd] font-shabnam font-bold text-xl"
                        >
                          ${e.price}
                        </span>
                        <span
                          class="text-[#8C8C8C] font-shabnam font-bold text-xs"
                          >تومان</span
                        >
                      </div>
                    </div>
                  </a>
                </div>`}),document.querySelector(".mySwiper4 .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.message)}}async function L(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider5.map(e=>`
    <div class="swiper-slide">
                  <a
                    href=""
                    class="w-full h-[80%] flex items-center justify-center shadow-md bg-white border-[#e2e8f0] border-solid border-[1px] p-2 my-4 rounded-2xl relative bottom-0 transition-all ease-linear duration-150 hover:bottom-3"
                    ><img
                      src="${e.img}"
                      alt="${e.alt}"
                  /></a>
                </div>   
          `),document.querySelector(".mySwiper5 .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function $(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).slider6.map(e=>`
    <div class="swiper-slide">
                  <a
                    href="#"
                    class="flex flex-col gap-y-2 w-full h-full group shadow-md rounded-xl bg-white border-[#e2e8f0] border-solid border-[1px] "
                  >
                    <img
                      src="${e.img}"
                      alt=""
                    />
                    <h3
                      class="font-shabnam font-medium text-black text-[14px] h-[80px] group-hover:text-[#0a5abd] p-2"
                    >
                    ${e.text}
                    </h3>
                  </a>
                </div>  
          `),document.querySelector(".mySwiper6 .swiper-wrapper").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function S(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).footer.map(e=>[1,2,3].includes(e.id)?`<div
              class="footer-top-item desktop:flex desktop:flex-row desktop:gap-2 mobile:flex mobile:flex-row mobile:gap-2"
            >
              <svg
                width="18px"
                height="18px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                transform="matrix(-1, 0, 0, 1, 0, 0)"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <path
                    d="M5.11596 12.7268L8.15456 9.08666C8.46255 8.69067 8.61655 8.49267 8.69726 8.27061C8.76867 8.07411 8.79821 7.86486 8.784 7.65628C8.76793 7.42055 8.67477 7.18766 8.48846 6.72187L7.77776 4.94513C7.50204 4.25581 7.36417 3.91116 7.12635 3.68525C6.91678 3.48618 6.65417 3.3519 6.37009 3.29856C6.0477 3.23803 5.68758 3.32806 4.96733 3.50812L3 4.00002C3 14 9.99969 21 20 21L20.4916 19.0324C20.6717 18.3122 20.7617 17.952 20.7012 17.6297C20.6478 17.3456 20.5136 17.083 20.3145 16.8734C20.0886 16.6356 19.7439 16.4977 19.0546 16.222L17.4691 15.5878C16.9377 15.3752 16.672 15.2689 16.4071 15.2608C16.1729 15.2536 15.9404 15.3013 15.728 15.4002C15.4877 15.512 15.2854 15.7144 14.8807 16.1191L11.7943 19.1569"
                    stroke="#757575"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></path>
                </g>
              </svg>
              <span
                class="desktop:text-[#757575] desktop:text-[14px] desktop:font-shabnam desktop:font-medium mobile:text-[#757575] mobile:text-[14px] mobile:font-shabnam mobile:font-medium"
                >${e.text}</span
              >
            </div>
            
            
            `:`
          
          <a
              href="#top"
              class="w-[96px] h-[44px] rounded-xl shadow-md p-2 xl:flex hidden flex-row items-center justify-between bg-white group"
            >
              <span
                class="font-shabnam text-[13px] text-[#757575] font-light group-hover:text-black"
                >${e.text}</span
              >
              <svg
                width="16px"
                height="16px"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                fill="#000000"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <defs>
                    <style>
                      .cls-1 {
                        fill: none;
                        stroke: #757575;
                        stroke-linecap: round;
                        stroke-linejoin: round;
                        stroke-width: 2px;
                      }
                    </style>
                  </defs>
                  <title></title>
                  <g id="chevron-top">
                    <line
                      class="cls-1"
                      x1="16"
                      x2="25"
                      y1="11.5"
                      y2="20.5"
                    ></line>
                    <line
                      class="cls-1"
                      x1="7"
                      x2="16"
                      y1="20.5"
                      y2="11.5"
                    ></line>
                  </g>
                </g>
              </svg>
            </a>
          `),document.querySelector(".footer-top-main").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}async function A(){let o=[];try{o=(await(await fetch("https://iliyatm99.github.io/json/db.json")).json()).footer2.map(e=>[1,2,3,4,5,7].includes(e.id)?`<a
                href="#"
                class="font-shabnam font-light text-[#757575] text-sm hover:text-black"
                >${e.text}</a
              > `:`
          
         <h1 class="font-shabnam font-bold text-black text-xl">
               ${e.text}
              </h1>
          `),document.querySelector(".footer-center-main-item2").innerHTML=o.join(" ")}catch(s){console.log(s.massege)}}f();h();u();k();m();b();w();g();v();y();j();C();L();$();S();A();const x=document.querySelector(".search"),_=document.querySelector(".search-label"),n=document.querySelector(".no-alt"),E=document.querySelector(".search-label input");function M(){x.classList.add("bg-white"),_.classList.add("bg-white"),document.body.classList.add("bg-gray-100"),n.style.visibility="visible",n.classList.remove("opacity-0","pointer-events-none"),n.classList.add("opacity-100")}function R(){x.classList.remove("bg-white"),_.classList.remove("bg-white"),document.body.classList.remove("bg-gray-100"),n.classList.remove("opacity-100"),n.classList.add("opacity-0","pointer-events-none"),setTimeout(()=>{n.style.visibility="hidden"},500),E.value=""}x.addEventListener("click",M);n.addEventListener("click",o=>{o.stopPropagation(),R()});const G=document.querySelector(".icon-menu"),r=document.getElementById("modal"),F=document.getElementById("close-btn");G.addEventListener("click",()=>{r.classList.contains("opacity-0")?(r.classList.remove("opacity-0","pointer-events-none","invisible"),r.classList.add("opacity-100","pointer-events-auto","visible")):(r.classList.remove("opacity-100","pointer-events-auto","visible"),r.classList.add("opacity-0","pointer-events-none","invisible"))});F.addEventListener("click",()=>{r.classList.remove("opacity-100","pointer-events-auto","visible"),r.classList.add("opacity-0","pointer-events-none","invisible")});function D(){const o=document.getElementById("countdown"),s=new Date,p=new Date(s.getFullYear(),s.getMonth(),s.getDate(),18,7,17);s>p&&p.setDate(p.getDate()+1);function e(){const a=p-new Date;if(a<=0){o.textContent="00:00:00",clearInterval(t);return}const V=String(Math.floor(a/(1e3*60*60))).padStart(2,"0"),B=String(Math.floor(a%(1e3*60*60)/(1e3*60))).padStart(2,"0"),P=String(Math.floor(a%(1e3*60)/1e3)).padStart(2,"0");o.textContent=`${V}:${B}:${P}`}e();const t=setInterval(e,1e3)}D();const T=document.getElementById("openModalBtn"),i=document.getElementById("modalMain"),H=document.getElementById("closeModalBtn");T.addEventListener("click",()=>{i.classList.toggle("opacity-0"),i.classList.toggle("opacity-100"),i.classList.toggle("translate-x-full"),i.classList.toggle("translate-x-0"),i.classList.toggle("pointer-events-none")});H.addEventListener("click",()=>{i.classList.add("opacity-0","translate-x-full","pointer-events-none"),i.classList.remove("opacity-100","translate-x-0")});const q=document.getElementById("chatForm"),c=document.getElementById("chatInput"),d=document.getElementById("chatWindow");q.addEventListener("submit",o=>{o.preventDefault();const s=c.value.trim();if(!s)return;const p=document.createElement("div");p.className="bg-[#3f51b5] text-white p-3 rounded-lg max-w-xs self-end",p.textContent=s,d.appendChild(p),c.value="",d.scrollTop=d.scrollHeight,setTimeout(()=>{const e=document.createElement("div");e.className="bg-gray-300 text-gray-800 p-3 rounded-lg max-w-xs self-start",e.textContent="پیام دریافت شد: "+s,d.appendChild(e),d.scrollTop=d.scrollHeight},1e3)});function I(){new Swiper(".mySwiper",{spaceBetween:0,centeredSlides:!0,autoplay:{delay:2500,disableOnInteraction:!1},pagination:{el:".swiper-pagination",clickable:!0},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}})}function O(){new Swiper(".mySwiper2",{slidesPerView:5,breakpoints:{1300:{slidesPerView:6},1200:{slidesPerView:5}},spaceBetween:30,loop:!0,autoplay:{delay:2500,disableOnInteraction:!1},navigation:{nextEl:".mySwiper2-button-next",prevEl:".mySwiper2-button-prev"}})}function z(){new Swiper(".mySwiper3",{slidesPerView:2,breakpoints:{1300:{slidesPerView:4},770:{slidesPerView:4},550:{slidesPerView:3}},spaceBetween:10,loop:!0,autoplay:{delay:2500,disableOnInteraction:!1},navigation:{nextEl:".mySwiper3-button-next",prevEl:".mySwiper3-button-prev"}})}function W(){new Swiper(".mySwiper4",{slidesPerView:2,breakpoints:{1300:{slidesPerView:4},770:{slidesPerView:4},550:{slidesPerView:3}},spaceBetween:10,loop:!0,autoplay:{delay:2500,disableOnInteraction:!1},navigation:{nextEl:".mySwiper4-button-next",prevEl:".mySwiper4-button-prev"}})}function N(){new Swiper(".mySwiper5",{slidesPerView:2,breakpoints:{1300:{slidesPerView:6},800:{slidesPerView:5},550:{slidesPerView:4},400:{slidesPerView:3}},spaceBetween:15,loop:!0,autoplay:{delay:2500,disableOnInteraction:!1},navigation:{nextEl:".mySwiper5-button-next",prevEl:".mySwiper5-button-prev"}})}function K(){new Swiper(".mySwiper6",{slidesPerView:1,breakpoints:{1300:{slidesPerView:4},800:{slidesPerView:4},550:{slidesPerView:2},400:{slidesPerView:1}},spaceBetween:15,loop:!0,autoplay:{delay:2500,disableOnInteraction:!1},navigation:{nextEl:".mySwiper6-button-next",prevEl:".mySwiper6-button-prev"},pagination:{el:".myswiper6-pagination",clickable:!0}})}async function X(){await f(),await h(),await u(),await k(),await m(),await I(),await b(),await w(),await g(),await O(),await v(),await y(),await z(),await j(),await C(),await W(),await L(),await N(),await $(),await K(),await S(),await A()}X();
