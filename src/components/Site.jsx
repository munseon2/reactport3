import React from 'react'
import view_img from "../assets/img/1st.pdf"
const siteText =[
    {
        text : ["Make","Site compliant with","mbc akademi"],
        title : "2차 개인 포트폴리오",
        code : "http://daifu1.dothome.co.kr/port1/",
        view : view_img,
        info : ["site coding","제작기간 : 3일","사용 프로그램 : html, CSS3, javascript, react 등.."],
    },
    {
        text : ["Make2","Site compliant with2","mbc akademi2"],
        title : "2차 팀프로젝트",
        code : "/",
        view : "/",
        info : ["site coding","제작기간 : 5일","사용 프로그램 : html, CSS3, javascript, react 등.."],
    },
    {
        text : ["Make3","Site compliant with3","mbc akademi3"],
        title : "1차 팀프로젝트",
        code : "/",
        view : "/",
        info : ["site coding","제작기간 : 5일","사용 프로그램 : html, CSS3, javascript, react 등.."],
    },
    {
        text : ["Make4","Site compliant with4","mbc akademi4"],
        title : "1차 개인 포트폴리오",
        code : "/",
        view : "/",
        info : ["site coding","제작기간 : 3일","사용 프로그램 : html, CSS3, javascript, react 등.."],
    },
    
]



const Site = () => {
    return (
        <section id='site'>
            <div className="site_inner">
                <h2 className='site_title'>
                    Site conding <em>나의 작품들</em>
                </h2>
                <section className='site_wrap'>

                    {siteText.map((site,key) => (
                        <article className={`site_item s${key+1}`} key={key}>
                            <span className='num'>{key+1}.</span>
                            <article className='text'>
                                <div>{site.text[0]}</div>
                                <div>{site.text[1]}</div>
                                <div>{site.text[2]}</div>                               
                            </article>
                            <h3 className='title'>{site.title}</h3>
                            <article className='btn'>
                                <a href={site.code}>code</a>
                                <a href={site.view}>view</a>
                            </article>
                            <article className='info'>
                                <span>site coding</span>
                                <span>제작기간 : 3일</span>
                                <span>사용 프로그램 : html, CSS3, javascript, react 등..</span>
                            </article>
                        </article>
                    ))}

                    
                   
                </section>
            </div>
        </section>
    )
}

export default Site
