
const link = () => {
    document.querySelectorAll('a[href^="#"]').forEach((el)=>{
        el.addEventListener("click",function(e){
            e.preventDefault();

            const targetId=this.getAttribute("href");
            const targetElement=document.querySelector(targetId);
            if(targetElement){
                targetElement.scrollIntoView({behavior:"smooth"});
            }
            //targetElement : null값일 때만 거짓
            //targetElement.scrollIntoView() : 특정요소(targetElement)가 화면에 보이도록 브라우저를 스크롤로 이동해주는 매소드
        })
    })
    // ^= : 뭐뭐로 시작되는 값을 찾기
    //a[href^="#"] : #으로 시작되는 값을 찾기
    //a[href^="#intro"] : #intro 값을 찾기
    //img[src$=".png"] : .png로 끝나는 값을 찾기
    //a[href*="mbc"] : mbc를 포함하는 값을 찾기
 
}

export default link
