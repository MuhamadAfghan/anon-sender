import { useEffect } from "react";

const ScrollToTopButton = () => {
    function handle() {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
      console.log("top")
    }
    
    useEffect(() => {
      const btn = document.getElementById("btn-to-top");
      btn.style.display = "none";
      document.addEventListener("scroll", () => {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
          btn.style.display = "flex"; 
          setTimeout(() => {
            btn.style.opacity = "1";
          }, 200);
        } else {
          btn.style.opacity = "0";
          setTimeout(() => {
            btn.style.display = "none";
          }, 100);
        }
      });
      btn.addEventListener("click", handle);
    })



  return (
    <button id="btn-to-top" type="button" className="fixed btn-to-top " onClick={handle}>
      <svg viewBox="0 0 384 512" className="icon-to-top">
        <path
          d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
        ></path>
      </svg>
    </button>
  )
}

export default ScrollToTopButton