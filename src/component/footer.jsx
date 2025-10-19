import React from 'react';
import image from '../assets/aa.png';

function Footer() {   
  const newImage = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW91bnRhaW4lMjBsYW5kc2NhcGV8ZW58MHx8MHx8fDA%3D&w=1000&q=80';

  return (
    <div className="here" style={{ textAlign: "center", marginTop: "20px" }}>
      <img
        src={newImage}
        alt="Mountain Landscape"
        style={{ width: "80%", maxWidth: "600px", borderRadius: "10px" }}
      />
      <p>
        GHBSCSJDGHCB<br />
        GHBSCSJDGHCB
      </p>



      <img src ={image} alt="description of image" />
    </div>
  );
}

export default Footer;
