import React from 'react'

const footersocialText=[{
        url:"/",
        title:"YOUTUBE",
    },
    {
        url:"/",
        title:"GITHUB",
    },
    {
        url:"/",
        title:"TISTORY",
    },
    {
        url:"/",
        title:"GSAP",
    },
    {
        url:"/",
        title:"VITE",
    },
    {
        url:"/",
        title:"REACT",
    },
    {
        url:"/",
        title:"VUE",
    },
]

const Footer = () => {
    return (
        <footer id='footer'>
            <div className="footer_inner">
                <article className='footer_name'>
                    <div className="line"></div>
                    <div className="text">
                        <span>wlgnlwk97</span>
                        <span>ⓒwlgnlwk97</span>
                    </div>
                    <div className="line bottom"></div>
                </article>
                <article className='footer_signup'>
                    <div className="line"></div>
                    <div className="text">
                        <span>sign up</span>
                        <span>→</span>
                    </div>
                    <div className="line bottom"></div>
                    <p>회원가입을 하시면 댓글과 게시판 기능을 이용할 수 있습니다.</p>
                </article>
                <article className='footer_social'>
                    <div className="line"></div>
                    <div className="text">
                        <span>social</span>
                    </div>
                    <div className="line bottom"></div>
                    
                    {
                            footersocialText.map((footersocial,key)=>(
                                <div className='li' key={key}>
                                    <a 
                                        href={footersocial.url} 
                                        rel="noopener noreferrer" 
                                        target='_blink'
                                        >
                                            {footersocial.title}
                                    </a>
                                    <span ></span>
                                </div>
                            ))
                        }
                </article>
                <article className='footer_bottom'>
                    <p>ⓒwlgnlwk97</p>
                    <p>비상업용이며 포트폴리오로 제작하였습니다.</p>
                </article>
            </div>
        </footer>
    )
}

export default Footer
