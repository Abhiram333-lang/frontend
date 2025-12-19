import './About.css'

export default function About() {
return (
<div className="page">
    {/* <div className='heros' style={{display:"flex",justifyContent:"left",position:"sticky"}} >
            <h1 style={{margin:"0px" ,fontSize:"100px",color:"white",paddingTop:"80px"}}>About us</h1>
    </div> */}
    <div
  className="heros"
  style={{ display: "flex", justifyContent: "left", position: "sticky" }}
>
  <h1
    style={{
      margin: "0px",
      fontSize: "100px",
      color: "white",
      paddingTop: "80px",
    }}
  >
    About us
  </h1>
</div>



    <div style={{position:"absolute"}}>


        <div className="scroll-wrapper">
                <div className="scroll-text">
                <span>Contact Improvisation</span>
                <span>• Fridays 7:00 PM – 9:00 PM</span>
                <span>• Focuses on movement through touch and weight sharing</span>
                 </div>
        </div>

        
        <div className="founder-wrapper">
  <div style={{display:"flex",border:"1px solid white",backgroundColor:"black",color:"white"}}>
    <div style={{width:"41vw",fontSize:"50px",padding:"40px"}}>Founder</div>

    <div style={{display:"flex"}}>
      <div style={{backgroundColor:"purple"}}>
        <img src="/images/About/ph4.jpg" alt="" style={{width:"29.5vw"}} />
        <h2 style={{paddingLeft:"20px"}}>Sophia Bennett</h2>
        <p style={{paddingLeft:"20px"}}>Founder & Instructor</p>
      </div>

      <div style={{backgroundColor:"white",color:"black"}}>
        <img src="/images/About/ph4s.jpg" alt="" style={{width:"29.5vw"}} />
        <h2 style={{paddingLeft:"20px"}}>Alisa Morris</h2>
        <p style={{paddingLeft:"20px"}}>Founder & Program Manager</p>
      </div>
    </div>
  </div>
</div>






{/* <div style={{display:"flex",backgroundColor:"black",color:"white"}}>
    <div style={{width:"40vw",fontSize:"50px",padding:"40px"}}>Instruction</div>
    <div style={{display:"flex"}}>
        <div >
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Maya Rodriguez</p>
                <p style={{color:"purple"}}>Modern & Contemporary Instructor</p>
                <p style={{paddingTop:"80px"}}>Kai Chen Hip Hop Foundations & Freestyle Instructor Maya's passion for modern and contemporary dance is infectious. With a background in performance and choreography, she brings a dynamic and expressive approach to her classes. She has been immersed in the culture for over a decade, mastering various styles from old-school grooves to contemporary beats. </p>
            </div>
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Lena Evans</p>
                <p style={{color:"purple"}}>Jazz Technique & Jazz Funk Instructor</p>
                <p style={{paddingTop:"80px"}}>Lena brings a vibrant and dynamic energy to her jazz classes. With a strong foundation in classical jazz technique, she also loves to explore the funky, high-energy side of the style. Lena's classes focus on building strength, flexibility, and musicality, while also encouraging students to express their personality through movement.</p>
            </div>
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Jasmine Patel</p>
                <p style={{color:"purple"}}>Modern & Contemporary Instructor</p>
                <p style={{paddingTop:"100px"}}>Jasmine has a gift for making modern dance accessible and enjoyable for beginners. Her classes are a gentle introduction to the fundamental principles of modern movement, focusing on body awareness, grounding, and creative exploration.</p>
            </div>
            
        </div>
        <div >
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Kai Chen</p>
                <p style={{color:"purple"}}>Hip Hop Foundations & Freestyle Instructor</p>
                <p style={{paddingTop:"80px"}}> Kai's energy and love for hip hop are undeniable. He has been immersed in the culture for over a decade, mastering various styles from old-school grooves to contemporary beats. Kai's classes are a blend of technical instruction and creative freedom, encouraging students to develop their own unique style.</p>
            </div>
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Noah Sinclair</p>
                <p style={{color:"purple"}}>Improvisation for Performance Instructor</p>
                <p style={{paddingTop:"80px"}}>Noah is a master of spontaneous movement and connection. He has a deep understanding of contact improvisation and its ability to foster trust and communication through touch and weight sharing. His classes are a journey of exploration, encouraging dancers to listen to their bodies and connect with others in a meaningful way.</p>
            </div>
            <div style={{width:'30vw',height:"350px",border:"1px solid white",padding:"20px"}}>
                <p style={{paddingTop:"20px",fontWeight:"bold"}}>Ricky Gomez</p>
                <p style={{color:"purple"}}>Hip Hop Choreography Instructor</p>
                <p style={{paddingTop:"100px"}}>Ricky brings a contagious passion and a wealth of experience to his hip hop choreography classes. He has worked with numerous dance crews and artists, developing a sharp eye for detail and a knack for creating dynamic and engaging routines.</p>
            </div>
            
        </div>
        

    </div>

</div> */}
<div className="instruction-wrapper" style={{ backgroundColor:"black", color:"white" }}>
  
  <div className="instruction-title" style={{ fontSize:"50px", padding:"40px" }}>
    Instruction
  </div>

  <div className="instruction-cards">
    
    <div className="card">
      <p className="name">Maya Rodriguez</p>
      <p className="role">Modern & Contemporary Instructor</p>
      <p className="desc">
       Kai Chen Hip Hop Foundations & Freestyle Instructor Maya's passion for modern and contemporary dance is infectious. With a background in performance and choreography, she brings a dynamic and expressive approach to her classes. She has been immersed in the culture for over a decade, mastering various styles from old-school grooves to contemporary beats. 
      </p>
    </div>

    <div className="card">
      <p className="name">Lena Evans</p>
      <p className="role">Jazz Technique & Jazz Funk Instructor</p>
      <p className="desc">
       Lena brings a vibrant and dynamic energy to her jazz classes. With a strong foundation in classical jazz technique, she also loves to explore the funky, high-energy side of the style. Lena's classes focus on building strength, flexibility, and musicality, while also encouraging students to express their personality through movement.
      </p>
    </div>

    <div className="card">
      <p className="name">Jasmine Patel</p>
      <p className="role">Modern & Contemporary Instructor</p>
      <p className="desc">
        Jasmine has a gift for making modern dance accessible and enjoyable for beginners. Her classes are a gentle introduction to the fundamental principles of modern movement, focusing on body awareness, grounding, and creative exploration.
      </p>
    </div>

    <div className="card">
      <p className="name">Kai Chen</p>
      <p className="role">Hip Hop Foundations & Freestyle Instructor</p>
      <p className="desc">
        Kai's energy and love for hip hop are undeniable. He has been immersed in the culture for over a decade, mastering various styles from old-school grooves to contemporary beats. Kai's classes are a blend of technical instruction and creative freedom, encouraging students to develop their own unique style.
      </p>
    </div>

    <div className="card">
      <p className="name">Noah Sinclair</p>
      <p className="role">Improvisation for Performance Instructor</p>
      <p className="desc">
        Noah is a master of spontaneous movement and connection. He has a deep understanding of contact improvisation and its ability to foster trust and communication through touch and weight sharing. His classes are a journey of exploration, encouraging dancers to listen to their bodies and connect with others in a meaningful way.
      </p>
    </div>

    <div className="card">
      <p className="name">Ricky Gomez</p>
      <p className="role">Hip Hop Choreography Instructor</p>
      <p className="desc">
       Ricky brings a contagious passion and a wealth of experience to his hip hop choreography classes. He has worked with numerous dance crews and artists, developing a sharp eye for detail and a knack for creating dynamic and engaging routines.
      </p>
    </div>

  </div>
</div>







<div className="our-space-wrapper" style={{
  display: "flex",
  alignItems: "center",
  backgroundColor: "black",
  color: "white"
}}>
  <div className="last" style={{ width: "70.5vw", padding: "0px" }}>
    
  </div>

  <div className="our-space-text" style={{ width: "29.5vw", padding: "20px" }}>
    <h3 style={{ fontSize: "40px" }}>Our Space</h3>
    <p style={{ fontSize: "20px" }}>
      Whether you're a beginner looking to explore expressive movement or an advanced dancer ready to refine your technique, we have classes for you! Join our weekly sessions,{" "}
      <span style={{ color: "purple" }}>drop in for open-level classes,</span>{" "}
      or take part in our upcoming choreography series. Don't miss our special Masterclass with Maxime Longue this Saturday! Limited spots available
    </p>
  </div>

  
  <style>
    {`
      @media (max-width: 768px) {
        .our-space-wrapper {
          flex-direction: column;
        }

        .last,
        .our-space-text {
          width: 100vw !important;
        }
      }
    `}
  </style>
</div>


















        <div style={{backgroundColor:"blue",color:"white",padding:"5%",lineHeight: ".8" }}>
            <div> 
                <p style={{fontSize:"60px",fontWeight:"bold",paddingBottom:"0"}}>Whether you're a beginner looking to explore expressive movement or an advanced dancer ready to refine your technique, we have classes for you!  </p>
                <button style={{backgroundColor:"white", padding:"15px",fontWeight:"bold"}}>Reserve your spot</button>
            </div>
         </div>





         <div className='hero2'>
            <div>
                <h1 style={{fontSize:"80px"}}>Mov. <br /> Stu.</h1>
            </div>
            <div className='sub-hero2'>
                <div>
                     <label >Email:</label><br />
                     <a href="mailto:abhiramnk@gmail.com">abhiramnk@gmail.com</a>
                </div><br /><br />
                <div>
                     <label >instagram:</label><br />
                     <a href="https://www.instagram.com/">abhiramnk@gmail.com</a>
                </div><br /><br />
                <div>
                     <label >Facebook:</label><br />
                     <a href="https://www.facebook.com/">abhiramnk@gmail.com</a>
                </div><br /><br />
            </div>
            <div>
                <label htmlFor="">Address:</label><br /><br />
                <p>224 Candyland Lane, Brooklyn, NY <br />(646) 555-4567 </p>
                <p>Movement Studios©  <br />
                     2025 All Rights Reserved
                </p>
            </div>
            <div></div>

        </div>









   <div className='main-containers'>
            <div className="container">
                <div className="box box1">Our Socials</div>
                <div className="box box2">Email us</div>
                <div className="box box3">Book with us</div>
            </div>
        </div>





 


       




    </div>

    

    

</div>
)
}