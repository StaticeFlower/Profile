import Image from "next/image";

export default function Home() {
  return (
    
      <main className="bg-olive-100 items-center flex-1 flex flex-col min-h-screen">
        <div id="about" className="flex flex-col items-center justify-center">
        </div>
        <div className="flex flex-col items-center gap-8 p-10 md:flex-row md:gap-15 md:p-24">
          <Image src="/profile.jpg" alt="Profile Picture" width={300} height={300} className="rounded-full mb-4 " priority />
          <div className="flex flex-col items-center md:items-start max-w-150 text-center md:text-left">
            <p className="text-xl text-black font-bold mb-4 leading-relaxed">
              Engineering student
            </p>
            <div className="text-lg text-gray-600 mb-4 leading-relaxed ">
            นักศึกษาวิศวกรรมศาสตร์ สาขาวิชาวิศวกรรมระบบไอโอทีและสารสนเทศ<br /> สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง<br />
              <div className="border-b-2 pb-3 mb-3"></div>
              มีความสนใจในด้านการพัฒนาเว็บแอปพลิเคชัน ทั้งด้านหน้าบ้าน และ ระบบหลังบ้าน ต้องการพัฒนาทักษะในด้านนี้ให้มากขึ้น ผ่านการรับงานจริง<br />
            </div>
          </div>
        </div>
        <div id="project">
          <p  className="text-4xl font-bold mb-4 text-center h-15">Project</p>
          <ul className="flex flex-row flex-wrap gap-6 justify-center">
            <li className="card bg-white w-96 shadow-sm">
              <div className="carousel w-full max-w-md overflow-hidden rounded-box">
                <div id="item1_1" className="carousel-item relative w-full justify-center "><Image src="/project1_1.png" alt="Project1_1" width={500} height={500} className="w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item1_3" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item1_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
                <div id="item1_2" className="carousel-item relative w-full justify-center"><Image src="/project1_2.png" alt="Project1_2" width={500} height={500} className="w-full object-cover aspect-squarer"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item1_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item1_3" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
                <div id="item1_3" className="carousel-item relative w-full justify-center"><Image src="/project1_3.png" alt="Project1_3" width={500} height={500} className="w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item1_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item1_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
              </div>
              <h1 className="text-start font-semibold p-4 text-2xl">Phithak Room</h1>
              <div className="p-4 -mt-5 ">ระบบขออนุมญาตใช้ห้องนอกเวลาเรียน<br />
                <span className="font-semibold text-lg inline-block mt-3">Stack</span><br />
                <ul>
                  <li>Frontend : Next.js</li>
                  <li>Backend : Express</li>
                  <li>Database : Google Sheet</li>
                </ul>
              </div>
            </li>
            <li className="card bg-white w-96 shadow-sm">
              <div className="carousel w-full max-w-md overflow-hidden rounded-box">
                <div id="item2_1" className="carousel-item relative w-full justify-center "><Image src="/project2_1.png" alt="Project2_1" width={500} height={500} className="w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item2_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item2_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
                <div id="item2_2" className="carousel-item relative w-full justify-center"><Image src="/project2_2.jpg" alt="Project2_2" width={500} height={500} className="w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item2_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item2_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
              </div>
              <h1 className="text-start font-semibold p-4 text-2xl">Boonprem AI</h1>
              <div className="p-4 -mt-5 ">AI แปลภาษามือไทย<br />
                <span className="font-semibold text-lg inline-block mt-3">Stack</span><br />
                <ul>
                  <li>Frontend : Next.js</li>
                  <li>Backend : FastAPI</li>
                  <li>AI : TensorFlow</li>
                </ul>
              </div>
            </li>
            <li className="card bg-white w-96 shadow-sm">
              <div className="carousel w-full max-w-md overflow-hidden rounded-box">
                <div id="item3_1" className="carousel-item relative w-full justify-center "><Image src="/project3_1.png" alt="Project3_1" width={500} height={500} className="w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item3_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item3_2" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
                <div id="item3_2" className="carousel-item relative w-full justify-center"><Image src="/project3_2.png" alt="Project3_2" width={500} height={500} className="object-w-full object-cover aspect-square"></Image>
                  <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#item3_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❮</a>
                    <a href="#item3_1" className="btn btn-circle btn-ghost text-stone-400 hover:bg-amber-50">❯</a>
                  </div>
                </div>
                </div>
                <h1 className="text-start font-semibold p-4 text-2xl">Backend BoardQuest</h1>
                <div className="p-4 -mt-5 ">ระบบหลังบ้านเว็บ BoardQuest<br />
                <span className="font-semibold text-lg inline-block mt-3">Stack</span><br />
                <ul>
                  <li>Backend : Nest.js</li>
                  <li>Database : PostgreSQL(Docker)</li>
                  <li>ORM : TypeORM</li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
        <div id="contact" className="mt-20 mb-20 w-full max-w-5xl px-4">
        <p className="text-4xl font-bold mb-10 text-center h-15">Contact Me</p>

        <div className="flex flex-col lg:flex-row w-full gap-4">
          <a href="https://github.com/StaticeFlower" target="_blank" className="card bg-white rounded-box grid h-48 grow place-items-center shadow-md hover:shadow-xl transition-all hover:-translate-y-2 group">
            <div className="flex flex-col items-center gap-3">
              <i className="fa-brands fa-github text-5xl text-gray-800 group-hover:text-black"></i>
              <span className="font-semibold text-lg">GitHub</span>
              <p className="text-sm text-gray-500">StaticeFlower</p>
            </div>
          </a>    <div className="divider lg:divider-horizontal text-stone-400">OR</div>

          <a href="https://line.me/ti/p/QUDT0PbDql" target="_blank" className="card bg-white rounded-box grid h-48 grow place-items-center shadow-md hover:shadow-xl transition-all hover:-translate-y-2 group">
            <div className="flex flex-col items-center gap-3">
              <i className="fa-brands fa-line text-5xl text-green-500 group-hover:text-green-600"></i>
              <span className="font-semibold text-lg">Line ID</span>
              <p className="text-sm text-gray-500">dewpvp801</p>
            </div>
          </a>    <div className="divider lg:divider-horizontal text-stone-400">OR</div>



          <a href="https://web.facebook.com/punnawat.jitsomkuan?locale=th_TH" target="_blank" className="card bg-white rounded-box grid h-48 grow place-items-center shadow-md hover:shadow-xl transition-all hover:-translate-y-2 group">
            <div className="flex flex-col items-center gap-3">
              <i className="fa-brands fa-facebook text-5xl text-blue-600 group-hover:text-blue-700"></i>
              <span className="font-semibold text-lg">Facebook</span>
              <p className="text-sm text-gray-500">Punnawat Jitsomkuan</p>
            </div>
          </a>
        </div>
      </div>
      </main>
  );
}
