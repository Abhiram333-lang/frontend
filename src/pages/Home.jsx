import './Home.css'

export default function Home() {
return (
    <div className="page">
        <div className='hero' style={{display:"flex",justifyContent:"left"}} >
            <h1 style={{margin:"0px" ,fontSize:"100px",color:"white",paddingTop:"80px"}}>Find Your <br /> Flow</h1>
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
            {/* <div className='container2'>
                <p>Fluid. Expressive. Powerful. Move with us!</p>
                <p>Masterclass Alert: Guest Choreographer Workshop This Saturday</p>
                <p>New Contemporary Dance Classes Now Enrolling - Secure Your Spot</p>
            </div> */}
            <div className="scroll-wrapper">
                <div className="scroll-text">
                <span>Contact Improvisation</span>
                <span>• Fridays 7:00 PM – 9:00 PM</span>
                <span>• Focuses on movement through touch and weight sharing</span>
                 </div>
            </div>

        </div>



        <div className="hero-container">
           
           <div className="hero-images"><h1 style={{color:"white",padding:"2px",fontSize:"80px"}}>Vision</h1></div>

          
            <div className="hero-content">
                <h1>Welcome</h1>
                <p>
                   At Movement Studio, we’re passionate about creating a <br /> supportive and inspiring environment for dancers of all levels. <br /> Whether you’re a complete beginner eager to explore the <br /> world of modern dance, a seasoned performer looking to refine <br /> your technique, or simply someone who finds joy in moving, <br /> you’ll find a home here.
                </p>
                 <button style={{backgroundColor:"blue",color:"white"}}>About us</button>
           </div>
        </div>





        <div className="hero-container">
           
           <div className="hero-image"><h1 style={{color:"white",padding:"2px",fontSize:"80px"}}>Classes</h1></div>

           
            <div className="hero-content">
                <h1>Our Classes</h1>
                <p>
                   Get your groove on with Hip Hop, find your rhythm in Jazz, and <br /> explore connection in Contact Improvisation. Movement Studio <br />offers a diverse range of classes for every dancer.
                </p>
                 <button style={{backgroundColor:"blue",color:"white"}}>Reserve your spot</button>
           </div>
        </div>


        <div className="main-container">
            
            <div className="left-content">
                  <h1>Our Founders</h1>
            </div>

         
            <div className="right-section">
                <div className="image-box"></div>
                 <p className="right-text" >
                   <h2>Sophia Bennett</h2>
                  <p> Founder & Instructor</p>
                 </p>
            </div>
         </div>



         <div className="main-containerss">
            
            <div className="left-contents">
                <p style={{fontSize:"50px"}}>"Find your flow, and dance your truth." <br />
                  
                <span style={{fontSize:"20px"}}>— Sophia Bennett</span></p>
            </div>

         
            <div className="right-sections">
                <div className="image-boxs"></div>
                 <p className="right-texts" >
                   <h2>Alisa Morris</h2>
                   <p>Founder & Program Manager</p>
                 </p>
            </div>
         </div>



         <div style={{backgroundColor:"blue",color:"white",padding:"5%",lineHeight: ".8" }}>
            <div> 
                <p style={{fontSize:"60px",fontWeight:"bold",paddingBottom:"0"}}>Whether you're a beginner looking to explore expressive movement or an advanced dancer ready to refine your technique, we have classes for you!  </p>
                <button style={{backgroundColor:"white", padding:"15px",fontWeight:"bold"}}>Reserve your spot</button>
            </div>
         </div>


    </div>
)
}