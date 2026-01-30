let yourLat = null;
    let yourLong = null;
    const kigaliLat = -1.9536;
    const kigaliLong = 30.0605;
    function showYourLocation(){
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(((position)=>{
       yourLat=position.coords.latitude;
       yourLong=position.coords.longitude;

        document.getElementById("buttonResults").innerHTML=
        "<p style='color: blue;'>Your location location</p>"+ "<br>"+
        "LATITUTE:"+yourLat + "<br>"+
        "LONGITUDE"+ yourLong
      }))
    }
    }
    document.getElementById("div1").onclick=showYourLocation;

    function kigalilocation(){
  
    document.getElementById("buttonResults").innerHTML=
    "<p style='color: blue;'>Kigali location location</p>"+ "<br>"+
        "LATITUTE:"+kigaliLat + "<br>"+
        "LONGITUDE:"+ kigaliLong
      
    }
    document.getElementById("div2").onclick=kigalilocation;

    function CalculatorDistance(){
      const R=6371;
      if(yourLat==null|| yourLong==null){
        alert("Please get your location first!");
        return;
      }
     const dLat = (yourLat - kigaliLat) * Math.PI / 180;
     const dLon = (yourLong - kigaliLong) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(kigaliLat * Math.PI/180) * Math.cos(yourLat * Math.PI/180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;

  document.getElementById("buttonResults").innerHTML +=
  "<br><p style='color: green;'>Distance from Kigali to your location: " + distance.toFixed(2) + " km</p>";
    }
    document.getElementById("ClickTogetDistance").onclick = CalculatorDistance;
 function showGoogleMap() {
  if (!yourLat || !yourLong) {
    alert("Please get your location first!");
    return;
  }

  const mapDiv = document.getElementById("map");

  mapDiv.innerHTML = `<iframe
  width="100%"
  height="300"
  src="https://www.google.com/maps?q=${yourLat},${yourLong}&output=embed">
</iframe>`
}


  document.getElementById("map").onclick=showGoogleMap;