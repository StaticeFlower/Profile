import React from 'react'

function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center text-black p-4 bg-white border-t-2">
      <aside>
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Punnawat Jitsomkuan</p>
      </aside>
    </footer>
)
}

export default Footer