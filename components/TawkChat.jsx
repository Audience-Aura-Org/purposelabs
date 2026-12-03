import Script from 'next/script';

// Tawk.to live chat. Bottom-left because the WhatsApp button is bottom-right;
// the mobile offset clears the sticky Add to Cart bar on product pages.
// zIndex: above the header (40), below the cart drawer (80).
const SNIPPET = `
var Tawk_API=window.Tawk_API||{}, Tawk_LoadStart=new Date();
Tawk_API.customStyle={zIndex:70,visibility:{desktop:{position:'bl',xOffset:16,yOffset:16},mobile:{position:'bl',xOffset:16,yOffset:112}}};
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6b11fb4a75ec463cf958e321/1k8v3r7dl';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();`;

export default function TawkChat() {
  return <Script id="tawk-to" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET }} />;
}
