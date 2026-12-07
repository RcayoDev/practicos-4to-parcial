function nombreResolucion(ancho, alto) {
  if (ancho >= 7680 && alto >= 4320) {
    return "8K";
  } else if (ancho >= 3840 && alto >= 2160) {
    return "4K";
  } else if (ancho >= 2560 && alto >= 1440) {
    return "WQHD";
  } else if (ancho >= 1920 && alto >= 1080) {
    return "FHD";
  } else if (ancho >= 1280 && alto >= 720) {
    return "HD";
  } else {
    return false;
  }
}


console.log(nombreResolucion(1366, 768)); 
console.log(nombreResolucion(3840, 2160));  
console.log(nombreResolucion(1336, 2000));  
console.log(nombreResolucion(1336, 10));    
console.log(nombreResolucion(800, 600));    
