import './ClassPage.css'

export default function ClassPage() {
return (
    <div className="page">
        <div className='heroes' style={{display:"flex",justifyContent:"left"}} >
            <h1 style={{margin:"0px" ,fontSize:"100px",color:"white",paddingTop:"80px"}}>Classes</h1>
        </div>


        <section class="classes-section">
  <div class="classes-left">
    <h2>Booking Experience for<br />Classes</h2>
  </div>

  <div class="classes-right">
    {/* <!-- Card 1 --> */}
    <div class="class-card">
      <div class="img-wrap">
        <img src="/images/classPage/ph3.jpg" alt="Hip Hop Foundations" />
        <span class="label">C1</span>
      </div>
      <div class="card-body">
        <h3>Hip Hop Foundations</h3>
        <p>
          This class introduces hip hop dance, including isolations,
          popping, locking, and basic footwork.
        </p>
        <div class="card-footer" >
          <span>Tuesdays 7:00 PM - 9:00 PM</span>
          <button>Book Now</button>
        </div>
      </div>
    </div>

    {/* <!-- Card 2 --> */}
    <div class="class-card">
      <div class="img-wrap">
        <img src="/images/classPage/ph1.jpg" alt="Hip Hop Freestyle" />
        <span class="label">C2</span>
      </div>
      <div class="card-body">
        <h3>Hip Hop Freestyle</h3>
        <p>
          Develop your unique movement vocabulary and respond to music
          in the moment.
        </p>
        <div class="card-footer">
          <span>Tuesdays 7:00 PM - 9:00 PM</span>
          <button>Book Now</button>
        </div>
      </div>
    </div>

    {/* <!-- Card 3 --> */}
    <div class="class-card">
      <div class="img-wrap">
        <img src="/images/classPage/cl1.jpg" alt="Jazz Technique" />
        <span class="label">C4</span>
      </div>
      <div class="card-body">
        <h3>Jazz Technique</h3>
        <p>
          Focus on classic jazz styles while building strength,
          flexibility, and musicality.
        </p>
        <div class="card-footer">
          <span>Wednesdays 7:00 PM - 9:00 PM</span>
          <button>Book Now</button>
        </div>
      </div>
    </div>

    
    <div class="class-card">
      <div class="img-wrap">
        <img src="/images/classPage/ph2.jpg" alt="Jazz Funk" />
        <span class="label">D5</span>
      </div>
      <div class="card-body">
        <h3>Jazz Funk</h3>
        <p>
          Perfect for dancers who love powerful movement and attitude.
        </p>
        <div class="card-footer">
          <span>Thursdays 7:00 PM - 9:00 PM</span>
          <button>Book Now</button>
        </div>
      </div>
    </div>

    
    <div class="class-card wide">
      <div class="img-wrap">
        <img src="/images/classPage/cl6.jpg" alt="Contact Improvisation" />
        <span class="label">B2</span>
      </div>
      <div class="card-body">
        <h3>Contact Improvisation</h3>
        <p>
          Focuses on movement through touch and weight sharing.
        </p>
        <div class="card-footer">
          <span>Fridays 7:00 PM - 9:00 PM</span>
          <button>Book Now</button>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="our-promise-wrapper">
      <div className="promise-section">
        
        
        <div className="promise-left">
          <h2>Our Promise</h2>
        </div>

        
        <div className="promise-right">
          
          
          <div className="promise-text">
            <p>
              Whether you're a beginner looking to explore expressive movement
              or an advanced dancer ready to refine your technique, we have
              classes for you!
            </p>
          </div>

          
          <div className="promise-image">
            <img
              src="/images/classPage/cl7.jpg"
              alt="Dancer"
            />
          </div>

        </div>
      </div>
    </section>





    {/* <div className='hero2'>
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

        </div> */}

        <div className="hero2">
  <div>
    <h1>
      Mov. <br /> Stu.
    </h1>
  </div>

  <div className="sub-hero2">
    <div>
      <label>Email:</label><br />
      <a href="mailto:abhiramnk@gmail.com">abhiramnk@gmail.com</a>
    </div><br />

    <div>
      <label>Instagram:</label><br />
      <a href="https://www.instagram.com/">abhiramnk</a>
    </div><br />

    <div>
      <label>Facebook:</label><br />
      <a href="https://www.facebook.com/">abhiramnk</a>
    </div>
  </div>

  <div>
    <label>Address:</label><br /><br />
    <p>
      224 Candyland Lane, Brooklyn, NY <br />
      (646) 555-4567
    </p>
    <p>
      Movement Studios© <br />
      2025 All Rights Reserved
    </p>
  </div>
</div>

        <div className='main-containers'>
            <div className="container">
                <div className="box box1">Our Socials</div>
                <div className="box box2">Email us</div>
                <div className="box box3">Book with us</div>
            </div>
        </div>



    </div>
)
}