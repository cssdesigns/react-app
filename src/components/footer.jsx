import React from "react";

const fbUrl = "https://cdn2.iconfinder.com/data/icons/social-media-2285/512/1_Facebook_colored_svg_copy-512.png";
const XUrl = "https://cdn4.iconfinder.com/data/icons/social-media-black-white-2/1227/X-512.png";
const inUrl = "https://cdn2.iconfinder.com/data/icons/social-media-2285/512/1_Instagram_colored_svg_1-512.png";


function Footer({width = 32, hight= 32}){
 return(
    <footer>
<div className="footer">
  <div className="contain">
  <div className="col">
    <h1>Company</h1>
    <ul>
      <li>About</li>
      <li>Mission</li>
      <li>Services</li>
      <li>Social</li>
      <li>Get in touch</li>
    </ul>
  </div>
  <div className="col">
    <h1>Products</h1>
    <ul>
      <li>About</li>
      <li>Mission</li>
      <li>Services</li>
      <li>Social</li>
      <li>Get in touch</li>
    </ul>
  </div>
  <div className="col">
    <h1>Accounts</h1>
    <ul>
      <li>About</li>
      <li>Mission</li>
      <li>Services</li>
      <li>Social</li>
      <li>Get in touch</li>
    </ul>
  </div>
  <div className="col">
    <h1>Resources</h1>
    <ul>
      <li>Webmail</li>
      <li>Redeem code</li>
      <li>WHOIS lookup</li>
      <li>Site map</li>
      <li>Web templates</li>
      <li>Email templates</li>
    </ul>
  </div>
  <div className="col">
    <h1>Support</h1>
    <ul>
      <li>Contact us</li>
      <li>Web chat</li>
      <li>Open ticket</li>
    </ul>
  </div>
  <div className="col social">
    <h1>Social</h1>
    <ul>
      <li><img src={fbUrl} width={width} /></li>
      <li><img src={XUrl} width={width} /></li>
      <li><img src={inUrl} width={width} /></li>
    </ul>
  </div>
<div className="clearfix"></div>
</div>
</div>
</footer>
 );


}

export default Footer;